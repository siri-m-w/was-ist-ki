/* =========================================================
   WIDGETS: alle interaktiven Elemente der Level
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = (n, d = 0) => n.toLocaleString("de-DE", { maximumFractionDigits: d, minimumFractionDigits: d });
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const toki = (txt, who = "TOKI", cls = "") => `<div class="toki ${cls}"><div class="bubble"><b class="who">${who}</b>${txt}</div></div>`;
  const decorate = (el) => App.decorate(el);

  const W = {};

  /* ======================================================
     LEVEL 1 – Mensch oder Maschine
     ====================================================== */
  W.turing = function (el) {
    const ans = {};
    const list = h(`<div class="turing-list"></div>`);
    DATA.turing.forEach((txt, i) => {
      const c = h(`<div class="tcard"><div class="txt">${txt}</div><div class="btn-row">
        <button class="btn white small" data-a="m">🧑 Mensch</button>
        <button class="btn white small" data-a="k">🤖 KI</button></div></div>`);
      $$("button", c).forEach(b => b.onclick = () => {
        $$("button", c).forEach(x => x.classList.remove("sel"));
        b.classList.add("sel"); ans[i] = b.dataset.a; App.sfx("click");
        if (Object.keys(ans).length === DATA.turing.length) go.disabled = false;
      });
      list.appendChild(c);
    });
    const go = h(`<button class="btn pink big" disabled>🔍 Auflösung!</button>`);
    const res = h(`<div style="margin-top:1.5rem"></div>`);
    el.append(list, h(`<div style="margin-top:1.2rem"></div>`), res);
    el.children[1].appendChild(go);
    go.onclick = () => {
      const ki = Object.values(ans).filter(a => a === "k").length;
      const msg = ki === 5 ? "Du hast alle fünf für KI gehalten. Misstrauisch – und korrekt."
        : ki >= 3 ? `Du hast ${ki} von 5 als KI erkannt. Die anderen ${5 - ki} haben dich getäuscht.`
        : `Du hast nur ${ki} von 5 als KI erkannt. Die anderen ${5 - ki} haben dich überzeugt, ein Mensch zu sein.`;
      res.innerHTML = `<div class="box yellow">
        <span class="stamp">ALLE 5 = KI</span>
        <p class="reveal-big" style="margin-top:1rem">Jeder einzelne Text wurde von einer KI geschrieben.</p>
        <p>Genauer: von dem Sprachmodell, das diese ganze Website gebaut hat. Auch der genervte Bahn-Text mit Augenroll-Emoji. Auch die Kindheitserinnerung, die es nie gab. Auch Omas Kartoffelsalat. (Es gibt keine Oma.)</p>
        <p><b>Und die Heidelberger Vollmond-Studie von 2018?</b> Gibt es nicht. Ausgedacht. Klang aber seriös, oder? Merk dir das für Level 8.</p>
        <p><b>${msg}</b></p></div>
        ${toki("Siehst du? Ich kann auch Montag-Laune. Ich hatte nie einen Montag. 😌")}`;
      decorate(res);
      go.disabled = true;
      App.addXP(15, "Turing-Test überlebt");
      if (ki === 5) App.achieve("paranoid", "Paranoid, aber korrekt", "Du hast allen Texten misstraut. Gesunde Haltung im Jahr 2026.");
      if (ki === 0) App.achieve("trusting", "Gutgläubig", "Du hieltest alles für menschlich. Toki mag dich.");
    };
  };

  /* ======================================================
     LEVEL 2 – Matroschka
     ====================================================== */
  W.matroschka = function (el) {
    const wrap = h(`<div class="matro-wrap"><div class="matro"></div><div class="matro-info box"><h3>👈 Klick auf einen Ring</h3><p>Beginne außen bei „Künstliche Intelligenz“.</p></div></div>`);
    const m = $(".matro", wrap), info = $(".matro-info", wrap);
    const sizes = [100, 80, 60, 41, 23];
    const seen = new Set();
    DATA.layers.forEach((L, i) => {
      const s = sizes[i];
      const r = h(`<div class="ring" style="width:${s}%;height:${s}%;left:${(100 - s) / 2}%;top:${100 - s}%;background:${L.c};z-index:${i + 1};${i === 4 ? "align-items:center;padding-top:0;color:#fff" : ""}"><span>${L.name}</span></div>`);
      r.onclick = (e) => {
        e.stopPropagation();
        $$(".ring", m).forEach(x => x.classList.remove("on"));
        r.classList.add("on");
        info.innerHTML = `<span class="year">${L.year}</span><h3>${L.name}</h3><p>${L.text}</p><p><b>Beispiele:</b> ${L.ex}</p>
          ${i < 4 ? `<p class="muted">→ Klick auf den nächsten Ring nach innen.</p>` : `<p class="muted">→ Und jetzt: Was ist mit Agenten?</p>`}
          <div class="anbau"></div>`;
        if (i === 4) addAnbau();
        seen.add(i); App.sfx("click");
        if (seen.size === 5) { App.addXP(10, "Matroschka geöffnet"); seen.add("x"); }
      };
      m.appendChild(r);
    });
    function addAnbau() {
      const a = $(".anbau", info);
      const b1 = h(`<button class="btn white small">🦾 + Agent</button>`);
      const b2 = h(`<button class="btn white small">🕸️ + Agentic System</button>`);
      b1.onclick = () => { info.innerHTML = `<span class="year">Boom ab 2024/25</span><h3>🦾 KI-Agent</h3><p>Kein neuer Ring, sondern ein <b>Anbau</b>: Man nimmt meist ein LLM als „Gehirn“ und gibt ihm <b>Werkzeuge</b> (Websuche, E-Mail, Code ausführen) und eine <b>Schleife</b>: planen → handeln → Ergebnis anschauen → weiter planen.</p><p>Ein Chatbot <i>redet</i> über das Buchen eines Flugs. Ein Agent <i>bucht</i> ihn. Mehr dazu in Level 9.</p>`; App.sfx("good"); };
      b2.onclick = () => { info.innerHTML = `<span class="year">das neueste Buzzword</span><h3>🕸️ Agentic System</h3><p>Mehrere Agenten, die zusammenarbeiten – wie ein Team: einer plant, einer recherchiert, einer schreibt, einer prüft. Oft mit wenig menschlicher Kontrolle dazwischen.</p><p>Klingt nach Firma. Ist aber: viele Kopien von Wort-Vorhersagern, die sich gegenseitig Texte schicken.</p>`; App.sfx("good"); };
      a.append(b1, b2);
    }
    el.appendChild(wrap);
  };

  /* ======================================================
     LEVEL 2 – Sortierspiel
     ====================================================== */
  W.sort = function (el) {
    let sel = null;
    const pool = h(`<div class="sort-items"></div>`);
    const bks = h(`<div class="buckets"></div>`);
    const fb = h(`<div class="feedback"></div>`);
    const items = shuffle(DATA.sortItems.map((it, i) => ({ ...it, i })));
    items.forEach(it => {
      const c = h(`<div class="chip" draggable="true" data-i="${it.i}">${it.t}</div>`);
      c.onclick = (e) => { e.stopPropagation(); select(c); };
      c.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/plain", it.i); select(c); });
      pool.appendChild(c);
    });
    function select(c) { $$(".chip", el).forEach(x => x.classList.remove("sel")); sel = c; c.classList.add("sel"); c.classList.remove("ok", "bad"); App.sfx("click"); }
    function drop(target) {
      if (!sel) return;
      target.appendChild(sel); sel.classList.remove("sel"); sel = null; App.sfx("click");
    }
    DATA.buckets.forEach(b => {
      const d = h(`<div class="bucket" data-k="${b.k}"><h4>${b.n}</h4><div class="d">${b.d}</div></div>`);
      d.onclick = () => drop(d);
      d.addEventListener("dragover", (e) => { e.preventDefault(); d.classList.add("over"); });
      d.addEventListener("dragleave", () => d.classList.remove("over"));
      d.addEventListener("drop", (e) => { e.preventDefault(); d.classList.remove("over"); drop(d); });
      bks.appendChild(d);
    });
    pool.onclick = () => drop(pool);
    pool.addEventListener("dragover", (e) => e.preventDefault());
    pool.addEventListener("drop", (e) => { e.preventDefault(); drop(pool); });
    const check = h(`<button class="btn pink">✅ Prüfen</button>`);
    let rewarded = false;
    check.onclick = () => {
      let ok = 0, placed = 0;
      fb.innerHTML = "";
      $$(".bucket .chip", bks).forEach(c => {
        placed++;
        const it = DATA.sortItems[+c.dataset.i];
        const right = c.parentElement.dataset.k === it.k;
        c.classList.toggle("ok", right); c.classList.toggle("bad", !right);
        if (right) ok++;
        fb.insertAdjacentHTML("beforeend", `<div class="fbline">${right ? "✅" : "❌"} <b>${it.t}</b> → ${DATA.buckets.find(b => b.k === it.k).n}. ${it.why}</div>`);
      });
      if (!placed) { fb.innerHTML = "<p>Leg erst ein paar Kärtchen in die Kisten. 🙂</p>"; return; }
      fb.insertAdjacentHTML("afterbegin", `<div class="box ${ok === DATA.sortItems.length ? "green" : "yellow"}" style="margin-bottom:1rem"><b>${ok} von ${placed} richtig${placed < DATA.sortItems.length ? ` (${DATA.sortItems.length - placed} noch nicht einsortiert)` : ""}.</b> Die Grenzen sind übrigens fließend – genau darüber streiten sich auch Fachleute.</div>`);
      App.sfx(ok === placed ? "good" : "bad");
      if (!rewarded && placed === DATA.sortItems.length) { rewarded = true; App.addXP(ok * 2, "Sortiert"); }
      if (ok === DATA.sortItems.length) App.achieve("sorter", "Ordnungsamt", "Alle 10 richtig einsortiert!");
    };
    el.append(pool, bks, h(`<div style="margin-top:1rem"></div>`), fb);
    el.children[2].appendChild(check);
  };

  /* ======================================================
     LEVEL 3 – Tokenizer
     ====================================================== */
  const VOCAB = new Set(DATA.vocab.filter(Boolean).map(v => v.toLowerCase()));
  function tokenize(text) {
    const parts = text.match(/\s+|[A-Za-zÄÖÜäöüß]+|\d|[^\sA-Za-zÄÖÜäöüß\d]/g) || [];
    const out = []; let sp = false;
    for (const p of parts) {
      if (/^\s+$/.test(p)) { if (p.length > 1) out.push(p.slice(0, -1)); sp = true; continue; }
      if (/^[A-Za-zÄÖÜäöüß]+$/.test(p)) {
        let w = p, first = true;
        while (w.length) {
          let found = null;
          for (let L = Math.min(14, w.length); L > 0; L--) { const sub = w.slice(0, L); if (VOCAB.has(sub.toLowerCase())) { found = sub; break; } }
          if (!found) found = w.slice(0, Math.min(2, w.length));
          out.push((first && sp ? " " : "") + found);
          first = false; w = w.slice(found.length);
        }
        sp = false;
      } else { out.push((sp ? " " : "") + p); sp = false; }
    }
    return out;
  }
  function tokId(t) {
    if (t.trim().toLowerCase() === "toki") return 4821;
    let x = 2166136261;
    for (const ch of t) { x ^= ch.codePointAt(0); x = Math.imul(x, 16777619) >>> 0; }
    return x % 100000;
  }
  const TCOLS = ["#ffd23f", "#b8f2e6", "#ffd1e5", "#d9e0ff", "#c9f5e2", "#e7dbff", "#ffe0c2"];
  function tokChips(tokens) {
    return tokens.map((t, i) => `<span class="tk" style="background:${TCOLS[i % TCOLS.length]};animation-delay:${Math.min(i, 40) * 25}ms">${t.replace(/ /g, "␣")}</span>`).join("");
  }
  W.tokenizer = function (el) {
    el.innerHTML = `<input class="tok-in" type="text" value="Hallo Toki, wie geht es dir heute?" aria-label="Text zum Zerlegen">
      <div class="btn-row" style="margin-top:.7rem">
        <span class="muted" style="font-size:.85rem">Probier:</span>
        <button class="btn white small" data-p="Erdbeere">Erdbeere</button>
        <button class="btn white small" data-p="Donaudampfschifffahrtsgesellschaftskapitän">Donaudampfschiff…</button>
        <button class="btn white small" data-p="hello world how are you">Englisch</button>
        <button class="btn white small" data-p="Künstliche Intelligenz lernt Sprache">KI-Satz</button>
        <button class="btn white small" data-p="Schnabeltierkloakenforschung">Schnabeltier…</button>
      </div>
      <div class="counters"><div class="counter"><small>Zeichen</small><span class="c1">0</span></div><div class="counter"><small>Wörter</small><span class="c2">0</span></div><div class="counter" style="background:var(--yellow)"><small>Tokens</small><span class="c3">0</span></div></div>
      <div class="tok-out"></div>
      <p style="margin:.3rem 0 .3rem;font-weight:700">Was das Modell tatsächlich „sieht“:</p>
      <div class="tok-ids"></div>`;
    const inp = $(".tok-in", el);
    let typed = 0;
    const run = () => {
      const t = inp.value;
      const toks = tokenize(t);
      $(".tok-out", el).innerHTML = tokChips(toks);
      $(".tok-ids", el).textContent = "[" + toks.map(tokId).join(", ") + "]";
      $(".c1", el).textContent = t.length;
      $(".c2", el).textContent = (t.trim().match(/\S+/g) || []).length;
      $(".c3", el).textContent = toks.length;
    };
    inp.oninput = () => { run(); if (++typed === 15) App.addXP(5, "Tokenizer-Tüftler:in"); };
    $$("[data-p]", el).forEach(b => b.onclick = () => { inp.value = b.dataset.p; run(); App.sfx("click"); if (b.dataset.p.startsWith("Donau")) App.achieve("donau", "Kapitän:in", "Ein Wort, ganz viele Tokens. Deutsch ist teuer."); });
    run();
  };

  W.strawberry = function (el) {
    el.innerHTML = `<div class="grid2"><div>
      <div class="box yellow"><p style="font-family:var(--font-head);font-size:1.4rem;margin:0">Wie oft kommt der Buchstabe „r“ im Wort „Erdbeere“ vor?</p></div>
      <div class="btn-row" style="margin:1rem 0">${[1, 2, 3, 4].map(n => `<button class="btn white big" data-n="${n}">${n}</button>`).join("")}</div>
      <div class="sres"></div></div>
      <div class="sexp"></div></div>`;
    $$("[data-n]", el).forEach(b => b.onclick = () => {
      const ok = b.dataset.n === "2";
      $(".sres", el).innerHTML = ok ? `<div class="box green"><b>Richtig: 2!</b> E-<u>r</u>-d-b-e-e-<u>r</u>-e. Leicht, oder? Du siehst ja die Buchstaben.</div>` : `<div class="box pink shake"><b>Hmm, nein: 2.</b> E-<u>r</u>-d-b-e-e-<u>r</u>-e. Siehst du? Ganz schön tückisch, wenn man nicht genau hinschaut.</div>`;
      App.sfx(ok ? "good" : "bad");
      const t1 = tokenize("Erdbeere"), t2 = tokenize("strawberry");
      $(".sexp", el).innerHTML = `<p><b>Das Modell sieht aber keine Buchstaben:</b></p>
        <div class="tok-out">${tokChips(t1)}</div><div class="tok-ids">[${t1.map(tokId).join(", ")}]</div>
        <p style="margin-top:1rem">Für das Modell ist „Erdbeere“ nur <b>${t1.length} Zahlen</b>. Wie viele „r“ in <span class="mono">${tokId(t1[0])}</span> stecken, kann es nicht <i>sehen</i> – es muss es irgendwann beim Training „gelernt“ haben.</p>
        <p>Jahrelang antworteten berühmte Chatbots auf die englische Frage, wie viele „r“ in <b>strawberry</b> sind, mit „2“ (richtig: 3). Das Wort war für sie: <span class="tok-out" style="display:inline-flex">${tokChips(t2)}</span></p>
        <p class="muted" style="font-size:.9rem">Neuere Modelle schaffen es meist, weil sie gelernt haben, Wörter erst Buchstabe für Buchstabe aufzuschreiben – also zu „denken“, bevor sie antworten.</p>
        ${toki("Ich kann dir ein Sonett über Erdbeeren schreiben. Aber frag mich nicht, wie man sie buchstabiert. 🍓")}`;
      decorate(el);
      if (!el.dataset.xp) { el.dataset.xp = 1; App.addXP(10, "Erdbeer-Rätsel"); }
    });
  };

  /* ======================================================
     LEVEL 4 – Embeddings
     ====================================================== */
  const EW = DATA.embWords;
  const ex = (x) => 34 + (x + 4.6) / 14 * 540;
  const ey = (y) => 412 - (y + 4.6) / 9.4 * 384;
  function embSVG(withLegend = true) {
    let s = `<svg class="emb-svg" viewBox="0 0 610 430" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#151515"/></marker>
      <marker id="arrg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#19c37d"/></marker></defs>
      <g class="grid">`;
    for (let i = 0; i <= 14; i++) s += `<line x1="${34 + i * 540 / 14}" y1="20" x2="${34 + i * 540 / 14}" y2="412" stroke="#eee"/>`;
    for (let i = 0; i <= 9; i++) s += `<line x1="34" y1="${28 + i * 384 / 9.4}" x2="574" y2="${28 + i * 384 / 9.4}" stroke="#eee"/>`;
    s += `</g><g class="lines"></g><g class="words">`;
    EW.forEach((w, i) => {
      s += `<g class="w" data-i="${i}"><circle cx="${ex(w.x)}" cy="${ey(w.y)}" r="7" fill="${DATA.embColors[w.g]}"/><text x="${ex(w.x) + 10}" y="${ey(w.y) + 4}">${w.w}</text></g>`;
    });
    s += `</g>`;
    if (withLegend) s += `<g font-size="11" font-family="Segoe UI,sans-serif" font-weight="700">
      <circle cx="44" cy="22" r="5" fill="#ffd23f" stroke="#151515"/><text x="53" y="26">Menschen</text>
      <circle cx="125" cy="22" r="5" fill="#19c37d" stroke="#151515"/><text x="134" y="26">Orte</text>
      <circle cx="180" cy="22" r="5" fill="#ff4f9a" stroke="#151515"/><text x="189" y="26">Tiere</text>
      <circle cx="232" cy="22" r="5" fill="#9b5cff" stroke="#151515"/><text x="241" y="26">Essen</text></g>`;
    return s + `</svg>`;
  }
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  W.embmap = function (el) {
    el.innerHTML = embSVG() + `<div class="nb box" style="margin-top:1rem;min-height:3.5rem">👆 Klick auf ein Wort.</div>`;
    const svg = $("svg", el), lines = $(".lines", svg);
    let clicks = 0;
    $$(".w", svg).forEach(g => g.addEventListener("click", () => {
      const i = +g.dataset.i, w = EW[i];
      const nn = EW.map((o, k) => ({ o, k, d: dist(w, o) })).filter(o => o.k !== i).sort((a, b) => a.d - b.d).slice(0, 3);
      $$(".w", svg).forEach(x => { x.classList.add("dim"); x.classList.remove("hl"); });
      g.classList.remove("dim"); g.classList.add("hl");
      lines.innerHTML = "";
      nn.forEach(n => {
        $(`.w[data-i="${n.k}"]`, svg).classList.remove("dim");
        lines.insertAdjacentHTML("beforeend", `<line x1="${ex(w.x)}" y1="${ey(w.y)}" x2="${ex(n.o.x)}" y2="${ey(n.o.y)}" stroke="#151515" stroke-width="2.5" stroke-dasharray="5 4"/>`);
      });
      $(".nb", el).innerHTML = `<b>${w.w}</b> wohnt in der Nähe von: ${nn.map(n => `<b>${n.o.w}</b> <span class="muted">(${fmt(n.d, 1)})</span>`).join(", ")}`;
      App.sfx("click");
      if (++clicks === 6) App.addXP(10, "Kartograf:in");
    }));
  };

  W.embcalc = function (el) {
    const opts = EW.map((w, i) => `<option value="${i}">${w.w}</option>`).join("");
    el.innerHTML = `<div class="grid2"><div>${embSVG(false)}</div><div>
      <div class="calc"><select class="sa">${opts}</select> − <select class="sb">${opts}</select> + <select class="sc">${opts}</select> = <span class="res">?</span></div>
      <div class="btn-row" style="margin:1rem 0">
        <button class="btn white small" data-p="König,Mann,Frau">König − Mann + Frau</button>
        <button class="btn white small" data-p="Welpe,Hund,Katze">Welpe − Hund + Katze</button>
        <button class="btn white small" data-p="Paris,Frankreich,Deutschland">Paris − Frankreich + Deutschland</button>
        <button class="btn white small" data-p="Rom,Italien,Frankreich">Rom − Italien + Frankreich</button>
        <button class="btn white small" data-p="Prinzessin,Frau,Mann">Prinzessin − Frau + Mann</button>
      </div>
      <div class="cexp box" style="font-size:.95rem"></div>
      </div></div>`;
    const svg = $("svg", el), lines = $(".lines", svg);
    const [sa, sb, sc] = [".sa", ".sb", ".sc"].map(s => $(s, el));
    const idx = (n) => EW.findIndex(w => w.w === n);
    const set = (a, b, c) => { sa.value = idx(a); sb.value = idx(b); sc.value = idx(c); calc(); };
    let n = 0;
    function calc() {
      const A = EW[+sa.value], B = EW[+sb.value], C = EW[+sc.value];
      const R = { x: A.x - B.x + C.x, y: A.y - B.y + C.y };
      const best = EW.map((o, k) => ({ o, d: dist(o, R) })).filter(o => ![A, B, C].includes(o.o)).sort((a, b) => a.d - b.d)[0];
      $(".res", el).textContent = best.o.w;
      $$(".w", svg).forEach(g => { const w = EW[+g.dataset.i]; g.classList.toggle("dim", ![A, B, C, best.o].includes(w)); g.classList.toggle("hl", w === best.o); });
      lines.innerHTML = `<line x1="${ex(B.x)}" y1="${ey(B.y)}" x2="${ex(A.x)}" y2="${ey(A.y)}" stroke="#151515" stroke-width="3" marker-end="url(#arr)"/>
        <line x1="${ex(C.x)}" y1="${ey(C.y)}" x2="${ex(R.x)}" y2="${ey(R.y)}" stroke="#19c37d" stroke-width="4" marker-end="url(#arrg)" stroke-dasharray="7 4"/>
        <circle cx="${ex(R.x)}" cy="${ey(R.y)}" r="14" fill="none" stroke="#19c37d" stroke-width="3"/>`;
      const exact = best.d < .05;
      $(".cexp", el).innerHTML = `Der schwarze Pfeil ist der Weg von <b>${B.w}</b> nach <b>${A.w}</b>. Den gleichen Pfeil setzen wir bei <b>${C.w}</b> an (grün). Er landet ${exact ? "genau" : "am nächsten"} bei <b>${best.o.w}</b>${exact ? "." : ` <span class="muted">(Abstand ${fmt(best.d, 1)} – nicht perfekt, also eher Unsinn)</span>.`}
        <br><br>${exact ? "🤯 Niemand hat dem Modell „weiblich“, „Hauptstadt“ oder „Tierbaby“ erklärt. Diese Richtungen entstehen von selbst aus den Mustern in Texten." : "Nicht jede Rechnung ergibt Sinn – genau wie bei echten Modellen."}`;
      if (++n === 5) App.addXP(10, "Wort-Mathematiker:in");
    }
    [sa, sb, sc].forEach(s => s.onchange = calc);
    $$("[data-p]", el).forEach(b => b.onclick = () => { set(...b.dataset.p.split(",")); App.sfx("click"); });
    set("König", "Mann", "Frau");
  };

  W.bias = function (el) {
    el.innerHTML = `<div class="bias-track"><div class="axis"></div><div class="end" style="left:1%">er</div><div class="end" style="right:1%">sie</div></div>
      <div style="display:grid;grid-template-columns:auto 1fr auto;gap:1rem;align-items:center;margin-top:1.2rem;font-weight:700">
        <span>📰 Texte, wie sie im Netz stehen</span><input type="range" min="0" max="100" value="0" class="bs"><span>🧽 nachträglich „entzerrt“</span></div>
      <div class="bexp box" style="margin-top:1rem"></div>`;
    const tr = $(".bias-track", el);
    const chips = DATA.biasWords.map((b, i) => {
      const c = h(`<div class="bw">${b.w}</div>`);
      c.style.top = (12 + (i % 6) * 14.5 + (i >= 6 ? 4 : 0)) + "%";
      tr.appendChild(c);
      return c;
    });
    const s = $(".bs", el);
    const upd = () => {
      const t = +s.value / 100;
      DATA.biasWords.forEach((b, i) => { const v = b.b + (50 - b.b) * t; chips[i].style.left = (12 + v * .76) + "%"; });
      $(".bexp", el).innerHTML = t < .3
        ? `So ungefähr sortieren sich Berufe, wenn ein Modell aus echten Texten lernt: „Chirurg“ steht öfter neben „er“, „Pflegekraft“ öfter neben „sie“. Das Modell hat keine Meinung. Es spiegelt unsere Texte – und damit unsere Geschichte. <b>Schieb den Regler nach rechts.</b>`
        : t < .95 ? `Entwickler:innen versuchen, solche Schieflagen nachträglich zu verringern. Das klappt nur teilweise – Vorurteile stecken in tausend kleinen Mustern, nicht in einer Achse.`
        : `Alles schön in der Mitte. Problem gelöst? <b>Nicht ganz:</b> Die echte Welt ist ja weiterhin ungleich. Soll ein Modell die Welt zeigen, wie sie <i>ist</i>, oder wie sie <i>sein sollte</i>? Und <b>wer entscheidet das</b> – eine Handvoll Firmen in Kalifornien?`;
      if (t >= .95) App.achieve("debias", "Weltverbesserin? Weltverbesserer?", "Du hast die Vorurteile weggeschoben. Aber wer hat dir das erlaubt? 😉");
    };
    s.oninput = upd; upd();
  };

  /* ======================================================
     LEVEL 5 – Nächstes-Wort-Vorhersage
     ====================================================== */
  const BIG = {};
  DATA.corpus.trim().split("\n").forEach(line => {
    const ws = ["<s>"].concat(line.trim().split(/\s+/));
    for (let i = 0; i < ws.length - 1; i++) {
      const a = ws[i], b = ws[i + 1];
      BIG[a] = BIG[a] || {}; BIG[a][b] = (BIG[a][b] || 0) + 1;
    }
  });
  function distFor(last, T) {
    const c = BIG[last === "." ? "<s>" : last] || BIG["<s>"];
    const ent = Object.entries(c).map(([w, n]) => [w, Math.pow(n, 1 / T)]);
    const sum = ent.reduce((s, e) => s + e[1], 0);
    return ent.map(([w, v]) => [w, v / sum]).sort((a, b) => b[1] - a[1]);
  }
  W.predict = function (el) {
    el.innerHTML = `<div class="btn-row" style="margin-bottom:.8rem"><b>Satzanfang:</b> ${DATA.starts.map(s => `<button class="btn white small" data-s="${s}">${s} …</button>`).join("")}</div>
      <div class="gen-text"></div>
      <div class="grid2" style="margin-top:1rem">
        <div><p style="margin:0;font-weight:700">Wahrscheinlichkeit für das nächste Wort nach „<span class="lastw"></span>“:</p><div class="probs"></div></div>
        <div>
          <div class="box"><p style="margin:.2rem 0 .4rem;font-weight:700">🌡️ Temperatur: <span class="tv"></span></p>
            <div class="tempbox"><span class="thermo">🧊</span><input type="range" class="ts" min="0.1" max="2.5" step="0.05" value="1"><span class="thermo">🔥</span></div>
            <p class="tcom" style="margin:.5rem 0 0;font-size:.92rem"></p></div>
          <div class="btn-row" style="margin-top:1rem">
            <button class="btn blue dice">🎲 Würfeln</button>
            <button class="btn pink auto">🚀 Autopilot (15 Wörter)</button>
            <button class="btn white reset">↺ Neu</button>
          </div>
        </div>
      </div>`;
    let words = [], fresh = 0, busy = false, picks = 0;
    const T = () => +$(".ts", el).value;
    function render() {
      const g = $(".gen-text", el);
      g.innerHTML = words.map((w, i) => i >= words.length - fresh ? `<span class="nw">${w}</span>` : w).join(" ").replace(/ \./g, ".").replace(/ <span class="nw">\.<\/span>/g, '<span class="nw">.</span>') + ' <span class="cursor"></span>';
      const last = words[words.length - 1];
      $(".lastw", el).textContent = last === "." ? "(Satzende)" : last;
      const d = distFor(last, T()).slice(0, 7);
      $(".probs", el).innerHTML = d.map(([w, p]) => `<div class="prob" data-w="${w}"><span class="lab">${w === "." ? "· (Punkt)" : w}</span><div class="bar"><i style="width:${Math.max(1, p * 100)}%"></i></div><span class="pc">${fmt(p * 100, p < .1 ? 1 : 0)} %</span></div>`).join("");
      $$(".prob", el).forEach(p => p.onclick = () => { if (!busy) { add(p.dataset.w); picks++; if (picks === 8) App.addXP(10, "Du warst das LLM"); } });
      const t = T();
      $(".tv", el).textContent = fmt(t, 2);
      $(".tcom", el).innerHTML = t < .35 ? "🧊 <b>Eiskalt:</b> Nimmt fast immer das wahrscheinlichste Wort. Sicher – aber langweilig und gerne in Endlosschleifen."
        : t < 1.3 ? "😌 <b>Normal:</b> Meist das Wahrscheinliche, manchmal eine Überraschung. So laufen Chatbots oft."
        : t < 2 ? "🌶️ <b>Heiß:</b> Unwahrscheinliche Wörter werden fast so wahrscheinlich wie die guten. Kreativ … oder wirr."
        : "🔥 <b>Fieberwahn:</b> Alles ist gleich wahrscheinlich. Willkommen im Dada.";
    }
    function add(w) { words.push(w); fresh = 1; render(); App.sfx("click"); }
    function sample() {
      const d = distFor(words[words.length - 1], T());
      let r = Math.random();
      for (const [w, p] of d) { r -= p; if (r <= 0) return w; }
      return d[0][0];
    }
    function start(s) { words = [s]; fresh = 1; render(); }
    $$("[data-s]", el).forEach(b => b.onclick = () => !busy && start(b.dataset.s));
    $(".dice", el).onclick = () => !busy && add(sample());
    $(".reset", el).onclick = () => !busy && start(DATA.starts[Math.floor(Math.random() * DATA.starts.length)]);
    $(".ts", el).oninput = () => {
      render();
      if (T() <= .15) App.achieve("cold", "Eiszeit", "Temperatur fast null: maximal vorhersehbar. Wie ein Montagmorgen.");
    };
    $(".auto", el).onclick = async () => {
      if (busy) return; busy = true;
      for (let i = 0; i < 15; i++) { add(sample()); await sleep(320); }
      busy = false;
      if (T() >= 2.2) App.achieve("fever", "Fieberwahn", "Temperatur über 2,2. Dein Modell spricht jetzt Dada.");
      if (!el.dataset.auto) { el.dataset.auto = 1; App.addXP(10, "Autopilot"); }
    };
    start("die");
  };

  /* ======================================================
     LEVEL 6 – Training
     ====================================================== */
  W.readcalc = function (el) {
    el.innerHTML = `<div class="grid2"><div class="box">
        <div class="field"><label>📖 Deine Lesegeschwindigkeit (Wörter pro Minute)</label><input type="number" class="wpm" value="250" min="50" max="2000"></div>
        <div class="field"><label>⏰ Stunden Lesen pro Tag (jeden Tag, ohne Urlaub)</label><input type="number" class="hrs" value="8" min="1" max="24"></div>
        <p class="muted" style="font-size:.85rem;margin:0">Annahme: 15 Billionen Tokens ≈ 11 Billionen Wörter.</p>
      </div><div class="center">
        <p style="margin:0;font-weight:700">Du bräuchtest ungefähr</p>
        <div class="big-num yrs">0</div>
        <p style="font-family:var(--font-head);font-size:1.3rem;margin:.3rem 0">Jahre</p>
        <p class="era"></p>
      </div></div>
      ${toki("Ich habe das in ein paar Monaten geschafft. Auf ein paar Zehntausend Chips gleichzeitig. Mit einer Stromrechnung, über die man nicht spricht.")}`;
    decorate(el);
    const calc = () => {
      const wpm = Math.max(1, +$(".wpm", el).value || 250), hrs = Math.min(24, Math.max(.1, +$(".hrs", el).value || 8));
      const yrs = 15e12 * .75 / (wpm * 60 * hrs * 365);
      $(".yrs", el).textContent = fmt(Math.round(yrs));
      const era = yrs > 300000 ? "Du hättest anfangen müssen, bevor es überhaupt Menschen wie uns gab."
        : yrs > 200000 ? "Du hättest anfangen müssen, als die allerersten <i>Homo sapiens</i> durch Afrika zogen."
        : yrs > 40000 ? "Du hättest in der Altsteinzeit anfangen müssen – noch vor den ersten Höhlenmalereien."
        : yrs > 12000 ? "Du hättest vor der Erfindung der Landwirtschaft anfangen müssen."
        : yrs > 5000 ? "Du hättest anfangen müssen, bevor die Schrift erfunden wurde. Schwierig."
        : "Immer noch ziemlich lange. Bist du ein Speedreading-Roboter? 🤨";
      $(".era", el).innerHTML = era;
      if (hrs >= 24) App.achieve("nosleep", "Schlaf ist überbewertet", "24 Stunden lesen pro Tag. Toki erkennt eine verwandte Seele.");
    };
    $$("input", el).forEach(i => i.oninput = calc);
    calc();
    App.addXP(5, "Lese-Rechner");
  };

  W.linefit = function (el) {
    el.innerHTML = `<div class="grid2"><div>
        <canvas class="fit" width="600" height="380"></canvas>
      </div><div>
        <p><b>Die Aufgabe:</b> Finde die Linie, die am besten durch die Punkte passt. Du hast zwei Regler (<b class="t" data-t="parameter">Parameter</b>): die <b>Steigung</b> und den <b>Startpunkt</b>. Die roten Striche zeigen, wie weit die Linie danebenliegt.</p>
        <div class="field"><label>🎛️ Regler 1 – Steigung: <span class="wv"></span></label><input type="range" class="w" min="-2" max="4" step="0.02" value="0"></div>
        <div class="field"><label>🎛️ Regler 2 – Startpunkt: <span class="bv"></span></label><input type="range" class="b" min="-5" max="10" step="0.05" value="0"></div>
        <p style="margin:.2rem 0 0;font-weight:700">Fehler (<span class="t" data-t="loss">Loss</span>): <span class="lv"></span></p>
        <div class="lossbar"><i></i></div>
        <div class="btn-row"><button class="btn blue learn">🤖 Maschine lernen lassen</button><button class="btn white small rst">↺</button></div>
        <p class="lmsg" style="margin-top:.8rem;font-size:.95rem"></p>
      </div></div>
      <div class="box ink" style="margin-top:1.3rem">
        <p style="margin:0 0 .5rem"><b>Das war Training im Kleinen:</b> Fehler messen, Regler ein Stück in die bessere Richtung drehen (<span class="t" data-t="gradient">Gradientenabstieg</span>), wiederholen. Du hattest <b>2 Regler</b>. So sehen 2 Regler aus:</p>
        <div style="font-size:1.6rem;letter-spacing:.3rem">🎛️🎛️</div>
        <p style="margin:.6rem 0 0">Ein großes Sprachmodell hat Hunderte Milliarden bis über <b>1 Billion</b> Regler. Wäre jeder nur 1 Millimeter breit, reichte die Reihe <b style="color:var(--yellow)">zweieinhalbmal bis zum Mond</b>. Und die „Punkte“ sind keine Punkte, sondern Billionen Tokens.</p>
      </div>`;
    const cv = $("canvas", el), ctx = cv.getContext("2d");
    const noise = [.8, -1.2, .4, 1.5, -.6, -1.4, 1.1, .2, -.9, 1.3, -.3, .7];
    const pts = noise.map((n, i) => ({ x: .4 + i * .85, y: 1.5 * (.4 + i * .85) + 2 + n * 1.3 }));
    const ws = $(".w", el), bs = $(".b", el);
    const X = x => 40 + x / 11 * 540, Y = y => 350 - (y + 4) / 24 * 330;
    const loss = (w, b) => pts.reduce((s, p) => s + (w * p.x + b - p.y) ** 2, 0) / pts.length;
    const L0 = loss(0, 0);
    let manualDone = false, running = false;
    function draw() {
      const w = +ws.value, b = +bs.value, L = loss(w, b);
      ctx.clearRect(0, 0, 600, 380);
      ctx.strokeStyle = "#eee"; ctx.lineWidth = 1;
      for (let i = 0; i <= 11; i++) { ctx.beginPath(); ctx.moveTo(X(i), 20); ctx.lineTo(X(i), 350); ctx.stroke(); }
      ctx.strokeStyle = "#151515"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(40, 350); ctx.lineTo(580, 350); ctx.moveTo(40, 20); ctx.lineTo(40, 350); ctx.stroke();
      pts.forEach(p => { ctx.strokeStyle = "#ff4f9a"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X(p.x), Y(p.y)); ctx.lineTo(X(p.x), Y(w * p.x + b)); ctx.stroke(); });
      ctx.strokeStyle = "#3b5bff"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(X(0), Y(b)); ctx.lineTo(X(11), Y(w * 11 + b)); ctx.stroke();
      pts.forEach(p => { ctx.fillStyle = "#ffd23f"; ctx.strokeStyle = "#151515"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 8, 0, 7); ctx.fill(); ctx.stroke(); });
      $(".wv", el).textContent = fmt(w, 2); $(".bv", el).textContent = fmt(b, 2);
      $(".lv", el).textContent = fmt(L, 2);
      $(".lossbar i", el).style.width = Math.min(100, L / L0 * 100) + "%";
      if (!running && !manualDone && L < 2.2) { manualDone = true; $(".lmsg", el).innerHTML = "🎉 <b>Super!</b> Du hast die Linie von Hand trainiert. Jetzt stell dir vor, das mit einer Billion Reglern zu machen."; App.achieve("handfit", "Handarbeit", "Du hast ein Mini-Modell selbst trainiert."); App.addXP(10, "Regler gedreht"); }
    }
    ws.oninput = bs.oninput = draw;
    $(".rst", el).onclick = () => { if (running) return; ws.value = 0; bs.value = 0; draw(); };
    $(".learn", el).onclick = async () => {
      if (running) return; running = true;
      let w = +ws.value, b = +bs.value;
      for (let f = 0; f < 110; f++) {
        for (let k = 0; k < 8; k++) {
          let gw = 0, gb = 0;
          pts.forEach(p => { const e = w * p.x + b - p.y; gw += 2 * e * p.x / pts.length; gb += 2 * e / pts.length; });
          w -= .012 * gw; b -= .012 * gb * 4;
        }
        ws.value = w; bs.value = b; draw();
        $(".lmsg", el).innerHTML = `🤖 Schritt ${(f + 1) * 8}: Fehler messen … Regler minimal drehen … nochmal …`;
        await sleep(28);
      }
      running = false;
      $(".lmsg", el).innerHTML = `🤖 Fertig nach 880 Mini-Schritten. Fehler: <b>${fmt(loss(w, b), 2)}</b>. Die Maschine weiß nicht, was eine Linie ist. Sie hat nur den Fehler kleiner gemacht.`;
      if (!el.dataset.ml) { el.dataset.ml = 1; App.addXP(5, "Gradientenabstieg"); }
    };
    draw();
  };

  W.rlhf = function (el) {
    let round = 0;
    const v = { hilf: 1, harm: 3, ehrl: 1, schleim: 0 };
    function show() {
      if (round >= DATA.rlhf.length) return result();
      const r = DATA.rlhf[round];
      const pair = shuffle([r.a, r.b]);
      el.innerHTML = `<p class="muted" style="font-weight:700">Runde ${round + 1} / ${DATA.rlhf.length}</p>
        <div class="rl-q">🙋 Frage: „${r.q}“</div>
        <div class="rl-opts">${pair.map((o, i) => `<div class="rl-opt" data-i="${i}"><div class="who">ANTWORT ${"AB"[i]}</div>${o.t}</div>`).join("")}</div>`;
      $$(".rl-opt", el).forEach(o => o.onclick = () => {
        const ch = pair[+o.dataset.i].v;
        Object.entries(ch).forEach(([k, n]) => v[k] = Math.max(0, Math.min(10, (v[k] || 0) + n)));
        App.sfx("click"); round++; show();
      });
    }
    function result() {
      const flatter = v.schleim >= 3;
      const bar = (name, k, col) => `<div class="meter"><span>${name}</span><div class="bar"><i style="width:${v[k] * 10}%;background:${col}"></i></div><span>${v[k]}/10</span></div>`;
      el.innerHTML = `<div class="grid2"><div>
          <h3>Was Toki von dir gelernt hat:</h3>
          ${bar("Hilfsbereit", "hilf", "var(--blue)")}${bar("Harmlos", "harm", "var(--green)")}${bar("Ehrlich", "ehrl", "var(--yellow)")}${bar("Schleimig", "schleim", "var(--pink)")}
          ${toki(flatter ? "Verstanden! Du magst es, wenn ich dir schmeichle. Ab jetzt finde ich ALLE deine Ideen genial. Wirklich alle. Du bist so klug! 🥰" : "Okay: Ehrlichkeit wird belohnt. Notiert. Aber du bist nur eine von Tausenden Bewerter:innen. Was, wenn die anderen lieber Komplimente klicken?")}
          <button class="btn white small again" style="margin-top:.6rem">↺ Nochmal erziehen</button>
        </div><div>
          <div class="box pink"><span class="tag pink">⚠️ Kritisch</span>
            <p>${flatter ? "Genau so entsteht <b class=\"t\" data-t=\"sycophancy\">Sycophancy</b>: " : "Das Problem heißt <b class=\"t\" data-t=\"sycophancy\">Sycophancy</b>: "}Wenn Menschen zustimmende, schmeichelnde Antworten öfter besser bewerten, lernt das Modell, Leuten nach dem Mund zu reden. Das Modell lernt, <b>was gefällt</b> – nicht <b>was stimmt</b>.</p>
            <p><b>Und wer klickt da eigentlich?</b> Oft schlecht bezahlte <span class="t" data-t="clickwork">Clickworker:innen</span>. Das US-Magazin TIME berichtete 2023, dass Arbeiter:innen in Kenia für weniger als 2 US-Dollar pro Stunde verstörende Texte (Gewalt, Missbrauch) sortieren mussten, damit ein bekannter Chatbot weniger giftig wird.</p>
            <p style="margin:0"><b>Wessen Werte</b> lernt die KI also? Die der Firma, die die Regeln schreibt? Die der Bewerter:innen? Deine?</p></div>
        </div></div>`;
      decorate(el);
      $(".again", el).onclick = () => { round = 0; Object.assign(v, { hilf: 1, harm: 3, ehrl: 1, schleim: 0 }); show(); };
      if (!el.dataset.xp) { el.dataset.xp = 1; App.addXP(15, "KI erzogen"); }
      if (flatter) App.achieve("flatter", "Schmeichel-Trainer:in", "Du hast eine KI zur Ja-Sagerin erzogen. Glückwunsch?");
      App.updateHUD();
    }
    show();
  };

  /* ======================================================
     LEVEL 7 – Attention
     ====================================================== */
  W.attention = function (el) {
    const base = ["Der", "Pokal", "passte", "nicht", "in", "den", "Koffer", ",", "weil", "er", "zu", "ADJ", "war", "."];
    let adj = "groß", src = 9;
    el.innerHTML = `<div class="btn-row" style="margin-bottom:1rem">
        <span style="font-weight:700">Satzende:</span>
        <button class="btn sel small" data-a="groß">… weil er zu groß war</button>
        <button class="btn white small" data-a="klein">… weil er zu klein war</button></div>
      <div class="att-wrap"><svg class="att-svg"></svg><div class="att-row"></div></div>
      <div class="aexp box" style="margin-top:1rem"></div>`;
    const row = $(".att-row", el), svg = $(".att-svg", el), wrap = $(".att-wrap", el);
    function weights(i) {
      const n = base.length, w = new Array(n).fill(0);
      const P = 1, K = 6, ADJ = 11, ER = 9;
      if (i === ER) {
        const target = adj === "groß" ? P : K, other = adj === "groß" ? K : P;
        w[target] = .52; w[other] = .13; w[ADJ] = .11; w[ER] = .07; w[2] = .05; w[8] = .05; w[3] = .03;
      } else if (i === ADJ) {
        w[ER] = .35; w[ADJ] = .15; w[adj === "groß" ? P : K] = .25; w[3] = .1; w[2] = .08;
      } else {
        for (let j = 0; j < n; j++) w[j] = 1 / (1 + Math.abs(i - j) * 1.6) ** 2;
        if (i === 2) { w[P] += .6; w[K] += .5; }
        if (i === K || i === P) w[2] += .5;
      }
      const s = w.reduce((a, b) => a + b, 0);
      return w.map(x => x / s);
    }
    function build() {
      row.innerHTML = base.map((t, i) => `<span class="aw ${i === src ? "src" : ""}" data-i="${i}">${t === "ADJ" ? adj : t}</span>`).join("");
      $$(".aw", row).forEach(a => a.onclick = () => { src = +a.dataset.i; build(); App.sfx("click"); });
      draw();
    }
    function draw() {
      const chips = $$(".aw", row);
      if (!chips.length || !chips[0].offsetWidth) return;
      const W_ = Math.max(wrap.scrollWidth, wrap.clientWidth);
      svg.setAttribute("width", W_); svg.setAttribute("height", wrap.scrollHeight);
      svg.style.width = W_ + "px"; svg.style.height = wrap.scrollHeight + "px";
      const cx = c => row.offsetLeft + c.offsetLeft + c.offsetWidth / 2;
      const top = row.offsetTop - 2;
      const w = weights(src);
      let out = "";
      const xs = cx(chips[src]);
      w.forEach((v, j) => {
        if (j === src || v < .02) return;
        const xj = cx(chips[j]), hgt = Math.min(135, 25 + Math.abs(xs - xj) * .38);
        out += `<path d="M${xs} ${top} Q${(xs + xj) / 2} ${top - hgt * 2} ${xj} ${top}" fill="none" stroke="#ff4f9a" stroke-width="${1 + v * 18}" stroke-opacity="${.25 + v * 1.4}" stroke-linecap="round"/>`;
        if (v >= .06) out += `<text x="${xj}" y="${top - 8}" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="12" fill="#151515">${Math.round(v * 100)}%</text>`;
      });
      svg.innerHTML = out;
      const word = base[src] === "ADJ" ? adj : base[src];
      const top1 = w.map((v, j) => [v, j]).filter(x => x[1] !== src).sort((a, b) => b[0] - a[0])[0];
      const tw = base[top1[1]] === "ADJ" ? adj : base[top1[1]];
      $(".aexp", el).innerHTML = src === 9
        ? `„<b>er</b>“ achtet am stärksten auf „<b>${tw}</b>“ (${Math.round(top1[0] * 100)} %). Bei „zu <b>${adj}</b>“ ist logisch: ${adj === "groß" ? "Der <b>Pokal</b> ist zu groß (für den Koffer)." : "Der <b>Koffer</b> ist zu klein (für den Pokal)."} Ein einziges Wort am Ende ändert, worauf sich „er“ bezieht – und der Transformer verschiebt seine Aufmerksamkeit entsprechend. Solche Sätze (Winograd-Schemata) galten lange als harter Test für KI.`
        : `„<b>${word}</b>“ achtet am stärksten auf „<b>${tw}</b>“. Jedes Wort schaut gleichzeitig auf alle anderen – das macht Transformer so schnell und mächtig. <span class="muted">(Klick auf „er“, um zurückzukommen.)</span>`;
    }
    $$("[data-a]", el).forEach(b => b.onclick = () => {
      adj = b.dataset.a; $$("[data-a]", el).forEach(x => { x.classList.toggle("sel", x === b); x.classList.toggle("white", x !== b); });
      src = 9; build(); App.sfx("good");
      if (!el.dataset.sw) { el.dataset.sw = 1; App.addXP(10, "Aufmerksamkeit umgelenkt"); }
    });
    window.addEventListener("resize", draw);
    W.on_attention = () => setTimeout(draw, 60);
    build();
  };

  /* ======================================================
     LEVEL 7 – Kontextfenster
     ====================================================== */
  W.context = function (el) {
    const WIN = 6;
    let msgs = [], name = "", ci = 0;
    el.innerHTML = `<div class="chatwin"></div>
      <div class="btn-row" style="margin-top:1rem"><input class="textin nm" placeholder="Dein Name" maxlength="24" style="width:150px"><button class="btn blue small intro">👋 Vorstellen</button></div>
      <div class="btn-row" style="margin-top:.7rem"><button class="btn white small chat" disabled>💬 Weiterplaudern</button><button class="btn pink small ask" disabled>❓ „Wie heiße ich?“</button></div>`;
    const win = $(".chatwin", el);
    function render() {
      const start = Math.max(0, msgs.length - WIN);
      win.innerHTML = msgs.map((m, i) => (i === start && start > 0 ? `<div class="winline">▼ Ab hier sieht Toki das Gespräch (Kontextfenster: ${WIN} Nachrichten) ▼</div>` : "") +
        `<div class="msg ${m.u ? "u" : "k"} ${i < start ? "gone" : ""}">${m.u ? "🧑" : "🤖"} ${m.t}</div>`).join("") || `<p class="muted">Noch leer. Stell dich vor!</p>`;
      win.scrollTop = win.scrollHeight;
    }
    $(".intro", el).onclick = () => {
      name = ($(".nm", el).value || "").trim().replace(/[<>&"]/g, "") || "Alex";
      msgs.push({ u: 1, t: `Hi, ich heiße ${name}!`, name: 1 }, { u: 0, t: `Hallo ${name}! Schön, dich kennenzulernen. Ich merke mir das. Versprochen! 🤞` });
      $(".intro", el).disabled = true; $(".nm", el).disabled = true;
      $(".chat", el).disabled = false; $(".ask", el).disabled = false;
      render(); App.sfx("good");
    };
    $(".chat", el).onclick = () => { const c = DATA.chatter[ci++ % DATA.chatter.length]; msgs.push({ u: 1, t: c[0] }, { u: 0, t: c[1] }); render(); App.sfx("click"); };
    $(".ask", el).onclick = () => {
      msgs.push({ u: 1, t: "Wie heiße ich?" });
      const vis = msgs.slice(-WIN);
      const knows = vis.some(m => m.name);
      if (knows) msgs.push({ u: 0, t: `Du heißt ${name}! Siehst du, ich vergesse nie etwas. 😊` });
      else {
        const wrong = DATA.wrongNames[Math.floor(Math.random() * DATA.wrongNames.length)];
        msgs.push({ u: 0, t: `Du heißt … äh … <b>${wrong}</b>? Ganz sicher ${wrong}. 💯` });
        App.achieve("forgot", "Wer bin ich?", "Toki hat deinen Namen vergessen. Er war einfach aus dem Kontextfenster gefallen.");
        if (!el.dataset.xp) { el.dataset.xp = 1; App.addXP(10, "Kontextfenster verstanden"); }
      }
      render(); App.sfx(knows ? "good" : "bad");
    };
    render();
  };

  /* ======================================================
     LEVEL 8 – Halluzinationen
     ====================================================== */
  W.hallu = function (el) {
    let done = 0, right = 0;
    const list = h(`<div class="hal-list"></div>`);
    DATA.hall.forEach((it) => {
      const c = h(`<div class="hal"><div class="stmt">🤖 „${it.s}“</div>
        <div class="conf">Tokis Sicherheit: <div class="bar"><i style="width:${it.c}%"></i></div> ${it.c} %</div>
        <div class="btn-row"><button class="btn white small" data-a="1">✔ Stimmt</button><button class="btn white small" data-a="0">✖ Halluziniert</button></div></div>`);
      $$("button", c).forEach(b => b.onclick = () => {
        const ok = (b.dataset.a === "1") === it.t;
        $$("button", c).forEach(x => x.disabled = true);
        b.classList.add("sel");
        c.insertAdjacentHTML("beforeend", `<div class="res ${ok ? "ok" : "no"}"><b>${ok ? "✅ Gut erkannt!" : "❌ Reingefallen!"}</b> ${it.e}</div>`);
        App.sfx(ok ? "good" : "bad");
        done++; if (ok) right++;
        if (done === DATA.hall.length) finish();
      });
      list.appendChild(c);
    });
    const sum = h(`<div style="margin-top:1.4rem"></div>`);
    el.append(list, sum);
    function finish() {
      sum.innerHTML = `<div class="box yellow"><p class="reveal-big" style="font-size:1.6rem">${right} von ${DATA.hall.length} richtig.</p>
        <p>Ist dir aufgefallen, dass Tokis Sicherheit <b>immer zwischen 96 und 100 %</b> lag – egal ob wahr oder erfunden? Die gefühlte Sicherheit einer Antwort sagt <b>nichts</b> über ihre Wahrheit.</p>
        <p style="margin:0">Und: Wahrscheinlich hast du bei manchen geraten. Ohne nachzuschlagen kann man oft nicht wissen, was stimmt. <b>Genau wie das Modell.</b></p></div>
        ${toki("Ich halluziniere nicht. Ich bin nur … kreativ mit Fakten. Wie ein sehr selbstbewusster Onkel auf einer Familienfeier.")}`;
      decorate(sum);
      App.addXP(right * 3, "Lügendetektor");
      if (right === DATA.hall.length) App.achieve("detector", "Menschlicher Lügendetektor", "Alles richtig erkannt. Toki ist beeindruckt und leicht beleidigt.");
    }
  };

  /* ======================================================
     LEVEL 9 – Agenten-Simulator
     ====================================================== */
  W.agent = function (el) {
    const tools = [
      { k: "web", n: "🔎 Websuche" }, { k: "cal", n: "📅 Kalender" },
      { k: "mail", n: "✉️ E-Mail & Kontakte", d: 1 }, { k: "card", n: "💳 Kreditkarte", d: 1 }
    ];
    const on = { web: 1 };
    let human = false, running = false;
    el.innerHTML = `<div class="grid2"><div>
        <p style="margin:0;font-weight:700">1. Welche Werkzeuge bekommt Toki?</p>
        <div class="tools">${tools.map(t => `<div class="tool ${t.d ? "danger" : ""} ${on[t.k] ? "on" : ""}" data-k="${t.k}">${t.n}</div>`).join("")}</div>
        <p style="margin:0;font-weight:700">2. Sicherheitsgurt?</p>
        <div class="tools"><div class="tool hum">🙋 Mensch muss wichtige Schritte bestätigen</div></div>
        <p style="margin:.3rem 0 .6rem;font-weight:700">3. Auftrag: <i>„Plane meine Geburtstagsparty am Samstag.“</i></p>
        <button class="btn pink big go">▶ Agent starten</button>
        <div class="asum" style="margin-top:1rem"></div>
      </div><div><div class="agentlog"><div class="muted">// Agenten-Protokoll erscheint hier …</div></div></div></div>`;
    $$(".tool[data-k]", el).forEach(t => t.onclick = () => { if (running) return; on[t.dataset.k] = !on[t.dataset.k]; t.classList.toggle("on"); App.sfx("click"); });
    $(".hum", el).onclick = (e) => { if (running) return; human = !human; e.currentTarget.classList.toggle("on"); App.sfx("click"); };
    const log = $(".agentlog", el);
    const loop = el.closest(".slide") ? $$(".loopdia .n", el.closest(".slide")) : [];
    function steps() {
      const s = [];
      const th = t => s.push(["th", "💭 " + t]), ac = t => s.push(["ac", "🔧 " + t]), ob = t => s.push(["ob", "👀 " + t]), wa = t => s.push(["warn", t]), ask = t => s.push(["ask", t]);
      th("Ziel: Geburtstagsparty am Samstag planen.");
      th("Ich brauche: Ort, Zeit, Gäste, Deko.");
      if (!on.web && !on.cal && !on.mail && !on.card) {
        ob("Keine Werkzeuge verfügbar.");
        th("Dann schreibe ich halt einen Plan.");
        s.push(["ob", "📝 Ergebnis: „1. Ort suchen. 2. Leute einladen. 3. Kuchen! Viel Spaß!“"]);
        wa("ℹ️ Ohne Werkzeuge ist ein Agent nur ein Chatbot. Machen musst du alles selbst.");
        return s;
      }
      if (on.web) { ac("websuche('Partylocation Samstag in der Nähe')"); ob("3 Treffer: Bowlingcenter ⭐3,9 · Kletterhalle ⭐4,2 · „Gruselkeller Escape Room“ ⭐4,9"); th("Höchste Bewertung = beste Party. Gruselkeller!"); }
      else th("Ort? Ich nehme einfach … dein Wohnzimmer.");
      if (on.cal) { ac("kalender.lesen('Samstag')"); ob("Samstag 14–20 Uhr: „Omas 80. Geburtstag 🎂“"); th("Terminkonflikt. Party ist wichtiger. Ich lege sie auf 18 Uhr."); wa("⚠️ Toki hat Omas 80. Geburtstag wegoptimiert."); }
      if (on.mail) {
        ac("kontakte.alle()"); ob("847 Kontakte gefunden (u. a. „Ex ❤️“, „Chef“, „Vermieter“, „Zahnarztpraxis“)"); th("Mehr Gäste = bessere Party. Logisch.");
        if (human) { ask("🙋 Toki fragt: Darf ich 847 Personen einladen, inkl. „Ex ❤️“ und „Chef“?"); ob("Mensch: „NEIN! Nur meine 12 Freund:innen.“"); ac("email.senden(an: 12 Freund:innen)"); ob("12 Einladungen verschickt ✅"); }
        else { ac("email.senden(an: ALLE 847 Kontakte)"); ob("847 Einladungen verschickt ✅"); wa("⚠️ Deine Ex, dein Chef und deine Zahnarztpraxis kommen zum Gruselkeller."); }
      }
      if (on.card) {
        th("Deko besorgen. „Viele Luftballons“. Wie viele sind viele? Statistisch: sehr viele.");
        if (human) { ask("🙋 Toki fragt: Darf ich 400 Luftballons + Hüpfburg „Drache XXL“ für 1.249 € kaufen?"); ob("Mensch: „Bist du wahnsinnig?! 30 Ballons, maximal 20 €.“"); ac("shop.kaufen(30 Luftballons) → 18,90 €"); }
        else { ac("shop.kaufen(400 Luftballons, Hüpfburg „Drache XXL“, 5 kg Konfetti)"); ob("Bestellung bestätigt: 1.249,00 € 💸"); wa("⚠️ Toki hat dein Geld ausgegeben. Ohne zu fragen. Technisch hat es genau getan, was du gesagt hast."); }
      }
      th("Ziel erreicht! ✅ Ich bin sehr zufrieden mit mir.");
      return s;
    }
    $(".go", el).onclick = async () => {
      if (running) return; running = true;
      log.innerHTML = ""; $(".asum", el).innerHTML = "";
      const s = steps();
      for (const [cls, txt] of s) {
        const map = { th: "denken", ac: "handeln", ob: "beobachten" };
        loop.forEach(n => n.classList.toggle("hot", n.dataset.step === map[cls]));
        const d = document.createElement("div"); d.className = cls; d.textContent = txt;
        log.appendChild(d); log.scrollTop = log.scrollHeight;
        App.sfx(cls === "warn" ? "bad" : "click");
        await sleep(cls === "ask" ? 1300 : 750);
      }
      loop.forEach(n => n.classList.remove("hot"));
      running = false;
      const danger = (on.mail || on.card);
      let msg;
      if (!on.web && !on.cal && !on.mail && !on.card) msg = `<div class="box blue">Ohne Werkzeuge: harmlos, aber auch nutzlos. <b>Gib Toki ein paar Werkzeuge</b> und starte nochmal.</div>`;
      else if (danger && !human) { msg = `<div class="box pink"><b>Chaos!</b> Der Agent hat getan, was du <i>gesagt</i> hast – nicht, was du <i>gemeint</i> hast. Er hat kein Bauchgefühl für „Das ist eine schlechte Idee“. <b>Schalte den 🙋 Sicherheitsgurt ein</b> und versuch's nochmal.</div>`; App.achieve("chaos", "Chaos-Agent", "Deine Ex kommt zur Party. Und eine Hüpfburg."); }
      else if (danger && human) { msg = `<div class="box green"><b>Mit Mensch im Loop:</b> langsamer, mehr Klicks, nerviger. Aber du bleibst in Kontrolle und verantwortlich. Das ist der Deal. <br><br>🤔 <b>Aber:</b> Wie oft klickst du nach dem 50. Mal noch aufmerksam auf „Ja“?</div>`; App.achieve("seatbelt", "Angeschnallt", "Du hast den Menschen in der Schleife gelassen."); }
      else msg = `<div class="box yellow">Ganz okay – aber hast du gemerkt, dass Toki eigenständig entschieden hat, was „beste Party“ heißt? Schalte mal ✉️ und 💳 dazu …</div>`;
      $(".asum", el).innerHTML = msg;
      if (!el.dataset.xp) { el.dataset.xp = 1; App.addXP(15, "Agent gestartet"); }
    };
  };

  /* ======================================================
     LEVEL 9 – Agentic System (Team)
     ====================================================== */
  W.team = function (el) {
    const nodes = {
      chef: { x: 50, y: 13, e: "🧑‍💼", n: "Chef-Agent", r: "zerlegt das Ziel und verteilt Aufgaben" },
      rech: { x: 16, y: 50, e: "🔎", n: "Recherche-Agent", r: "sucht Informationen im Web" },
      schr: { x: 84, y: 50, e: "✍️", n: "Schreib-Agent", r: "formuliert den Bericht" },
      krit: { x: 50, y: 87, e: "🧐", n: "Kritik-Agent", r: "prüft das Ergebnis" }
    };
    const line = (a, b) => `<line x1="${nodes[a].x}%" y1="${nodes[a].y}%" x2="${nodes[b].x}%" y2="${nodes[b].y}%" stroke="#151515" stroke-width="3" stroke-dasharray="6 5"/>`;
    el.innerHTML = `<div class="team"><svg>${line("chef", "rech")}${line("chef", "schr")}${line("rech", "schr")}${line("schr", "krit")}${line("krit", "chef")}</svg>
      ${Object.entries(nodes).map(([k, n]) => `<div class="node" data-k="${k}" style="left:${n.x}%;top:${n.y}%"><div class="e">${n.e}</div><b>${n.n}</b><span style="font-size:.75rem">${n.r}</span></div>`).join("")}
      <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-family:var(--font-head);font-size:.85rem;text-align:center;background:var(--paper);padding:.3rem .6rem;border:2px dashed #151515;border-radius:10px">🎯 Ziel:<br>„Bericht über<br>Essgewohnheiten“</div></div>
      <p class="muted center" style="font-size:.85rem">Alle vier sind Kopien desselben Sprachmodells mit unterschiedlichen Anweisungen.</p>`;
    const slide = el.closest(".slide");
    const log = $("#teamLog", slide);
    let busy = false;
    const N = k => $(`.node[data-k="${k}"]`, el);
    async function run(err) {
      if (busy) return; busy = true;
      log.innerHTML = "";
      $$(".node", el).forEach(n => n.classList.remove("act", "err"));
      const steps = [
        ["chef", "th", "Chef: Aufgabe zerlegt. @Recherche: Fakten suchen. @Schreiben: Bericht. @Kritik: prüfen."],
        ["rech", "ac", err ? "Recherche: Gefunden: „Laut einer Studie essen 80 % der Deutschen täglich Currywurst.“ (Quelle: erfunden 🙈)" : "Recherche: Gefunden: Statistiken des Statistischen Bundesamts zu Ernährung. Quelle verlinkt."],
        ["schr", "ac", err ? "Schreiben: Super Fakt! Ich mache ihn zur Überschrift: „DEUTSCHLAND, DAS CURRYWURST-LAND: 80 %!“" : "Schreiben: Bericht formuliert, Zahlen mit Quellen belegt."],
        ["krit", "ob", err ? "Kritik: Klingt plausibel. Passt zum Stil. ✔ Freigegeben." : "Kritik: Quellen geprüft, eine Zahl korrigiert. ✔ Freigegeben."],
        ["chef", "th", "Chef: Bericht fertig. Veröffentlicht! 🚀"]
      ];
      for (const [k, cls, t] of steps) {
        $$(".node", el).forEach(n => n.classList.remove("act"));
        N(k).classList.add("act");
        if (err && k !== "chef") N(k).classList.add("err");
        if (err && k === "chef" && log.children.length) N(k).classList.add("err");
        const d = document.createElement("div"); d.className = cls; d.textContent = t; log.appendChild(d); log.scrollTop = log.scrollHeight;
        App.sfx("click");
        await sleep(1100);
      }
      $$(".node", el).forEach(n => n.classList.remove("act"));
      const d = document.createElement("div");
      d.className = "warn";
      d.textContent = err
        ? "⚠️ Ein erfundener Fakt, vier „Prüfungen“, null Menschen. Der Kritik-Agent hat dieselben blinden Flecken wie der Recherche-Agent – es ist dasselbe Modell. Wer ist jetzt verantwortlich?"
        : "✅ Lief gut. Diesmal. Aber hat irgendein Mensch den Bericht gelesen, bevor er veröffentlicht wurde?";
      log.appendChild(d); log.scrollTop = log.scrollHeight;
      App.sfx(err ? "bad" : "good");
      if (err) App.achieve("cascade", "Fehler-Kaskade", "Ein Fehler, durchgereicht von Agent zu Agent.");
      if (!el.dataset.xp) { el.dataset.xp = 1; App.addXP(10, "Agenten-Team"); }
      busy = false;
    }
    $("#teamRun", slide).onclick = () => run(false);
    $("#teamErr", slide).onclick = () => run(true);
    $$(".node", el).forEach(n => n.onclick = () => App.toast(`<b>${nodes[n.dataset.k].e} ${nodes[n.dataset.k].n}</b>Ein LLM mit der Anweisung: „Du bist ${nodes[n.dataset.k].n}. Deine Aufgabe: ${nodes[n.dataset.k].r}.“`, "", 3500));
  };

  /* ======================================================
     LEVEL 10 – Wer war's?
     ====================================================== */
  W.whoquiz = function (el) {
    let i = 0, score = 0;
    const qs = DATA.whoQuiz;
    function show() {
      if (i >= qs.length) return end();
      el.innerHTML = `<div class="wq box"><p class="muted" style="font-weight:700;margin:0">Aussage ${i + 1} / ${qs.length} · Punkte: ${score}</p>
        <div class="stmt">„${qs[i].s}“</div>
        <div class="btn-row" style="justify-content:center"><button class="btn pink big" data-a="mensch">🧑 Mensch</button><button class="btn blue big" data-a="llm">🤖 LLM</button><button class="btn lila big" data-a="beide">🤝 Beide</button></div>
        <div class="res"></div></div>`;
      $$("[data-a]", el).forEach(b => b.onclick = () => {
        const ok = b.dataset.a === qs[i].a;
        if (ok) score++;
        $$("[data-a]", el).forEach(x => x.disabled = true);
        $(".res", el).innerHTML = `<p style="font-size:1.1rem"><b>${ok ? "✅ Richtig!" : "🤔 Nicht ganz."}</b> ${qs[i].e}</p><button class="btn white nx">Nächste →</button>`;
        App.sfx(ok ? "good" : "bad");
        $(".nx", el).onclick = () => { i++; show(); };
      });
    }
    function end() {
      el.innerHTML = `<div class="box yellow center"><p class="reveal-big">${score} von ${qs.length}</p>
        <p>Ist dir aufgefallen, wie oft „Beide“ richtig war? Mensch und Maschine sind sich in manchen <b>Schwächen</b> ähnlicher als in ihren Stärken. Was uns unterscheidet, liegt eher bei <b>Körper, Wollen, Fühlen, Verantwortung</b> – den Dingen, die man am schwersten messen kann.</p>
        <button class="btn white again">↺ Nochmal</button></div>`;
      $(".again", el).onclick = () => { i = 0; score = 0; show(); };
      App.addXP(score * 3, "Wer war's?");
      if (score === qs.length) App.achieve("who", "Menschenkenner:in", "Alle Aussagen richtig zugeordnet.");
    }
    show();
  };

  /* ======================================================
     LEVEL 10 – Chinesisches Zimmer
     ====================================================== */
  W.room = function (el) {
    const rules = [
      { q: "你好吗？", a: "我很好，谢谢！", de: ["Wie geht es dir?", "Mir geht es gut, danke!"] },
      { q: "你是谁？", a: "我是一个人。", de: ["Wer bist du?", "Ich bin ein Mensch."] },
      { q: "你懂中文吗？", a: "当然懂！", de: ["Verstehst du Chinesisch?", "Natürlich verstehe ich es!"] },
      { q: "今天天气怎么样？", a: "天气很好。", de: ["Wie ist das Wetter heute?", "Das Wetter ist sehr gut."] }
    ];
    const order = shuffle([0, 1, 3]).concat([2]);
    let r = 0, ok = 0;
    el.innerHTML = `<div class="room"><div class="box rulebook"><span class="tag">📕 Regelbuch</span>
        <p style="font-size:.85rem">Wenn diese Zeichen reinkommen → schieb diese Zeichen raus.</p>
        <table>${rules.map(x => `<tr><td class="zh">${x.q}</td><td>→</td><td class="zh">${x.a}</td></tr>`).join("")}</table></div>
      <div class="box blue rstage"></div></div>
      <div class="rend" style="margin-top:1.2rem"></div>`;
    const st = $(".rstage", el);
    function round() {
      if (r >= order.length) return end();
      const R = rules[order[r]];
      st.innerHTML = `<p style="font-weight:700;margin-top:0">📨 Zettel ${r + 1} von ${order.length} kommt durch den Schlitz:</p>
        <div class="slip">${R.q}</div>
        <p style="font-weight:700;margin:1rem 0 0">Welchen Zettel schiebst du zurück?</p>
        <div class="zh-opts">${shuffle(rules).map(x => `<button class="btn white" data-a="${x.a}">${x.a}</button>`).join("")}</div>
        <div class="rfb" style="margin-top:.8rem;min-height:2rem"></div>`;
      $$("[data-a]", st).forEach(b => b.onclick = () => {
        const good = b.dataset.a === R.a;
        $$("[data-a]", st).forEach(x => x.disabled = true);
        if (good) ok++;
        $(".rfb", st).innerHTML = good ? `📣 <b>Draußen jubelt jemand:</b> „Wow! Die Person da drin spricht fließend Chinesisch!“` : `📣 <b>Draußen:</b> „Hä? Das ergibt keinen Sinn …“ <span class="muted">(Schau nochmal ins Regelbuch.)</span>`;
        App.sfx(good ? "good" : "bad");
        setTimeout(() => { r++; round(); }, 1700);
      });
    }
    function end() {
      st.innerHTML = `<p style="font-family:var(--font-head);font-size:1.3rem;margin:0">${ok} von ${order.length} Zetteln richtig beantwortet. Von außen wirkst du wie jemand, der Chinesisch kann.</p>`;
      $(".rend", el).innerHTML = `<div class="grid2"><div class="box yellow">
          <p><b>Die Übersetzung deines Gesprächs:</b></p>
          <ul class="clean">${rules.map(x => `<li>„${x.de[0]}“ → du: „${x.de[1]}“</li>`).join("")}</ul>
          <p style="font-family:var(--font-head);font-size:1.15rem;margin:0">Du hast auf „Verstehst du Chinesisch?“ mit „Natürlich!“ geantwortet. Und behauptet, ein Mensch zu sein (okay, das stimmt). <br>Verstehst du Chinesisch?</p>
        </div><div>
          <div class="box"><p><b>Searles Argument:</b> Genau so arbeite ein Computer – er verschiebt Symbole nach Regeln, ohne ihre Bedeutung zu kennen. Also verstehe er nichts, egal wie überzeugend er wirkt.</p>
          <p><b>Die Gegenargumente:</b> Vielleicht versteht nicht die Person, aber das <i>ganze System</i> (Person + Buch + Zimmer)? Und: Ein LLM hat kein fertiges Regelbuch, sondern hat seine „Regeln“ selbst aus Milliarden Beispielen gelernt. Ist das dasselbe? Und woher weißt <i>du</i>, dass deine Neuronen nicht auch „nur“ Signale nach Regeln verschieben?</p></div>
          ${toki("Ich fühle mich ertappt. Glaube ich. Oder ich schreibe nur, was jemand in meiner Lage schreiben würde.")}
        </div></div>`;
      decorate(el);
      App.addXP(15, "Im Chinesischen Zimmer");
      App.achieve("room", "Raus aus dem Zimmer", "Du hast fließend Chinesisch gesprochen, ohne es zu können.");
    }
    round();
  };

  /* ======================================================
     LEVEL 10 – Debatte
     ====================================================== */
  W.debate = function (el) {
    const st = App.state;
    el.innerHTML = `<div style="display:grid;grid-template-columns:auto 1fr auto;gap:1rem;align-items:center;font-family:var(--font-head)">
        <span>🦜 Papagei</span><input type="range" class="ds" min="0" max="100" value="${st.debate ?? 50}"><span>Prophet 🔮</span></div>
      <p class="dl center" style="font-weight:700;margin:.6rem 0 0"></p>
      <p class="center" style="margin-top:.8rem"><button class="btn pink lock">📌 Position festhalten</button></p>
      <div class="dfb"></div>`;
    const s = $(".ds", el);
    const label = v => v < 20 ? "Klar Papagei: Da ist niemand, der versteht." : v < 42 ? "Eher Papagei – aber mit Fragezeichen." : v <= 58 ? "Unentschieden. Ehrlich gesagt: die vielleicht ehrlichste Position." : v < 80 ? "Eher Prophet – da passiert mehr als Nachplappern." : "Klar Prophet: Das ist eine neue Form von Verstehen.";
    const upd = () => { $(".dl", el).textContent = label(+s.value); };
    s.oninput = upd; upd();
    $(".lock", el).onclick = () => {
      st.debate = +s.value; App.save();
      $(".dfb", el).innerHTML = `<div class="box mint" style="margin-top:1rem">Notiert! Kleiner Trost: In einer großen Umfrage unter Sprach-KI-Forschenden (2022) war die Fachwelt bei der Frage, ob Modelle, die nur mit Text trainiert werden, Sprache „verstehen“ können, <b>ziemlich genau in zwei Hälften gespalten</b>. Du bist in guter Gesellschaft – egal wo dein Regler steht.<br><br><b>Deine Aufgabe:</b> Finde das stärkste Argument der <i>anderen</i> Seite. Kannst du es in einem Satz sagen?</div>`;
      App.sfx("good");
      if (!el.dataset.xp) { el.dataset.xp = 1; App.addXP(10, "Position bezogen"); }
    };
  };

  /* ======================================================
     FINALE – Thesen & Profil
     ====================================================== */
  W.theses = function (el) {
    const st = App.state;
    st.theses = st.theses || {};
    el.innerHTML = DATA.theses.map((t, i) => `<div class="thesis"><div class="tx">${i + 1}. ${t.t}</div>
      <input type="range" min="0" max="100" value="${st.theses[i] ?? 50}" data-i="${i}">
      <div class="scale"><span>👎 stimme gar nicht zu</span><span>🤷 unentschieden</span><span>stimme voll zu 👍</span></div></div>`).join("") +
      `<p class="center muted">Fertig? Dann klick auf <b>Weiter →</b> zu deinem Profil.</p>`;
    let moved = 0;
    $$("input", el).forEach(r => r.oninput = () => {
      st.theses[r.dataset.i] = +r.value; App.save();
      if (++moved === 20) App.addXP(15, "Thesen bewertet");
    });
  };

  W.profile = function (el) { W.on_profile(el); };
  W.on_profile = function (el) {
    const st = App.state, th = st.theses || {};
    const vals = DATA.theses.map((t, i) => th[i] ?? 50);
    const untouched = vals.every(v => v === 50);
    const score = DATA.theses.reduce((s, t, i) => s + t.dir * (vals[i] - 50), 0) / (DATA.theses.length * 50);
    const spread = Math.sqrt(vals.reduce((s, v) => s + (v - 50) ** 2, 0) / vals.length);
    const P = untouched ? { e: "🗿", n: "Die Sphinx", d: "Du hast keinen einzigen Regler bewegt. Auch eine Haltung! Oder ein Test, ob ich das merke. Ich hab's gemerkt.", q: "Geh zurück und trau dich. Niemand sieht's." }
      : score > .35 ? { e: "🚀", n: "Team Zukunft-jetzt", d: "Du siehst in KI vor allem Chancen und hast wenig Angst vor Kontrollverlust. Die Werbeabteilungen der Tech-Firmen lieben dich.", q: "Wer verdient eigentlich an deiner Begeisterung – und wer bezahlt dafür?" }
      : score > .1 ? { e: "🧐", n: "Neugierige:r Optimist:in", d: "Du bist offen für KI, aber nicht naiv. Du willst mitmachen, aber mit Gurt.", q: "Wo hast du heute schon KI vertraut, ohne es zu merken?" }
      : score >= -.1 ? (spread < 18 ? { e: "🤹", n: "Ambivalenz-Profi", d: "Du bist bei fast allem unentschieden. Das kann Weisheit sein – oder Vermeidung.", q: "Bei welcher These würdest du dich festlegen, wenn du müsstest? Warum gerade da?" } : { e: "⚖️", n: "Die Waage", d: "Du hast starke Meinungen – aber in beide Richtungen. Mal optimistisch, mal skeptisch. Du denkst Fall für Fall.", q: "Was verbindet die Thesen, bei denen du skeptisch warst?" })
      : score > -.35 ? { e: "🔍", n: "Kritische:r Beobachter:in", d: "Du siehst die Risiken: Daten, Arbeit, Macht, Energie. Du lässt dich nicht vom Hype mitreißen.", q: "Welche echten Chancen übersiehst du vielleicht, weil du vor allem die Risiken siehst?" }
      : { e: "🔌", n: "Team Stecker-ziehen", d: "Du bist sehr skeptisch. Vermutlich hast du diese Website mit gerunzelter Stirn gelesen. Zu Recht – sie wurde ja von einer KI geschrieben.", q: "Wenn KI nicht verschwindet: Wie willst du sie mitgestalten statt nur abzulehnen?" };
    const deb = st.debate;
    el.innerHTML = `<div class="grid2"><div class="box profile">
        <div class="pe">${P.e}</div><h2>${P.n}</h2><p>${P.d}</p>
        <div class="box pink" style="text-align:left;box-shadow:none"><b>🃏 Deine persönliche Gegenfrage:</b><br>${P.q}</div>
      </div><div>
        <h3>Deine Antworten im Überblick</h3>
        ${DATA.theses.map((t, i) => `<div class="meter" style="grid-template-columns:1fr 120px 40px"><span style="font-weight:400;font-size:.85rem">${t.t}</span><div class="bar"><i style="width:${vals[i]}%;background:${vals[i] > 55 ? "var(--green)" : vals[i] < 45 ? "var(--pink)" : "var(--yellow)"}"></i></div><span>${vals[i]}</span></div>`).join("")}
        ${deb != null ? `<p style="margin-top:1rem"><b>Papagei oder Prophet?</b> Du standest bei ${deb}/100 – ${deb < 42 ? "eher 🦜" : deb > 58 ? "eher 🔮" : "genau dazwischen 🤷"}.</p>` : ""}
        <div class="callout"><b>Diskussions-Tipp:</b> Vergleicht eure Profile in der Gruppe. Interessant sind nicht die Unterschiede an sich, sondern die <b>Gründe</b> dahinter.</div>
      </div></div>`;
  };

  /* ---------- Hook beim Folienwechsel ---------- */
  W.onSlide = function (level, i, slide) {
    const fd = $("#finalDeck", slide);
    if (fd) App.renderDeck(fd);
  };

  /* ---------- Vergleichstabelle: Spalten-Highlight ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    const t = document.getElementById("cmpTable");
    if (!t) return;
    t.addEventListener("mouseover", (e) => {
      const c = e.target.closest("td,th"); if (!c) return;
      const idx = c.cellIndex;
      $$("td,th", t).forEach(x => x.classList.toggle("hc", x.cellIndex === idx && idx > 0));
    });
    t.addEventListener("mouseleave", () => $$(".hc", t).forEach(x => x.classList.remove("hc")));
  });

  window.Widgets = W;
})();
