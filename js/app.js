/* ==========================================================
   Bridge — single-page app (no build step, no dependencies)
   Routes (hash based, so it works on any static host):
     #/                     home
     #/browse?genre=&lang=&q=&sort=&length=
     #/film/:id
     #/person/:slug         actor, director or crew
     #/creator/:id          filmmaker / studio channel
     #/collection/:id
     #/filmmakers           pitch page for creators
     #/login  #/signup  #/account   optional viewer accounts (js/account.js)
   Privacy and terms are plain pages (privacy.html, terms.html)
   so search engines and ad networks can read them.
   ========================================================== */
(function () {
  "use strict";

  const DATA = window.BRIDGE_DATA || { films: [], creators: [], collections: [] };
  const app = document.getElementById("app");

  /* ---------- Indexes ---------- */
  const films = DATA.films.map((f) => ({
    genres: [], cast: [], crew: [], languages: [], collections: [], ...f,
    ytId: youtubeId(f.youtube),
  }));
  const filmById = new Map(films.map((f) => [f.id, f]));
  const creatorById = new Map(DATA.creators.map((c) => [c.id, c]));
  const collectionById = new Map(DATA.collections.map((c) => [c.id, c]));

  // People index: everyone who appears as cast, director or crew.
  const people = new Map(); // slug -> { name, acted: [], directed: [], crew: [{ role, film }] }
  films.forEach((f) => {
    f.cast.forEach((name) => person(name).acted.push(f));
    if (f.director) person(f.director).directed.push(f);
    f.crew.forEach((c) => person(c.name).crew.push({ role: c.role, film: f }));
  });
  function person(name) {
    const s = slug(name);
    if (!people.has(s)) people.set(s, { name, slug: s, acted: [], directed: [], crew: [] });
    return people.get(s);
  }
  // Roles a person has on Bridge, e.g. ["Director", "Writer"]. Behind the camera roles first.
  function rolesOf(p) {
    const r = [];
    if (p.directed.length) r.push("Director");
    p.crew.forEach((c) => { if (!r.includes(c.role)) r.push(c.role); });
    if (p.acted.length) r.push("Actor");
    return r;
  }
  function isCrew(p) { return p.directed.length || p.crew.length; }
  function crewFilms(p) {
    const seen = new Set();
    return [...p.directed, ...p.crew.map((c) => c.film)].filter((f) => !seen.has(f.id) && seen.add(f.id));
  }
  const crewPeople = [...people.values()].filter(isCrew).sort((a, b) => a.name.localeCompare(b.name));

  /* ---------- Watch history (this device only, in localStorage) ----------
     { filmId: { t: seconds watched up to, d: duration, at: last played (ms), done: true when finished } } */
  const HISTORY_KEY = "bridge.history";
  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveHistory(h) {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(h)); } catch (e) { /* private mode or storage full */ }
    if (window.BridgeAccount) window.BridgeAccount.historyChanged();
  }
  function updateHistory(id, patch) {
    const h = loadHistory();
    h[id] = { ...(h[id] || {}), ...patch, at: Date.now() };
    saveHistory(h);
  }
  function removeFromHistory(id) {
    const h = loadHistory();
    delete h[id];
    saveHistory(h);
  }
  // Started, not finished, played in the last 60 days, newest first.
  function continueList() {
    const h = loadHistory(), cutoff = Date.now() - 60 * 864e5;
    return Object.entries(h)
      .filter(([id, e]) => filmById.has(id) && !e.done && e.at > cutoff)
      .sort((a, b) => b[1].at - a[1].at)
      .map(([id, e]) => ({ f: filmById.get(id), e }));
  }
  // Films like the ones this device has played, that it hasn't played yet.
  function mayLikeList() {
    const h = loadHistory();
    const watched = Object.keys(h).filter((id) => filmById.has(id)).map((id) => filmById.get(id));
    if (!watched.length) return [];
    return films
      .filter((x) => !h[x.id])
      .map((x) => ({ x, score: watched.reduce((sum, w) => sum + similarity(w, x), 0) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12).map((r) => r.x);
  }
  function crewNames(f) { return [f.director, ...f.crew.map((c) => c.name)].filter(Boolean); }
  function similarity(a, b) {
    return a.genres.filter((g) => b.genres.includes(g)).length * 2 +
      a.cast.filter((p) => b.cast.includes(p)).length * 2 +
      crewNames(a).filter((p) => crewNames(b).includes(p)).length * 2 +
      (a.creator === b.creator ? 1 : 0) +
      a.languages.filter((l) => b.languages.includes(l)).length;
  }

  const allGenres = countValues(films, "genres");
  const allLanguages = countValues(films, "languages");

  /* ---------- Helpers ---------- */
  function youtubeId(url) {
    if (!url) return "";
    const s = String(url).trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m = s.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([\w-]{11})/);
    return m ? m[1] : "";
  }
  function slug(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function norm(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function countValues(list, key) {
    const m = new Map();
    list.forEach((f) => (f[key] || []).forEach((v) => m.set(v, (m.get(v) || 0) + 1)));
    return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }
  function hash(s) {
    let h = 0;
    for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) | 0;
    return Math.abs(h);
  }
  function initials(name) {
    return String(name).split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  }
  function runtime(min) {
    if (!min) return "";
    const h = Math.floor(min / 60), m = min % 60;
    return h ? `${h}h ${m ? m + "m" : ""}`.trim() : `${m}m`;
  }
  function plural(n, word) { return `${n} ${word}${n === 1 ? "" : "s"}`; }
  function isShort(f) { return f.runtime && f.runtime < 40; }

  const WARM = [
    ["#2a1205", "#ff7a1a"], ["#1a0d05", "#c2500a"], ["#231008", "#ff9142"],
    ["#140a04", "#e0661a"], ["#2b1406", "#ffb067"], ["#120a06", "#a63f05"],
  ];
  function warm(seed) { return WARM[hash(seed) % WARM.length]; }

  const ICON = {
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>',
    yt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  };

  /* ---------- Building blocks ---------- */
  function genPoster(f) {
    const [a, b] = warm(f.id || f.title);
    return `<div class="gen-poster" style="background:linear-gradient(135deg, ${a} 10%, ${b} 140%)">${esc(f.title)}</div>`;
  }
  function thumb(f, quality) {
    if (f.poster) return `<img class="thumb" src="${esc(f.poster)}" alt="" loading="lazy" data-gen="${esc(f.id)}">`;
    if (!f.ytId) return genPoster(f);
    const hq = `https://i.ytimg.com/vi/${f.ytId}/hqdefault.jpg`;
    const src = quality === "max" ? `https://i.ytimg.com/vi/${f.ytId}/maxresdefault.jpg` : hq;
    return `<img class="thumb" src="${src}" data-fallback="${quality === "max" ? hq : ""}" data-gen="${esc(f.id)}" alt="" loading="lazy">`;
  }
  function metaLine(f, opts = {}) {
    const bits = [f.year, runtime(f.runtime), f.rating, opts.lang !== false && f.languages.join(" / ")].filter(Boolean);
    return `<div class="meta">${bits.map((b) => `<span>${esc(b)}</span>`).join("")}</div>`;
  }
  function card(f, opts = {}) {
    const creator = creatorById.get(f.creator);
    const badge = isShort(f) ? "Short" : f.year >= new Date().getFullYear() ? "New" : "";
    const pct = opts.progress != null ? Math.max(4, Math.min(100, Math.round(opts.progress * 100))) : null;
    const href = `#/film/${esc(f.id)}${opts.resume ? "?play=1" : ""}`;
    return `<a class="card" href="${href}">
      <div class="card-poster">${thumb(f)}${badge ? `<span class="badge">${badge}</span>` : ""}
        <span class="play-dot">${ICON.play}</span>
        ${pct != null ? `<span class="progress" aria-label="${pct}% watched"><i style="width:${pct}%"></i></span>` : ""}</div>
      <div class="card-title">${esc(f.title)}</div>
      <div class="card-sub">${esc([f.year, f.genres.slice(0, 2).join(", "), creator && creator.name].filter(Boolean).join(" · "))}</div>
      ${f.synopsis ? `<div class="card-line">${esc(f.synopsis)}</div>` : ""}
    </a>`;
  }
  function row(title, list, link) {
    if (!list.length) return "";
    return `<section class="section wrap">
      <div class="section-head"><h2>${esc(title)}</h2>${link ? `<a href="${link}">See all</a>` : ""}</div>
      <div class="row">${list.map((f) => card(f)).join("")}</div>
    </section>`;
  }
  function continueRow() {
    const list = continueList();
    if (!list.length) return "";
    return `<section class="section wrap" id="continue">
      <div class="section-head"><h2>Continue watching</h2></div>
      <div class="row">${list.map(({ f, e }) => `<div class="card-wrap">
        ${card(f, { resume: true, progress: e.d ? e.t / e.d : 0 })}
        <button class="card-remove" type="button" data-forget="${esc(f.id)}" aria-label="Remove ${esc(f.title)} from Continue watching">${ICON.close}</button>
      </div>`).join("")}</div>
    </section>`;
  }
  function peopleRow(title, list, sub, link) {
    if (!list.length) return "";
    return `<section class="section wrap">
        <div class="section-head"><h2>${esc(title)}</h2>${link || ""}</div>
        <div class="people">${list.map((p) => `
          <a class="person" href="#/person/${p.slug}">${avatar(p.name)}
            <div class="person-name">${esc(p.name)}</div>
            <div class="person-sub">${esc(sub(p))}</div></a>`).join("")}
        </div>
      </section>`;
  }
  function avatar(name, img) {
    if (img) return `<div class="avatar"><img src="${esc(img)}" alt="" loading="lazy"></div>`;
    const [, b] = warm(name);
    return `<div class="avatar" style="background:${b}">${esc(initials(name))}</div>`;
  }
  // No film counts anywhere on the site (Zino, Dec 13).
  function chipLink(label, href) {
    return `<a class="chip" href="${href}">${esc(label)}</a>`;
  }
  function personLink(name) {
    return `<a href="#/person/${slug(name)}">${esc(name)}</a>`;
  }

  /* ---------- Views ---------- */
  let heroTimer = null;

  // Newest on Bridge first: by the film's added date, then later entries in data.js first.
  function byAdded(list) {
    return list.map((f) => ({ f, i: films.indexOf(f) }))
      .sort((a, b) => (b.f.added || "").localeCompare(a.f.added || "") || b.i - a.i)
      .map((r) => r.f);
  }

  function viewHome() {
    const featured = films.filter((f) => f.featured).sort((a, b) => b.runtime - a.runtime);
    const heroList = featured.length ? featured : films.slice(0, 3);
    const newest = byAdded(films).slice(0, 12);

    const topPeople = [...people.values()]
      .filter((p) => p.acted.length)
      .sort((a, b) => b.acted.length - a.acted.length || a.name.localeCompare(b.name))
      .slice(0, 14);

    const genreRows = allGenres.filter(([, n]) => n >= 2).slice(0, 5)
      .map(([g]) => row(g, films.filter((f) => f.genres.includes(g)), `#/browse?genre=${encodeURIComponent(g)}`)).join("");

    app.innerHTML = `
      <section class="hero" id="hero" aria-roledescription="carousel"></section>

      ${continueRow()}
      ${row("Films you may like", mayLikeList())}
      ${DATA.collections.slice(0, 1).map(collectionRow).join("")}
      ${row("Just added", newest, "#/browse?sort=added")}

      <div class="wrap ad-home" id="ad-home" hidden></div>

      <section class="section wrap">
        <div class="section-head"><h2>Browse by genre</h2><a href="#/browse">All films</a></div>
        <div class="chips">${allGenres.map(([g]) => chipLink(g, `#/browse?genre=${encodeURIComponent(g)}`)).join("")}</div>
      </section>

      ${DATA.collections.slice(1).map(collectionRow).join("")}
      ${genreRows}

      ${peopleRow("Actors", topPeople, () => "Actor")}
      ${peopleRow("Directors and crew", crewPeople, (p) => rolesOf(p).filter((r) => r !== "Actor").join(", "),
        `<a href="#/browse?crew=all">Browse by crew</a>`)}

      <section class="section wrap">
        <div class="section-head"><h2>Filmmakers on Bridge</h2><a href="#/filmmakers">Join them</a></div>
        <div class="people">${DATA.creators.map((c) => `<a class="person" href="#/creator/${esc(c.id)}">${avatar(c.name, c.avatar)}
            <div class="person-name">${esc(c.name)}</div>
            <div class="person-sub">${esc(c.location || "Filmmaker")}</div></a>`).join("")}</div>
      </section>`;

    renderHero(heroList, 0);
    app.querySelectorAll("[data-forget]").forEach((b) => b.addEventListener("click", () => {
      removeFromHistory(b.dataset.forget);
      const wrap = b.closest(".card-wrap"), sec = document.getElementById("continue");
      wrap.remove();
      if (sec && !sec.querySelector(".card-wrap")) sec.remove();
    }));
    if (window.BridgeSite) window.BridgeSite.homeAd(document.getElementById("ad-home"));
  }

  function collectionRow(c) {
    return row(c.title, films.filter((f) => f.collections.includes(c.id)), `#/collection/${c.id}`);
  }

  function renderHero(list, i) {
    const el = document.getElementById("hero");
    if (!el || !list.length) return;
    const f = list[i % list.length];
    const bg = f.poster || (f.ytId ? `https://i.ytimg.com/vi/${f.ytId}/maxresdefault.jpg` : "");
    const [a, b] = warm(f.id);
    const glow = `radial-gradient(circle at 75% 35%, ${b} 0%, ${a} 45%, #0a0a0a 80%)`;
    el.innerHTML = `
      <div class="hero-bg" style="background-image:${bg ? `url('${bg}'), ` : ""}${glow}"></div>
      <div class="wrap" style="width:100%">
        <div class="hero-content">
          <span class="eyebrow">Featured on Bridge</span>
          <h1>${esc(f.title)}</h1>
          ${metaLine(f)}
          <p>${esc(f.synopsis)}</p>
          <div class="actions">
            <a class="btn btn-primary" href="#/film/${esc(f.id)}?play=1">${ICON.play} Watch now</a>
            <a class="btn btn-ghost" href="#/film/${esc(f.id)}">${ICON.info} Details</a>
          </div>
          ${list.length > 1 ? `<div class="hero-dots" aria-label="Featured films">
            ${list.map((x, j) => `<button class="hero-dot ${j === i % list.length ? "on" : ""}" data-hero="${j}" aria-current="${j === i % list.length}" aria-label="Show ${esc(x.title)}"></button>`).join("")}
          </div>` : ""}
        </div>
      </div>`;
    // YouTube has no large thumbnail for some videos and sends a small grey placeholder instead.
    // Check first, and fall back to the standard thumbnail so the hero never shows a grey box.
    if (!f.poster && f.ytId) {
      const probe = new Image();
      const useHq = () => {
        const bgEl = el.querySelector(".hero-bg");
        if (bgEl) bgEl.style.backgroundImage = `url('https://i.ytimg.com/vi/${f.ytId}/hqdefault.jpg'), ${glow}`;
      };
      probe.onload = () => { if (probe.naturalWidth <= 120) useHq(); };
      probe.onerror = useHq;
      probe.src = bg;
    }
    el.querySelectorAll("[data-hero]").forEach((btn) =>
      btn.addEventListener("click", () => { renderHero(list, +btn.dataset.hero); }));
    clearTimeout(heroTimer);
    if (list.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      heroTimer = setTimeout(() => renderHero(list, i + 1), 9000);
    }
  }

  function viewBrowse(params) {
    const state = {
      q: params.get("q") || "",
      genre: params.get("genre") || "",
      lang: params.get("lang") || "",
      length: params.get("length") || "",
      crew: params.get("crew") || "",
      sort: params.get("sort") || "featured",
    };
    if (state.crew === "all") state.crew = "";

    app.innerHTML = `
      <div class="wrap">
        <div class="page-head">
          <span class="eyebrow">Browse</span>
          <h1>${state.genre ? esc(state.genre) : "All films"}</h1>
          <p>Curated independent films from anywhere. Filter by genre, language, length or crew, or search by title, actor or filmmaker.</p>
        </div>
        <div class="filters">
          <div class="filter-row">
            <input class="field field-search" type="search" id="f-q" placeholder="Search titles, actors, directors, crew" value="${esc(state.q)}" aria-label="Search">
            <select class="field" id="f-crew" aria-label="Director or crew">
              <option value="">Any director or crew</option>
              ${crewPeople.map((p) => `<option value="${p.slug}" ${p.slug === state.crew ? "selected" : ""}>${esc(p.name)} (${esc(rolesOf(p).filter((r) => r !== "Actor").join(", "))})</option>`).join("")}
            </select>
            <select class="field" id="f-lang" aria-label="Language">
              <option value="">All languages</option>
              ${allLanguages.map(([l]) => `<option ${l === state.lang ? "selected" : ""}>${esc(l)}</option>`).join("")}
            </select>
            <select class="field" id="f-length" aria-label="Length">
              <option value="">Any length</option>
              <option value="feature" ${state.length === "feature" ? "selected" : ""}>Feature films</option>
              <option value="short" ${state.length === "short" ? "selected" : ""}>Short films</option>
            </select>
            <select class="field" id="f-sort" aria-label="Sort">
              <option value="featured" ${state.sort === "featured" ? "selected" : ""}>Bridge order</option>
              <option value="added" ${state.sort === "added" ? "selected" : ""}>Just added</option>
              <option value="newest" ${state.sort === "newest" ? "selected" : ""}>Newest</option>
              <option value="oldest" ${state.sort === "oldest" ? "selected" : ""}>Oldest</option>
              <option value="az" ${state.sort === "az" ? "selected" : ""}>A–Z</option>
            </select>
          </div>
          <div>
            <div class="filter-label">Genre</div>
            <div class="chips" id="f-genres">
              <button class="chip" data-genre="" aria-pressed="${!state.genre}">All</button>
              ${allGenres.map(([g]) => `<button class="chip" data-genre="${esc(g)}" aria-pressed="${g === state.genre}">${esc(g)}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="grid" id="results"></div>
      </div>`;

    const $ = (id) => document.getElementById(id);
    const update = () => {
      const list = filterFilms(state);
      $("results").innerHTML = list.length ? list.map((f) => card(f)).join("") :
        `<div class="empty" style="grid-column:1/-1"><h2>No films match</h2><p>Try a different search or clear a filter.</p></div>`;
      const crewP = state.crew && people.get(state.crew);
      app.querySelector(".page-head h1").textContent = state.genre || (crewP ? `Films with ${crewP.name}` : state.q ? `Results for “${state.q}”` : "All films");
      const qs = new URLSearchParams(Object.entries(state).filter(([k, v]) => v && !(k === "sort" && v === "featured")));
      history.replaceState(null, "", `#/browse${qs.toString() ? "?" + qs : ""}`);
      headerInput.value = state.q;
    };

    let t;
    $("f-q").addEventListener("input", (e) => { clearTimeout(t); t = setTimeout(() => { state.q = e.target.value.trim(); update(); }, 150); });
    $("f-lang").addEventListener("change", (e) => { state.lang = e.target.value; update(); });
    $("f-length").addEventListener("change", (e) => { state.length = e.target.value; update(); });
    $("f-crew").addEventListener("change", (e) => { state.crew = e.target.value; update(); });
    $("f-sort").addEventListener("change", (e) => { state.sort = e.target.value; update(); });
    $("f-genres").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-genre]");
      if (!btn) return;
      state.genre = btn.dataset.genre;
      $("f-genres").querySelectorAll("[data-genre]").forEach((b) => b.setAttribute("aria-pressed", b === btn));
      update();
    });
    update();
    setTitle(state.genre || "Browse");
  }

  function filterFilms({ q, genre, lang, length, crew, sort }) {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    let list = films.filter((f) => {
      if (genre && !f.genres.includes(genre)) return false;
      if (lang && !f.languages.includes(lang)) return false;
      if (length === "short" && !isShort(f)) return false;
      if (length === "feature" && isShort(f)) return false;
      if (crew && !crewNames(f).some((n) => slug(n) === crew)) return false;
      if (terms.length) {
        const c = creatorById.get(f.creator);
        const hay = norm([f.title, f.synopsis, c && c.name, ...crewNames(f), ...f.cast, ...f.genres, ...f.languages, f.year].join(" "));
        return terms.every((term) => hay.includes(term));
      }
      return true;
    });
    if (sort === "added") list = byAdded(list);
    if (sort === "newest") list = [...list].sort((a, b) => b.year - a.year);
    if (sort === "oldest") list = [...list].sort((a, b) => a.year - b.year);
    if (sort === "az") list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }

  function viewFilm(id, params) {
    const f = filmById.get(id);
    if (!f) return viewNotFound();
    const c = creatorById.get(f.creator);
    const creatorName = c ? c.name : "the filmmaker";

    const related = films
      .filter((x) => x.id !== f.id)
      .map((x) => ({ x, score: similarity(f, x) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12).map((r) => r.x);

    app.innerHTML = `
      <div class="wrap film-top">
        <div class="player" id="player">
          ${f.ytId ? `
            <button class="player-facade" id="play" aria-label="Play ${esc(f.title)}">
              ${thumb(f, "max")}
              <span class="big-play">${ICON.play}</span>
              <span class="player-note">Streams from ${esc(creatorName)}'s YouTube channel. Your view counts for them.</span>
            </button>` : `
            <div style="position:absolute;inset:0;opacity:.35">${genPoster(f)}</div>
            <div class="player-empty"><div><strong style="color:var(--text)">Coming soon to Bridge</strong><br>This film's video link hasn't been added yet.</div></div>`}
        </div>

        <div class="film-layout">
          <div class="film-main">
            <span class="eyebrow">${esc(f.genres.join(" · "))}</span>
            <h1>${esc(f.title)}</h1>
            ${metaLine(f)}
            <p class="synopsis">${esc(f.synopsis)}</p>
            <div class="chips">
              ${f.genres.map((g) => chipLink(g, `#/browse?genre=${encodeURIComponent(g)}`)).join("")}
              ${f.languages.map((l) => chipLink(l, `#/browse?lang=${encodeURIComponent(l)}`)).join("")}
              ${f.collections.map((cid) => collectionById.get(cid)).filter(Boolean).map((col) => chipLink(col.title, `#/collection/${col.id}`)).join("")}
            </div>
            <div class="share" aria-label="Share this film">
              <a class="btn btn-ghost btn-sm" id="share-wa" href="${esc(whatsappLink(f))}" target="_blank" rel="noopener">${ICON.whatsapp} Share on WhatsApp</a>
              <button class="btn btn-ghost btn-sm" id="share-copy" type="button">${ICON.link} <span>Copy link</span></button>
            </div>
            <dl class="credits">
              ${f.director ? `<dt>Director</dt><dd>${personLink(f.director)}</dd>` : ""}
              ${crewRoles(f).map(([role, names]) => `<dt>${esc(role)}</dt><dd>${names.map(personLink).join(", ")}</dd>`).join("")}
              ${f.cast.length ? `<dt>Starring</dt><dd>${f.cast.map(personLink).join(", ")}</dd>` : ""}
              ${c ? `<dt>From</dt><dd><a href="#/creator/${esc(c.id)}">${esc(c.name)}</a></dd>` : ""}
            </dl>
          </div>

          ${c ? `<aside class="creator-card">
            ${avatar(c.name, c.avatar)}
            <span class="eyebrow">Filmmaker</span>
            <h3>${esc(c.name)}</h3>
            <p>${esc(c.bio || "")}</p>
            <div class="actions">
              <a class="btn btn-primary btn-sm" href="#/creator/${esc(c.id)}">More from ${esc(c.name)}</a>
            </div>
            <div class="views-note">${ICON.info}<span>Bridge plays films straight from the creator's YouTube channel, so they keep every view.</span></div>
          </aside>` : ""}
        </div>
      </div>
      ${row("More like this", related)}`;

    document.getElementById("share-copy").addEventListener("click", (e) => copyFilmLink(f, e.currentTarget));
    const btn = document.getElementById("play");
    if (btn) {
      btn.addEventListener("click", () => startPlayer(f));
      if (params.get("play") === "1") startPlayer(f);
    }
    setTitle(f.title);
  }

  function crewRoles(f) {
    const m = new Map();
    f.crew.forEach((c) => { if (!m.has(c.role)) m.set(c.role, []); m.get(c.role).push(c.name); });
    return [...m.entries()];
  }
  function filmUrl(f) { return `${location.origin}${location.pathname}#/film/${f.id}`; }
  function whatsappLink(f) {
    return `https://wa.me/?text=${encodeURIComponent(`Watch ${f.title} on Bridge: ${filmUrl(f)}`)}`;
  }
  function copyFilmLink(f, btn) {
    const label = btn.querySelector("span");
    const done = (text) => { label.textContent = text; setTimeout(() => { label.textContent = "Copy link"; }, 2000); };
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      navigator.share({ title: `${f.title} on Bridge`, url: filmUrl(f) }).catch(() => {});
      return;
    }
    if (navigator.clipboard) navigator.clipboard.writeText(filmUrl(f)).then(() => done("Link copied"), () => done("Couldn't copy"));
    else done("Couldn't copy");
  }

  /* ---------- Player progress (for Continue watching) ----------
     Uses YouTube's IFrame Player API to read how far the viewer got. If the API can't load,
     the film still plays and is still listed under Continue watching, just without a resume point. */
  let ytApi = null, progressTimer = null;
  function loadYtApi() {
    if (ytApi) return ytApi;
    ytApi = new Promise((resolve) => {
      if (window.YT && window.YT.Player) return resolve(window.YT);
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); resolve(window.YT); };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.async = true;
      document.head.appendChild(s);
    });
    return ytApi;
  }
  function trackProgress(f, iframe) {
    clearInterval(progressTimer);
    loadYtApi().then((YT) => {
      if (!iframe.isConnected) return;
      const save = (player) => {
        try {
          const t = Math.floor(player.getCurrentTime() || 0), d = Math.floor(player.getDuration() || 0);
          if (d) updateHistory(f.id, { t, d, done: t > d - 60 });
        } catch (e) { /* player gone */ }
      };
      const player = new YT.Player(iframe, {
        events: {
          onStateChange: (ev) => {
            clearInterval(progressTimer);
            if (ev.data === YT.PlayerState.PLAYING) progressTimer = setInterval(() => iframe.isConnected ? save(player) : clearInterval(progressTimer), 10000);
            if (ev.data === YT.PlayerState.PAUSED) save(player);
            if (ev.data === YT.PlayerState.ENDED) updateHistory(f.id, { done: true });
          },
        },
      });
    });
  }

  function startPlayer(f) {
    const p = document.getElementById("player");
    // Go full screen first, while we still hold the click/tap: browsers only allow it from a user gesture.
    enterBigScreen(p);
    // Standard youtube.com embed (not -nocookie) so plays are attributed to the creator's channel.
    // referrerpolicy is required: YouTube refuses embeds that send no Referer.
    const prev = loadHistory()[f.id];
    const start = prev && !prev.done && prev.t > 30 ? prev.t - 5 : 0;
    updateHistory(f.id, { t: start, d: (prev && prev.d) || f.runtime * 60, done: false });
    p.innerHTML = `<iframe src="https://www.youtube.com/embed/${f.ytId}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}${start ? `&start=${start}` : ""}"
      title="${esc(f.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
      referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      <button class="player-close" type="button" aria-label="Exit full screen">${ICON.close}</button>`;
    p.querySelector(".player-close").addEventListener("click", exitBigScreen);
    trackProgress(f, p.querySelector("iframe"));
    if (window.BridgeSite) window.BridgeSite.event("play_film", { film_id: f.id, film_title: f.title, creator: f.creator });
  }

  /* ---------- Full screen on play ----------
     1. Real full screen on the player (computers, Android, iPad).
     2. On phones, also lock to landscape where the browser allows it (Android Chrome and most Android browsers).
     3. Where full screen isn't available or is refused (iPhone Safari), fill the window with the
        player instead ("theater" mode). iPhone users can still turn the phone or use YouTube's own
        full screen button inside the player. */
  function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function canFullscreen(el) {
    return !!((document.fullscreenEnabled || document.webkitFullscreenEnabled) &&
      (el.requestFullscreen || el.webkitRequestFullscreen));
  }
  function enterBigScreen(el) {
    if (!el) return;
    if (!canFullscreen(el)) return enterTheater(el);
    let req;
    try {
      req = el.requestFullscreen ? el.requestFullscreen({ navigationUI: "hide" }) : el.webkitRequestFullscreen();
    } catch (e) { return enterTheater(el); }
    Promise.resolve(req).then(lockLandscape, () => enterTheater(el));
  }
  function lockLandscape() {
    const o = screen.orientation;
    const phone = window.matchMedia("(pointer: coarse)").matches;
    if (phone && o && typeof o.lock === "function") o.lock("landscape").catch(() => {});
  }
  function enterTheater(el) {
    el.classList.add("is-theater");
    document.documentElement.classList.add("theater-open");
  }
  function exitTheater() {
    document.querySelectorAll(".player.is-theater").forEach((el) => el.classList.remove("is-theater"));
    document.documentElement.classList.remove("theater-open");
  }
  function exitBigScreen() {
    exitTheater();
    if (fsElement()) {
      const done = document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen();
      Promise.resolve(done).catch(() => {});
    }
  }
  function onFullscreenChange() {
    if (!fsElement() && screen.orientation && screen.orientation.unlock) {
      try { screen.orientation.unlock(); } catch (e) { /* not locked */ }
    }
  }
  document.addEventListener("fullscreenchange", onFullscreenChange);
  document.addEventListener("webkitfullscreenchange", onFullscreenChange);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") exitTheater(); });

  function viewPerson(s) {
    const p = people.get(s);
    if (!p) return viewNotFound();
    const roles = rolesOf(p);
    const crewRows = [...new Set(p.crew.map((c) => c.role))]
      .map((r) => row(`${({ Writer: "Written by", Producer: "Produced by", Cinematographer: "Shot by" })[r] || r + ":"} ${p.name}`, p.crew.filter((c) => c.role === r).map((c) => c.film))).join("");
    app.innerHTML = `
      <div class="wrap">
        <div class="profile">${avatar(p.name)}
          <div><span class="eyebrow">${esc(roles.join(" · "))}</span><h1>${esc(p.name)}</h1></div>
        </div>
      </div>
      ${row("Directed by " + p.name, p.directed)}
      ${crewRows}
      ${row("Starring " + p.name, p.acted)}`;
    setTitle(p.name);
  }

  function viewCreator(id) {
    const c = creatorById.get(id);
    if (!c) return viewNotFound();
    const list = films.filter((f) => f.creator === id);
    app.innerHTML = `
      <div class="wrap">
        <div class="profile">${avatar(c.name, c.avatar)}
          <div><span class="eyebrow">Filmmaker${c.location ? " · " + esc(c.location) : ""}</span><h1>${esc(c.name)}</h1>
          <p>${esc(c.bio || "")}</p>
          </div>
        </div>
        <section class="section">
          <div class="section-head"><h2>Films</h2></div>
          <div class="grid">${list.map((f) => card(f)).join("")}</div>
        </section>
      </div>`;
    setTitle(c.name);
  }

  function viewCollection(id) {
    const col = collectionById.get(id);
    if (!col) return viewNotFound();
    const list = films.filter((f) => f.collections.includes(id));
    app.innerHTML = `
      <div class="wrap">
        <div class="page-head"><span class="eyebrow">Collection</span><h1>${esc(col.title)}</h1><p>${esc(col.description || "")}</p></div>
        <section class="section"><div class="grid">${list.map((f) => card(f)).join("")}</div></section>
      </div>`;
    setTitle(col.title);
  }

  const CONTACT = (window.BRIDGE_CONFIG && window.BRIDGE_CONFIG.contactEmail) || "zobiuwo@gmail.com";
  function mailto(subject) { return `mailto:${CONTACT}?subject=${encodeURIComponent(subject)}`; }

  function viewFilmmakers() {
    const faq = [
      ["Do I give up any rights to my film?",
        "No. Bridge takes no rights, no ownership and no exclusivity. Your film stays on your YouTube channel, and you can show it anywhere else you like."],
      ["Who gets the views and the money?",
        "You do. Bridge plays your film with YouTube's own player, so every play counts as a view on your channel. Any ads YouTube shows in your video are paid to you through YouTube, as usual. Bridge takes no fee and no cut."],
      ["Does Bridge copy or re-upload my film?",
        "No. Bridge never downloads, copies or re-uploads anything. If you delete the video or make it private on YouTube, it stops playing on Bridge too."],
      ["Will Bridge put ads on my film?",
        "Never inside or over your video. Bridge may show its own small ads or sponsors on its own pages, such as the home page, to keep the site free. Those ads are Bridge's, and they don't touch your YouTube earnings."],
      ["Can I take my film down?",
        "Yes, any time and for any reason. Email us and we take it off the same day."],
      ["Will Bridge ever pay filmmakers?",
        "That's the plan as Bridge grows. If Bridge ever hosts films itself or shares income with filmmakers, we will put the terms in a written agreement first. Nothing changes for your film unless you sign it."],
      ["How do I get my film on Bridge?",
        "Email us your YouTube link, a one-line synopsis (logline), your main cast and your main crew (writer, producer, cinematographer). Check that embedding is turned on for the video (YouTube Studio, then the video's Details, Show more, Allow embedding)."],
    ];
    app.innerHTML = `
      <div class="wrap">
        <div class="page-head">
          <span class="eyebrow">For filmmakers</span>
          <h1>Your film. Your channel. A bigger audience.</h1>
          <p>Bridge is a free, curated home for independent films from anywhere. We don't host or re-upload your work: your film plays from your own YouTube channel, so every view, like and subscriber stays yours.</p>
        </div>
        <div class="pitch">
          <div class="pitch-item"><div class="num">01</div><h3>You keep your rights</h3><p>Bridge takes no rights and no exclusivity. Your film is still yours, on your channel.</p></div>
          <div class="pitch-item"><div class="num">02</div><h3>You keep the views and earnings</h3><p>Plays on Bridge count on your YouTube video, and YouTube's ad money in your video stays with you.</p></div>
          <div class="pitch-item"><div class="num">03</div><h3>Get discovered</h3><p>Every film is tagged by genre, language and cast, and your studio gets its own page on Bridge.</p></div>
          <div class="pitch-item"><div class="num">04</div><h3>Leave any time</h3><p>Nothing is exclusive. Ask and we remove your film the same day.</p></div>
        </div>

        <section class="section faq">
          <div class="section-head"><h2>Questions filmmakers ask</h2></div>
          ${faq.map(([q, a]) => `<details class="faq-item"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}
        </section>

        <div class="cta-band" id="contact">
          <div><h2>Get in touch</h2><p>Send your YouTube link to get listed, ask for a film to come down, or ask us anything. We read every email at ${esc(CONTACT)}.</p></div>
          <div class="actions">
            <a class="btn" href="${mailto("Bridge: submit my film")}">Submit your film</a>
            <a class="btn btn-dark-ghost" href="${mailto("Bridge: take down my film")}">Take a film down</a>
            <a class="btn btn-dark-ghost" href="${mailto("Bridge: question")}">Ask a question</a>
          </div>
        </div>
      </div>`;
    setTitle("For Filmmakers");
  }

  function viewNotFound() {
    app.innerHTML = `<div class="wrap empty"><h2>We couldn't find that</h2><p>It may have moved or been removed.</p>
      <p><a class="btn btn-primary" href="#/">Back to Bridge</a></p></div>`;
    setTitle("Not found");
  }

  /* ---------- Accounts (optional; watching never needs one) ---------- */
  const ACC = window.BridgeAccount || { enabled: false };

  // Sign-up first: the first time a visitor opens Bridge's home page, they see Create account,
  // with an always-visible "Continue without signing in". Turn it off with signupFirst: false
  // in js/config.js; nothing else depends on it. Film links never show it.
  const SKIP_KEY = "bridge.skipSignup";
  function signupFirstOn() {
    let skipped = false;
    try { skipped = localStorage.getItem(SKIP_KEY) === "1"; } catch (e) { /* private mode */ }
    return !!(window.BRIDGE_CONFIG && window.BRIDGE_CONFIG.signupFirst) && ACC.enabled && !skipped;
  }
  function skipSignup() {
    try { localStorage.setItem(SKIP_KEY, "1"); } catch (e) { /* private mode: they just see it again next visit */ }
  }

  function authForm(mode, gate) {
    if (ACC.enabled && !ACC.checked) { app.innerHTML = '<div class="wrap empty"><p>Loading…</p></div>'; return; }
    if (ACC.user) { if (gate) viewHome(); else location.replace("#/account"); return; }
    const signup = mode === "signup";
    app.innerHTML = `
      <div class="wrap auth">
        <form class="auth-card" id="auth-form" novalidate>
          <span class="eyebrow">${signup ? "Create account" : "Log in"}</span>
          <h1>${signup ? "Join Bridge" : "Welcome back"}</h1>
          <p class="muted">${signup
            ? "An account saves your Continue watching list so it follows you to any device. You never need one to watch."
            : "Log in to pick up your films on any device."}</p>
          <label>Email<input type="email" name="email" autocomplete="email" required></label>
          <label>Password<input type="password" name="password" minlength="8" autocomplete="${signup ? "new-password" : "current-password"}" required></label>
          ${signup ? '<p class="hint">At least 8 characters.</p><label>Confirm password<input type="password" name="confirm" minlength="8" autocomplete="new-password" required></label>' : ""}
          <p class="auth-msg" id="auth-msg" role="status" aria-live="polite"></p>
          <button class="btn btn-primary" type="submit">${signup ? "Create account" : "Log in"}</button>
          <div class="auth-skip">
            <a class="btn btn-ghost" href="#/" id="skip-signup">Continue without signing in</a>
            <p class="hint">Every film is free to watch without an account.</p>
          </div>
          <p class="auth-switch">${signup
            ? 'Already have an account? <a href="#/login">Log in</a>'
            : 'New to Bridge? <a href="#/signup">Create an account</a>'}</p>
        </form>
      </div>
