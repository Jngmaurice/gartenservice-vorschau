// Anfrage-Baukasten: Leistungen antippen, Name, Ort, Rückruf-Wunsch → fertige Nachricht → WhatsApp öffnet sich.
// Es wird nichts an einen eigenen Server geschickt. Ohne JavaScript öffnet das Formular WhatsApp mit einem Standardsatz.
// ?leistung=<slug> wählt eine Leistung vor, ?rueckruf=1 springt zur Rückruf-Zeit, ?quick öffnet WhatsApp nicht automatisch (Prüfläufe).
import { BETRIEB } from "./daten.js";

const form = document.querySelector("[data-anfrage]");
const params = new URLSearchParams(location.search);
const boxen = [...form.querySelectorAll("[data-leistungen] input")];
const name = form.querySelector("#f-name"), ort = form.querySelector("#f-ort"), nachricht = form.querySelector("#f-nachricht");
const vorschau = form.querySelector("[data-nachricht]");
const meldung = form.querySelector("[data-form-meldung]");
const fehlerLeistung = form.querySelector("#f-leistung-fehler");

// Vorauswahl
const wunsch = params.get("leistung");
boxen.forEach(b => { if (b.value === wunsch) b.checked = true; });
if (params.has("rueckruf")) {
  const vm = form.querySelector("[name=rueckruf][value=vormittags]");
  vm.checked = true;
  form.querySelector("#f-rueckruf-hilfe").textContent = "Wählen Sie Ihre Wunschzeit – wir rufen unter der Nummer zurück, von der die WhatsApp kommt.";
}

function text() {
  const gewaehlt = boxen.filter(b => b.checked).map(b => b.dataset.name);
  const zeilen = ["Hallo Herr Schneider,"];
  zeilen.push(gewaehlt.length ? "ich möchte ein Angebot anfragen für:" : "ich möchte ein Angebot anfragen.");
  gewaehlt.forEach(g => zeilen.push("– " + g));
  if (ort.value.trim()) zeilen.push("", "Wo: " + ort.value.trim());
  const rr = form.querySelector("[name=rueckruf]:checked")?.value;
  if (rr) zeilen.push((ort.value.trim() ? "" : "\n") + "Bitte rufen Sie mich " + rr + " zurück.");
  if (nachricht.value.trim()) zeilen.push("", nachricht.value.trim());
  zeilen.push("", "Viele Grüße", name.value.trim() || "…");
  return zeilen.join("\n").replace(/\n{3,}/g, "\n\n");
}
const aktualisiere = () => { vorschau.textContent = text(); };
form.addEventListener("input", aktualisiere);
form.addEventListener("change", aktualisiere);
aktualisiere();

const regeln = [
  [() => boxen.some(b => b.checked) || nachricht.value.trim().length > 5, fehlerLeistung, boxen[0], "Bitte mindestens eine Leistung antippen – oder unten kurz beschreiben, worum es geht."],
  [() => name.value.trim().length >= 2, form.querySelector("#f-name-fehler"), name, "Bitte geben Sie Ihren Namen an."],
  [() => (nachricht.value.match(/https?:\/\//g) || []).length <= 2, form.querySelector("#f-nachricht-fehler"), nachricht, "Bitte höchstens zwei Links."]
];
function pruefe(nur) {
  let erstes = null;
  regeln.forEach(([ok, ziel, feld, text]) => {
    if (nur && nur !== feld && !(nur.type === "checkbox" && feld === boxen[0])) return;
    const gut = ok();
    ziel.textContent = gut ? "" : text;
    if (feld === boxen[0]) form.querySelector("[data-leistungen]").toggleAttribute("data-fehler", !gut);
    else feld.setAttribute("aria-invalid", gut ? "false" : "true");
    if (!gut && !erstes) erstes = feld;
  });
  return erstes;
}
name.addEventListener("blur", () => { if (name.value || name.getAttribute("aria-invalid")) pruefe(name); });
name.addEventListener("input", () => { if (name.getAttribute("aria-invalid") === "true") pruefe(name); });
boxen.forEach(b => b.addEventListener("change", () => { if (fehlerLeistung.textContent) pruefe(b); }));

function waLink() { return `https://wa.me/${BETRIEB.whatsapp}?text=${encodeURIComponent(text())}`; }
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

form.addEventListener("submit", e => {
  e.preventDefault();
  meldung.hidden = true;
  const falsch = pruefe();
  if (falsch) { falsch.focus(); return; }
  const link = waLink();
  if (!params.has("quick")) window.open(link, "_blank", "noopener");
  const box = document.createElement("div");
  box.className = "danke"; box.tabIndex = -1; box.setAttribute("role", "status");
  box.innerHTML = `
    <h3>Fast geschafft, ${esc(name.value.trim().split(" ")[0])}!</h3>
    <p>WhatsApp ${params.has("quick") ? "würde sich jetzt öffnen (Prüfmodus)" : "öffnet sich jetzt"} – Ihre Nachricht ist schon fertig. <strong>Tippen Sie dort nur noch auf Senden.</strong></p>
    <p class="nachricht-vorschau__text">${esc(text())}</p>
    <p class="knopfreihe"><a class="btn btn--sek" data-cta="danke-whatsapp-erneut" href="${link}" target="_blank" rel="noopener">WhatsApp noch einmal öffnen</a>
    <a class="btn btn--sek" data-cta="danke-anruf" href="tel:${BETRIEB.telefon}">Lieber anrufen: ${BETRIEB.telefonAnzeige}</a></p>
    <p class="leise">Kein WhatsApp auf diesem Gerät? Rufen Sie einfach an – ${BETRIEB.zeitenText}.</p>`;
  form.replaceWith(box); box.focus();
});
