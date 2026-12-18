// Rendering core: physically based renderer, sky, sun, post-processing chain,
// adaptive quality and the day/night cycle.
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { setAnisotropy } from './textures.js';

export const QUALITY = {
  low: { pixelRatio: 0.75, shadows: false, shadowSize: 1024, bloom: false, ao: false, aa: false },
  medium: { pixelRatio: 1, shadows: true, shadowSize: 2048, bloom: true, ao: false, aa: true },
  high: { pixelRatio: 1.25, shadows: true, shadowSize: 2048, bloom: true, ao: true, aa: true },
  ultra: { pixelRatio: 2, shadows: true, shadowSize: 4096, bloom: true, ao: true, aa: true },
};

export class Engine {
  constructor(container, quality = 'high') {
    this.container = container;
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', stencil: false });
    // skip the synchronous shader-log readback in production (a big stall at load)
    if (import.meta.env?.PROD) this.renderer.debug.checkShaderErrors = false;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(this.renderer.domElement);
    setAnisotropy(Math.min(8, this.renderer.capabilities.getMaxAnisotropy()));

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.08, 1800);
    this.timer = new THREE.Timer();
    this.updaters = new Set();

    // Image based lighting for reflections on glass/metal/floors
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRoom = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = this.envRoom;
    this.scene.environmentIntensity = 0.55;

    // Sky dome with procedural clouds
    this.sky = new Sky();
    this.sky.scale.setScalar(4000);
    const u = this.sky.material.uniforms;
    u.turbidity.value = 4; u.rayleigh.value = 1.6; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.82;
    if (u.cloudCoverage) { u.cloudCoverage.value = 0.35; u.cloudDensity.value = 0.45; u.cloudScale.value = 0.00025; }
    this.scene.add(this.sky);

