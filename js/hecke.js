// „Jetzt Hecke schneiden“: kleine Mitmach-Fläche im Hero (Canvas 2D, ohne Bibliothek).
// Ruhezustand: gezeichnete, verwilderte Hecke über dem Foto, keine Eingabe-Abfangung (Seite scrollt normal).
// Aktiv: Ziehen mit Maus oder Finger schneidet überstehende Triebe; „Fertig“ beendet, „Für mich schneiden“ ist die Tastatur-Alternative.

const FARBE = { umriss: "#141A10", dunkel: "#2F5A1E", mittel: "#4F8A2A", hell: "#7DB443", spitze: "#9CCB5E", schnitt: "#F8C800" };

export function starteHecke(fig, { ruhig = false } = {}) {
  const canvas = fig.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const start = fig.querySelector("[data-hecke-start]");
  const fertig = fig.querySelector("[data-hecke-fertig]");
  const auto = fig.querySelector("[data-hecke-auto]");
  const stand = fig.querySelector("[data-hecke-stand]");
  const ergebnis = fig.querySelector("[data-hecke-ergebnis]");

  let w = 0, h = 0, dpr = 1, aktiv = false, laeuft = false;
  let triebe = [], blaetter = [], krumen = [], gesamt = 0, letzteMeldung = -1;
  let zeiger = null, vorher = null;

  // reproduzierbarer Zufall, damit die Hecke bei jeder Größe ähnlich aussieht
  let saat = 7;
  const zufall = () => ((saat = (saat * 16807) % 2147483647) / 2147483647);

  function koerper() { // Grundform der geschnittenen Hecke
    const sk = Math.min(w / 600, h / 600); // Szene (600×600) unten bündig, ganze Breite
    const x0 = -8, x1 = w + 8, oben = h - 205 * sk;
    return { x0, x1, oben, sh: 600 * sk, r: Math.min(28, h * 0.12) };
  }

  function aufbauen() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height));
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    saat = 7;
    const k = koerper();
    // Blätter im Heckenkörper (Textur)
    blaetter = [];
    const nB = Math.round((k.x1 - k.x0) * (h - k.oben) / 90);
    for (let i = 0; i < nB; i++) {
      blaetter.push({ x: k.x0 + 6 + zufall() * (k.x1 - k.x0 - 12), y: k.oben + 6 + zufall() * (h - k.oben - 6), r: 3 + zufall() * 5, f: zufall() < 0.5 ? FARBE.mittel : (zufall() < 0.5 ? FARBE.hell : FARBE.dunkel) });
    }
    // überstehende Triebe oben und an den Seiten
    triebe = [];
    const nT = Math.round((k.x1 - k.x0) / 3.2);
    for (let i = 0; i < nT; i++) {
      const x = k.x0 + 4 + zufall() * (k.x1 - k.x0 - 8);
      const laenge = k.sh * (0.3 + zufall() * 0.45);
      const neigung = (zufall() - 0.5) * 1.1;
      triebe.push(neuerTrieb(x, k.oben + 4, laenge, -Math.PI / 2 + neigung));
    }
    const nS = 0;
    for (let i = 0; i < nS; i++) {
      const y = k.oben + 8 + zufall() * (h - k.oben - 14);
      triebe.push(neuerTrieb(k.x0 + 2, y, w * 0.03 + zufall() * w * 0.035, Math.PI + (zufall() - 0.5) * 0.8));
      triebe.push(neuerTrieb(k.x1 - 2, y, w * 0.03 + zufall() * w * 0.035, (zufall() - 0.5) * 0.8));
    }
    gesamt = triebe.length;
    krumen = [];
    fig.classList.remove("ist-fertig");
    zeichne();
  }

  function neuerTrieb(x, y, laenge, winkel) {
    const spitzeX = x + Math.cos(winkel) * laenge, spitzeY = y + Math.sin(winkel) * laenge;
    const knick = (zufall() - 0.5) * laenge * 0.35;
    const blatt = [];
    const n = 5 + Math.floor(zufall() * 5);
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 0.5);
      blatt.push({ t, s: zufall() < 0.5 ? -1 : 1, r: 5 + zufall() * 6 });
    }
    return { x, y, sx: spitzeX, sy: spitzeY, knick, blatt, weg: false };
  }

  function punktAufTrieb(t, u) { // quadratische Kurve Basis → Spitze
    const mx = (t.x + t.sx) / 2 + t.knick, my = (t.y + t.sy) / 2;
    const a = 1 - u;
    return [a * a * t.x + 2 * a * u * mx + u * u * t.sx, a * a * t.y + 2 * a * u * my + u * u * t.sy];
  }

  function zeichneTrieb(t) {
    ctx.strokeStyle = FARBE.umriss; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(t.x, t.y);
    ctx.quadraticCurveTo((t.x + t.sx) / 2 + t.knick, (t.y + t.sy) / 2, t.sx, t.sy); ctx.stroke();
    t.blatt.forEach(b => {
      const [px, py] = punktAufTrieb(t, b.t);
      ctx.fillStyle = b.t > 0.7 ? FARBE.spitze : FARBE.hell;
      ctx.beginPath(); ctx.ellipse(px + b.s * b.r * 0.9, py, b.r * 1.2, b.r * 0.75, b.s * 0.6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = FARBE.umriss; ctx.lineWidth = 2; ctx.stroke();
    });
  }

  function zeichne() {
    ctx.clearRect(0, 0, w, h);
    const k = koerper();
    // Schatten auf dem Rasen
    ctx.fillStyle = "rgba(20,26,16,0.25)";
    ctx.beginPath(); ctx.ellipse(w / 2, h - 2, (k.x1 - k.x0) / 2 + 8, 8, 0, 0, Math.PI * 2); ctx.fill();
    // überstehende Triebe hinter dem Körper
    triebe.forEach(t => { if (!t.weg) zeichneTrieb(t); });
    // Heckenkörper mit dickem Umriss (Cartoon-Stil wie die Karte)
    ctx.beginPath();
    ctx.moveTo(k.x0, h + 4); ctx.lineTo(k.x0, k.oben + k.r); ctx.quadraticCurveTo(k.x0, k.oben, k.x0 + k.r, k.oben);
    ctx.lineTo(k.x1 - k.r, k.oben); ctx.quadraticCurveTo(k.x1, k.oben, k.x1, k.oben + k.r); ctx.lineTo(k.x1, h + 4); ctx.closePath();
    ctx.fillStyle = FARBE.mittel; ctx.fill();
    ctx.save(); ctx.clip();
    blaetter.forEach(b => { ctx.fillStyle = b.f; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); });
    ctx.restore();
    ctx.strokeStyle = FARBE.umriss; ctx.lineWidth = 3; ctx.stroke();
    // Schnittkrumen
    krumen.forEach(c => { ctx.globalAlpha = Math.max(0, c.leben); ctx.fillStyle = c.f; ctx.beginPath(); ctx.ellipse(c.x, c.y, c.r * 1.3, c.r * 0.7, c.dreh, 0, Math.PI * 2); ctx.fill(); });
    ctx.globalAlpha = 1;
    // Schneide-Kreis unter dem Zeiger
    if (aktiv && zeiger) {
      ctx.strokeStyle = FARBE.umriss; ctx.lineWidth = 3; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.arc(zeiger.x, zeiger.y, radius(), 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "rgba(248,200,0,0.35)"; ctx.fill();
    }
  }

  const radius = () => Math.max(22, Math.min(36, w * 0.06));

  function abstandZuStrecke(px, py, a, b) {
    const dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy;
    const t = l ? Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / l)) : 0;
    return Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy));
  }

  function schneide(a, b) {
    const r = radius();
    let neu = 0;
    triebe.forEach(t => {
      if (t.weg) return;
      for (const u of [0.35, 0.6, 0.85, 1]) {
        const [px, py] = punktAufTrieb(t, u);
        if (abstandZuStrecke(px, py, a, b) <= r) { t.weg = true; neu++; streue(t); break; }
      }
    });
    if (neu) melde();
  }

  function streue(t) {
    if (ruhig) return;
    t.blatt.forEach(bl => {
      const [px, py] = punktAufTrieb(t, bl.t);
      krumen.push({ x: px, y: py, vx: (Math.random() - 0.5) * 2.2, vy: -1.5 - Math.random() * 1.5, r: bl.r, f: Math.random() < 0.5 ? FARBE.hell : FARBE.spitze, dreh: Math.random() * 3, leben: 1 });
    });
    if (!laeuft) { laeuft = true; requestAnimationFrame(schritt); }
  }

  function schritt() {
    krumen.forEach(c => { c.vy += 0.18; c.x += c.vx; c.y += c.vy; c.dreh += 0.08; if (c.y > h - 6) { c.y = h - 6; c.vy *= -0.2; c.vx *= 0.8; c.leben -= 0.03; } c.leben -= 0.006; });
    krumen = krumen.filter(c => c.leben > 0);
    zeichne();
    if (krumen.length && !document.hidden) requestAnimationFrame(schritt); else laeuft = false;
  }

  function anteil() { return gesamt ? triebe.filter(t => t.weg).length / gesamt : 0; }

  function melde() {
    const p = Math.round(anteil() * 100);
    const stufe = Math.floor(p / 10);
    if (stufe !== letzteMeldung) { letzteMeldung = stufe; stand.textContent = `${p} % geschnitten`; }
    if (p >= 90) fertigSchneiden(true);
    else if (!laeuft) zeichne();
  }

  function fertigSchneiden(geschafft) {
    if (geschafft) { triebe.forEach(t => { if (!t.weg) { t.weg = true; streue(t); } }); }
    zeichne();
    if (geschafft) {
      stand.textContent = "100 % – sauber geschnitten!";
      fig.classList.add("ist-fertig");
      ergebnis.hidden = false;
    }
  }

  // Eingabe nur im aktiven Modus
  const lage = e => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  canvas.addEventListener("pointerdown", e => { if (!aktiv) return; e.preventDefault(); canvas.setPointerCapture(e.pointerId); vorher = zeiger = lage(e); schneide(vorher, zeiger); });
  canvas.addEventListener("pointermove", e => {
    if (!aktiv) return;
    zeiger = lage(e);
    if (vorher || e.pointerType === "mouse") { schneide(vorher || zeiger, zeiger); vorher = zeiger; }
    if (!laeuft) zeichne();
  });
  // iOS/Android: solange geschnitten wird, darf der Finger die Seite nicht scrollen
  ["touchstart", "touchmove"].forEach(t => canvas.addEventListener(t, e => { if (aktiv) e.preventDefault(); }, { passive: false }));
  const los = e => { vorher = null; if (e.pointerType !== "mouse") zeiger = null; if (!laeuft) zeichne(); };
  canvas.addEventListener("pointerup", los); canvas.addEventListener("pointercancel", los);
  canvas.addEventListener("pointerleave", () => { zeiger = null; vorher = null; if (!laeuft) zeichne(); });

  function setzeAktiv(an) {
    aktiv = an;
    fig.classList.toggle("ist-aktiv", an);
    start.hidden = an; fertig.hidden = !an; auto.hidden = !an;
    if (an) {
      ergebnis.hidden = true;
      if (anteil() >= 0.9) { aufbauen(); letzteMeldung = -1; }
      stand.textContent = "Mit Maus oder Finger über die Triebe ziehen";
      fertig.focus({ preventScroll: true });
      const r = fig.getBoundingClientRect();
      if (r.bottom > innerHeight || r.top < 0) fig.scrollIntoView({ block: "center", behavior: ruhig ? "auto" : "smooth" });
    } else {
      zeiger = null; vorher = null; zeichne();
      stand.textContent = anteil() > 0 ? `${Math.round(anteil() * 100)} % geschnitten` : "";
      start.textContent = anteil() > 0 && anteil() < 0.9 ? "Weiterschneiden" : (anteil() >= 0.9 ? "Noch eine Hecke schneiden" : "Jetzt Hecke schneiden");
      start.focus({ preventScroll: true });
    }
  }

  start.addEventListener("click", () => setzeAktiv(true));
  fertig.addEventListener("click", () => setzeAktiv(false));
  document.addEventListener("keydown", e => { if (aktiv && e.key === "Escape") setzeAktiv(false); });
  auto.addEventListener("click", () => {
    // Tastatur-Alternative: Heckenschere fährt einmal über die Oberkante
    const k = koerper(); let x = k.x0 - 20;
    if (ruhig) { fertigSchneiden(true); return; }
    const fahre = () => {
      const a = { x, y: k.oben - h * 0.12 }; x += w / 40; const b = { x, y: k.oben - h * 0.12 };
      schneide(a, b); schneide({ x: a.x, y: k.oben - h * 0.3 }, { x: b.x, y: k.oben - h * 0.3 });
      if (x < k.x1 + 20 && anteil() < 0.9) requestAnimationFrame(fahre); else fertigSchneiden(true);
    };
    fahre();
  });

  let zeit;
  new ResizeObserver(() => { clearTimeout(zeit); zeit = setTimeout(() => { const schon = triebe.filter(t => t.weg).length; aufbauen(); if (schon / (gesamt || 1) >= 0.9) fertigSchneiden(true); }, 120); }).observe(canvas);
  aufbauen();
  fig.classList.add("ist-bereit");
  return { anteil, setzeAktiv };
}
