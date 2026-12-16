// HER LEGGER DU INN INNHOLD. Du trenger ikke endre andre filer.
// Ny ressurs: legg inn en linje i "ressurser":
//   { tittel: "Navn", tekst: "Kort forklaring", lenke: "oppgaver/filnavn.html" },
const DELER = [
  { id: "ordboker", navn: "Ordbøker", tekst: "Ord med bilde og lyd.", farge: "#1f56a8", tegn: "bok", under: [
    { id: "ordboka-mi", navn: "Ordboka mi", tekst: "Si eller skriv et ord. Få det på norsk med alle formene.", tegn: "bok", lenke: "ordboker/ordboka-mi.html" },
    { id: "verktoy", navn: "Verktøy", tekst: "Vanlige verktøy på byggeplassen.", tegn: "hammer", ord: [
      ["en","hammer","hammer","Jeg slår inn spikeren med hammeren."],
      ["ei","sag","sag","Jeg kapper planken med saga."],
      ["et","vater","vater","Vi sjekker at veggen er rett med vateret."],
      ["en","tommestokk","tommestokk","Jeg måler lengden med tommestokken."],
      ["en","drill","drill","Hun borer et hull med drillen."],
      ["et","skrujern","skrujern","Han strammer skruen med skrujernet."]] }] },
  { id: "grammatikk", navn: "Grammatikk", tekst: "Verb, substantiv og setninger.", farge: "#8a3b12", tegn: "klosser", under: [
    { id: "verb", navn: "Verb", tekst: "Det du gjør.", tegn: "lop", ressurser: [] },
    { id: "substantiv", navn: "Substantiv", tekst: "Ting, personer og steder.", tegn: "hammer", ressurser: [] },
    { id: "setninger", navn: "Setninger", tekst: "Sette ord i riktig rekkefølge.", tegn: "klosser", ressurser: [] }] },
  { id: "fag", navn: "Fagspesifikt", tekst: "Språket i ditt yrke.", farge: "#1f6b45", tegn: "hjelm", under: [
    { id: "tomrer", navn: "Tømrer", tekst: "Tre, vegger og tak.", tegn: "sag", ressurser: [] },
    { id: "rorlegger", navn: "Rørlegger", tekst: "Rør, vann og avløp.", tegn: "ror", ressurser: [] },
    { id: "betong", navn: "Betong", tekst: "Forskaling, armering og støp.", tegn: "betong", ressurser: [] },
    { id: "anlegg", navn: "Anlegg", tekst: "Maskiner og grunnarbeid.", tegn: "gravemaskin", ressurser: [] },
    { id: "elektro", navn: "Elektro", tekst: "Strøm og kabler.", tegn: "lyn", ressurser: [] }] },
  { id: "stier", navn: "Læringsstier", tekst: "Steg for steg gjennom et tema.", farge: "#6b2a6e", tegn: "sti", ressurser: [] },
];
