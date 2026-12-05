/* =========================================================
   SPIEL-ENGINE: Navigation, HUD, Glossar, Punkte, Karten
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const KEY = "papagei_prophet_v1";
  const TOTAL_LEVELS = 10;

  /* ---------- Toki & Zweifel als SVG ---------- */
  const TOKI_SVG = `<svg viewBox="0 0 120 124" aria-hidden="true">
    <line x1="60" y1="20" x2="60" y2="8" stroke="#151515" stroke-width="4"/>
    <circle cx="60" cy="8" r="6.5" fill="#ffd23f" stroke="#151515" stroke-width="3"/>
    <rect x="12" y="20" width="96" height="86" rx="24" fill="#3b5bff" stroke="#151515" stroke-width="5"/>
    <rect x="24" y="34" width="72" height="44" rx="15" fill="#fff" stroke="#151515" stroke-width="4"/>
    <circle class="eye" cx="44" cy="56" r="7.5" fill="#151515"/>
    <circle class="eye" cx="76" cy="56" r="7.5" fill="#151515"/>
    <circle cx="46.5" cy="53" r="2.2" fill="#fff"/><circle cx="78.5" cy="53" r="2.2" fill="#fff"/>
    <path d="M47 88 Q60 97 73 88" stroke="#151515" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <circle cx="28" cy="88" r="5" fill="#ff4f9a" opacity=".8"/><circle cx="92" cy="88" r="5" fill="#ff4f9a" opacity=".8"/>
    <rect x="34" y="106" width="52" height="16" rx="6" fill="#151515"/>
    <text x="60" y="118" text-anchor="middle" font-family="Consolas,monospace" font-size="11" font-weight="700" fill="#7dffb5">#4821</text>
  </svg>`;
  const ZWEIFEL_SVG = `<svg viewBox="0 0 120 124" aria-hidden="true">
    <path d="M30 42 C30 12 92 8 92 42 C92 62 66 62 64 80 L64 88 L50 88 L50 76 C52 56 76 56 76 42 C76 28 46 28 46 44 Z" fill="#ff4f9a" stroke="#151515" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="57" cy="106" r="11" fill="#ff4f9a" stroke="#151515" stroke-width="5"/>
    <circle class="eye" cx="50" cy="34" r="5" fill="#151515"/><circle class="eye" cx="68" cy="31" r="5" fill="#151515"/>
    <path d="M44 22 L56 26 M74 20 L64 24" stroke="#151515" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`;

  /* ---------- Zustand ---------- */
  const state = { xp: 0, done: {}, cards: {}, terms: {}, ach: {}, sound: false, name: "" };
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "null");
      if (s) Object.assign(state, s);
    } catch (e) { /* Speicher nicht verfügbar – egal */ }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  /* ---------- Ton (WebAudio, ganz leise Bleeps) ---------- */
  let actx = null;
  function sfx(type) {
    if (!state.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const seq = {
        click: [[660, .05]], good: [[523, .08], [784, .12]], bad: [[220, .15], [180, .18]],
        win: [[523, .08], [659, .08], [784, .08], [1046, .2]], xp: [[880, .06]], flip: [[400, .05], [600, .05]]
      }[type] || [[440, .05]];
      let t = actx.currentTime;
      seq.forEach(([f, d]) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = "square"; o.frequency.value = f;
        g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
        o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d + .02);
        t += d;
      });
    } catch (e) {}
  }

  /* ---------- Toasts, Punkte, Erfolge ---------- */
  function toast(html, cls = "", ms = 3200) {
    const el = document.createElement("div");
    el.className = "toast " + cls;
    el.innerHTML = html;
    $("#toasts").appendChild(el);
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 400); }, ms);
  }
  function addXP(n, why) {
    state.xp += n; save(); updateHUD();
    toast(`+${n} 🧠 ${why ? "· " + why : ""}`, "xp", 1800);
    sfx("xp");
  }
  function achieve(id, title, text) {
    if (state.ach[id]) return;
    state.ach[id] = 1; save();
    toast(`<b>🏆 ${title}</b>${text}`, "ach", 4200);
    sfx("win");
  }
  function confetti(n = 70) {
    const cols = ["#ff4f9a", "#3b5bff", "#ffd23f", "#19c37d", "#9b5cff", "#ff7a1a"];
    for (let i = 0; i < n; i++) {
      const c = document.createElement("div");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = cols[i % cols.length];
      c.style.animationDuration = 1.8 + Math.random() * 2 + "s";
      c.style.animationDelay = Math.random() * .6 + "s";
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 4800);
    }
  }

  /* ---------- HUD ---------- */
  function updateHUD() {
    $("#xp").textContent = "🧠 " + state.xp;
    const total = Object.keys(DATA.glossary).length;
    $("#glossCount").textContent = Object.keys(state.terms).length + "/" + total;
    $("#deckCount").textContent = Object.keys(state.cards).length + "/10";
    $("#btnSound").textContent = state.sound ? "🔊" : "🔇";
    $("#playerName").textContent = state.name ? state.name.slice(0, 14) : "Spielstand";
    $$("#progress .pd").forEach(d => {
      const n = +d.dataset.n;
      d.classList.toggle("done", !!state.done[n]);
      d.classList.toggle("cur", cur.level === n);
    });
    $$(".t").forEach(t => t.classList.toggle("found", !!state.terms[t.dataset.t]));
  }
  function buildHUD() {
    const p = $("#progress");
    for (let i = 1; i <= 11; i++) {
      const d = document.createElement("div");
      d.className = "pd"; d.dataset.n = i;
      d.textContent = i === 11 ? "🏁" : i;
      d.title = i === 11 ? "Finale" : "Level " + i + ": " + DATA.levels[i - 1].title;
      d.onclick = () => openLevel(i);
      p.appendChild(d);
    }
  }

  /* ---------- Karte ---------- */
  function buildMap() {
    const g = $("#mapgrid");
    g.innerHTML = "";
    DATA.levels.forEach(l => {
      const t = document.createElement("div");
      t.className = "maptile";
      t.innerHTML = `${state.done[l.id] ? '<span class="badge">✔ geschafft</span>' : ""}
        <span class="n">LEVEL ${l.id}</span><span class="e">${l.e}</span><h3>${l.title}</h3><p>${l.text}</p>`;
      t.onclick = () => openLevel(l.id);
      g.appendChild(t);
    });
    const f = document.createElement("div");
    f.className = "maptile finale";
    f.innerHTML = `<span class="n">FINALE</span><span class="e">🏁</span><h3>Thesen, Profil & Plot-Twist</h3><p>Dein Zweifel-Deck, das Thesen-Barometer und eine Enthüllung.</p>`;
    f.onclick = () => openLevel(11);
    g.appendChild(f);
  }

  /* ---------- Screens & Slides ---------- */
  const cur = { level: 0, slide: 0, slides: [] };

  function showScreen(id) {
    $$(".screen").forEach(s => s.classList.remove("active"));
    const el = typeof id === "string" ? $("#" + id) : id;
    el.classList.add("active");
    // Gemütliche Runde: große Schrift, ruhiges Layout (siehe gemuetlich.js)
    const cozy = el.id === "gemuetlich";
    document.body.classList.toggle("cozy", cozy);
    if (window.Cozy) Cozy.onToggle(cozy);
    window.scrollTo(0, 0);
  }
  function go(where) {
    cur.level = 0;
    $("#slidenav").classList.remove("show");
    if (where === "map") buildMap();
    showScreen(where);
    updateHUD();
  }

  function openLevel(n, slide = 0) {
    const sec = $(`.level[data-level="${n}"]`);
    if (!sec) return;
    cur.level = n;
    cur.slides = $$(".slide", sec);
    showScreen(sec);
    $("#slidenav").classList.add("show");
    // Punkte-Leiste
    const dots = $("#dots");
    dots.innerHTML = "";
    cur.slides.forEach((s, i) => {
      const d = document.createElement("i");
      d.title = "Folie " + (i + 1);
      d.onclick = () => showSlide(i);
      dots.appendChild(d);
    });
    showSlide(slide, false);
    updateHUD();
  }

  function showSlide(i, back) {
    if (i < 0 || i >= cur.slides.length) return;
    cur.slides.forEach(s => s.classList.remove("active", "back"));
    const s = cur.slides[i];
    if (back) s.classList.add("back");
    // Neustart der Animation
    void s.offsetWidth;
    s.classList.add("active");
    cur.slide = i;
    $$("#dots i").forEach((d, k) => { d.classList.toggle("on", k === i); if (k < i) d.classList.add("seen"); });
    window.scrollTo({ top: 0, behavior: "smooth" });
    // Widgets bei Bedarf initialisieren
    $$("[data-widget]", s).forEach(w => {
      if (!w.dataset.ready && window.Widgets && Widgets[w.dataset.widget]) {
        w.dataset.ready = "1";
        try { Widgets[w.dataset.widget](w); } catch (e) { console.error(w.dataset.widget, e); }
      }
      if (window.Widgets && Widgets["on_" + w.dataset.widget]) Widgets["on_" + w.dataset.widget](w);
    });
    if (s.dataset.card && !s.dataset.ready) { s.dataset.ready = "1"; buildCardSlide(s); }
    // Weiter-Knopf beschriften
    const last = i === cur.slides.length - 1;
    const nb = $("#nextBtn");
    if (last) nb.textContent = cur.level >= 11 ? "Zur Karte 🗺️" : (cur.level === 10 ? "Zum Finale 🏁" : `Level ${cur.level + 1} →`);
    else nb.textContent = "Weiter →";
    $("#prevBtn").textContent = i === 0 ? "← Karte" : "← Zurück";
    if (cur.level === "kk") {
      nb.textContent = last ? "Fertig 🏠" : "Weiter →";
      $("#prevBtn").textContent = i === 0 ? "← Startseite" : "← Zurück";
    }
    if (window.Widgets && Widgets.onSlide) Widgets.onSlide(cur.level, i, s);
    sfx("click");
  }

  function next() {
    if (!cur.level) return;
    if (cur.slide < cur.slides.length - 1) return showSlide(cur.slide + 1);
    if (cur.level === "kk") return go("start");
    completeLevel(cur.level);
    if (cur.level < 11) openLevel(cur.level + 1);
    else go("map");
  }
  function prev() {
    if (!cur.level) return;
    if (cur.slide > 0) return showSlide(cur.slide - 1, true);
    go(cur.level === "kk" ? "start" : "map");
  }
  function completeLevel(n) {
    if (n > TOTAL_LEVELS || state.done[n]) return;
    state.done[n] = 1; save();
    addXP(50, "Level " + n + " geschafft");
    confetti(40);
    const nd = Object.keys(state.done).length;
    if (nd === 1 || nd === 4 || nd === 8) setTimeout(() => toast(`<b>💾 Tipp</b>Unter 👤 ${state.name ? "" : "legst du einen Spielernamen an und "}holst du dir deinen Spielstand-Link, um auf einem anderen Gerät weiterzuspielen.`, "", 6000), 1500);
    if (Object.keys(state.done).length === TOTAL_LEVELS) achieve("all", "Alle 10 Level!", "Du hast die ganze Reise gemacht. Toki ist stolz. (Glaubt Toki.)");
  }

  /* ---------- Zweifel-Karten ---------- */
  function cardHTML(n, locked) {
    const c = DATA.cards[n];
    if (locked) return `<div class="zcard locked"><div class="in"><div class="face front"><div class="q">?</div><div class="nm">Karte #${n} · noch gesperrt</div></div></div></div>`;
    return `<div class="zcard" data-n="${n}"><div class="in">
      <div class="face front"><div class="q">?</div><div class="nm">ZWEIFEL-KARTE #${n}</div><div style="font-size:.8rem;margin-top:.4rem">${DATA.levels[n - 1].e} ${DATA.levels[n - 1].title}</div></div>
      <div class="face back"><div class="num">ZWEIFEL-KARTE #${n} · ${DATA.levels[n - 1].title}</div><div class="ques">${c.q}</div><div class="imp">💡 ${c.i}</div></div>
    </div></div>`;
  }
  function buildCardSlide(s) {
    const n = +s.dataset.card;
    const has = !!state.cards[n];
    s.innerHTML = `
      <div class="grid2" style="align-items:center">
        <div>
          <span class="tag pink">Level ${n} · Abschluss</span>
          <h2>Zweifel-Karte #${n} freigeschaltet!</h2>
          <div class="toki zweifel"><div class="bubble"><b class="who">DER ZWEIFEL</b>Bevor du weitermachst: Dreh meine Karte um und denk 30 Sekunden darüber nach. Oder 30 Minuten. Mit anderen geht's besser.</div></div>
          <div class="btn-row" style="margin-top:1rem">
            <button class="btn pink collect" ${has ? "disabled" : ""}>${has ? "✔ Im Deck" : "🃏 Ins Deck legen (+20 🧠)"}</button>
            <button class="btn white" data-go="map">🗺️ Karte</button>
            <button class="btn green nextlvl">${n === 10 ? "Zum Finale 🏁" : "Level " + (n + 1) + " →"}</button>
          </div>
        </div>
        <div>${cardHTML(n, false)}</div>
      </div>`;
    decorate(s);
    const card = $(".zcard", s);
    setTimeout(() => { card.classList.add("flip"); sfx("flip"); }, 900);
    $(".collect", s).onclick = (e) => {
      if (state.cards[n]) return;
      state.cards[n] = 1; save(); updateHUD();
      e.target.textContent = "✔ Im Deck"; e.target.disabled = true;
      addXP(20, "Zweifel-Karte");
      completeLevel(n);
      if (Object.keys(state.cards).length === 10) achieve("deck", "Volles Deck!", "Alle 10 Zweifel-Karten gesammelt. Zeit für eine Diskussion.");
    };
    $(".nextlvl", s).onclick = () => next();
  }
  function renderDeck(target) {
    target.innerHTML = "";
    for (let n = 1; n <= 10; n++) target.insertAdjacentHTML("beforeend", cardHTML(n, !state.cards[n]));
  }
  function printCards() {
    const pa = $("#printarea");
    pa.innerHTML = "";
    for (let n = 1; n <= 10; n++) {
      const c = DATA.cards[n];
      pa.insertAdjacentHTML("beforeend", `<div class="pcard"><div class="pn">ZWEIFEL-KARTE #${n} · ${DATA.levels[n - 1].title}</div><div class="pq">${c.q}</div><div class="pi">💡 ${c.i}</div></div>`);
    }
    window.print();
  }

  /* ---------- Glossar ---------- */
  const pop = () => $("#pop");
  function showTerm(el) {
    const k = el.dataset.t, g = DATA.glossary[k];
    if (!g) return;
    const isNew = !state.terms[k];
    state.terms[k] = 1; save();
    const p = pop();
    p.innerHTML = `<button class="close" aria-label="schließen">✕</button><h4>${g.n}</h4><div>${g.d}</div><div class="human">🧠 <b>Und beim Menschen?</b> ${g.m}</div>`;
    p.classList.add("show");
    const r = el.getBoundingClientRect();
    const w = Math.min(380, window.innerWidth - 30);
    let left = r.left + window.scrollX;
    if (left + w > window.scrollX + window.innerWidth - 15) left = window.scrollX + window.innerWidth - w - 15;
    p.style.left = Math.max(10, left) + "px";
    p.style.top = (r.bottom + window.scrollY + 8) + "px";
    // Falls unten kein Platz: oberhalb
    const ph = p.offsetHeight;
    if (r.bottom + ph + 20 > window.innerHeight && r.top > ph + 80) p.style.top = (r.top + window.scrollY - ph - 8) + "px";
    $(".close", p).onclick = () => p.classList.remove("show");
    if (isNew) {
      addXP(5, "Begriff: " + g.n.split(" (")[0]);
      const cnt = Object.keys(state.terms).length;
      if (cnt === 10) achieve("t10", "Wortschatz-Sammler:in", "10 Begriffe entdeckt.");
      if (cnt === 25) achieve("t25", "Fachjargon-Profi", "25 Begriffe! Du könntest jetzt auf LinkedIn KI-Posts schreiben. (Bitte nicht.)");
      if (cnt === Object.keys(DATA.glossary).length) achieve("tall", "Lebendes Lexikon", "Alle Begriffe entdeckt!");
    }
    updateHUD();
  }
  function renderGlossary(filter = "") {
    const l = $("#glosslist");
    const f = filter.trim().toLowerCase();
    l.innerHTML = "";
    Object.entries(DATA.glossary)
      .sort((a, b) => a[1].n.localeCompare(b[1].n, "de"))
      .filter(([k, g]) => !f || (g.n + " " + g.d).toLowerCase().includes(f))
      .forEach(([k, g]) => {
        const found = !!state.terms[k];
        l.insertAdjacentHTML("beforeend", `<div class="gitem ${found ? "found" : ""}"><h4><span>${g.n}</span><span>${found ? "✔" : "·"}</span></h4><div>${g.d}</div><div class="h">🧠 ${g.m}</div></div>`);
      });
  }

  /* ---------- Overlays ---------- */
  function openOverlay(id) { $("#" + id).classList.add("show"); }
  function closeOverlays() { $$(".overlay").forEach(o => o.classList.remove("show")); }

  /* ---------- Avatare einsetzen ---------- */
  function decorate(root = document) {
    $$(".toki", root).forEach(t => {
      if ($(".av", t)) return;
      const av = document.createElement("div");
      av.className = "av";
      av.innerHTML = t.classList.contains("zweifel") ? ZWEIFEL_SVG : TOKI_SVG;
      t.prepend(av);
    });
  }

  /* ---------- Events ---------- */
  function bind() {
    document.addEventListener("click", (e) => {
      const t = e.target.closest(".t");
      if (t) { e.stopPropagation(); showTerm(t); return; }
      if (!e.target.closest("#pop")) pop().classList.remove("show");
      const g = e.target.closest("[data-go]");
      if (g) { closeOverlays(); go(g.dataset.go); return; }
      const lv = e.target.closest("[data-level]:not(.level)");
      if (lv && lv.tagName === "BUTTON") { openLevel(+lv.dataset.level); return; }
      const zc = e.target.closest(".zcard:not(.locked)");
      if (zc) { zc.classList.toggle("flip"); sfx("flip"); }
      if (e.target.matches("[data-close]") || e.target.classList.contains("overlay")) closeOverlays();
    });
    $("#nextBtn").onclick = next;
    $("#prevBtn").onclick = prev;
    $("#btnGloss").onclick = () => { renderGlossary($("#gsearch").value); openOverlay("glossOverlay"); };
    $("#gsearch").oninput = (e) => renderGlossary(e.target.value);
    $("#btnDeck").onclick = () => { renderDeck($("#deckgrid")); openOverlay("deckOverlay"); };
    $("#btnSound").onclick = () => { state.sound = !state.sound; save(); updateHUD(); sfx("good"); };
    $("#btnReset").onclick = () => {
      if (!confirmReset()) return;
      Object.assign(state, { xp: 0, done: {}, cards: {}, terms: {}, ach: {}, theses: {}, debate: null });
      save(); location.reload();
    };
    $("#btnPrint").onclick = printCards;
    $("#btnConfetti").onclick = () => { confetti(150); sfx("win"); achieve("end", "Ende gut, Zweifel gut", "Du hast die ganze Reise geschafft. Jetzt: weiterdenken, weitersagen."); };
    document.addEventListener("keydown", (e) => {
      if (e.target.matches("input, textarea, select")) return;
      if (e.key === "Escape") { closeOverlays(); pop().classList.remove("show"); }
      if (!cur.level || $(".overlay.show")) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    });
  }
  // Ein eigener Bestätigungsschritt ohne Browser-Dialog
  let resetArmed = false;
  function confirmReset() {
    const b = $("#btnReset");
    if (resetArmed) return true;
    resetArmed = true;
    b.textContent = "⚠️ Wirklich alles löschen? Nochmal klicken!";
    setTimeout(() => { resetArmed = false; b.textContent = "↺ Fortschritt zurücksetzen"; }, 4000);
    return false;
  }


  /* =========================================================
     SPIELSTAND-LINK (kein Server: der Spielstand steckt im Link)
     ========================================================= */
  const TERM_KEYS = () => Object.keys(DATA.glossary);
  const mask = (obj, max) => { let m = 0; for (let i = 1; i <= max; i++) if (obj[i]) m |= (1 << (i - 1)); return m; };
  const unmask = (m, max) => { const o = {}; for (let i = 1; i <= max; i++) if (m & (1 << (i - 1))) o[i] = 1; return o; };
  function b64urlEncode(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = ""; bytes.forEach(b => bin += String.fromCharCode(b));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function b64urlDecode(code) {
    let b = code.replace(/-/g, "+").replace(/_/g, "/");
    while (b.length % 4) b += "=";
    const bin = atob(b);
    return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
  }
  function encodeState() {
    const tk = TERM_KEYS();
    let bits = tk.map(k => state.terms[k] ? "1" : "0").join("");
    while (bits.length % 4) bits += "0";
    let hex = ""; for (let i = 0; i < bits.length; i += 4) hex += parseInt(bits.slice(i, i + 4), 2).toString(16);
    const o = { v: 1, n: state.name || "", x: state.xp, d: mask(state.done, 11), c: mask(state.cards, 10), t: hex, a: Object.keys(state.ach).join(".") };
    if (state.theses && Object.keys(state.theses).length) o.h = DATA.theses.map((_, i) => state.theses[i] ?? 50);
    if (state.debate != null) o.b = state.debate;
    return b64urlEncode(JSON.stringify(o));
  }
  function decodeState(code) {
    try {
      const o = JSON.parse(b64urlDecode(code.trim()));
      if (!o || o.v !== 1) return null;
      const tk = TERM_KEYS(), terms = {};
      const bits = (o.t || "").split("").map(h => parseInt(h, 16).toString(2).padStart(4, "0")).join("");
      tk.forEach((k, i) => { if (bits[i] === "1") terms[k] = 1; });
      const ach = {}; (o.a || "").split(".").filter(Boolean).forEach(a => ach[a] = 1);
      const theses = {}; if (Array.isArray(o.h)) o.h.forEach((v, i) => theses[i] = +v);
      return { name: String(o.n || "").slice(0, 24), xp: Math.max(0, +o.x || 0), done: unmask(+o.d || 0, 11), cards: unmask(+o.c || 0, 10), terms, ach, theses, debate: o.b != null ? +o.b : null };
    } catch (e) { return null; }
  }
  function extractCode(txt) {
    txt = (txt || "").trim();
    const m = txt.match(/save=([A-Za-z0-9_-]+)/);
    return m ? m[1] : txt.replace(/[^A-Za-z0-9_-]/g, "");
  }
  function saveLink() { return location.href.split("#")[0] + "#save=" + encodeState(); }
  const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function statsLine(o) {
    return `Level geschafft: <b>${Object.keys(o.done).filter(n => n <= 10).length}/10</b> · Zweifel-Karten: <b>${Object.keys(o.cards).length}/10</b> · Begriffe: <b>${Object.keys(o.terms).length}/${TERM_KEYS().length}</b> · 🧠 <b>${o.xp}</b>`;
  }
  function refreshSavePanel() {
    $("#pname").value = state.name || "";
    $("#pstats").innerHTML = statsLine(state);
    $("#linkOut").value = saveLink();
    $("#codeMsg").textContent = "";
  }
  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; }
    catch (e) {
      const i = $("#linkOut"); i.value = t; i.focus(); i.select();
      try { return document.execCommand("copy"); } catch (e2) { return false; }
    }
  }
  function applyImport(o, replace) {
    if (replace) {
      Object.assign(state, { xp: o.xp, done: o.done, cards: o.cards, terms: o.terms, ach: o.ach, theses: o.theses, debate: o.debate, name: o.name });
    } else {
      state.xp = Math.max(state.xp, o.xp);
      ["done", "cards", "terms", "ach"].forEach(k => Object.assign(state[k], o[k]));
      if (Object.keys(o.theses).length) state.theses = o.theses;
      if (o.debate != null) state.debate = o.debate;
      if (o.name) state.name = o.name;
    }
    save();
    // Bereits aufgebaute Widgets mit altem Stand neu aufbauen lassen
    $$("[data-widget='theses'],[data-widget='debate']").forEach(w => { delete w.dataset.ready; w.innerHTML = ""; });
    $$("[data-card]").forEach(c => { delete c.dataset.ready; });
    updateHUD();
    toast(`<b>💾 Willkommen zurück${state.name ? ", " + esc(state.name) : ""}!</b>Dein Spielstand wurde geladen.`, "ach", 4500);
    sfx("win");
    go("map");
  }
  function offerImport(code) {
    const o = decodeState(code);
    if (!o) { toast("<b>😕 Hm.</b>Dieser Spielstand-Code ist kaputt oder unvollständig.", "", 4500); return false; }
    const hasLocal = state.xp > 0 || Object.keys(state.done).length > 0;
    const otherPerson = hasLocal && state.name && o.name && state.name.toLowerCase() !== o.name.toLowerCase();
    $("#impTitle").textContent = o.name ? `Spielstand von „${o.name}“ gefunden!` : "Spielstand gefunden!";
    $("#impText").innerHTML = statsLine(o) + "<br><br>" + (otherPerson
      ? `⚠️ Auf diesem Gerät spielt gerade <b>${esc(state.name)}</b>. Dieser Spielstand wird <b>ersetzt</b>. Sichere vorher den Link von ${esc(state.name)} über 👤!`
      : hasLocal ? "Dein Fortschritt auf diesem Gerät wird mit dem Spielstand <b>zusammengeführt</b>. Es geht nichts verloren." : "Weiterspielen, wo du aufgehört hast?");
    $("#impYes").onclick = () => { closeOverlays(); applyImport(o, otherPerson); };
    $("#impNo").onclick = () => closeOverlays();
    closeOverlays();
    openOverlay("importOverlay");
    return true;
  }
  let newArmed = false;
  function bindSave() {
    const open = () => { refreshSavePanel(); closeOverlays(); openOverlay("saveOverlay"); };
    $("#btnPlayer").onclick = open;
    $("#btnLoadStart").onclick = () => { open(); setTimeout(() => $("#codeIn").focus(), 100); };
    $("#pnameSave").onclick = () => {
      state.name = $("#pname").value.trim().slice(0, 24); save(); updateHUD(); refreshSavePanel();
      toast(state.name ? `<b>👋 Hallo ${esc(state.name)}!</b>Name gespeichert. Jetzt noch den Link sichern.` : "Name entfernt.", "", 3000);
      if (state.name) achieve("named", "Ich bin wer", "Du hast einen Spielernamen. Toki hat keinen. Nur eine Nummer.");
      refreshSavePanel();
    };
    $("#pname").onkeydown = (e) => { if (e.key === "Enter") $("#pnameSave").click(); };
    $("#linkCopy").onclick = async () => {
      const ok = await copyText(saveLink());
      toast(ok ? "<b>🔗 Kopiert!</b>Schick dir den Link selbst, z. B. per WhatsApp oder Mail." : "<b>Kopieren ging nicht.</b>Markiere den Link im Feld und kopiere ihn von Hand.", "", 4000);
    };
    $("#linkShare").onclick = async () => {
      const url = saveLink();
      if (navigator.share) {
        try { await navigator.share({ title: "Papagei oder Prophet? – mein Spielstand", text: `Mein Spielstand${state.name ? " (" + state.name + ")" : ""} – einfach öffnen und weiterspielen:`, url }); } catch (e) {}
      } else { const ok = await copyText(url); toast(ok ? "<b>🔗 Kopiert!</b>Teilen geht in diesem Browser nicht direkt – der Link ist in der Zwischenablage." : "Markiere den Link im Feld und kopiere ihn von Hand.", "", 4000); }
    };
    $("#codeLoad").onclick = () => {
      const code = extractCode($("#codeIn").value);
      if (!code) { $("#codeMsg").textContent = "Bitte erst einen Link oder Code einfügen."; return; }
      if (!offerImport(code)) $("#codeMsg").textContent = "😕 Dieser Code funktioniert nicht. Ist er vollständig kopiert?";
      else $("#codeIn").value = "";
    };
    $("#newPlayer").onclick = (e) => {
      if (!newArmed) { newArmed = true; e.target.textContent = "⚠️ Link gesichert? Dann nochmal klicken!"; setTimeout(() => { newArmed = false; e.target.textContent = "🆕 Neue:n Spieler:in starten"; }, 5000); return; }
      Object.assign(state, { xp: 0, done: {}, cards: {}, terms: {}, ach: {}, theses: {}, debate: null, name: "" });
      save(); location.href = location.href.split("#")[0];
    };
  }

  /* ---------- Öffentliche Schnittstelle ---------- */
  window.App = { state, save, addXP, achieve, toast, confetti, sfx, decorate, renderDeck, openLevel, go, next, updateHUD, $, $$, TOKI_SVG };

  /* ---------- Start ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    load();
    buildHUD();
    decorate();
    bind();
    // Quellenliste
    const sl = $("#sourcelist");
    DATA.sources.forEach(([s, n]) => sl.insertAdjacentHTML("beforeend", `<li>${s} <span class="muted">– ${n}</span></li>`));
    updateHUD();
    bindSave();
    // Spielstand-Link wie #save=...
    const sv = location.hash.match(/save=([A-Za-z0-9_-]+)/);
    if (sv) {
      history.replaceState(null, "", location.href.split("#")[0]);
      offerImport(sv[1]);
    }
    window.addEventListener("hashchange", () => {
      const h = location.hash.match(/save=([A-Za-z0-9_-]+)/);
      if (h) { history.replaceState(null, "", location.href.split("#")[0]); offerImport(h[1]); }
    });
    // Direkt-Links wie #level-5
    const m = location.hash.match(/level-(\d+)/);
    if (m) openLevel(+m[1]);
  });
})();
