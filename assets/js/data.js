/* ═══════════════════════════════════════════════════════════
   Yo Guitarra — datos musicales compartidos
   Los usan el afinador, los acordes y la biblioteca.
   Convenio MIDI: 60 = C4 = Do central.
   ═══════════════════════════════════════════════════════════ */
"use strict";

const NAMES_LETTER = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
const NAMES_SOLFA  = ["Do","Do#","Re","Re#","Mi","Fa","Fa#","Sol","Sol#","La","La#","Si"];

/* Las cuerdas van de la más grave a la más aguda, salvo en las
   afinaciones reentrantes, donde se listan en orden de ejecución. */
const INSTRUMENTS = [
  { id:"guitar6", name:"Guitarra · 6 cuerdas", short:"Guitarra", tunings:[
    {id:"std",   name:"Estándar — E A D G B E",  midi:[40,45,50,55,59,64]},
    {id:"dropd", name:"Drop D — D A D G B E",    midi:[38,45,50,55,59,64]},
    {id:"eb",    name:"Medio tono abajo — Eb",   midi:[39,44,49,54,58,63]},
    {id:"d",     name:"Un tono abajo — D",       midi:[38,43,48,53,57,62]},
    {id:"dropc", name:"Drop C — C G C F A D",    midi:[36,43,48,53,57,62]},
    {id:"dropb", name:"Drop B — B F# B E G# C#", midi:[35,42,47,52,56,61]},
    {id:"dadgad",name:"DADGAD",                  midi:[38,45,50,55,57,62]},
    {id:"openg", name:"Open G — D G D G B D",    midi:[38,43,50,55,59,62]},
    {id:"opend", name:"Open D — D A D F# A D",   midi:[38,45,50,54,57,62]},
    {id:"opene", name:"Open E — E B E G# B E",   midi:[40,47,52,56,59,64]},
    {id:"openc", name:"Open C — C G C G C E",    midi:[36,43,48,55,60,64]},
    {id:"nash",  name:"Nashville (octavas altas)",midi:[52,57,62,67,59,64]}
  ]},
  { id:"guitar7", name:"Guitarra · 7 cuerdas", short:"Guitarra 7", tunings:[
    {id:"std",  name:"Estándar — B E A D G B E", midi:[35,40,45,50,55,59,64]},
    {id:"dropa",name:"Drop A",                   midi:[33,40,45,50,55,59,64]}
  ]},
  { id:"guitar12", name:"Guitarra · 12 cuerdas", short:"Guitarra 12", tunings:[
    {id:"std", name:"Estándar (pares con octava)", midi:[40,52,45,57,50,62,55,67,59,59,64,64]}
  ]},
  { id:"bass4", name:"Bajo · 4 cuerdas", short:"Bajo", tunings:[
    {id:"std",  name:"Estándar — E A D G", midi:[28,33,38,43]},
    {id:"dropd",name:"Drop D — D A D G",   midi:[26,33,38,43]},
    {id:"eb",   name:"Medio tono abajo",   midi:[27,32,37,42]}
  ]},
  { id:"bass5", name:"Bajo · 5 cuerdas", short:"Bajo 5", tunings:[
    {id:"std", name:"Grave — B E A D G", midi:[23,28,33,38,43]},
    {id:"hi",  name:"Agudo — E A D G C", midi:[28,33,38,43,48]}
  ]},
  { id:"bass6", name:"Bajo · 6 cuerdas", short:"Bajo 6", tunings:[
    {id:"std", name:"B E A D G C", midi:[23,28,33,38,43,48]}
  ]},
  { id:"ukulele", name:"Ukelele", short:"Ukelele", tunings:[
    {id:"sop",  name:"Soprano / concierto — G C E A", midi:[67,60,64,69]},
    {id:"lowg", name:"Sol grave — G C E A",           midi:[55,60,64,69]},
    {id:"bar",  name:"Barítono — D G B E",            midi:[50,55,59,64]}
  ]},
  { id:"tiple", name:"Tiple colombiano", short:"Tiple", tunings:[
    {id:"std", name:"Estándar — D G B E (4 órdenes)", midi:[50,55,59,64]}
  ]},
  { id:"cuatro", name:"Cuatro venezolano", short:"Cuatro", tunings:[
    {id:"std", name:"Estándar — A D F# B (reentrante)", midi:[69,62,66,59]}
  ]},
  { id:"mandolin", name:"Mandolina", short:"Mandolina", tunings:[
    {id:"std", name:"Estándar — G D A E", midi:[55,62,69,76]}
  ]},
  { id:"banjo5", name:"Banjo · 5 cuerdas", short:"Banjo", tunings:[
    {id:"openg", name:"Open G — g D G B D",   midi:[67,50,55,59,62]},
    {id:"dblc",  name:"Double C — g C G C D", midi:[67,48,55,60,62]}
  ]},
  { id:"violin", name:"Violín", short:"Violín", tunings:[
    {id:"std", name:"Estándar — G D A E", midi:[55,62,69,76]}
  ]},
  { id:"viola", name:"Viola", short:"Viola", tunings:[
    {id:"std", name:"Estándar — C G D A", midi:[48,55,62,69]}
  ]},
  { id:"cello", name:"Violonchelo", short:"Chelo", tunings:[
    {id:"std", name:"Estándar — C G D A", midi:[36,43,50,57]}
  ]}
];

/* Desviaciones en cents por cuerda (grave → aguda). Solo para juegos de 6. */
const SWEETENERS = [
  {id:"equal", name:"Temperado igual — todo en 0 ¢",        off:[0,0,0,0,0,0]},
  {id:"open",  name:"Acordes abiertos — suaviza terceras",  off:[0,-2,-2,-3,-6,-4]},
  {id:"elec",  name:"Eléctrica con cejilla",                off:[0,-1,-1,-2,-4,-3]},
  {id:"acous", name:"Acústica con púa",                     off:[0,-2,-3,-4,-7,-5]},
  {id:"custom",name:"Personalizada",                        off:null}
];

function instById(id){ return INSTRUMENTS.find(i => i.id === id) || INSTRUMENTS[0]; }
function tuningById(inst, id){ return inst.tunings.find(t => t.id === id) || inst.tunings[0]; }

/* ── Conversiones ─────────────────────────────────────────
   Todas toman la referencia A4 como parámetro: la app permite
   moverla entre 415 y 466 Hz y no debe haber un 440 escondido. */

const midiToFreq  = (m, a4) => (a4 || 440) * Math.pow(2, (m - 69) / 12);
const freqToMidi  = (f, a4) => 69 + 12 * Math.log2(f / (a4 || 440));
const centsBetween = (f, ref) => 1200 * Math.log2(f / ref);
const applyCents  = (f, c) => f * Math.pow(2, c / 1200);

function noteName(midi, notation){
  const n = notation === "solfa" ? NAMES_SOLFA : NAMES_LETTER;
  return n[((Math.round(midi) % 12) + 12) % 12];
}
const octaveOf = m => Math.floor(Math.round(m) / 12) - 1;
const fullNoteName = (m, notation) => noteName(m, notation) + octaveOf(m);
