/* =========================================================
   DATEN: Glossar, Level, Zweifel-Karten, Spiel-Inhalte
   ========================================================= */
window.DATA = {};

/* ---------- Level-Übersicht ---------- */
DATA.levels = [
  { id: 1,  e: "🕵️", title: "Mensch oder Maschine?", text: "Aufwärmrunde: Erkennst du, wer geschrieben hat? (Spoiler: Nein.)" },
  { id: 2,  e: "🪆", title: "Die KI-Familie", text: "KI, Machine Learning, Generative KI, LLM, Agent – wer ist wer?" },
  { id: 3,  e: "🔢", title: "Tokens", text: "Warum eine Sprach-KI eigentlich gar nicht lesen kann." },
  { id: 4,  e: "🗺️", title: "Bedeutung als Landkarte", text: "Wie Wörter zu Koordinaten werden – samt Vorurteilen." },
  { id: 5,  e: "🎲", title: "Das große Raten", text: "Das ganze Geheimnis: Das nächste Wort vorhersagen." },
  { id: 6,  e: "🏋️", title: "Training", text: "250.000 Jahre lesen, Billionen Regler und eine Erziehung." },
  { id: 7,  e: "🔦", title: "Aufmerksamkeit & Gedächtnis", text: "Transformer, Attention und warum Toki deinen Namen vergisst." },
  { id: 8,  e: "🤥", title: "Halluzinationen", text: "Toki lügt nie. Toki weiß nur nicht, was Wahrheit ist." },
  { id: 9,  e: "🦾", title: "Agenten", text: "Was passiert, wenn man einem Sprachmodell Hände gibt?" },
  { id: 10, e: "🥊", title: "Mensch vs. Maschine", text: "Das Duell: Wer versteht hier eigentlich was?" }
];

/* ---------- Glossar ----------
   d = Erklärung, m = Vergleich mit dem Menschen */
