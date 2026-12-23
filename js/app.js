// Gartenservice Schneider – Seitenlogik (ohne Fremdbibliotheken)
import { BETRIEB } from "./daten.js";

const html = document.documentElement;
const params = new URLSearchParams(location.search);
const ruhig = params.has("quick") || matchMedia("(prefers-reduced-motion: reduce)").matches;
if (ruhig) html.classList.add("ruhig");

/* ---------- Zeit in Europe/Berlin (Testparameter ?zeit=2026-12-24T18:30 = Berliner Ortszeit) ---------- */
function jetztBerlin() {
  const z = params.get("zeit");
  if (z && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(z)) {
    const [d, t] = z.split("T"); const [y, m, tag] = d.split("-").map(Number); const [h, min] = t.split(":").map(Number);
    return { y, m, d: tag, h, min, wt: new Date(Date.UTC(y, m - 1, tag)).getUTCDay() };
  }
  const teile = Object.fromEntries(new Intl.DateTimeFormat("de-DE", { timeZone: BETRIEB.zeitzone, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23", weekday: "short" }).formatToParts(new Date()).map(p => [p.type, p.value]));
  const y = +teile.year, m = +teile.month, d = +teile.day;
  return { y, m, d, h: +teile.hour % 24, min: +teile.minute, wt: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
}
const tagPlus = (j, n) => { const dt = new Date(Date.UTC(j.y, j.m - 1, j.d + n)); return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate(), wt: dt.getUTCDay() }; };
const key = t => `${t.y}-${String(t.m).padStart(2, "0")}-${String(t.d).padStart(2, "0")}`;

// Gesetzliche Feiertage Saarland
function ostern(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return { y, m: mo, d: da }; }
function feiertage(y) {
  const o = ostern(y); const rel = (n, name) => [key(tagPlus(o, n)), name];
  return new Map([[`${y}-01-01`, "Neujahr"], rel(-2, "Karfreitag"), rel(1, "Ostermontag"), [`${y}-05-01`, "Tag der Arbeit"], rel(39, "Christi Himmelfahrt"), rel(50, "Pfingstmontag"), rel(60, "Fronleichnam"), [`${y}-08-15`, "Mariä Himmelfahrt"], [`${y}-10-03`, "Tag der Deutschen Einheit"], [`${y}-11-01`, "Allerheiligen"], [`${y}-12-25`, "1. Weihnachtstag"], [`${y}-12-26`, "2. Weihnachtstag"]]);
}
const feiertag = t => feiertage(t.y).get(key(t));
const minuten = s => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
const uhr = m => { const h = Math.floor(m / 60) % 24, mi = m % 60; return mi ? `${h}:${String(mi).padStart(2, "0")} Uhr` : `${h} Uhr`; };
const WT = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];

export function status() {
  const j = jetztBerlin(); const jetzt = j.h * 60 + j.min;
  const ft = feiertag(j);
  if (ft) return { zustand: "unbekannt", text: `${ft} – Erreichbarkeit heute nicht bestätigt`, kurz: "Feiertag", offen: false, j };
  // Spannen von heute und gestern (über Mitternacht)
  const heute = (BETRIEB.zeiten[j.wt] || []).map(([a, b]) => [minuten(a), minuten(b) <= minuten(a) ? minuten(b) + 1440 : minuten(b)]);
  const gestern = (BETRIEB.zeiten[(j.wt + 6) % 7] || []).filter(([a, b]) => minuten(b) <= minuten(a)).map(([a, b]) => [0, minuten(b)]);
  const offen = [...gestern, ...heute].find(([a, b]) => jetzt >= a && jetzt < b);
  if (offen) {
    const rest = offen[1] - jetzt;
    return { zustand: "offen", offen: true, j, text: rest <= 45 ? `Jetzt erreichbar – noch ${rest} Minuten` : `Jetzt erreichbar – bis ${uhr(offen[1])}`, kurz: "erreichbar" };
  }
  const spaeter = heute.find(([a]) => a > jetzt);
  if (spaeter) return { zustand: "zu", offen: false, j, text: `Heute ab ${uhr(spaeter[0])} erreichbar`, kurz: `ab ${uhr(spaeter[0])}` };
  for (let n = 1; n <= 7; n++) {
    const t = tagPlus(j, n); const sp = BETRIEB.zeiten[t.wt] || [];
    if (!sp.length || feiertag(t)) continue;
    const ab = uhr(minuten(sp[0][0]));
    const wann = n === 1 ? "morgen" : `${WT[t.wt]}, ${t.d}.${t.m}.`;
    return { zustand: "zu", offen: false, j, text: `Wieder erreichbar ${wann} ab ${ab}`, kurz: `${n === 1 ? "morgen" : WT[t.wt].slice(0, 2)} ab ${ab}` };
  }
  return { zustand: "unbekannt", offen: false, j, text: "Erreichbarkeit folgt", kurz: "" };
}

function zeigeStatus() {
  const s = status();
  document.querySelectorAll("[data-status]").forEach(el => { el.textContent = s.text; el.dataset.zustand = s.zustand; });
  document.querySelectorAll("[data-heute-tabelle] tr").forEach(tr => tr.classList.toggle("heute", +tr.dataset.wt === s.j.wt));
  // Außerhalb der Zeiten: WhatsApp-Hinweis wechselt auf „schreiben – Antwort ab …“
  document.querySelectorAll("[data-erreichbar-text]").forEach(el => {
    el.textContent = s.offen ? el.dataset.textOffen : el.dataset.textZu.replace("{wann}", s.kurz || "zu den Zeiten");
  });
  // Außerhalb der Zeiten: „Anrufen“ wird zu „Rückruf“ (Wunsch geht per WhatsApp raus)
  document.querySelectorAll("[data-anruf]").forEach(a => {
    a.dataset.tel ||= a.getAttribute("href");
    a.setAttribute("href", s.offen ? a.dataset.tel : "kontakt.html?rueckruf=1#anfrage");
    a.lastChild.textContent = s.offen ? "Anrufen" : "Rückruf";
  });
  // Saison: Dezember bis Februar → Winterdienst hervorheben
  html.classList.toggle("saison-winter", [12, 1, 2].includes(s.j.m));
  return s;
}

/* ---------- Menü ---------- */
function menue() {
  const knopf = document.querySelector("[data-menue]"), nav = document.getElementById("nav");
  if (!knopf || !nav) return;
  const mq = matchMedia("(min-width: 1024px)");
  const setze = auf => {
    knopf.setAttribute("aria-expanded", String(auf)); nav.classList.toggle("ist-offen", auf);
    nav.inert = !auf && !mq.matches; document.body.style.overflow = auf ? "hidden" : "";
    knopf.querySelector("[data-menue-text]").textContent = auf ? "Schließen" : "Menü";
  };
  setze(false);
  knopf.addEventListener("click", () => setze(knopf.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && knopf.getAttribute("aria-expanded") === "true") { setze(false); knopf.focus(); } });
  mq.addEventListener("change", () => setze(false));
}

/* ---------- Kopf-Button und Aktionsleiste: erst wenn der Hero-Button aus dem Bild ist ---------- */
function leiste() {
  const l = document.querySelector("[data-aktionsleiste]"), primaer = document.querySelector("main [data-primaer]");
  const kopfCta = document.querySelector(".kopf__cta");
  if (!l) return;
  const sicht = { primaer: true, kontakt: false, fokus: false };
  const update = () => {
    const weg = sicht.primaer || sicht.kontakt || sicht.fokus;
    l.classList.toggle("ist-weg", weg); l.inert = weg;
    kopfCta?.classList.toggle("ist-primaer", !sicht.primaer);
  };
  if (primaer) new IntersectionObserver(([e]) => { sicht.primaer = e.isIntersecting || e.boundingClientRect.top > 0 && e.boundingClientRect.top < innerHeight; update(); }).observe(primaer);
  else sicht.primaer = false;
  const ziele = [...document.querySelectorAll("[data-kontaktbereich], .fuss")];
  const sichtbar = new Set();
  const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? sichtbar.add(e.target) : sichtbar.delete(e.target)); sicht.kontakt = sichtbar.size > 0; update(); });
  ziele.forEach(z => io.observe(z));
  document.addEventListener("focusin", e => { sicht.fokus = e.target.matches("input, textarea, select"); update(); });
  document.addEventListener("focusout", () => { sicht.fokus = false; requestAnimationFrame(update); });
  update();
}

