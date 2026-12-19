/* ==========================================================
   BRIDGE SETTINGS
   ----------------------------------------------------------
   The one file to edit when you add analytics or ads.
   Leave a value as "" to keep that feature switched off.
   Nothing here loads until you fill it in.
   ========================================================== */
window.BRIDGE_CONFIG = {
  // Where filmmakers and visitors email you (For Filmmakers page, footers, legal pages).
  contactEmail: "zobiuwo@gmail.com",

  // ---- Analytics (pick one, or both) ----
  // Google Analytics 4: the Measurement ID, looks like "G-AB12CD34EF".
  // Also counts presses of Play as a "play_film" event.
  googleAnalyticsId: "",
  // Cloudflare Web Analytics (free, no cookies): the token from its JS snippet.
  cloudflareAnalyticsToken: "",

  // ---- Google AdSense (home page only) ----
  // Only the home page shows an ad, below "Just added". In AdSense, keep
  // Auto ads OFF so Google never places ads on film pages next to the
  // YouTube player (YouTube's rules don't allow ads on or in its player).
  // Publisher ID, looks like "ca-pub-1234567890123456":
  adsenseClient: "",
  // The ad unit's slot ID from AdSense > Ads > By ad unit, looks like "1234567890":
  adsenseHomeSlot: "",

  // ---- Viewer accounts (optional log in; films never need one) ----
  // Bridge's own Supabase project, kept separate from Floats ID.
  // The publishable key is meant to be public. Leave both "" to hide Log in.
  supabaseUrl: "https://oyelgwqrjcfctbdtmyyq.supabase.co",
  supabaseKey: "sb_publishable_YpgF1i0O6HQUNfH8ZUVmIA_2rnfYlDU",
  // Show Create account first when someone opens the home page, with a
  // "Continue without signing in" button. Set to false to switch it off.
  signupFirst: true,
};