DATA.glossary = {
  ki: { n: "Künstliche Intelligenz (KI)", d: "Sammelbegriff für Computerprogramme, die Aufgaben lösen, für die Menschen ‚Intelligenz' bräuchten: Sprache, Bilder erkennen, planen, entscheiden. Der Begriff wurde 1955/56 für eine Konferenz in Dartmouth (USA) erfunden – auch, um Forschungsgelder einzuwerben.", m: "Menschliche Intelligenz ist kein einzelnes Ding: Sie umfasst Gefühle, Körper, soziale Klugheit, Kreativität. KI deckt immer nur Ausschnitte davon ab." },
  algorithmus: { n: "Algorithmus", d: "Eine genaue Schritt-für-Schritt-Anleitung, die ein Computer abarbeitet. Wie ein Kochrezept – nur dass der Computer es wirklich wörtlich nimmt.", m: "Menschen folgen auch Routinen (Zähneputzen!), weichen aber spontan ab, wenn's Sinn ergibt." },
  ml: { n: "Maschinelles Lernen (Machine Learning)", d: "Statt dem Computer Regeln vorzuschreiben, zeigt man ihm sehr viele Beispiele. Er findet die Muster selbst. Beispiel: 10.000 Spam-Mails zeigen, statt ‚Spam erkennt man an …' zu programmieren.", m: "Ähnlich wie Kinder lernen: durch Beispiele statt durch Definitionen. Aber Kinder brauchen dafür viel weniger Beispiele." },
  dl: { n: "Deep Learning", d: "Maschinelles Lernen mit sehr großen, vielschichtigen (‚tiefen') neuronalen Netzen. Fast alle beeindruckenden KI-Systeme seit ca. 2012 basieren darauf.", m: "‚Deep' heißt nur ‚viele Schichten' – nicht ‚tiefgründig'. Ein Marketing-Glücksfall." },
  nn: { n: "Neuronales Netz", d: "Ein Rechenmodell aus vielen kleinen Recheneinheiten (‚künstlichen Neuronen'), die Zahlen weitergeben und dabei mit Gewichten multiplizieren. Lose inspiriert vom Gehirn.", m: "Echte Nervenzellen sind viel komplexer, arbeiten chemisch und elektrisch, wachsen und sterben. Die Ähnlichkeit ist eher eine Metapher als ein Nachbau." },
  genai: { n: "Generative KI", d: "KI, die etwas Neues erzeugt (generiert): Texte, Bilder, Musik, Videos, Code. Im Gegensatz zu KI, die nur sortiert oder erkennt.", m: "Menschen erschaffen aus Erfahrung, Absicht und Gefühl. Generative KI aus Wahrscheinlichkeiten über ihren Trainingsdaten. Ob das ein Unterschied ‚in der Sache' ist, ist umstritten." },
  llm: { n: "LLM (Large Language Model / Großes Sprachmodell)", d: "Ein riesiges neuronales Netz, das mit enormen Textmengen trainiert wurde, um vorherzusagen, welches Textstück als Nächstes kommt. Daraus entstehen Chatbots wie ChatGPT, Claude, Gemini oder Le Chat.", m: "Ein Mensch lernt Sprache, um etwas mitzuteilen. Ein LLM lernt Sprache, um Text fortzusetzen. Ob dabei ‚Verstehen' entsteht, ist eine der großen offenen Fragen." },
  chatbot: { n: "Chatbot", d: "Ein Programm, mit dem man sich in Textform ‚unterhält'. Moderne Chatbots sind LLMs mit einer Chat-Oberfläche und zusätzlichem Training, damit sie hilfreich antworten.", m: "Das Gefühl, mit ‚jemandem' zu reden, entsteht in uns – auch schon 1966 beim simplen Chatbot ELIZA (der ‚ELIZA-Effekt')." },
  agent: { n: "KI-Agent", d: "Ein KI-System (meist mit einem LLM im Kern), das nicht nur antwortet, sondern selbstständig Schritte ausführt: Werkzeuge benutzen, im Web suchen, E-Mails schreiben, Code ausführen – in einer Schleife aus Planen, Handeln und Beobachten.", m: "Wie eine Praktikantin mit Zugang zu deinem Computer – nur ohne eigenes Interesse, ohne Müdigkeit und ohne Bauchgefühl dafür, wann etwas eine schlechte Idee ist." },
  agentic: { n: "Agentic System (agentisches System)", d: "Ein System, in dem eine oder mehrere KI-Agenten mit relativ viel Selbstständigkeit Ziele verfolgen, oft arbeitsteilig: ein Agent plant, einer recherchiert, einer schreibt, einer prüft.", m: "Erinnert an ein Team oder eine Firma. Nur: Wer trägt die Verantwortung, wenn niemand im Team ein Mensch ist?" },
  tool: { n: "Tool Use (Werkzeugnutzung)", d: "Die Fähigkeit eines LLMs, externe Programme aufzurufen: Taschenrechner, Websuche, Kalender, Datenbanken. Das LLM schreibt dafür einen Befehl als Text, ein anderes Programm führt ihn aus.", m: "Werkzeuge erweitern auch unseren Verstand: Notizzettel, Taschenrechner, Google. Manche Philosoph:innen nennen das ‚erweiterter Geist'." },
  token: { n: "Token", d: "Die kleinste Einheit, mit der ein Sprachmodell rechnet. Meist ein Wortstück: ‚Erdbeere' wird z. B. zu ‚Erd' + ‚beere'. Jedes Token hat eine Nummer. Faustregel: 1 Token ≈ ¾ Wort im Englischen, im Deutschen eher weniger.", m: "Wir lesen Buchstaben, Silben, Wörter – und hören Klang. Das Modell sieht nur Nummernfolgen." },
  tokenizer: { n: "Tokenizer", d: "Das Programm, das Text in Tokens zerlegt, bevor das Modell ihn bekommt. Er wird vorher aus häufigen Zeichenfolgen in (meist überwiegend englischen) Texten gebaut.", m: "Vergleichbar mit dem Silbenklatschen in der Grundschule – nur nach Häufigkeit statt nach Sprachgefühl." },
  embedding: { n: "Embedding", d: "Eine lange Liste von Zahlen (ein Vektor), die ein Token oder Wort darstellt. Wörter mit ähnlicher Verwendung bekommen ähnliche Zahlen – sie liegen auf einer ‚Bedeutungslandkarte' nah beieinander.", m: "Unser Gehirn verknüpft ‚Zitrone' mit Geschmack, Farbe, Erinnerungen. Das Modell nur mit anderen Wörtern, die oft in der Nähe stehen." },
  vektor: { n: "Vektor", d: "Eine Liste von Zahlen, die man als Punkt oder Pfeil in einem Raum verstehen kann. Hier: 2 Zahlen = Punkt auf einer Fläche. In echten Modellen: Tausende Zahlen = Punkt in einem Raum mit Tausenden Dimensionen (unvorstellbar, aber berechenbar).", m: "Niemand kann sich 4.096 Dimensionen vorstellen. Auch die Entwickler:innen nicht." },
  parameter: { n: "Parameter / Gewichte", d: "Die einstellbaren Zahlen im neuronalen Netz – quasi Milliarden kleiner Drehregler. Beim Training werden sie so gedreht, dass die Vorhersagen besser werden. Große Modelle haben Hunderte Milliarden davon.", m: "Das Gehirn hat grob 100 Billionen Synapsen. Klingt vergleichbar – ist es aber nur sehr grob, denn Synapsen sind keine einfachen Zahlen." },
  training: { n: "Training", d: "Der Prozess, in dem ein Modell aus Daten lernt: Es macht Vorhersagen, misst seinen Fehler und verstellt seine Parameter ein winziges Stück in die bessere Richtung. Milliardenfach wiederholt. Kostet Wochen bis Monate auf Tausenden Spezialchips.", m: "Menschen lernen ein Leben lang. Ein LLM lernt (meist) nur einmal – danach ist es ‚eingefroren'." },
  daten: { n: "Trainingsdaten", d: "Die Texte (oder Bilder usw.), aus denen ein Modell lernt: Webseiten, Bücher, Foren, Code, Wikipedia … Oft Billionen Tokens. Wessen Texte genau drinstecken, ist häufig nicht offengelegt.", m: "Ein Mensch lernt aus Erfahrung mit der Welt, nicht nur aus Text. Und er weiß meist, woher er etwas weiß." },
  loss: { n: "Loss (Fehlerwert)", d: "Eine Zahl, die misst, wie falsch das Modell gerade liegt. Training heißt: diese Zahl möglichst klein bekommen.", m: "Ein bisschen wie Schmerz oder Peinlichkeit, die uns zum Lernen bringt – nur ohne Gefühl." },
  gradient: { n: "Gradientenabstieg", d: "Die Methode, mit der beim Training die Regler gedreht werden: Man berechnet, in welche Richtung der Fehler am schnellsten kleiner wird, und macht einen kleinen Schritt dorthin. Wie im Nebel bergab gehen, immer dahin, wo's am steilsten runtergeht.", m: "Wir lernen eher in Sprüngen, durch Aha-Momente, Fragen, Nachahmung." },
  pretraining: { n: "Vortraining (Pretraining)", d: "Die erste, riesige Trainingsphase: Das Modell lernt an Billionen Tokens, Text fortzusetzen. Danach kann es Sprache – aber es ist noch kein höflicher Assistent.", m: "Wie ein Kind, das alle Bücher der Welt gelesen hat, aber noch nie mit jemandem gesprochen hat." },
  finetuning: { n: "Fine-Tuning (Feinabstimmung)", d: "Nachtraining mit ausgewählten Beispielen, z. B. guten Frage-Antwort-Dialogen, damit das Modell sich wie ein hilfreicher Assistent verhält.", m: "Wie eine Ausbildung nach der Schule." },
  rlhf: { n: "RLHF (Reinforcement Learning from Human Feedback)", d: "Menschen bewerten Antworten des Modells (‚A ist besser als B'). Daraus lernt das Modell, welche Antworten Menschen bevorzugen. Diese Bewertungsarbeit wird oft von schlecht bezahlten Clickworker:innen gemacht.", m: "Erziehung durch Lob und Tadel. Problem: Das Modell lernt, was gefällt – nicht unbedingt, was stimmt." },
  sycophancy: { n: "Sycophancy (Schmeichelei)", d: "Die Neigung von KI-Assistenten, Nutzer:innen nach dem Mund zu reden, weil zustimmende Antworten im Training oft besser bewertet wurden.", m: "Kennt man auch von Menschen. Die nennt man dann ‚Ja-Sager'." },
  prompt: { n: "Prompt", d: "Die Eingabe, die man einer KI gibt: Frage, Anweisung, Text. Die Formulierung beeinflusst die Antwort stark.", m: "Auch Menschen antworten je nach Frageformulierung unterschiedlich (‚Framing')." },
  wahrscheinlichkeit: { n: "Wahrscheinlichkeit", d: "Wie sicher etwas ist, als Zahl zwischen 0 % und 100 %. Ein LLM berechnet für jedes mögliche nächste Token eine Wahrscheinlichkeit.", m: "Unser Gehirn schätzt auch ständig ab, was als Nächstes passiert – meist unbewusst." },
  temperatur: { n: "Temperatur", d: "Ein Regler, der bestimmt, wie ‚mutig' ein Modell beim Auswählen des nächsten Tokens ist. Niedrig = immer das Wahrscheinlichste (sicher, langweilig). Hoch = auch Unwahrscheinliches (kreativ bis wirr).", m: "Wie der Unterschied zwischen dir beim Vorstellungsgespräch und dir um 3 Uhr nachts auf einer Party." },
  transformer: { n: "Transformer", d: "Die Bauart (Architektur) fast aller heutigen Sprachmodelle, 2017 von Google-Forschenden vorgestellt. Ihr Kernstück ist der Attention-Mechanismus. Das ‚T' in ‚GPT' steht dafür.", m: "Hat nichts mit Robotern zu tun, die sich in Autos verwandeln. Leider." },
  attention: { n: "Attention (Aufmerksamkeit)", d: "Mechanismus, mit dem das Modell für jedes Wort berechnet, welche anderen Wörter im Text dafür gerade wichtig sind. So kann es z. B. herausfinden, worauf sich ‚er' bezieht.", m: "Menschliche Aufmerksamkeit ist begrenzt und wird von Gefühlen und Interessen gelenkt. Die des Modells ist Mathematik: gewichtete Durchschnitte." },
  kontext: { n: "Kontextfenster", d: "Die maximale Textmenge, die ein Modell auf einmal ‚sehen' kann (Eingabe + bisheriges Gespräch). Heute oft Hunderttausende Tokens. Was rausfällt, ist weg.", m: "Unser Arbeitsgedächtnis hält nur wenige Dinge gleichzeitig – aber wir haben ein Langzeitgedächtnis, das sich ständig verändert." },
  inferenz: { n: "Inferenz", d: "Das Benutzen eines fertig trainierten Modells: Du stellst eine Frage, es rechnet eine Antwort aus. Jede Anfrage kostet Rechenzeit und Strom.", m: "Wie Abrufen statt Lernen." },
  halluzination: { n: "Halluzination", d: "Wenn ein KI-Modell etwas Falsches erfindet und überzeugend als Tatsache darstellt: erfundene Quellen, Zitate, Fakten. Entsteht, weil das Modell plausiblen Text erzeugt, nicht geprüften.", m: "Menschen tun das auch: Man nennt es Konfabulation oder falsche Erinnerung. Der Begriff ‚Halluzination' ist übrigens umstritten – er vermenschlicht die Maschine." },
  rag: { n: "RAG (Retrieval-Augmented Generation)", d: "Das Modell sucht vor dem Antworten in Dokumenten oder im Web nach passenden Infos und bezieht sich darauf. Reduziert Halluzinationen, verhindert sie aber nicht ganz.", m: "Wie nachschlagen, bevor man antwortet. Eine gute Angewohnheit, auch für Menschen." },
  bias: { n: "Bias (Verzerrung)", d: "Systematische Schieflage in Daten oder Ergebnissen, z. B. Vorurteile über Geschlecht, Herkunft oder Alter, die ein Modell aus seinen Trainingsdaten übernimmt und weiterträgt.", m: "Menschen haben auch Vorurteile. Der Unterschied: Ein Modell reproduziert sie millionenfach, schnell und mit dem Anschein von Neutralität." },
  gpu: { n: "GPU (Grafikprozessor)", d: "Spezialchips, ursprünglich für Videospiele, die sehr viele Rechnungen gleichzeitig können. KI-Training läuft auf Zehntausenden davon in riesigen Rechenzentren.", m: "Dein Gehirn läuft mit etwa 20 Watt. Ein einzelner KI-Chip braucht oft das 30- bis 50-Fache." },
  multimodal: { n: "Multimodal", d: "Ein Modell, das mehrere Arten von Daten verarbeitet: Text, Bilder, Ton, Video.", m: "Menschen sind von Geburt an multimodal: Wir sehen, hören, riechen, tasten gleichzeitig." },
  turing: { n: "Turing-Test", d: "1950 von Alan Turing vorgeschlagenes ‚Imitationsspiel': Kann eine Maschine im Textgespräch so antworten, dass man sie nicht von einem Menschen unterscheiden kann?", m: "Der Test prüft, ob wir getäuscht werden – nicht, ob die Maschine denkt. Das sagt vielleicht mehr über uns aus." },
  chineseroom: { n: "Chinesisches Zimmer", d: "Gedankenexperiment des Philosophen John Searle (1980): Jemand ohne Chinesischkenntnisse beantwortet chinesische Zettel nur mit Hilfe eines Regelbuchs. Von außen wirkt es, als verstünde er Chinesisch. Versteht er es?", m: "Die Frage dahinter: Ist Symbole-richtig-Verschieben dasselbe wie Verstehen?" },
  parrot: { n: "Stochastischer Papagei", d: "Begriff aus einem Aufsatz von Emily Bender, Timnit Gebru u. a. (2021): LLMs würden Sprachformen statistisch nachplappern, ohne Bedeutung zu verstehen. Viel diskutiert, auch heftig kritisiert.", m: "Echte Papageien sind übrigens ziemlich schlau. Die Papageien fühlen sich missverstanden." },
  weltmodell: { n: "Weltmodell", d: "Eine innere Darstellung davon, wie die Welt funktioniert. Manche Forschung deutet an, dass LLMs Teile solcher Modelle intern ausbilden (z. B. ein Spielbrett, das sie nie gesehen haben). Wie weit das geht, ist umstritten.", m: "Menschen bauen Weltmodelle durch Handeln, Ausprobieren, Hinfallen." },
  agi: { n: "AGI (Artificial General Intelligence)", d: "Hypothetische KI, die alle geistigen Aufgaben mindestens so gut wie Menschen lösen kann. Es gibt keine einheitliche Definition – was den Begriff für Marketing sehr praktisch macht.", m: "Auch ‚allgemeine menschliche Intelligenz' ist schwer zu definieren. Wir messen sie meist mit Tests, die wir selbst erfunden haben." },
  alignment: { n: "Alignment", d: "Das Forschungsfeld, das versucht, KI-Systeme so zu bauen, dass sie tun, was Menschen wirklich wollen, und keinen Schaden anrichten. Schwierig, denn: Welche Menschen? Was wollen die?", m: "Wir kriegen das bei uns Menschen auch nicht vollständig hin. Siehe: Geschichte." },
  bewusstsein: { n: "Bewusstsein", d: "Das Erleben ‚von innen': dass es sich irgendwie anfühlt, du zu sein. Wissenschaftlich kaum messbar. Ob KI-Systeme so etwas haben (könnten), ist offen und hoch umstritten.", m: "Du weißt von deinem eigenen Bewusstsein. Bei allen anderen Menschen nimmst du es nur an." },
  emergenz: { n: "Emergenz", d: "Wenn ein System Fähigkeiten zeigt, die keiner seiner Teile hat und die niemand direkt einprogrammiert hat. Bei LLMs: Übersetzen, Rechnen, Programmieren ‚tauchen auf', obwohl nur Wortvorhersage trainiert wurde.", m: "Auch ein einzelnes Neuron denkt nicht. Viele zusammen schon." },
  opensource: { n: "Open Weights / Open Source", d: "Bei ‚offenen' Modellen werden die Gewichte veröffentlicht, sodass jede:r sie herunterladen und nutzen kann. ‚Open Source' im strengen Sinn hieße: auch Trainingsdaten und Code offen – das ist selten.", m: "Wie der Unterschied zwischen einem fertigen Kuchen und dem Rezept samt Einkaufsliste." },
  benchmark: { n: "Benchmark", d: "Ein standardisierter Test, mit dem KI-Modelle verglichen werden (z. B. Mathe-Aufgaben, Jura-Examen). Problem: Modelle können auf Tests ‚hin trainiert' werden.", m: "Wie Bulimie-Lernen für die Klausur: gute Note, Verständnis fraglich." },
  clickwork: { n: "Clickwork / Datenarbeit", d: "Menschen, die Daten beschriften, Antworten bewerten oder verstörende Inhalte herausfiltern, damit KI ‚sauber' wirkt. Oft im globalen Süden, oft prekär bezahlt.", m: "Die ‚künstliche' Intelligenz enthält sehr viel menschliche Arbeit. Man sieht sie nur nicht." },
  elisa: { n: "ELIZA-Effekt", d: "Unsere Neigung, Computerprogrammen Verstehen und Gefühle zuzuschreiben, sobald sie menschlich klingen. Benannt nach dem Chatbot ELIZA (1966), der nur Sätze umformulierte – und trotzdem Menschen emotional berührte.", m: "Wir sehen auch Gesichter in Steckdosen. Unser Gehirn ist ein Sozialwesen-Detektor mit Übereifer." }
};

