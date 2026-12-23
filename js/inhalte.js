// Wechselnde Inhalte: Leistungen, Kundenstimmen, FAQ, Projekte.
// Gültiges JSON belassen – nach Änderungen `python3 tools/seiten.py` ausführen (schreibt die HTML-Seiten neu).
// Texte der Leistungen nach der heutigen Website des Betriebs (Quelle: _unterlagen/FAKTEN.md).
export const INHALTE = {
  "leistungen": [
    {
      "slug": "rasen", "name": "Rasenmähen, Mulchen & Hochgras", "kurz": "Rasen mähen",
      "nutzen": "Vom Hausgarten bis zur Industriefläche: gleichmäßig gemäht, sauber gemulcht.",
      "text": "Wir mähen, mulchen und pflegen Grünflächen jeder Größe – mit modernen Maschinen aus unserem eigenen Fuhrpark. So gibt es für jedes Gelände die passende Maschine, auch wenn die Fläche groß oder schwer zugänglich ist.",
      "details": ["Rasenmähen und Rasenmulchen", "Hochgras- und Wiesenmahd", "Kleine Gärten bis große Gewerbe- und Industrieflächen"],
      "bild": "gewerbeflaeche", "alt": "Frisch gemähte Wiese vor einem großen Rundbehälter, darauf ein Aufsitzmäher"
    },
    {
      "slug": "hecke", "name": "Heckenschnitt, Heckenentfernung & Wurzeln", "kurz": "Hecken schneiden",
      "nutzen": "Gerade Kanten, wieder Platz – oder die alte Hecke ist komplett weg.",
      "text": "Wir schneiden Ihre Hecken in Form, entfernen alte Hecken vollständig und kümmern uns um Wurzeln, die stören. Ob Pflegeschnitt oder komplette Entfernung: Danach ist Platz und der Garten sieht wieder ordentlich aus.",
      "details": ["Form- und Pflegeschnitt", "Entfernen alter Hecken", "Wurzelbeseitigung"],
      "bild": "formhecke", "alt": "Frisch geschnittene, geschwungene Buchshecke um ein Beet"
    },
    {
      "slug": "baum", "name": "Baumpflege & Rückschnitt", "kurz": "Bäume schneiden",
      "nutzen": "Gesunde Kronen, keine morschen Äste über Weg und Dach.",
      "text": "Mit fachgerechten Rückschnitten bleiben Ihre Bäume gesund und in Form. Wir entfernen kranke, abgestorbene oder störende Äste, fördern das Wachstum und sorgen für eine stabile Krone – das beugt Gefahren vor.",
      "details": ["Rückschnitt und Kronenpflege", "Entfernen kranker und abgestorbener Äste", "Mehr Sicherheit an Wegen und Gebäuden"],
      "bild": "baumpflege", "alt": "Mitarbeiter mit Schutzhelm neben einem zurückgeschnittenen Obstbaum"
    },
    {
      "slug": "verwildert", "name": "Verwilderte Grundstücke", "kurz": "Grundstück freiräumen",
      "nutzen": "Brombeeren, Gestrüpp, hohes Gras – danach ist das Grundstück wieder begehbar.",
      "text": "Hohes Gras, Gestrüpp oder Brombeeren, die alles überwuchern? Wir bringen Ordnung zurück: Mit professionellen Maschinen entfernen wir unerwünschten Bewuchs, schneiden zurück und schaffen Platz für Neues.",
      "details": ["Gestrüpp und Brombeeren entfernen", "Sträucher zurückschneiden", "Hohes Gras mähen"],
      "bild": "hochgras", "alt": "Balkenmäher in hohem Gras auf einem verwilderten Grundstück"
    },
    {
      "slug": "beete", "name": "Beete anlegen & Unkraut entfernen", "kurz": "Beete anlegen",
      "nutzen": "Eine saubere Grundlage für Ihr Grün – vom Vlies bis zum Rollrasen.",
      "text": "Vom Anlegen neuer Beete bis zur Unkrautentfernung schaffen wir die Grundlage für einen gepflegten Garten. Wir verlegen Unkrautvlies, füllen Mutterboden auf, legen Rasen per Ansaat oder Rollrasen an und pflanzen Hecken und Sträucher.",
      "details": ["Unkraut entfernen, Unkrautvlies verlegen", "Mutterboden auffüllen", "Rasen per Ansaat oder Rollrasen", "Hecken und Sträucher pflanzen"],
      "bild": "mutterboden", "alt": "Kipper lädt frischen Mutterboden an einem Gartenweg ab"
    },
    {
      "slug": "reinigung", "name": "Gehweg- & Terrassenreinigung", "kurz": "Terrasse reinigen",
      "nutzen": "Schmutz, Algen und Moos runter – auf Wunsch neu verfugt und versiegelt.",
      "text": "Wir reinigen Gehwege und Terrassen gründlich und entfernen Schmutz, Algen und Moos. Danach können wir die Flächen neu verfugen und versiegeln, damit sie Wind und Wetter länger standhalten.",
      "details": ["Reinigung von Gehwegen und Terrassen", "Algen und Moos entfernen", "Verfugen und Versiegeln"],
      "bild": "terrasse", "alt": "Terrassenplatten werden mit dem Hochdruckreiniger gesäubert"
    },
    {
      "slug": "objekt", "name": "Objektpflege & Objektbetreuung", "kurz": "Objekt betreuen",
      "nutzen": "Ein Ansprechpartner für die Außenanlagen Ihrer Immobilie – das ganze Jahr.",
      "text": "Wir übernehmen die regelmäßige Pflege und Betreuung Ihrer Außenanlagen, damit der Wert Ihrer Immobilie erhalten bleibt: Grünflächenpflege, Reinigung und Instandhaltung der Außenanlagen sowie kleinere Reparaturen und Wartungsarbeiten.",
      "details": ["Regelmäßige Grünflächenpflege", "Reinigung und Instandhaltung der Außenanlagen", "Kleinere Reparaturen und Wartung"],
      "bild": "hecke-lang", "alt": "Lange, frisch geschnittene Hecke entlang einer gemähten Rasenböschung an einer Halle"
    },
    {
      "slug": "winter", "name": "Winterdienst: Räumen & Streuen", "kurz": "Winterdienst",
      "nutzen": "Wege und Parkplätze sicher begehbar – vom Privatgrundstück bis zum Einkaufszentrum.",
      "text": "Ob privates Grundstück oder großer Parkplatz eines Einkaufszentrums: Mit modernen Maschinen räumen wir Schnee und streuen, damit Ihre Flächen auch bei extremen Winterbedingungen sicher und begehbar bleiben.",
      "details": ["Schnee räumen", "Streuen", "Private Grundstücke und große Parkplätze"],
      "bild": "winter-raeumen", "alt": "Schneefräse räumt nachts eine verschneite Pflasterfläche"
    }
  ],
  "stimmen": [
    { "text": "Angebot und Ausführung erfolgten sehr schnell.", "datum": "ca. März 2026" },
    { "text": "Wir sind sehr zufrieden mit dem Service und haben ein faires Angebot bekommen.", "datum": "ca. März 2026" },
    { "text": "Schnelle Abwicklung, Änderungen waren kurzfristig möglich.", "datum": "ca. April 2026" },
    { "text": "Von der ersten Kontaktaufnahme bis zur Durchführung der Arbeiten war ich rundum zufrieden.", "datum": "ca. November 2026" }
  ],
  "faq": [
    { "frage": "Welche Arbeiten übernehmen Sie?", "antwort": "Rasenmähen und Hochgras, Hecken- und Baumschnitt, Heckenentfernung und Wurzeln, verwilderte Grundstücke, Beete und Rasen anlegen, Gehweg- und Terrassenreinigung mit Verfugen und Versiegeln, Objektbetreuung und Winterdienst." },
    { "frage": "Arbeiten Sie auch für Firmen und große Flächen?", "antwort": "Ja. Wir arbeiten für Privatleute, Gewerbe und Industrie – vom Hausgarten bis zur Industriefläche und, im Winter, bis zum großen Parkplatz eines Einkaufszentrums." },
    { "frage": "In welcher Gegend sind Sie unterwegs?", "antwort": "Unser Betrieb sitzt in Namborn-Hirstein bei St. Wendel. Wir arbeiten im Saarland und in Rheinland-Pfalz. Ob Ihr Ort dabei ist, klären wir am schnellsten kurz per WhatsApp." },
    { "frage": "Wann erreiche ich Sie?", "antwort": "Montag bis Samstag von 8 bis 20 Uhr per WhatsApp oder Rückruf. Eine E-Mail oder Anfrage über das Formular können Sie jederzeit schicken." },
    { "frage": "Wie komme ich zu einem Angebot?", "antwort": "Schreiben Sie uns kurz, worum es geht und wo das Grundstück liegt – am besten mit ein paar Fotos per WhatsApp. Darauf bekommen Sie ein Angebot.", "platzhalter": "Ablauf bis zum Angebot (Besichtigung vor Ort? kostenlos?) nicht bestätigt" },
    { "frage": "Was kostet das?", "antwort": "Das hängt von Fläche, Bewuchs und Zugang ab. Richtwerte folgen.", "platzhalter": "Preise/Richtwerte nicht belegt" }
  ],
  "paare": [
    { "slug": "verwildert", "titel": "Verwilderter Hang, freigeräumt", "vorher": "paar-verwildert-vorher", "nachher": "paar-verwildert-nachher", "verhaeltnis": "3 / 4", "w": 960, "h": 1280, "altVorher": "Hang mit dichtem Unterwuchs, Farn und Gestrüpp unter Bäumen", "altNachher": "Derselbe Hang freigeräumt, nur die Bäume stehen noch", "datum": "August 2025", "leistung": "verwildert", "text": "Vorher dichter Unterwuchs, Farn und Gestrüpp unter den Bäumen. Nachher ist der Hang frei – nur die Bäume bleiben stehen." },
    { "slug": "treppe", "titel": "Zugewachsene Kellertreppe", "vorher": "paar-treppe-vorher", "nachher": "paar-treppe-nachher", "verhaeltnis": "3 / 4", "w": 960, "h": 1280, "altVorher": "Außentreppe und Böschung, von Sträuchern und Gras überwuchert", "altNachher": "Dieselbe Treppe freigeschnitten, Böschung gemäht", "datum": "Mai 2025", "leistung": "verwildert", "text": "Treppe und Böschung waren von Sträuchern und Gras überwuchert. Jetzt ist die Treppe wieder frei begehbar und die Böschung gemäht." },
    { "slug": "beet", "titel": "Vorgartenbeet neu gemacht", "vorher": "paar-beet-vorher", "nachher": "paar-beet-nachher", "verhaeltnis": "1 / 1", "w": 960, "h": 960, "altVorher": "Vorgartenbeet mit großem Strauch und Unkraut vor einem weißen Haus", "altNachher": "Dasselbe Beet abgeräumt und frisch eingeebnet", "datum": "Mai/Juni 2025", "leistung": "beete", "text": "Großer Strauch und Unkraut sind raus, das Beet ist abgeräumt und frisch eingeebnet – bereit für eine neue Bepflanzung." }
  ],
  "galerie": [
    { "bild": "formhecke", "w": 960, "h": 1200, "titel": "Formhecke in Wellen geschnitten", "datum": "", "alt": "Frisch geschnittene, geschwungene Buchshecke um ein Beet" },
    { "bild": "gewerbeflaeche", "w": 1600, "h": 1067, "titel": "Mahd an einer Gewerbefläche", "datum": "", "alt": "Frisch gemähte Wiese vor einem großen Rundbehälter mit Aufsitzmäher" },
    { "bild": "formschnitt", "w": 960, "h": 1200, "titel": "Formschnitt im Steingarten", "datum": "August 2025", "alt": "Zu Kugeln geschnittenes Nadelgehölz in einem Steingarten" },
    { "bild": "hecke-lang", "w": 1200, "h": 800, "titel": "Lange Hecke an einer Halle", "datum": "September 2025", "alt": "Lange, frisch geschnittene Hecke entlang einer gemähten Böschung" },
    { "bild": "teichbeet-vorher-nachher", "w": 810, "h": 1080, "titel": "Teichbeet: vorher und nachher", "datum": "", "alt": "Zweigeteiltes Foto: links ein ungepflegter Garten, rechts derselbe Garten mit neuem Beet und Teich" },
    { "bild": "hochgras", "w": 960, "h": 1200, "titel": "Hochgras mit dem Balkenmäher", "datum": "September 2025", "alt": "Balkenmäher in hohem Gras auf einem verwilderten Grundstück" },
    { "bild": "freischneiden", "w": 960, "h": 1200, "titel": "Freischneiden im Gestrüpp", "datum": "Mai 2025", "alt": "Mitarbeiter mit Freischneider zwischen hohem Gras und Sträuchern" },
    { "bild": "terrasse", "w": 960, "h": 1200, "titel": "Terrassenreinigung", "datum": "", "alt": "Terrassenplatten werden mit dem Hochdruckreiniger gesäubert" },
    { "bild": "baumpflege", "w": 960, "h": 1200, "titel": "Rückschnitt am Obstbaum", "datum": "", "alt": "Mitarbeiter mit Schutzhelm neben einem zurückgeschnittenen Obstbaum" },
    { "bild": "mutterboden", "w": 960, "h": 1200, "titel": "Mutterboden für neuen Rasen", "datum": "März 2025", "alt": "Kipper lädt frischen Mutterboden an einem Gartenweg ab" }
  ]
};