    // Sun + fill
    this.sun = new THREE.DirectionalLight(0xfff1dd, 3.2);
    this.sun.castShadow = true;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.03;
    const sc = this.sun.shadow.camera;
    sc.left = -70; sc.right = 70; sc.top = 70; sc.bottom = -70; sc.near = 1; sc.far = 400;
    this.scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xcfe4ff, 0x6b5a48, 0.9);
    this.scene.add(this.hemi);
    this.scene.fog = new THREE.Fog(0xbfd4e6, 120, 900);

    this.sunDir = new THREE.Vector3();
    this.nightFactor = 0;
    this.nightListeners = [];
    this.focus = new THREE.Vector3();

    this.composer = null;
    this.setQuality(quality);
    window.addEventListener('resize', () => this.resize());
    this.resize();
  }

  setQuality(q) {
    this.qualityName = q;
    const Q = this.Q = QUALITY[q] || QUALITY.high;
    this.basePR = Math.min(window.devicePixelRatio || 1, 2) * Q.pixelRatio / (window.devicePixelRatio > 1 ? 1.4 : 1);
    this.resScale = 1;
    this.renderer.setPixelRatio(this.basePR);
    this.renderer.shadowMap.enabled = Q.shadows;
    this.sun.castShadow = Q.shadows;
    this.sun.shadow.mapSize.set(Q.shadowSize, Q.shadowSize);
    if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    this.scene.traverse((o) => { if (o.material) { const m = Array.isArray(o.material) ? o.material : [o.material]; m.forEach((mm) => (mm.needsUpdate = true)); } });
    this.shadowDirty = true;
    this.buildComposer();
  }

  buildComposer() {
    const w = this.container.clientWidth || window.innerWidth, h = this.container.clientHeight || window.innerHeight;
    if (this.composer) this.composer.dispose?.();
    const Q = this.Q;
    const c = new EffectComposer(this.renderer);
    c.addPass(new RenderPass(this.scene, this.camera));
    this.aoPass = null; this.bloomPass = null;
    if (Q.ao) {
      try {
        const ao = new GTAOPass(this.scene, this.camera, w, h);
        ao.output = GTAOPass.OUTPUT.Default;
        ao.blendIntensity = 0.85;
        ao.updateGtaoMaterial({ radius: 0.45, distanceExponent: 1.5, thickness: 1.2, scale: 1.0, samples: 12 });
        c.addPass(ao); this.aoPass = ao;
      } catch (e) { console.warn('AO unavailable', e); }
    }
    if (Q.bloom) {
      this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.28, 0.4, 1.6);
      c.addPass(this.bloomPass);
    }
    c.addPass(new OutputPass());
    if (Q.aa) c.addPass(new SMAAPass(w * this.renderer.getPixelRatio(), h * this.renderer.getPixelRatio()));
    this.composer = c;
    this.resize();
  }

  resize() {
    const w = this.container.clientWidth || window.innerWidth, h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer?.setSize(w, h);
  }

  // hours: 0..24
  setTimeOfDay(hours, indoor = false) {
    const t = ((hours - 6) / 12) * Math.PI; // 6am rise, 6pm set
    const elev = Math.sin(t);
    const az = Math.cos(t);
    this.sunDir.set(az * 0.8, Math.max(elev, -0.3), -0.45).normalize();
    this.sky.material.uniforms.sunPosition.value.copy(this.sunDir).multiplyScalar(450000);
    const day = THREE.MathUtils.smoothstep(elev, -0.12, 0.25);
    this.nightFactor = 1 - day;
    const warm = 1 - THREE.MathUtils.smoothstep(elev, 0.05, 0.5);
    this.sun.color.setRGB(1, 0.93 - warm * 0.25, 0.85 - warm * 0.45);
    this.sun.intensity = 3.4 * day;
    const moon = 0.18 * (1 - day);
    this.hemi.intensity = 0.2 + 0.55 * day + moon;
    this.hemi.color.setRGB(0.55 + 0.25 * day, 0.62 + 0.25 * day, 0.85 + 0.1 * day);
    this.renderer.toneMappingExposure = indoor ? 0.85 : 0.5 + 0.32 * day;
    this.scene.environmentIntensity = indoor ? 0.42 : 0.25 + 0.4 * day;
    const fogDay = new THREE.Color(0xc4d6e6), fogNight = new THREE.Color(0x0b1220), fogDusk = new THREE.Color(0xe0a080);
    const fc = fogNight.clone().lerp(fogDay, day).lerp(fogDusk, warm * day * 0.5);
    this.scene.fog.color.copy(fc);
    this.sky.material.uniforms.rayleigh.value = 1 + 2 * warm;
    if (this.bloomPass) { this.bloomPass.strength = (indoor ? 0.14 : 0.22) + 0.4 * this.nightFactor; this.bloomPass.threshold = indoor ? 2.1 : 1.6; this.bloomPass.radius = indoor ? 0.25 : 0.4; }
    for (const fn of this.nightListeners) fn(this.nightFactor);
  }

  // keep shadow frustum centred on the player
  followShadow(p) {
    this.focus.copy(p);
    const d = this.sunDir.y > 0 ? this.sunDir : new THREE.Vector3(0.3, 1, 0.2).normalize();
    this.sun.position.copy(p).addScaledVector(d, 160);
    this.sun.target.position.copy(p);
  }

  onUpdate(fn) { this.updaters.add(fn); return () => this.updaters.delete(fn); }

  /** Dynamic resolution: if frames run slow, render fewer pixels (down to 55%);
   *  when there is headroom again, step back up. Keeps the game smooth on
   *  phones and older laptops without the player touching a setting. */
  adaptResolution(raw) {
    if (document.hidden || raw > 0.5) return; // tab switch / hitch, not a trend
    this._ft = this._ft == null ? raw : this._ft * 0.95 + raw * 0.05;
    this._fa = (this._fa || 0) + raw;
    if (this._fa < 2) return; this._fa = 0;
    let s = this.resScale;
    // already at the lowest resolution and still slow: drop the costliest
    // effects one at a time (ambient occlusion, then glow) for this session
    if (this._ft > 1 / 32 && s <= 0.55) {
      if (this.aoPass?.enabled) { this.aoPass.enabled = false; return; }
      if (this.bloomPass?.enabled) { this.bloomPass.enabled = false; return; }
    }
    if (this._ft > 1 / 38 && s > 0.55) s = Math.max(0.55, s * 0.85);
    else if (this._ft < 1 / 56 && s < 1) s = Math.min(1, s * 1.1);
    if (s !== this.resScale) {
      this.resScale = s; const pr = this.basePR * s;
      this.renderer.setPixelRatio(pr); this.composer?.setPixelRatio?.(pr); this.resize();
    }
  }

  start() {
    // overall game speed: movement, animation and the world run at 1.75x
    // (the in-game clock keeps its own rate, see main.js)
    this.speed = this.speed ?? 1.75;
    // Shadows are re-rendered every other frame: halves their cost and the
    // difference cannot be seen at walking speed.
    this.renderer.shadowMap.autoUpdate = false;
    let frame = 0;
    const loop = () => {
      requestAnimationFrame(loop);
      // a full-screen window is open over the world (quiz, station, tablet):
      // the scene behind it barely changes, so draw it ~10 times a second and
      // leave the processor and graphics card to the window
      const bg = this.background?.();
      if (bg && (frame++ % 6)) return;
      this.timer.update();
      const raw = this.timer.getDelta();
      if (!bg) this.adaptResolution(raw); // throttled frames are slow on purpose
      const dt = Math.min(raw, 0.05) * this.speed;
      const time = this.timer.getElapsed();
      if (this.sky.material.uniforms.time) this.sky.material.uniforms.time.value = time;
      for (const fn of this.updaters) fn(dt, time);
      if (this.paused) return;
      if (this.Q.shadows) this.renderer.shadowMap.needsUpdate = (frame++ & 1) === 0 || this.shadowDirty;
      this.shadowDirty = false;
      this.composer.render(dt);
    };
    loop();
  }
}