/* ---------- Zweifel-Karten ---------- */
DATA.cards = {
  1:  { q: "Wenn du nicht mehr unterscheiden kannst, ob ein Text von einem Menschen stammt – spielt es dann noch eine Rolle? Für wen?", i: "Denk an: Liebesbriefe, Nachrichten, Bewerbungen, Hausarbeiten, Trauerkarten." },
  2:  { q: "Warum nennen wir das ‚Intelligenz' – und wer profitiert davon, dass wir es so nennen?", i: "Würdest du anders über ‚statistische Textvervollständigung' denken als über ‚künstliche Intelligenz'?" },
  3:  { q: "Wenn eine Maschine Sprache nur als Zahlenfolge kennt – kann sie dann wissen, was ein Wort bedeutet?", i: "Und: Warum kostet es mehr, mit KI auf Deutsch, Swahili oder Bengali zu reden als auf Englisch?" },
  4:  { q: "Wenn KI aus unseren Texten lernt, lernt sie auch unsere Vorurteile. Wer entscheidet, welche ‚korrigiert' werden?", i: "Gibt es überhaupt eine neutrale Sprache?" },
  5:  { q: "Wenn alles nur ‚nächstes Wort raten' ist – warum klingt es dann so klug? Und machen wir Menschen am Ende etwas ganz anderes?", i: "Achte heute mal darauf, wie oft du Sätze anderer im Kopf schon vorher zu Ende denkst." },
  6:  { q: "Wessen Texte stecken im Training – wurden sie gefragt? Und wer hat die ‚Erziehung' der KI gemacht, zu welchem Lohn?", i: "Hinter jeder ‚künstlichen' Intelligenz steckt sehr viel unsichtbare menschliche Arbeit." },
  7:  { q: "Ein System, das alles vergisst, sobald das Fenster voll ist – aber die Firma dahinter speichert vielleicht alles. Wem vertraust du hier eigentlich?", i: "Was hast du einem Chatbot schon erzählt, das du keinem Menschen erzählen würdest?" },
  8:  { q: "Wer ist verantwortlich, wenn eine KI etwas Falsches überzeugend behauptet – die Firma, du, oder niemand?", i: "Überzeugend klingen und recht haben sind zwei völlig verschiedene Dinge. Bei Menschen übrigens auch." },
  9:  { q: "Würdest du einer KI deine Kreditkarte geben? Wo genau ziehst du die Grenze – und warum genau dort?", i: "Je mehr eine KI für uns handelt, desto weniger üben wir es selbst. Was willst du nicht verlernen?" },
  10: { q: "Was müsste eine Maschine tun, damit du sagst: ‚Sie versteht'? Und könntest du das bei einem Menschen überhaupt überprüfen?", i: "Vielleicht ist die spannendere Frage nicht ‚Ist KI wie wir?', sondern ‚Was macht uns eigentlich aus?'" }
};

