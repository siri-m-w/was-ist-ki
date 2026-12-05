/* =========================================================
   DIE GEMÜTLICHE RUNDE
   Einfache Tour mit großer Schrift und kleinen
   Mitmach-Spielen. Wird nach app.js und levels.js geladen.
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const st = () => App.state;
  const W = window.Widgets || (window.Widgets = {});
  const toki = (txt) => `<div class="toki kk-toki"><div class="bubble"><b class="who">TOKI</b>${txt}</div></div>`;

  /* ---------- Inhalte ---------- */
  const WHERE = [
    ["🗺️", "Das Navi", "Es berechnet den schnellsten Weg und weiß sogar, wo gerade Stau ist."],
    ["📧", "Der Werbe-Filter in E-Mails", "Er sortiert Werbung und Betrugs-Mails automatisch aus. Meistens jedenfalls."],
    ["📷", "Die Handy-Kamera", "Sie erkennt Gesichter, damit sie scharf werden, und macht Fotos im Dunkeln heller."],
    ["🗣️", "Alexa und Siri", "Sie verstehen, was du sagst: „Wie wird das Wetter morgen?“"],
    ["🌍", "Der Übersetzer", "Er übersetzt Speisekarten, Briefe oder sogar Gespräche in andere Sprachen."],
    ["📺", "„Das könnte dir auch gefallen“", "Mediathek und YouTube merken sich, was du gern schaust, und schlagen Ähnliches vor."],
    ["🏥", "Beim Arzt", "KI hilft, auf Röntgenbildern Auffälligkeiten zu entdecken. Entscheiden tut aber der Arzt oder die Ärztin."],
    ["🏦", "Bei der Bank", "Sie schlägt Alarm, wenn mit deiner Karte plötzlich etwas Ungewöhnliches passiert."]
  ];
  const WORDS = [
    ["🤖", "KI", "Künstliche Intelligenz: Computerprogramme, die Dinge können, für die man früher Menschen brauchte."],
    ["💬", "ChatGPT", "Das bekannteste Programm, mit dem man schriftlich oder mündlich „plaudern“ kann. Es gehört der Firma OpenAI aus Amerika."],
    ["🗨️", "Chatbot", "Das allgemeine Wort für so ein Plauder-Programm. „Bot“ kommt von Roboter."],
    ["✍️", "Prompt", "Die Frage oder Bitte, die man der KI schreibt. Zum Beispiel: „Schreib mir ein Rezept für Waffeln.“"],
    ["📋", "Algorithmus", "Eine genaue Schritt-für-Schritt-Anleitung für den Computer. Wie ein Kochrezept, das der Computer ganz wörtlich nimmt."],
    ["🗂️", "Daten", "Alles, was ein Computer speichern kann: Texte, Fotos, Zahlen, was man anklickt. Für die KI sind Daten das Futter, aus dem sie lernt."],
    ["🎭", "Deepfake", "Ein mit KI gefälschtes Foto, Video oder eine gefälschte Stimme, die täuschend echt wirkt."],
    ["🌀", "Halluzination", "So nennt man es, wenn eine KI etwas erfindet und es trotzdem ganz überzeugt behauptet."],
    ["☁️", "Cloud", "Englisch für „Wolke“. Gemeint sind große Computer irgendwo auf der Welt, auf denen zum Beispiel deine Fotos gespeichert sind."],
    ["🦾", "KI-Agent", "Eine KI, die nicht nur redet, sondern selbst Dinge erledigt, zum Beispiel etwas im Internet bestellt."]
  ];
  const GAPS = [
    { s: "Kaffee und", o: ["Kuchen", "Kartoffeln", "Kugelschreiber"], a: 0 },
    { s: "Alle meine", o: ["Socken", "Entchen", "Enkel"], a: 1 },
    { s: "Morgenstund hat Gold im", o: ["Keller", "Schrank", "Mund"], a: 2 },
    { s: "Wer anderen eine Grube gräbt,", o: ["fällt selbst hinein", "hat bald ein Loch", "braucht eine Schaufel"], a: 0 }
  ];
  const FACTS = [
    { t: "Johann Wolfgang von Goethe hat das Gedicht „Der Erlkönig“ geschrieben.", ok: true,
      e: "Goethe hat den „Erlkönig“ im Jahr 1782 geschrieben. Hier lag Toki richtig." },
    { t: "Die ersten Menschen sind im Jahr 1972 auf dem Mond gelandet.", ok: false,
      e: "Die erste Mondlandung war im Juli 1969. Im Jahr 1972 waren die bisher letzten Menschen dort. Das klingt also fast richtig, und genau das ist das Gemeine daran." },
    { t: "Konrad Adenauer, der erste Bundeskanzler, hat eine Wurst aus Soja erfunden und dafür ein Patent bekommen.", ok: true,
      e: "Das stimmt wirklich! Im Ersten Weltkrieg, als Fleisch knapp war, erfand er die „Friedenswurst“. Ein Patent dafür bekam er in England. Klingt ausgedacht, ist aber wahr." }
  ];
  const FRIDGE = [
    "<b>KI ist ein Computerprogramm.</b> Kein Mensch, kein Geist, kein Zauber.",
    "<b>Sie ergänzt Wort für Wort,</b> wie bei einem Lückentext. Darin ist sie sehr geschickt.",
    "<b>Sie klingt immer sicher, hat aber nicht immer recht.</b> Wichtiges nachprüfen!",
    "<b>Nichts Geheimes eintippen:</b> keine PIN, keine Passwörter, keine Kontonummer.",
    "<b>Fotos und Stimmen können gefälscht sein.</b> Nicht alles, was echt wirkt, ist echt.",
    "<b>Geld am Telefon?</b> Auflegen, selbst zurückrufen, nach dem Codewort fragen."
  ];

  /* ---------- Kärtchen zum Aufklappen ---------- */
  function tiles(el, items, cls) {
    el.innerHTML = `<div class="kk-tiles ${cls || ""}">${items.map(([e, n, d]) =>
      `<button class="kk-tile" type="button" aria-expanded="false"><span class="kk-te" aria-hidden="true">${e}</span><span class="kk-tn kk-say">${n}</span><span class="kk-td kk-say">${d}</span><span class="kk-tm" aria-hidden="true">antippen</span></button>`).join("")}</div>`;
    $$(".kk-tile", el).forEach(b => b.onclick = () => {
      const o = b.classList.toggle("open");
      b.setAttribute("aria-expanded", o);
      App.sfx("flip");
    });
  }
  W.kk_where = (el) => tiles(el, WHERE);
  W.kk_words = (el) => tiles(el, WORDS, "words");

  /* ---------- Lückentext ---------- */
  W.kk_gaps = function (el) {
    let k = 0, hits = 0;
    el.innerHTML = `<div class="box kk-quiz"><div class="kk-qcount"></div><p class="kk-sentence"></p><div class="kk-opts"></div><p class="kk-fb" aria-live="polite"></p><div class="kk-next"></div></div><div class="kk-after hidden"></div>`;
    const box = $(".kk-quiz", el);
    function show() {
      const g = GAPS[k];
      $(".kk-qcount", box).textContent = `Satz ${k + 1} von ${GAPS.length}`;
      $(".kk-sentence", box).innerHTML = `${g.s} <span class="kk-gap">…</span>`;
      $(".kk-fb", box).textContent = "";
      $(".kk-next", box).innerHTML = "";
      const opts = $(".kk-opts", box);
      opts.innerHTML = g.o.map((o, i) => `<button class="btn white kk-opt" data-i="${i}">${o}</button>`).join("");
      $$(".kk-opt", opts).forEach(b => b.onclick = () => pick(+b.dataset.i));
    }
    function pick(i) {
      const g = GAPS[k], right = i === g.a;
      if (right) hits++;
      $$(".kk-opt", box).forEach(b => { b.disabled = true; if (+b.dataset.i === g.a) b.classList.add("right"); else if (+b.dataset.i === i) b.classList.add("other"); });
      $(".kk-gap", box).textContent = g.o[i];
      $(".kk-gap", box).classList.add("filled");
      $(".kk-fb", box).innerHTML = right ? "Genau! 🎉 So hätten es fast alle gesagt." : `Auch hübsch! 😄 Die meisten Menschen hätten aber „${g.o[g.a]}“ gesagt.`;
      App.sfx(right ? "good" : "click");
      const last = k === GAPS.length - 1;
      $(".kk-next", box).innerHTML = `<button class="btn ${last ? "pink" : "blue"}">${last ? "Und was hat das mit KI zu tun? →" : "Nächster Satz →"}</button>`;
      $(".kk-next button", box).onclick = () => { if (last) finish(); else { k++; show(); } };
    }
    function finish() {
      box.classList.add("hidden");
      const after = $(".kk-after", el);
      after.classList.remove("hidden");
      after.innerHTML = `
        <div class="grid2">
          <div>
            <p class="kk-big">Du hast ${hits} von ${GAPS.length} Sätzen so ergänzt, wie es die meisten tun würden.</p>
            <p>Ist dir etwas aufgefallen? Du musstest gar nicht lange nachdenken. Du <b>wusstest</b> einfach, wie es weitergeht, weil du diese Sätze schon hundertmal gehört hast.</p>
            <p><b>Genau so funktioniert ChatGPT.</b> Es hat unvorstellbar viele Texte gelesen und überlegt bei jedem Schritt nur: Welches Wort kommt jetzt am wahrscheinlichsten? Dann das nächste. Und das nächste. Wort für Wort entsteht so eine ganze Antwort.</p>
          </div>
          <div>
            <div class="box">
              <p><b>So ungefähr „überlegt“ die KI bei „Kaffee und …“:</b></p>
              <div class="kk-bars">
                ${[["Kuchen", 78], ["Milch", 12], ["Zucker", 7], ["Kekse", 3]].map(([w, p]) => `<div class="kk-bar"><span>${w}</span><div><i style="width:${p}%"></i></div><span>${p} %</span></div>`).join("")}
              </div>
              <p class="muted" style="font-size:.8em;margin:0">Die Zahlen sind zur Veranschaulichung ausgedacht.</p>
            </div>
            ${toki("Das ist mein ganzes Geheimnis. Pssst! 🤫 Ich rate einfach immer das nächste Wort. Nur eben sehr, sehr geschickt.")}
          </div>
        </div>
        <p class="center"><button class="btn white small kk-again">↺ Lückentext noch einmal spielen</button></p>`;
      App.decorate(after);
      $(".kk-again", after).onclick = () => { k = 0; hits = 0; after.classList.add("hidden"); box.classList.remove("hidden"); show(); };
      App.sfx("win");
    }
    show();
  };

  /* ---------- Stimmt das? ---------- */
  W.kk_facts = function (el) {
    let k = 0, hits = 0;
    el.innerHTML = `<div class="kk-factbox"></div><div class="kk-after hidden"></div>`;
    const box = $(".kk-factbox", el);
    function show() {
      const f = FACTS[k];
      box.innerHTML = `
        <div class="kk-qcount">Behauptung ${k + 1} von ${FACTS.length}</div>
        ${toki(f.t)}
        <div class="kk-sure"><span>Wie sicher ist sich Toki?</span><div><i></i></div><b>100 %</b></div>
        <div class="kk-opts two"><button class="btn green kk-opt" data-a="1">👍 Das stimmt</button><button class="btn white kk-opt" data-a="0">👎 Das stimmt nicht</button></div>
        <div class="kk-fb" aria-live="polite"></div><div class="kk-next"></div>`;
      App.decorate(box);
      $$(".kk-opt", box).forEach(b => b.onclick = () => { b.classList.add("picked"); pick(b.dataset.a === "1"); });
    }
    function pick(said) {
      const f = FACTS[k], right = said === f.ok;
      if (right) hits++;
      $$(".kk-opt", box).forEach(b => b.disabled = true);
      $(".kk-fb", box).innerHTML = `<div class="box ${f.ok ? "green" : "pink"}"><p><b>${right ? "Richtig getippt! 🎉" : "Gar nicht so leicht! 🙂"}</b> ${f.ok ? "Es stimmt." : "Es stimmt nicht."}</p><p style="margin:0">${f.e}</p></div>`;
      App.sfx(right ? "good" : "click");
      const last = k === FACTS.length - 1;
      $(".kk-next", box).innerHTML = `<button class="btn ${last ? "pink" : "blue"}">${last ? "Was lernen wir daraus? →" : "Nächste Behauptung →"}</button>`;
      $(".kk-next button", box).onclick = () => { if (last) finish(); else { k++; show(); } };
    }
    function finish() {
      box.classList.add("hidden");
      const after = $(".kk-after", el);
      after.classList.remove("hidden");
      after.innerHTML = `
        <p class="kk-big">Du hast ${hits} von ${FACTS.length} richtig eingeschätzt.</p>
        <p>Aber hast du's gemerkt? <b>Toki war sich bei allen drei Sätzen gleich sicher.</b> Bei den wahren genauso wie bei dem falschen.</p>
        <p>So ist es auch bei echten KI-Programmen: Sie sagen Falsches im selben überzeugten Ton wie Richtiges. Man kann es ihnen nicht anhören. Und manchmal klingt gerade das Wahre erfunden (die Wurst!) und das Falsche völlig normal (1972).</p>
        <div class="box yellow kk-note"><p style="margin:0"><b>Darum:</b> Bei wichtigen Dingen immer noch einmal nachprüfen, zum Beispiel in der Zeitung, im Lexikon oder bei jemandem, der sich auskennt.</p></div>
        <p class="center" style="margin-top:1rem"><button class="btn white small kk-again">↺ Noch einmal raten</button></p>`;
      $(".kk-again", after).onclick = () => { k = 0; hits = 0; after.classList.add("hidden"); box.classList.remove("hidden"); show(); };
    }
    show();
  };

  /* ---------- Der Anruf ---------- */
  W.kk_call = function (el) {
    const OPTS = [
      { e: "💶", t: "Schnell zur Bank gehen und das Geld holen", good: false,
        f: "Genau darauf hoffen die Betrüger. Und ehrlich: Das kann jedem passieren, wenn eine vertraute Stimme weint und drängelt. Darum gilt: <b>Sobald am Telefon Geld verlangt wird, erst einmal auflegen.</b> Ein echter Notfall verträgt fünf Minuten zum Nachprüfen." },
      { e: "📞", t: "Auflegen und selbst unter der bekannten Nummer anrufen", good: true,
        f: "Goldrichtig! Auflegen und selbst anrufen, unter der Nummer, die du schon kennst. Meistens meldet sich dann die echte Person, ganz entspannt beim Abendbrot." },
      { e: "🔑", t: "Nach unserem Familien-Codewort fragen", good: true,
        f: "Sehr schlau! Eine KI kann zwar eine Stimme nachmachen, aber sie kennt euer Codewort nicht. Kann der Anrufer es nicht sagen: sofort auflegen." }
    ];
    el.innerHTML = `
      <div class="kk-call">
        <div class="kk-phone" aria-hidden="true"><div class="kk-ring">📱</div><div><b>Anruf</b><br><span>Unbekannte Nummer</span></div></div>
        <div class="kk-callmsg box"><p class="kk-say" style="margin:0"><i>„Hallo, ich bin's! Erkennst du mich nicht? … Mir ist etwas Schlimmes passiert, ich hatte einen Unfall. Ich brauche ganz schnell Geld, sonst bekomme ich großen Ärger! Bitte sag niemandem etwas, es ist mir so peinlich!“</i></p></div>
        <p style="margin:.6rem 0"><b>Die Stimme klingt genau wie jemand aus deiner Familie. Was machst du?</b></p>
        <div class="kk-callopts">${OPTS.map((o, i) => `<button class="btn white kk-copt" data-i="${i}"><span aria-hidden="true">${o.e}</span> ${o.t}</button>`).join("")}</div>
        <div class="kk-fb" aria-live="polite"></div>
      </div>`;
    $$(".kk-copt", el).forEach(b => b.onclick = () => {
      const o = OPTS[+b.dataset.i];
      $$(".kk-copt", el).forEach(x => x.classList.remove("sel"));
      b.classList.add("sel", o.good ? "right" : "other");
      $(".kk-fb", el).innerHTML = `<div class="box ${o.good ? "green" : "pink"}"><p style="margin:0">${o.good ? "✅" : "🛑"} ${o.f}</p></div>`;
      App.sfx(o.good ? "good" : "bad");
    });
  };

  /* ---------- Kühlschrank-Merkzettel ---------- */
  W.kk_fridge = function (el) {
    el.innerHTML = `<div class="kk-fridge"><span class="kk-tape" aria-hidden="true"></span><h3>☕ Mein KI-Merkzettel</h3><ol>${FRIDGE.map(x => `<li>${x}</li>`).join("")}</ol></div>`;
  };
  function printFridge() {
    const pa = $("#printarea");
    pa.className = "fridge";
    pa.innerHTML = `<div class="kk-pnote"><h1>☕ Mein KI-Merkzettel</h1><ol>${FRIDGE.map(x => `<li>${x}</li>`).join("")}</ol>
      <p class="kk-pfoot">Polizei-Notruf: <b>110</b> &nbsp;·&nbsp; Die echte Polizei ruft nie mit der 110 an und holt nie Geld oder Schmuck ab.</p></div>`;
    window.print();
  }
  window.addEventListener("afterprint", () => { const pa = $("#printarea"); if (pa && pa.classList.contains("fridge")) { pa.className = ""; pa.innerHTML = ""; } });

  /* ---------- Schriftgröße ---------- */
  const SIZES = [17, 19, 21.5];
  const SIZE_NAMES = ["normal", "groß", "sehr groß"];
  function sizeIdx() { const i = st().kkSize; return (i === 0 || i === 1 || i === 2) ? i : 1; }
  function applySize() {
    const on = document.body.classList.contains("cozy");
    document.documentElement.style.fontSize = on ? SIZES[sizeIdx()] + "px" : "";
    const l = $("#btnTextSize .lbl");
    if (l) l.innerHTML = `Schrift<span class="kk-sz">: ${SIZE_NAMES[sizeIdx()]}</span>`;
  }
  function nextSize() {
    st().kkSize = (sizeIdx() + 1) % SIZES.length;
    App.save(); applySize();
    App.toast(`<b>🔍 Schrift: ${SIZE_NAMES[sizeIdx()]}</b>Nochmal tippen für die nächste Größe.`, "", 2200);
  }

  /* ---------- Ein- und Ausschalten ---------- */
  window.Cozy = {
    onToggle(on) {
      applySize();
      if (!on && st().mode === "kk") { st().mode = null; App.save(); }
    }
  };
  function start(slide) { App.openLevel("kk", slide || 0); }

  // Merken der Stelle beim Umblättern
  const prevOnSlide = W.onSlide;
  W.onSlide = function (level, i, slide) {
    if (prevOnSlide) prevOnSlide(level, i, slide);
    if (level !== "kk") return;
    st().mode = "kk"; st().kkSlide = i; App.save();
  };

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-kk-start]")) { e.preventDefault(); start(0); }
    if (e.target.closest("#btnTextSize")) nextSize();
    if (e.target.closest("#kkPrint")) printFridge();
  });

  document.addEventListener("DOMContentLoaded", () => {
    const slides = $$("#gemuetlich .slide");
    slides.forEach((s, i) => { const k = $(".kk-step", s); if (k) k.textContent = `Seite ${i + 1} von ${slides.length}`; });
    applySize();
    if (/^#gemuetlich/.test(location.hash)) {
      history.replaceState(null, "", location.href.split("#")[0]);
      start(0);
    } else if (!location.hash && st().mode === "kk") {
      const s = Math.min(+st().kkSlide || 0, slides.length - 1);
      start(s);
      if (s > 0) App.toast("<b>☕ Willkommen zurück!</b>Wir machen da weiter, wo du aufgehört hast.", "", 5000);
    }
  });
})();
