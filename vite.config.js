import { defineConfig } from 'vite';

// Hosts the built game may run on, locked in at build time so a copy
// re-hosted elsewhere refuses to start. A local build (none set) runs anywhere.
// - Vercel: the production domain, this deployment's own address and its
//   branch address (VERCEL_PROJECT_PRODUCTION_URL / VERCEL_URL / VERCEL_BRANCH_URL).
// - Netlify: URL / DEPLOY_PRIME_URL / DEPLOY_URL.
// - Any extra custom domains: ALLOWED_HOSTS="a.com,b.org".
const hostOf = (u) => { try { return new URL(/^https?:\/\//.test(u) ? u : `https://${u}`).hostname; } catch { return ''; } };
const E = process.env;
const allowed = [E.VERCEL_PROJECT_PRODUCTION_URL, E.VERCEL_URL, E.VERCEL_BRANCH_URL, E.URL, E.DEPLOY_PRIME_URL, E.DEPLOY_URL].filter(Boolean).map(hostOf)
  .concat((E.ALLOWED_HOSTS || '').split(',').map((s) => s.trim()))
  .filter(Boolean);
// the Netlify site name, so its deploy previews (xyz--site.netlify.app) work too
const site = allowed.map((h) => h.match(/^(?:[^.]*--)?([^.]+)\.netlify\.app$/)?.[1]).find(Boolean) || '';
// the Vercel project name (from "<project>-git-<branch>-<team>.vercel.app" or
// "<project>.vercel.app"), so project.vercel.app and its previews work even
// when the production domain is a custom one
const vercelProject = (E.VERCEL_BRANCH_URL && hostOf(E.VERCEL_BRANCH_URL).match(/^(.+?)-git-/)?.[1])
  || allowed.map((h) => h.match(/^([^.]+)\.vercel\.app$/)?.[1]).find(Boolean) || '';
// the team's name, from this deployment's own address "<project>-<id>-<team>.vercel.app"
const vercelTeam = (vercelProject && E.VERCEL_URL && hostOf(E.VERCEL_URL).match(new RegExp(`^${vercelProject.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-[a-z0-9]{7,12}-(.+)\\.vercel\\.app$`))?.[1]) || '';

// A build id for in-app updates: the running game compares it with
// /version.json to know when a fresher version has been deployed.
const BUILD_ID = (E.VERCEL_GIT_COMMIT_SHA || E.COMMIT_REF)?.slice(0, 12) || Date.now().toString(36);
const versionFile = () => ({
  name: 'version-file',
  generateBundle() { this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ v: BUILD_ID, at: new Date().toISOString() }) }); },
});

export default defineConfig({
  plugins: [versionFile()],
  base: './',
  define: { __BUILD_ID__: JSON.stringify(BUILD_ID), __ALLOWED_HOSTS__: JSON.stringify([...new Set(allowed)]), __NETLIFY_SITE__: JSON.stringify(site), __VERCEL_PROJECT__: JSON.stringify(vercelProject), __VERCEL_TEAM__: JSON.stringify(vercelTeam) },
  build: {
    chunkSizeWarningLimit: 4000, target: 'es2020', sourcemap: false, minify: 'esbuild', modulePreload: { polyfill: false },
    // Split into long-lived chunks: the 3D engine rarely changes, so after an
    // update returning players only download the parts that did change, and the
    // browser fetches the pieces in parallel on the first visit.
    rollupOptions: { output: { manualChunks(id) {
      if (id.includes('node_modules/three')) return 'engine';
      if (id.includes('/src/data/lite/')) return 'conditions'; // loaded after the menu shows
      if (/\/src\/data\/stations\/(s\d+|files)\.js/.test(id)) return 'stations'; // opened on demand
      if (/\/src\/data\/equipment\/(e\d+|files)\.js/.test(id)) return 'equipment'; // opened on demand
      if (id.includes('/src/data/questions/')) return 'bank';
      if (id.includes('/src/data/')) return 'data';
      if (id.includes('/src/world/')) return 'world';
    } } },
  },
  esbuild: { legalComments: 'none' },
  server: { host: true }
});