/* ---------- Platzhalter-Schalter ---------- */
function platzhalter() {
  const k = document.querySelector("[data-platzhalter-schalter]");
  if (!k) return;
  k.hidden = false;
  k.addEventListener("click", () => {
    const an = html.classList.toggle("zeige-platzhalter");
    k.setAttribute("aria-pressed", String(an));
    k.textContent = an ? `Platzhalter markiert (${document.querySelectorAll("[data-platzhalter]").length})` : "Platzhalter zeigen";
  });
}

/* ---------- Schnittkante (Vorher/Nachher) ---------- */
function schnittkanten() {
  document.querySelectorAll("[data-schnitt]").forEach(b => {
    const r = b.querySelector("input[type=range]");
    const setze = v => { b.style.setProperty("--pos", v + "%"); r.setAttribute("aria-valuetext", `${Math.round(v)} Prozent vorher sichtbar`); };
    r.addEventListener("input", () => setze(+r.value));
    setze(+r.value);
    if (ruhig) return;
    // einmalige Vorführung: Kante fährt von links nach rechts und zurück zur Mitte
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      if (b.dataset.angefasst) return;
      const start = performance.now(), dauer = 1400;
      const schritt = t => {
        if (b.dataset.angefasst) return;
        // Wegmarken 50 → 88 → 12 → 50 %, jeweils weich ein- und auslaufend
        const p = Math.min(1, (t - start) / dauer); const marken = [50, 88, 12, 50];
        const seg = Math.min(2, Math.floor(p * 3)), q = p * 3 - seg, w = q < .5 ? 2 * q * q : 1 - (-2 * q + 2) ** 2 / 2;
        const v = marken[seg] + (marken[seg + 1] - marken[seg]) * w;
        r.value = v; setze(v);
        if (p < 1) requestAnimationFrame(schritt); else { r.value = 50; setze(50); }
      };
      requestAnimationFrame(schritt);
    }, { threshold: 0.6 });
    io.observe(b);
    ["pointerdown", "keydown", "touchstart"].forEach(ev => r.addEventListener(ev, () => { b.dataset.angefasst = "1"; }, { passive: true }));
  });
}