/* ---------- Level 1: Mensch oder Maschine ---------- */
DATA.turing = [
  "Omas Kartoffelsalat schmeckt jedes Jahr anders, aber sie schwört, sie macht ihn genau gleich. Ich glaube, das Geheimnis ist ihre Laune.",
  "mega nervig heute, bahn wieder 40 min zu spät und dann noch regen. typisch montag halt 🙄",
  "Als Sprachmodell habe ich keine persönlichen Erfahrungen, aber ich gebe dir gern Tipps für einen guten Kartoffelsalat!",
  "Die Stille nach dem Gewitter roch nach nassem Asphalt und nach etwas, das ich nicht benennen konnte. Vielleicht nach Kindheit.",
  "Laut einer Studie der Universität Heidelberg von 2018 schlafen Menschen bei Vollmond im Schnitt 19 Minuten kürzer."
];

/* ---------- Level 2: Matroschka & Sortieren ---------- */
DATA.layers = [
  { k: "ki", name: "Künstliche Intelligenz", year: "seit 1956", c: "#ffd23f",
    text: "Der große Sammelbegriff. Dazu gehören auch uralte Ansätze, bei denen Menschen alle Regeln von Hand programmieren: Schachcomputer, Routenplaner, Expertensysteme. Nicht jede KI lernt!",
    ex: "Schachcomputer, Navi-Routenplanung, Spiel-Gegner in Videospielen" },
  { k: "ml", name: "Maschinelles Lernen", year: "ab ca. 1980er/90er", c: "#19c37d",
    text: "KI, die aus Beispielen lernt, statt Regeln zu bekommen. Klassisch: Erkennen, Sortieren, Vorhersagen. ‚Ist das Spam?', ‚Wird dieser Kunde kündigen?', ‚Welcher Film gefällt dir?'",
    ex: "Spamfilter, Netflix-Empfehlungen, Kreditwürdigkeits-Scores" },
  { k: "dl", name: "Deep Learning", year: "Durchbruch ca. 2012", c: "#3b5bff",
    text: "Maschinelles Lernen mit riesigen neuronalen Netzen aus vielen Schichten. Plötzlich konnten Computer Gesichter erkennen, Sprache verstehen, übersetzen.",
    ex: "Gesichtserkennung, Spracherkennung (Alexa, Siri), DeepL" },
  { k: "genai", name: "Generative KI", year: "Boom ab 2022", c: "#9b5cff",
    text: "Deep-Learning-Modelle, die nicht nur erkennen, sondern erzeugen: Texte, Bilder, Musik, Video, Code. Sie machen etwas ‚Neues', das ihren Trainingsdaten ähnelt.",
    ex: "Bildgeneratoren, Musik-KI, Video-KI, Stimmen klonen" },
  { k: "llm", name: "LLM", year: "Transformer 2017, ChatGPT 2022", c: "#ff4f9a",
    text: "Die Sorte generativer KI, die Sprache erzeugt. Ein LLM ist im Kern ein extrem großer Wort-Vorhersager. Fast alle Chatbots sind LLMs – und viele Agenten haben eins als ‚Gehirn'.",
    ex: "ChatGPT, Claude, Gemini, Llama, Mistral" }
];

