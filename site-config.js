/* Slow Light — public site configuration. This file IS committed and public:
   nothing secret belongs in it. The proxy carries ElevenLabs calls; the
   brain is the /api/orb function that writes the orb's lines with Claude.
   Keys for both live only in Vercel's Environment Variables
   (ELEVENLABS_KEY and ANTHROPIC_KEY). */
(function(){
  var vercel = "https://slow-light.vercel.app";
  var host = location.hostname;
  var own = /^slow-light[a-z0-9-]*\.vercel\.app$/.test(host);   // Slow Light's own Vercel address
  var local = /^(localhost|127\.0\.0\.1)$/.test(host);
  // Everywhere else (g-datalabs.com/slow-light, github.io) borrows Vercel's functions.
  // The functions accept those sites through lib/site-origins.js and ALLOWED_ORIGINS.
  var api = own ? "" : vercel;
  var voice = own || local ? "" : vercel;   // these two run locally in development
  window.SLOWLIGHT_PUBLIC = {
    proxy: voice + "/api/eleven",
    live: voice + "/api/orb-live",
    world: api + "/api/orb-world",
    video: api + "/api/orb-video",
    brain: api + "/api/orb"
  };
})();
