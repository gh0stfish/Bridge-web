/* ==========================================================
   Bridge accounts (optional sign-in)
   ----------------------------------------------------------
   Uses Bridge's own Supabase project (set in js/config.js).
   Signing in is never needed to watch a film. A signed-in
   viewer's Continue watching list is saved to their account
   so it follows them to other devices.
   ========================================================== */
(function () {
  "use strict";
  const C = window.BRIDGE_CONFIG || {};
  const HISTORY_KEY = "bridge.history";
  const on = !!(C.supabaseUrl && C.supabaseKey);
  const listeners = [];
  let client = null, user = null, ready = null, syncTimer = null, checked = false;

  function loadSdk() {
    if (window.supabase && window.supabase.createClient) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js";
      s.onload = resolve;
      s.onerror = () => reject(new Error("Accounts couldn't load. Check your connection and try again."));
      document.head.appendChild(s);
    });
  }

  function init() {
    if (!on) return Promise.reject(new Error("Accounts aren't switched on yet."));
    if (ready) return ready;
    ready = loadSdk().then(async () => {
      client = window.supabase.createClient(C.supabaseUrl, C.supabaseKey, {
        auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
      });
      const { data } = await client.auth.getSession();
      checked = true;
      setUser(data.session ? data.session.user : null);
      client.auth.onAuthStateChange((event, session) => {
        const was = user && user.id;
        setUser(session ? session.user : null);
        if (user && user.id !== was) mergeHistory();
      });
      // Tidy the address after an email confirmation link (?code=...).
      if (/[?&]code=/.test(location.search)) history.replaceState(null, "", location.pathname + (location.hash || "#/account"));
      if (user) mergeHistory();
      return client;
    });
    ready.catch(() => { ready = null; checked = true; setUser(null); });
    return ready;
  }

  function setUser(u) {
    user = u;
    listeners.forEach((fn) => { try { fn(user); } catch (e) { /* ignore */ } });
  }

  function localHistory() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || {}; } catch (e) { return {}; }
  }

  // On sign-in: combine this device's history with the account's, keeping the newest entry per film.
  async function mergeHistory() {
    if (!user) return;
    const { data, error } = await client.from("viewer_history").select("history").eq("user_id", user.id).maybeSingle();
    if (error) return;
    const remote = (data && data.history) || {}, local = localHistory(), merged = { ...remote };
    Object.entries(local).forEach(([id, e]) => { if (!merged[id] || (e.at || 0) > (merged[id].at || 0)) merged[id] = e; });
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(merged)); } catch (e) { /* storage full */ }
    await push();
    window.dispatchEvent(new Event("bridge:history"));
  }

  async function push() {
    if (!user || !client) return;
    await client.from("viewer_history").upsert({ user_id: user.id, history: localHistory(), updated_at: new Date().toISOString() });
  }

  function friendly(err) {
    const m = String((err && err.message) || err || "");
    if (/invalid login credentials/i.test(m)) return "That email and password don't match an account.";
    if (/email not confirmed/i.test(m)) return "Confirm your email first. The link is in the email Bridge sent you.";
    if (/already registered|already been registered/i.test(m)) return "There's already an account with that email. Log in instead.";
    if (/password should be|at least/i.test(m)) return "Use a password of at least 8 characters.";
    if (/rate limit|too many/i.test(m)) return "Too many tries. Wait a few minutes and try again.";
    if (/not authorized|sending/i.test(m)) return "Bridge couldn't send the confirmation email just now. Try again later.";
    return m || "Something went wrong. Try again.";
  }

  window.BridgeAccount = {
    enabled: on,
    get user() { return user; },
    // True once Bridge knows whether this browser is signed in.
    get checked() { return checked || !on; },
    start() { if (on) init().catch(() => {}); },
    onChange(fn) { listeners.push(fn); },
    async signUp(email, password) {
      const c = await init();
      const { data, error } = await c.auth.signUp({
        email, password,
        options: { emailRedirectTo: location.origin + location.pathname },
      });
      if (error) throw new Error(friendly(error));
      if (data.user && Array.isArray(data.user.identities) && !data.user.identities.length) {
        throw new Error(friendly("already registered"));
      }
      return { needsConfirm: !data.session };
    },
    async logIn(email, password) {
      const c = await init();
      const { error } = await c.auth.signInWithPassword({ email, password });
      if (error) throw new Error(friendly(error));
    },
    async logOut() {
      const c = await init();
      await c.auth.signOut();
    },
    // Called by the player when this device's history changes.
    historyChanged() {
      if (!user) return;
      clearTimeout(syncTimer);
      syncTimer = setTimeout(push, 3000);
    },
  };
})();
