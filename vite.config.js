import { defineConfig } from 'vite';

// Hosts the built game may run on. Netlify sets URL / DEPLOY_PRIME_URL /
// DEPLOY_URL during its build, so the site's own addresses are locked in
// automatically; add custom domains with ALLOWED_HOSTS="a.com,b.org".
// A local build (none of these set) runs anywhere.
const hostOf = (u) => { try { return new URL(u).hostname; } catch { return ''; } };
const allowed = [process.env.URL, process.env.DEPLOY_PRIME_URL, process.env.DEPLOY_URL].map(hostOf)
  .concat((process.env.ALLOWED_HOSTS || '').split(',').map((s) => s.trim()))
  .filter(Boolean);
// the Netlify site name, so its deploy previews (xyz--site.netlify.app) work too
const site = allowed.map((h) => h.match(/^(?:[^.]*--)?([^.]+)\.netlify\.app$/)?.[1]).find(Boolean) || '';

// A build id for in-app updates: the running game compares it with
// /version.json to know when a fresher version has been deployed.
const BUILD_ID = process.env.COMMIT_REF?.slice(0, 12) || Date.now().toString(36);
const versionFile = () => ({
  name: 'version-file',
  generateBundle() { this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ v: BUILD_ID, at: new Date().toISOString() }) }); },
});

export default defineConfig({
  plugins: [versionFile()],
  base: './',
  define: { __BUILD_ID__: JSON.stringify(BUILD_ID), __ALLOWED_HOSTS__: JSON.stringify([...new Set(allowed)]), __NETLIFY_SITE__: JSON.stringify(site) },
  build: { chunkSizeWarningLimit: 4000, target: 'es2020', sourcemap: false, minify: 'esbuild' },
  esbuild: { legalComments: 'none' },
  server: { host: true }
});