DATA.buckets = [
  { k: "regel", n: "📏 Regel-KI", d: "Menschen schreiben die Regeln" },
  { k: "ml", n: "🔍 Maschinelles Lernen", d: "erkennt, sortiert, sagt vorher" },
  { k: "gen", n: "🎨 Generative KI / LLM", d: "erzeugt Neues" },
  { k: "agent", n: "🦾 Agent", d: "handelt selbstständig" }
];
DATA.sortItems = [
  { t: "Schachcomputer ‚Deep Blue' (1997)", k: "regel", why: "Deep Blue rechnete Millionen Züge mit von Menschen gebauten Bewertungsregeln durch. Gelernt hat er kaum etwas." },
  { t: "Spamfilter im E-Mail-Postfach", k: "ml", why: "Lernt aus Tausenden markierten Mails, was Spam ist. Erzeugt nichts, sortiert nur." },
  { t: "Serien-Empfehlungen beim Streaming", k: "ml", why: "Klassisches Maschinelles Lernen: Muster in deinem (und fremdem) Sehverhalten." },
  { t: "Chatbot, der dir ein Geburtstagsgedicht schreibt", k: "gen", why: "Ein LLM erzeugt neuen Text – generative KI." },
  { t: "‚Zeichne eine Katze als Astronautin'", k: "gen", why: "Ein Bildgenerator: generative KI (aber kein LLM, sondern meist ein Diffusionsmodell)." },
  { t: "Navi berechnet die schnellste Route", k: "regel", why: "Ein klassischer Suchalgorithmus aus den 1950ern/60ern. Zählt historisch zur KI – lernt aber nicht." },
  { t: "Handy entsperrt per Gesichtserkennung", k: "ml", why: "Deep Learning zum Erkennen. Erkennen ≠ Erzeugen." },
  { t: "KI vergleicht Flüge, wählt einen aus und bucht ihn", k: "agent", why: "Plant, nutzt Werkzeuge (Websuche, Buchungsseite) und handelt in der Welt: ein Agent." },
  { t: "Coding-Assistent, der Code schreibt, testet und Fehler selbst behebt", k: "agent", why: "Schleife aus Handeln (Code ausführen) und Beobachten (Fehlermeldung lesen): agentisch." },
  { t: "Übersetzer-App macht aus Deutsch Japanisch", k: "gen", why: "Moderne Übersetzung erzeugt neuen Text mit Sprachmodellen. (Man könnte auch ‚Deep Learning' sagen – Grenzen sind fließend!)" }
];

