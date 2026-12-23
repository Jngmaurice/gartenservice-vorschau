// Betriebsdaten – zentrale Stelle für Anzeige, Statuslogik und JSON-LD.
// Format bitte als gültiges JSON belassen (tools/seiten.py liest diese Datei für den statischen HTML-Text).
// Quellen: _unterlagen/FAKTEN.md (Website + Google-Profil, Stand 23.12.2026).
export const BETRIEB = {
  "name": "Gartenservice Schneider",
  "inhaber": "Eliano Schneider",
  "strasse": "Langwiesstraße 5",
  "plz": "66640",
  "ort": "Namborn",
  "ortsteil": "Hirstein",
  "bundesland": "Saarland",
  "region": "rund um St. Wendel",
  "einsatzgebiet": ["Saarland", "Rheinland-Pfalz"],
  "geo": { "lat": 49.5308867, "lng": 7.1681975 },
  "telefon": "+4917661388432",
  "telefonAnzeige": "0176 613 884 32",
  "whatsapp": "4917661388432",
  "email": "Gartenservicees@gmail.com",
  "facebook": "https://www.facebook.com/profile.php?id=100092031226491",
  "routeUrl": "https://www.google.com/maps/dir/?api=1&destination=Langwiesstra%C3%9Fe%205%2C%2066640%20Namborn",
  "zeitzone": "Europe/Berlin",
  "zeiten": {
    "1": [["08:00", "20:00"]],
    "2": [["08:00", "20:00"]],
    "3": [["08:00", "20:00"]],
    "4": [["08:00", "20:00"]],
    "5": [["08:00", "20:00"]],
    "6": [["08:00", "20:00"]],
    "0": []
  },
  "zeitenText": "Mo–Sa 8–20 Uhr",
  "feiertage": "Saarland",
  "feiertagsregel": "unbestätigt",
  "antwortzeit": null,
  "bewertung": { "schnitt": "5,0", "anzahl": 14, "quelle": "Google", "stand": "23.12.2026" },
  "domain": "https://www.gartenserviceschneider.com"
};