`;
    setTitle(signup ? "Create account" : "Log in");
    const form = document.getElementById("auth-form"), msg = document.getElementById("auth-msg");
    // Show / hide button (eye) on every password box.
    const EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
    const EYE_OFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6A17.4 17.4 0 0 0 2 12s3.6 7 10 7a9.8 9.8 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    form.querySelectorAll('input[type="password"]').forEach((input) => {
      const wrap = document.createElement("span");
      wrap.className = "pw-wrap";
      input.replaceWith(wrap);
      wrap.appendChild(input);
      const eye = document.createElement("button");
      eye.type = "button"; eye.className = "pw-eye"; eye.innerHTML = EYE;
      eye.setAttribute("aria-label", "Show password");
      eye.addEventListener("click", () => {
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        eye.innerHTML = show ? EYE_OFF : EYE;
        eye.setAttribute("aria-label", show ? "Hide password" : "Show password");
      });
      wrap.appendChild(eye);
    });
    document.getElementById("skip-signup").addEventListener("click", (e) => {
      skipSignup();
      if (gate) { e.preventDefault(); route(); }
    });
    if (!ACC.enabled) { msg.textContent = "Accounts aren't switched on yet."; form.querySelector("button[type=submit]").disabled = true; return; }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = form.email.value.trim(), password = form.password.value, btn = form.querySelector("button[type=submit]");
      msg.className = "auth-msg";
      if (!/^\S+@\S+\.\S+$/.test(email)) { msg.textContent = "Enter a valid email address."; return; }
      if (password.length < 8) { msg.textContent = signup ? "Use a password of at least 8 characters." : "Enter your password."; return; }
      if (signup && password !== form.confirm.value) { msg.textContent = "The two passwords don't match."; return; }
      btn.disabled = true; msg.textContent = signup ? "Creating your account…" : "Logging in…";
      try {
        if (signup) {
          const r = await ACC.signUp(email, password);
          if (r.needsConfirm) {
            form.innerHTML = `<span class="eyebrow">Almost there</span><h1>Check your email</h1>
              <p class="muted">We sent a link to ${esc(email)}. Open it to confirm your account, then log in.</p>
              <a class="btn btn-primary" href="#/login">Go to log in</a>`;
            return;
          }
        } else {
          await ACC.logIn(email, password);
        }
        if (gate) route(); else location.hash = "#/account";
      } catch (err) {
        msg.className = "auth-msg error"; msg.textContent = err.message; btn.disabled = false;
      }
    });
  }

  function viewAccount() {
    if (ACC.enabled && !ACC.checked) { app.innerHTML = '<div class="wrap empty"><p>Loading your account…</p></div>'; setTitle("Your account"); return; }
    if (!ACC.enabled || !ACC.user) { location.replace("#/login"); return; }
    app.innerHTML = `
      <div class="wrap auth">
        <div class="auth-card">
          <span class="eyebrow">Your account</span>
          <h1>You're logged in</h1>
          <p class="muted">Signed in as <strong>${esc(ACC.user.email)}</strong>. Your Continue watching list is saved to this account.</p>
          <div class="actions">
            <a class="btn btn-primary" href="#/">Browse films</a>
            <button class="btn btn-ghost" type="button" id="logout">Log out</button>
          </div>
        </div>
      </div>`;
    setTitle("Your account");
    document.getElementById("logout").addEventListener("click", async (e) => {
      e.target.disabled = true;
      try { await ACC.logOut(); } catch (err) { /* already signed out */ }
      location.hash = "#/";
    });
  }

  const accountLink = document.getElementById("account-link");
  function updateAccountLink() {
    if (!accountLink) return;
    accountLink.hidden = !ACC.enabled;
    accountLink.textContent = ACC.user ? "Account" : "Log in";
    accountLink.href = ACC.user ? "#/account" : "#/login";
  }
  if (ACC.enabled) {
    ACC.onChange(() => {
      updateAccountLink();
      const key = (location.hash.replace(/^#\/?/, "").split(/[/?]/)[0]) || "";
      if (["login", "signup", "account", ""].includes(key)) route();
    });
    window.addEventListener("bridge:history", () => { if (!location.hash || location.hash === "#/") route(); });
    ACC.start();
  }
  updateAccountLink();

  /* ---------- Router ---------- */
  function setTitle(t) { document.title = t ? `${t} — Bridge` : "Bridge — Independent films, curated"; }

  function route() {
    clearTimeout(heroTimer);
    exitBigScreen(); // leaving a film page closes its full screen player
    const raw = location.hash.replace(/^#/, "") || "/";
    const [path, query = ""] = raw.split("?");
    const params = new URLSearchParams(query);
    const parts = path.split("/").filter(Boolean).map(decodeURIComponent);

    document.querySelectorAll("[data-nav]").forEach((a) => {
      const key = parts[0] || "home";
      a.classList.toggle("active", a.dataset.nav === key || (key === "contact" && a.dataset.nav === "filmmakers"));
    });

    switch (parts[0]) {
      case undefined:
        if (signupFirstOn() && !ACC.user) { authForm("signup", true); break; }
        viewHome(); setTitle(""); break;
      case "browse": viewBrowse(params); break;
      case "film": viewFilm(parts[1], params); break;
      case "person": viewPerson(parts[1]); break;
      case "creator": viewCreator(parts[1]); break;
      case "collection": viewCollection(parts[1]); break;
      case "filmmakers": viewFilmmakers(); break;
      case "contact": viewFilmmakers(); break;
      case "privacy": location.replace("privacy.html"); return;
      case "terms": location.replace("terms.html"); return;
      case "login": authForm("login"); break;
      case "signup": authForm("signup"); break;
      case "account": viewAccount(); break;
      default: viewNotFound();
    }
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
    if (parts[0] === "contact") document.getElementById("contact").scrollIntoView();
    if (window.BridgeSite) window.BridgeSite.pageView();
  }

  /* ---------- Global wiring ---------- */
  const headerForm = document.getElementById("header-search");
  const headerInput = headerForm.querySelector("input");
  headerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = headerInput.value.trim();
    location.hash = `#/browse${q ? "?q=" + encodeURIComponent(q) : ""}`;
  });

  // Thumbnail fallbacks: maxres -> hq -> generated poster.
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.classList.contains("thumb")) return;
    if (img.dataset.fallback) {
      img.src = img.dataset.fallback;
      img.dataset.fallback = "";
    } else {
      const f = filmById.get(img.dataset.gen);
      if (f) img.outerHTML = genPoster(f);
    }
  }, true);

  document.addEventListener("load", (e) => {
    const img = e.target;
    if (img instanceof HTMLImageElement && img.classList.contains("thumb") && img.dataset.fallback && img.naturalWidth <= 120) {
      img.src = img.dataset.fallback;
      img.dataset.fallback = "";
    }
  }, true);

  document.getElementById("year").textContent = new Date().getFullYear();
  window.addEventListener("hashchange", route);
  route();
})();