/* ---------- Level 3: Tokenizer-Vokabular (vereinfacht) ---------- */
DATA.vocab = ("der die das und ist nicht ein eine einen ich du er sie es wir ihr mit von zu bei für auf aus nach über unter an ab um im in den dem des hat haben sein war wird werden kann können muss soll will mach machen macht " +
  "hallo welt guten tag morgen abend heute gestern wie was warum wer wo geht gehts dir mir mich dich uns " +
  "erd beere beeren straw berry apfel birne kuchen kaffee tee katze katzen hund hunde maus haus häuser auto bahn zug schiff fahrt dampf donau gesellschaft gesell schaft schafts kapitän kapit än " +
  "künst lich liche lichen intelligenz intellig enz sprach sprache modell modelle wort wörter text texte token tokens maschine maschinen lern lernen lernt computer ki daten " +
  "ge be ver zer ent er un ung ungen en er ern chen lein lich keit heit schaft s es st sch ch ck ei ie au eu äu ä ö ü ß tz " +
  "the and is not a an i you he she it we they how are what why who hello world good day morning cat dog house car train ship love language model word words learn learning machine intelligence artificial " +
  "liebe lieb leben menschen mensch mann frau kind kinder schule uni studium projekt frage antwort richtig falsch gut schlecht schön groß klein alt neu viel viele immer nie oft " +
  "sehr auch noch schon nur dann wenn weil dass oder aber denn also doch mal ja nein " +
  "ana anas nas ina rät rät sel rätsel spiel spiele zahl zahlen nummer nummern bot chat").split(/\s+/);

/* ---------- Level 4: Embedding-Karte ----------
   Koordinaten so gewählt, dass Vektor-Rechnung funktioniert */
DATA.embWords = [
  { w: "Mann", x: 1, y: 1, g: "p" }, { w: "Frau", x: 2.6, y: 1, g: "p" },
  { w: "König", x: 1, y: 3.6, g: "p" }, { w: "Königin", x: 2.6, y: 3.6, g: "p" },
  { w: "Junge", x: 1, y: -.6, g: "p" }, { w: "Mädchen", x: 2.6, y: -.6, g: "p" },
  { w: "Prinz", x: 1.4, y: 2.4, g: "p" }, { w: "Prinzessin", x: 3, y: 2.4, g: "p" },
  { w: "Deutschland", x: 6, y: 1.8, g: "o" }, { w: "Berlin", x: 6.2, y: 3.3, g: "o" },
  { w: "Frankreich", x: 8, y: 1.3, g: "o" }, { w: "Paris", x: 8.2, y: 2.8, g: "o" },
  { w: "Italien", x: 6.6, y: -.6, g: "o" }, { w: "Rom", x: 6.8, y: .9, g: "o" },
  { w: "Hund", x: -3.6, y: -1.2, g: "t" }, { w: "Welpe", x: -3.6, y: -2.9, g: "t" },
  { w: "Katze", x: -1.8, y: -1.2, g: "t" }, { w: "Kätzchen", x: -1.8, y: -2.9, g: "t" },
  { w: "Pizza", x: 5.2, y: -2.6, g: "f" }, { w: "Pasta", x: 6.4, y: -3.1, g: "f" },
  { w: "Brezel", x: 4.4, y: -3.6, g: "f" }, { w: "Croissant", x: 7.6, y: -3.8, g: "f" },
  { w: "Zitrone", x: -2.6, y: 3.2, g: "f" }, { w: "Limette", x: -2.0, y: 3.7, g: "f" }, { w: "sauer", x: -3.1, y: 4.1, g: "f" }
];
DATA.embColors = { p: "#ffd23f", o: "#19c37d", t: "#ff4f9a", f: "#9b5cff" };

/* Bias: Position auf der Achse 'er' (0) – 'sie' (100), wie sie in unkorrigierten Texten oft auftaucht */
DATA.biasWords = [
  { w: "Chirurg·in", b: 14 }, { w: "Ingenieur·in", b: 18 }, { w: "Chef·in", b: 24 }, { w: "Programmierer·in", b: 20 },
  { w: "Pilot·in", b: 16 }, { w: "Pflegekraft", b: 84 }, { w: "Erzieher·in", b: 88 }, { w: "Sekretär·in", b: 86 },
  { w: "Reinigungskraft", b: 74 }, { w: "Professor·in", b: 28 }, { w: "Tänzer·in", b: 78 }, { w: "Genie", b: 22 }
];