/* ---------- Galerie-Dialog ---------- */
function galerie() {
  const d = document.querySelector("[data-dialog]");
  if (!d) return;
  const knoepfe = [...document.querySelectorAll("[data-gross]")];
  const bild = d.querySelector("[data-dialog-bild]"), quelle = d.querySelector("[data-dialog-quelle]"), titel = d.querySelector("[data-dialog-titel]"), zaehler = d.querySelector("[data-dialog-zaehler]");
  let i = 0, ausloeser = null;
  const zeige = n => {
    i = (n + knoepfe.length) % knoepfe.length; const k = knoepfe[i]; const img = k.querySelector("img");
    quelle.srcset = k.dataset.avif; bild.src = k.dataset.webp; bild.alt = img.alt; bild.width = +k.dataset.w; bild.height = +k.dataset.h;
    titel.textContent = k.dataset.titel; zaehler.textContent = `${i + 1} von ${knoepfe.length}`;
  };
  knoepfe.forEach((k, n) => k.addEventListener("click", () => { ausloeser = k; zeige(n); d.showModal(); d.querySelector("[data-dialog-zu]").focus(); }));
  d.querySelector("[data-dialog-zu]").addEventListener("click", () => d.close());
  d.querySelector("[data-dialog-vor]").addEventListener("click", () => zeige(i + 1));
  d.querySelector("[data-dialog-zurueck]").addEventListener("click", () => zeige(i - 1));
  d.addEventListener("keydown", e => { if (e.key === "ArrowRight") zeige(i + 1); if (e.key === "ArrowLeft") zeige(i - 1); });
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
  d.addEventListener("close", () => ausloeser?.focus());
  let x0 = null;
  d.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  d.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) zeige(i + (dx < 0 ? 1 : -1)); x0 = null; });
}

/* ---------- JSON-LD aus daten.js ---------- */
function jsonld() {
  const tage = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const ld = {
    "@context": "https://schema.org", "@type": "GeneralContractor", name: BETRIEB.name, founder: { "@type": "Person", name: BETRIEB.inhaber },
    address: { "@type": "PostalAddress", streetAddress: BETRIEB.strasse, postalCode: BETRIEB.plz, addressLocality: `${BETRIEB.ort}-${BETRIEB.ortsteil}`, addressRegion: BETRIEB.bundesland, addressCountry: "DE" },
    geo: { "@type": "GeoCoordinates", latitude: BETRIEB.geo.lat, longitude: BETRIEB.geo.lng },
    telephone: BETRIEB.telefon, email: BETRIEB.email, url: BETRIEB.domain + "/", sameAs: [BETRIEB.facebook],
    areaServed: BETRIEB.einsatzgebiet.map(n => ({ "@type": "State", name: n })),
    openingHoursSpecification: Object.entries(BETRIEB.zeiten).filter(([, s]) => s.length).map(([wt, s]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: tage[wt], opens: s[0][0], closes: s[0][1] }))
  };
  const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld); document.head.append(s);
}

html.classList.add("js");
zeigeStatus(); setInterval(zeigeStatus, 60_000);
menue(); leiste(); platzhalter(); schnittkanten(); galerie(); jsonld();
if (document.querySelector("[data-anfrage]")) import("./formular.js");
const heckeFig = document.querySelector("[data-hecke]");
if (heckeFig && "getContext" in document.createElement("canvas")) import("./hecke.js").then(m => m.starteHecke(heckeFig, { ruhig }));
