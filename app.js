const main = document.getElementById("innhold"), meny = document.getElementById("meny");
function el(tag, attr = {}, ...barn) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attr)) e.setAttribute(k, v);
  e.append(...barn);
  return e;
}
// Egne tegninger (strek i fargen til delen)
const TEGN = {
  bok: "M24 12C18 7 10 8 6 10v28c4-2 12-3 18 2 6-5 14-4 18-2V10c-4-2-12-3-18 2z M24 12v28",
  klosser: "M6 26h16v16H6z M26 26h16v16H26z M16 6h16v16H16z",
  hjelm: "M8 32v-4a16 16 0 0 1 32 0v4 M4 32h40v6H4z M20 13v10 M28 13v10",
  sti: "M10 42c0-12 28-6 28-18S14 18 14 8 M10 42h.1 M34 4v12 M34 4l10 4-10 4",
  lop: "M30 9a3 3 0 1 0 .1 0 M14 22l10-6 8 8 8 2 M24 16l-4 14 10 6-2 10 M20 30l-6 10H6",
  hammer: "M9 14l10-9h14l6 7-6 3-4-4h-5v7h-9z M19 18h5v25h-5z",
  sag: "M5 16h30l8 6-3 3-3-3-3 4-3-4-3 4-3-4-3 4-3-4-3 4-3-4-3 4-5-4z M5 16l-2 16h10l3-7",
  vater: "M3 17h42v14H3z M18 21h12v6H18z M24 24h.1 M8 24h4 M36 24h4",
  tommestokk: "M4 34L34 4l8 8-30 30z M12 26l4 4 M18 20l6 6 M24 14l4 4",
  drill: "M6 12h24v12H6z M30 15h8v6h-8z M38 18h8 M12 24l-3 16h10l3-16 M7 40h14v5H7z",
  skrujern: "M6 36l6 6 12-12-6-6z M21 27l18-18 M36 6l6 6",
  ror: "M4 12h18a10 10 0 0 1 10 10v22 M4 22h16a2 2 0 0 1 2 2v20 M4 9v16 M19 44h16",
  betong: "M6 20h36v22H6z M14 20V6 M24 20V6 M34 20V6 M9 11h30",
  gravemaskin: "M6 36h26a5 5 0 0 1 0 10H8a5 5 0 0 1-2-10z M8 36V22h14v14 M22 30l10-20 10 10-2 12-8-4 8-4",
  lyn: "M27 4L10 27h12l-3 17 19-25H26z",
};
function tegn(id) {
  const NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
  for (const [k, v] of Object.entries({ viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) s.setAttribute(k, v);
  p.setAttribute("d", TEGN[id] || TEGN.bok); s.append(p); return s;
}
function les(tekst) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(tekst); u.lang = "nb-NO"; u.rate = .85;
  speechSynthesis.speak(u);
}
const kort = (href, x, farge) => el("li", {}, el("a", { class: "kort", href, style: `--farge:${farge}` }, tegn(x.tegn), el("h2", {}, x.navn), el("p", {}, x.tekst)));
function ordkort([art, ord, bilde, setning]) {
  const b = el("button", { type: "button", "aria-label": `Hør ${art} ${ord}` }, "Hør ordet");
  b.onclick = () => les(`${art} ${ord}. ${setning}`);
  const t = tegn(bilde); t.setAttribute("class", `farge-${art}`);
  return el("li", { class: "ord" }, t, el("h2", {}, el("span", { class: `farge-${art}` }, art + " "), ord), el("p", {}, setning), b);
}
function vis() {
  const [a, b] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const del = DELER.find(d => d.id === a), under = del?.under?.find(u => u.id === b);
  meny.replaceChildren(...DELER.map(d => { const l = el("a", { href: `#/${d.id}` }, d.navn); if (d === del) l.setAttribute("aria-current", "page"); return l; }));
  const x = under || del || { navn: "Språk for yrkesfag", tekst: "Ordbøker, øvelser og læringsstier med bilder.", farge: "#12363d" };
  const topp = el("div", { class: "banner", style: `--farge:${del?.farge || "#12363d"}` }, el("div", { class: "ramme" }, el("h1", {}, x.navn), el("p", {}, x.tekst)));
  const inn = el("div", { class: "ramme" });
  if (!del) inn.append(el("ul", { class: "rutenett" }, ...DELER.map(d => kort(`#/${d.id}`, d, d.farge))));
  else if (under?.ord) inn.append(el("ul", { class: "rutenett" }, ...under.ord.map(ordkort)));
  else if (!under && del.under) inn.append(el("ul", { class: "rutenett" }, ...del.under.map(u => kort(u.lenke || `#/${del.id}/${u.id}`, u, del.farge))));
  else if (x.ressurser?.length) inn.append(el("ul", { class: "rutenett" }, ...x.ressurser.map(r => kort(r.lenke, { navn: r.tittel, tekst: r.tekst, tegn: del.tegn }, del.farge))));
  else inn.append(el("p", { class: "tom" }, "Her kommer det innhold snart."));
  document.title = del ? `${x.navn} – GitSpråk` : "GitSpråk";
  main.replaceChildren(topp, inn);
}
addEventListener("hashchange", () => { vis(); scrollTo(0, 0); main.focus({ preventScroll: true }); });
vis();