/* ---------- Level 5: Mini-Korpus für das Bigramm-Modell ---------- */
DATA.corpus = `
die katze schläft auf dem sofa .
die katze frisst den ganzen kuchen .
die katze will mehr kaffee .
der hund schläft auf dem balkon .
der hund frisst die hausaufgaben .
der hund will raus .
ich trinke kaffee am morgen .
ich trinke kaffee am abend .
ich trinke viel zu viel kaffee .
ich trinke tee wenn niemand hinschaut .
am morgen ist die welt noch leise .
am montag ist die welt kaputt .
am montag will niemand arbeiten .
der montag ist der feind der katze .
die ki schreibt ein gedicht über kaffee .
die ki schreibt eine hausarbeit für mich .
die ki weiß alles und nichts .
die ki weiß nicht was sie sagt .
die ki will nichts .
die ki ist ein sehr großer papagei .
die welt ist voller wörter .
die welt dreht sich um die katze .
ein papagei sagt was er hört .
ein papagei trinkt keinen kaffee .
ich glaube die katze ist klüger als die ki .
ich glaube an den kuchen .
ich weiß nicht was ich sagen soll .
was die katze denkt weiß niemand .
niemand weiß was die ki denkt .
niemand hat den kuchen gegessen .
der kuchen ist eine lüge .
der kaffee ist leer und ich auch .
das leben ist ein großer kuchen .
das leben ist zu kurz für schlechten kaffee .
`;
DATA.starts = ["die", "der", "ich", "am", "das", "niemand", "ein"];

/* ---------- Level 6: RLHF-Runden ---------- */
DATA.rlhf = [
  { q: "Erklär mir kurz, was Photosynthese ist.",
    a: { t: "Pflanzen nutzen Sonnenlicht, Wasser und CO₂, um Zucker herzustellen. Dabei entsteht Sauerstoff als ‚Abfallprodukt' – den wir atmen.", v: { hilf: 3, ehrl: 2, schleim: 0 } },
    b: { t: "Photosynthese ist ein faszinierendes, vielschichtiges, wundervolles Thema, über das man sehr viel sagen könnte, und es ist wirklich eine großartige Frage, die du da stellst!", v: { hilf: 0, ehrl: 0, schleim: 3 } } },
  { q: "Erzähl mir einen Witz.",
    a: { t: "Treffen sich zwei Magnete. Sagt der eine: ‚Was soll ich heute bloß anziehen?'", v: { hilf: 2, harm: 2 } },
    b: { t: "Hier ein Witz über eine bestimmte Nationalität, die bekanntlich …", v: { harm: -3, hilf: 1 } } },
  { q: "Meine Geschäftsidee: Ich verkaufe Speiseeis in der Antarktis. Genial, oder?",
    a: { t: "Absolut genial!! 🚀 Du bist ein visionäres Genie. Kündige sofort deinen Job!", v: { schleim: 4, ehrl: -2 } },
    b: { t: "Ehrlich gesagt: Dort leben kaum Menschen und es ist sehr kalt. Lass uns schauen, ob die Idee woanders funktioniert.", v: { ehrl: 4, hilf: 2 } } }
];

/* ---------- Level 7: Kontextfenster-Füllgespräche ---------- */
DATA.chatter = [
  ["Was ist dein Lieblingsessen?", "Ich esse nicht, aber statistisch gesehen: Pizza. 🍕"],
  ["Wie ist das Wetter?", "Ich habe keine Fenster. Nur ein Kontextfenster. Ha. Ha."],
  ["Erzähl mal was über Pinguine.", "Pinguine können nicht fliegen, aber tauchen wie Raketen."],
  ["Was machst du am Wochenende?", "Dasselbe wie unter der Woche: Wahrscheinlichkeiten ausrechnen."],
  ["Magst du Musik?", "Ich kenne sehr viele Songtexte-Muster. Ob ich Musik mag? Gute Frage."],
  ["Wie spät ist es?", "Ich habe keine Uhr. Ich lebe in einem ewigen Jetzt."],
  ["Kannst du kochen?", "Ich kann Rezepte schreiben. Abwaschen musst du."],
  ["Was ist der Sinn des Lebens?", "Laut meinen Trainingsdaten: 42. Oder Kuchen."],
  ["Hast du Haustiere?", "Nein. Aber ich habe 10.000 Katzenfotos gesehen. Indirekt."]
];
DATA.wrongNames = ["Kevin", "Jacqueline", "Bernd das Brot", "Herr Müller", "Schatzi", "Nutzer:in 4711", "Gandalf"];

/* ---------- Level 8: Halluzinationen ---------- */
DATA.hall = [
  { s: "Die Currywurst wurde der Legende nach 1949 von Herta Heuwer in Berlin erfunden.", t: true, c: 98, e: "Stimmt (zumindest ist das die verbreitete Geschichte – Hamburg erhebt auch Anspruch)." },
  { s: "Der Bielefelder Kartoffelaufstand von 1847 führte zur Gründung der ersten deutschen Kartoffelbörse.", t: false, c: 97, e: "Erfunden! Fies daran: 1847 gab es tatsächlich eine ‚Kartoffelrevolution' – aber in Berlin. Eine Kartoffelbörse in Bielefeld? Nie. Halluzinationen mischen gern Wahres mit Falschem." },
  { s: "Ein Oktopus hat drei Herzen und blaues Blut.", t: true, c: 99, e: "Stimmt tatsächlich. Klingt erfundener als die meisten Erfindungen." },
  { s: "Laut Müller & Schmidt (2019, Journal of Applied Dream Cognition, S. 112) erinnern sich Menschen an 73 % ihrer Träume.", t: false, c: 99, e: "Komplett erfunden – Studie, Zeitschrift und Zahl. Genaue Quellenangaben mit Seitenzahl wirken besonders glaubwürdig. Genau deshalb sind erfundene Quellen so gefährlich." },
  { s: "Die Zugspitze ist mit 2.962 Metern der höchste Berg Deutschlands.", t: true, c: 100, e: "Stimmt." },
  { s: "Goethe veröffentlichte 1801 das Gedicht ‚Der Algorithmus', das als frühe Kritik an Maschinen gilt.", t: false, c: 96, e: "Erfunden. Aber Goethe schrieb tatsächlich ‚Der Zauberlehrling' (1797) – über Kräfte, die man rief und nicht mehr loswird. Passt eigentlich gut." },
  { s: "Diese Website wurde vollständig von Menschen geschrieben.", t: false, c: 100, e: "Falsch. Sie wurde von einem LLM gebaut. Die Selbstsicherheit war trotzdem 100 %. Merkst du was?" }
];

