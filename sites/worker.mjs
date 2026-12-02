// Serves the prebuilt Vite bundle. Unknown paths fall back to index.html
// (SPA routing), which is configured by "spa": true in the manifest.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
