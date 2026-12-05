# Papagei oder Prophet? – Wie Sprach-KI funktioniert

Ein interaktives Spiel in 10 Leveln plus Finale, das erklärt, wie große Sprachmodelle (LLMs) funktionieren, sie mit anderen KI-Formen vergleicht (Regel-KI, Machine Learning, generative KI, Agenten, agentische Systeme) und alles der menschlichen Intelligenz gegenüberstellt. Gedacht als **Boundary Object**: Es soll Gespräche und kritisches Nachdenken über KI anstoßen.

## ☕ Die gemütliche Runde
Auf der Startseite gibt es den Knopf **„Lieber gemütlich?“**. Er startet eine eigene, ruhige Tour (15 kurze Seiten, ca. 20 Minuten) für alle, die KI ohne Fachwörter erklärt bekommen möchten: große Schrift (3 Stufen), Lückentext-Spiel, „Stimmt das?“-Rätsel, ein Übungs-Anruf gegen Schockanrufe mit KI-Stimmen, ein kleines Wörterbuch für die Nachrichten und ein Merkzettel zum Ausdrucken für den Kühlschrank.
- Direkt-Link (z. B. für Oma): `index.html#gemuetlich`
- Wer zuletzt in der gemütlichen Runde war, landet beim nächsten Öffnen automatisch wieder an derselben Stelle.
- Inhalte der Spiele stehen oben in `js/gemuetlich.js`, die Seiten selbst in `index.html` (Abschnitt `id="gemuetlich"`).

## Impressum & Datenschutz
`impressum.html` und `datenschutz.html` enthalten die Anbieterangaben. Wenn neue Funktionen dazukommen (Statistik, Videos, Kontaktformular, eigene Domain …), die Datenschutzerklärung anpassen. Links dazu stehen unten auf der Startseite, auf der Level-Karte, im Finale und am Ende der gemütlichen Runde.

## Starten
Einfach **`index.html`** doppelklicken. Läuft komplett offline im Browser, ohne Internet und ohne Installation.

## Online stellen mit GitHub Pages
1. Alle Dateien (index.html, impressum.html, datenschutz.html, README.md, Ordner css und js) in ein GitHub-Repository hochladen.
2. Im Repository: Settings → Pages → „Deploy from a branch“ → Branch `main`, Ordner `/ (root)` → Save.
3. Nach ca. 1 Minute ist die Seite unter `https://<dein-name>.github.io/<repo-name>/` erreichbar.

## Spielstand auf ein anderes Gerät mitnehmen
Über 👤 oben in der Leiste legt man einen Spielernamen an und bekommt einen **persönlichen Spielstand-Link**. Den schickt man sich selbst (z. B. per WhatsApp) und öffnet ihn auf dem anderen Gerät. Fertig: Man spielt dort weiter.
- Es gibt keinen Server: Der Spielstand steckt im Link selbst. Der Link ist ein Schnappschuss, nach dem Weiterspielen also einen neuen holen.
- Mehrere Leute an einem Gerät: Unter 👤 → „Neue:n Spieler:in starten“ (vorher den eigenen Link sichern).
- Nicht datensicher: Wer den Link hat, sieht den Spielstand (Name, Punkte, Thesen-Antworten).

## Steuerung
- Maus/Touch oder **← →** Pfeiltasten zum Blättern
- Gelb unterstrichene Begriffe anklicken → Erklärung + Vergleich mit dem Menschen (alle im 📖 Glossar)
- 🃏 = gesammelte Zweifel-Karten (im Finale druckbar zum Ausschneiden)
- 🔇/🔊 = Soundeffekte an/aus
- Direkt zu einem Level springen: `index.html#level-5`
- Fortschritt wird im Browser gespeichert; zurücksetzen über die Level-Karte

## Die Level
1. Mensch oder Maschine? – Turing-Test, ELIZA-Effekt
2. Die KI-Familie – KI ⊃ ML ⊃ Deep Learning ⊃ Generative KI ⊃ LLM, Agenten (Sortierspiel)
3. Tokens – Tokenizer zum Ausprobieren, Erdbeer-Problem, Sprach-Ungerechtigkeit
4. Embeddings – Bedeutungs-Landkarte, Wort-Rechnen, Bias
5. Nächstes-Wort-Vorhersage – Mini-Sprachmodell mit Temperatur-Regler
6. Training – Lese-Rechner, Gradientenabstieg zum Selberdrehen, RLHF & Clickwork
7. Attention & Kontextfenster – Transformer, Gedächtnis
8. Halluzinationen – Lügendetektor-Spiel
9. Agenten & agentische Systeme – Party-Agent-Simulator, Fehler-Kaskade, große Vergleichstabelle
10. Mensch vs. Maschine – Quiz, Chinesisches Zimmer, Debatte
Finale – Thesen-Barometer, KI-Profil, Zweifel-Deck, Plot-Twist, Quellen

## Dateien
- `index.html` – Struktur und alle Texte
- `css/style.css` – Gestaltung
- `js/data.js` – Glossar, Zweifel-Karten, Quiz-Inhalte, Quellen (hier lassen sich Inhalte leicht anpassen)
- `js/app.js` – Spiel-Engine (Navigation, Punkte, Glossar, Karten)
- `js/levels.js` – alle interaktiven Spiele
- `js/gemuetlich.js` – die gemütliche Runde (Spiele, Schriftgröße, Merkzettel)
- `impressum.html`, `datenschutz.html` – rechtliche Seiten

Hinweis: Diese Website wurde von einem Sprachmodell (Claude) geschrieben. Bitte prüft die Quellen im Finale selbst.