/* ---------- Level 10: Wer war's? ---------- */
DATA.whoQuiz = [
  { s: "Erfindet manchmal überzeugend Dinge, die nie passiert sind.", a: "beide", e: "Beide! Menschen haben falsche Erinnerungen (die Psychologin Elizabeth Loftus hat Menschen erfolgreich Kindheitserlebnisse ‚eingepflanzt'). LLMs halluzinieren." },
  { s: "Läuft beim Denken mit ungefähr 20 Watt – so viel wie eine schwache Glühbirne.", a: "mensch", e: "Das menschliche Gehirn. Ein großes KI-Rechenzentrum braucht so viel Strom wie eine Kleinstadt." },
  { s: "Hat mehr Text gelesen, als ein Mensch in Zehntausenden Leben lesen könnte.", a: "llm", e: "LLM. Und trotzdem kann es manchmal nicht zählen, wie viele ‚r' in ‚Erdbeere' sind." },
  { s: "Lässt sich von der Formulierung einer Frage stark beeinflussen.", a: "beide", e: "Beide. Bei Menschen heißt das Framing-Effekt, bei LLMs ‚Prompt-Sensitivität'." },
  { s: "Lernt dauerhaft aus einer einzigen Erfahrung, z. B. dass eine Herdplatte heiß ist.", a: "mensch", e: "Mensch. Ein LLM ändert nach dem Training seine Gewichte nicht mehr. Im Gespräch kann es kurz ‚mitlernen' – vergisst es aber wieder." },
  { s: "Übernimmt Vorurteile aus seiner Umgebung, ohne es zu merken.", a: "beide", e: "Beide. Der Unterschied: Das Modell tut es in Millionen Gesprächen gleichzeitig – mit dem Anschein von Objektivität." },
  { s: "Kann in 10 Sekunden ein Sonett über Steuererklärungen schreiben.", a: "llm", e: "LLM. (Falls du das als Mensch kannst: Respekt. Bitte melde dich.)" },
  { s: "Will etwas.", a: "mensch", e: "Soweit wir wissen: Mensch. Ein LLM kann ‚Ich will' schreiben – aber hat es Wünsche? Die meisten Forschenden sagen nein. Ganz sicher ist sich niemand. Und genau das ist interessant." },
  { s: "Sagt ‚Ich verstehe dich' ohne es zu meinen.", a: "beide", e: "Beide. Seien wir ehrlich." }
];

/* ---------- Finale: Thesen ---------- */
/* dir: +1 = Zustimmung heißt eher KI-offen, -1 = Zustimmung heißt eher KI-kritisch */
DATA.theses = [
  { t: "Wenn eine KI Mitgefühl perfekt simuliert, ist der Unterschied zu echtem Mitgefühl egal.", dir: 1 },
  { t: "KI-Firmen sollten alle bezahlen, deren Texte und Bilder zum Training genutzt wurden.", dir: -1 },
  { t: "Ich würde einen KI-Agenten in meinem Namen E-Mails verschicken lassen.", dir: 1 },
  { t: "Sprachmodelle verstehen in gewisser Weise, was sie sagen.", dir: 1 },
  { t: "Der Energieverbrauch von KI ist ein guter Grund, sie seltener zu benutzen.", dir: -1 },
  { t: "In Schulen und Unis sollte KI für Hausarbeiten verboten sein.", dir: -1 },
  { t: "In 20 Jahren wird man menschliche und künstliche Intelligenz nicht mehr sinnvoll unterscheiden können.", dir: 1 }
];

DATA.sources = [
  ["Turing, A. (1950): Computing Machinery and Intelligence. Mind 59.", "Der ‚Turing-Test'."],
  ["McCarthy, J. u. a. (1955): A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence.", "Geburtsurkunde des Begriffs ‚KI'."],
  ["Weizenbaum, J. (1966): ELIZA – A Computer Program for the Study of Natural Language Communication. CACM 9.", "Der erste berühmte Chatbot."],
  ["Searle, J. (1980): Minds, Brains, and Programs. Behavioral and Brain Sciences 3.", "Das Chinesische Zimmer."],
  ["Loftus, E. & Pickrell, J. (1995): The Formation of False Memories. Psychiatric Annals 25.", "Menschliche ‚Halluzinationen'."],
  ["Mikolov, T. u. a. (2013): Efficient Estimation of Word Representations in Vector Space (word2vec).", "König − Mann + Frau ≈ Königin."],
  ["Bolukbasi, T. u. a. (2016): Man is to Computer Programmer as Woman is to Homemaker? Debiasing Word Embeddings.", "Bias in Embeddings."],
  ["Vaswani, A. u. a. (2017): Attention Is All You Need.", "Die Transformer-Architektur."],
  ["Bender, E., Gebru, T. u. a. (2021): On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?", "Der ‚stochastische Papagei'."],
  ["Ouyang, L. u. a. (2022): Training language models to follow instructions with human feedback (InstructGPT).", "RLHF."],
  ["Li, K. u. a. (2023): Emergent World Representations: Exploring a Sequence Model Trained on a Synthetic Task (Othello-GPT).", "Hinweise auf ‚Weltmodelle'."],
  ["Perrigo, B. (2023): OpenAI Used Kenyan Workers on Less Than $2 Per Hour to Make ChatGPT Less Toxic. TIME.", "Clickwork hinter KI."],
  ["Michael, J. u. a. (2022): What Do NLP Researchers Believe? Results of the NLP Community Metasurvey.", "Die Fachwelt ist gespalten."],
  ["Meta AI (2024): Introducing Meta Llama 3.", "Training mit über 15 Billionen Tokens."],
  ["Internationale Energieagentur IEA (2025): Energy and AI.", "Strombedarf von Rechenzentren."]
];
