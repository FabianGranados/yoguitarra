/* ═══════════════════════════════════════════════════════════
   Yo Guitarra — acordes de guitarra
   frets: un número por cuerda, de la 6ª (grave) a la 1ª (aguda).
          -1 = cuerda al aire silenciada, 0 = al aire.
   dedos: 1 índice · 2 corazón · 3 anular · 4 meñique · 0 ninguno.
   nivel: 1 primeros acordes · 2 se complica · 3 cejilla
   ═══════════════════════════════════════════════════════════ */
"use strict";

const CHORDS = [
  /* ── Nivel 1 · los primeros acordes ── */
  { id:"Em", name:"Em", full:"Mi menor", quality:"menor", level:1,
    frets:[0,2,2,0,0,0], fingers:[0,2,3,0,0,0],
    tip:"El primero de todos: dos dedos y las seis cuerdas suenan. Si algo zumba, acerca los dedos al traste sin subirte encima." },
  { id:"Am", name:"Am", full:"La menor", quality:"menor", level:1,
    frets:[-1,0,2,2,1,0], fingers:[0,0,2,3,1,0],
    tip:"No toques la 6ª cuerda. Es la misma forma que Mi mayor movida una cuerda hacia abajo." },
  { id:"D", name:"D", full:"Re mayor", quality:"mayor", level:1,
    frets:[-1,-1,0,2,3,2], fingers:[0,0,0,1,3,2],
    tip:"Solo cuatro cuerdas. Forma un triángulo con índice, anular y corazón y no dejes que la palma toque la 1ª." },
  { id:"G", name:"G", full:"Sol mayor", quality:"mayor", level:1,
    frets:[3,2,0,0,0,3], fingers:[2,1,0,0,0,3],
    tip:"Con corazón, índice y anular te queda el meñique libre para pasar a Cadd9 sin levantar la mano." },
  { id:"C", name:"C", full:"Do mayor", quality:"mayor", level:1,
    frets:[-1,3,2,0,1,0], fingers:[0,3,2,0,1,0],
    tip:"El anular en la 5ª cuerda manda: colócalo primero y los otros dos caen solos." },
  { id:"E", name:"E", full:"Mi mayor", quality:"mayor", level:1,
    frets:[0,2,2,1,0,0], fingers:[0,2,3,1,0,0],
    tip:"Suenan las seis. Esta forma es la base de todas las cejillas con bordón en la 6ª." },
  { id:"A", name:"A", full:"La mayor", quality:"mayor", level:1,
    frets:[-1,0,2,2,2,0], fingers:[0,0,1,2,3,0],
    tip:"Tres dedos apretados en el mismo traste. Si no caben, usa solo el índice acostado sobre las tres cuerdas." },
  { id:"Dm", name:"Dm", full:"Re menor", quality:"menor", level:1,
    frets:[-1,-1,0,2,3,1], fingers:[0,0,0,2,3,1],
    tip:"Igual que Re mayor pero con el índice bajando la 1ª cuerda al traste 1. Ese semitono lo vuelve triste." },

  /* ── Nivel 2 · séptimas, suspendidos y añadidos ── */
  { id:"E7", name:"E7", full:"Mi séptima", quality:"septima", level:2,
    frets:[0,2,0,1,0,0], fingers:[0,2,0,1,0,0],
    tip:"Mi mayor levantando el dedo de la 4ª cuerda. Pide resolver a La: es el motor del blues." },
  { id:"A7", name:"A7", full:"La séptima", quality:"septima", level:2,
    frets:[-1,0,2,0,2,0], fingers:[0,0,2,0,3,0],
    tip:"La mayor levantando el dedo del medio. Sonido de doce compases." },
  { id:"D7", name:"D7", full:"Re séptima", quality:"septima", level:2,
    frets:[-1,-1,0,2,1,2], fingers:[0,0,0,2,1,3],
    tip:"Mismo triángulo que Re, con el índice y el anular intercambiados." },
  { id:"G7", name:"G7", full:"Sol séptima", quality:"septima", level:2,
    frets:[3,2,0,0,0,1], fingers:[3,2,0,0,0,1],
    tip:"El puente natural hacia Do. Sol y Sol7 solo se diferencian en el meñique de la 1ª cuerda." },
  { id:"C7", name:"C7", full:"Do séptima", quality:"septima", level:2,
    frets:[-1,3,2,3,1,0], fingers:[0,4,2,3,1,0],
    tip:"Do con el meñique añadido en la 3ª cuerda. Empuja hacia Fa." },
  { id:"B7", name:"B7", full:"Si séptima", quality:"septima", level:2,
    frets:[-1,2,1,2,0,2], fingers:[0,2,1,3,0,4],
    tip:"El acorde que resuelve a Mi menor. Cuesta al principio: coloca el índice y reparte el resto alrededor." },
  { id:"Am7", name:"Am7", full:"La menor séptima", quality:"septima", level:2,
    frets:[-1,0,2,0,1,0], fingers:[0,0,2,0,1,0],
    tip:"La menor levantando el anular. Dos dedos y suena a bossa." },
  { id:"Em7", name:"Em7", full:"Mi menor séptima", quality:"septima", level:2,
    frets:[0,2,0,0,0,0], fingers:[0,2,0,0,0,0],
    tip:"Un solo dedo. Es el acorde más fácil de la guitarra y suena enorme." },
  { id:"Dm7", name:"Dm7", full:"Re menor séptima", quality:"septima", level:2,
    frets:[-1,-1,0,2,1,1], fingers:[0,0,0,3,1,1], barre:{fret:1, from:4, to:5},
    tip:"Acuesta el índice sobre las dos primeras cuerdas: es tu primera media cejilla." },
  { id:"Cmaj7", name:"Cmaj7", full:"Do mayor séptima", quality:"mayor7", level:2,
    frets:[-1,3,2,0,0,0], fingers:[0,3,2,0,0,0],
    tip:"Do quitando el índice. Ese vacío es el sonido de las bandas sonoras." },
  { id:"Gmaj7", name:"Gmaj7", full:"Sol mayor séptima", quality:"mayor7", level:2,
    frets:[3,2,0,0,0,2], fingers:[3,1,0,0,0,2],
    tip:"Sol bajando el meñique un traste. Muy usado en pasillo y bolero." },
  { id:"Dmaj7", name:"Dmaj7", full:"Re mayor séptima", quality:"mayor7", level:2,
    frets:[-1,-1,0,2,2,2], fingers:[0,0,0,1,1,1], barre:{fret:2, from:3, to:5},
    tip:"Índice acostado en el traste 2 sobre tres cuerdas. Cejilla de entrenamiento." },
  { id:"Amaj7", name:"Amaj7", full:"La mayor séptima", quality:"mayor7", level:2,
    frets:[-1,0,2,1,2,0], fingers:[0,0,3,1,2,0],
    tip:"La mayor bajando el dedo de la 3ª cuerda un traste." },
  { id:"Fmaj7", name:"Fmaj7", full:"Fa mayor séptima", quality:"mayor7", level:2,
    frets:[-1,-1,3,2,1,0], fingers:[0,0,3,2,1,0],
    tip:"El sustituto honesto de Fa mientras la cejilla no sale. En el 90 % de las canciones cuela." },
  { id:"Asus2", name:"Asus2", full:"La suspendido 2", quality:"suspendido", level:2,
    frets:[-1,0,2,2,0,0], fingers:[0,0,1,2,0,0],
    tip:"Ni mayor ni menor: se queda flotando. Alterna con La y tienes un tema entero." },
  { id:"Asus4", name:"Asus4", full:"La suspendido 4", quality:"suspendido", level:2,
    frets:[-1,0,2,2,3,0], fingers:[0,0,1,2,3,0],
    tip:"La mayor con el meñique añadido. Levántalo y vuelve: ese vaivén es medio rock clásico." },
  { id:"Dsus2", name:"Dsus2", full:"Re suspendido 2", quality:"suspendido", level:2,
    frets:[-1,-1,0,2,3,0], fingers:[0,0,0,1,2,0],
    tip:"Re quitando el dedo de la 1ª cuerda." },
  { id:"Dsus4", name:"Dsus4", full:"Re suspendido 4", quality:"suspendido", level:2,
    frets:[-1,-1,0,2,3,3], fingers:[0,0,0,1,2,3],
    tip:"Re añadiendo el meñique. El clásico rasgueo Re · Resus4 · Re." },
  { id:"Esus4", name:"Esus4", full:"Mi suspendido 4", quality:"suspendido", level:2,
    frets:[0,2,2,2,0,0], fingers:[0,1,2,3,0,0],
    tip:"Mi mayor con un dedo más. Tensión que pide volver a Mi." },
  { id:"Cadd9", name:"Cadd9", full:"Do con novena", quality:"añadido", level:2,
    frets:[-1,3,2,0,3,3], fingers:[0,2,1,0,3,4],
    tip:"Do abierto y brillante. Con Sol comparten dos dedos: cambia sin levantar la mano." },
  { id:"G/B", name:"G/B", full:"Sol con bajo en Si", quality:"añadido", level:2,
    frets:[-1,2,0,0,0,3], fingers:[0,2,0,0,0,4],
    tip:"El puente que hace que Do baje a La menor sin salto. Bajos que caminan." },
  { id:"E5", name:"E5", full:"Mi quinta (power)", quality:"power", level:2,
    frets:[0,2,2,-1,-1,-1], fingers:[0,1,3,0,0,0],
    tip:"Sin tercera: ni alegre ni triste, solo potencia. Con distorsión es el acorde del rock." },
  { id:"A5", name:"A5", full:"La quinta (power)", quality:"power", level:2,
    frets:[-1,0,2,2,-1,-1], fingers:[0,0,1,3,0,0],
    tip:"Misma forma que Mi5 una cuerda más abajo. Muévela por el mástil y tienes todos los power." },
  { id:"D5", name:"D5", full:"Re quinta (power)", quality:"power", level:2,
    frets:[-1,-1,0,2,3,-1], fingers:[0,0,0,1,3,0],
    tip:"Apaga las cuerdas que no suenan con el canto de la mano derecha." },

  /* ── Nivel 3 · cejilla ── */
  { id:"F", name:"F", full:"Fa mayor", quality:"mayor", level:3,
    frets:[1,3,3,2,1,1], fingers:[1,3,4,2,1,1], barre:{fret:1, from:0, to:5},
    tip:"Gira el índice sobre su canto, no sobre la yema, y acércalo al traste. Aprieta con el brazo, no con el pulgar." },
  { id:"Bm", name:"Bm", full:"Si menor", quality:"menor", level:3,
    frets:[-1,2,4,4,3,2], fingers:[0,1,3,4,2,1], barre:{fret:2, from:1, to:5},
    tip:"Forma de La menor con cejilla en el traste 2. La 6ª cuerda no suena." },
  { id:"F#m", name:"F#m", full:"Fa sostenido menor", quality:"menor", level:3,
    frets:[2,4,4,2,2,2], fingers:[1,3,4,1,1,1], barre:{fret:2, from:0, to:5},
    tip:"Forma de Mi menor con cejilla en el 2. Si Fa te sale, esta también." },
  { id:"Cm", name:"Cm", full:"Do menor", quality:"menor", level:3,
    frets:[-1,3,5,5,4,3], fingers:[0,1,3,4,2,1], barre:{fret:3, from:1, to:5},
    tip:"La misma Si menor movida un traste hacia arriba. Ahí el mástil ya perdona más." },
  { id:"Gm", name:"Gm", full:"Sol menor", quality:"menor", level:3,
    frets:[3,5,5,3,3,3], fingers:[1,3,4,1,1,1], barre:{fret:3, from:0, to:5},
    tip:"Forma de Mi menor en el traste 3." },
  { id:"B", name:"B", full:"Si mayor", quality:"mayor", level:3,
    frets:[-1,2,4,4,4,2], fingers:[0,1,2,3,4,1], barre:{fret:2, from:1, to:5},
    tip:"Forma de La mayor con cejilla en el 2. Los tres dedos apretados es la parte incómoda." },
  { id:"Bb", name:"Bb", full:"Si bemol mayor", quality:"mayor", level:3,
    frets:[-1,1,3,3,3,1], fingers:[0,1,2,3,4,1], barre:{fret:1, from:1, to:5},
    tip:"Muy común en canción latina y en vientos. Forma de La con cejilla en el 1." },
  { id:"F#", name:"F#", full:"Fa sostenido mayor", quality:"mayor", level:3,
    frets:[2,4,4,3,2,2], fingers:[1,3,4,2,1,1], barre:{fret:2, from:0, to:5},
    tip:"Fa movido un traste. Suele salir antes que Fa porque la cuerda está menos tensa." },
  { id:"Bm7", name:"Bm7", full:"Si menor séptima", quality:"septima", level:3,
    frets:[-1,2,4,2,3,2], fingers:[0,1,3,1,2,1], barre:{fret:2, from:1, to:5},
    tip:"Si menor levantando un dedo. Más fácil que Bm y sirve casi siempre." },
  { id:"F7", name:"F7", full:"Fa séptima", quality:"septima", level:3,
    frets:[1,3,1,2,1,1], fingers:[1,3,1,2,1,1], barre:{fret:1, from:0, to:5},
    tip:"Fa quitando el meñique. Blues en Fa y turnarounds." }
];

/* ── Progresiones para practicar ─────────────────────────
   Cada una es una canción entera disfrazada de ejercicio. */
const PROGRESSIONS = [
  { id:"cuatro", name:"Los cuatro acordes", level:1, beats:4,
    chords:["G","D","Em","C"],
    about:"La rueda que sostiene cientos de canciones pop. Si dominas estos cuatro cambios ya puedes acompañar." },
  { id:"tresacordes", name:"Vals de tres acordes", level:1, beats:3,
    chords:["C","C","F","G"].map(x => x === "F" ? "Fmaj7" : x),
    about:"Tónica, subdominante y dominante. La estructura más antigua que existe, en compás de tres." },
  { id:"minor", name:"Balada menor", level:1, beats:4,
    chords:["Am","Fmaj7","C","G"],
    about:"Melancólica sin esfuerzo. Cambia Fmaj7 por F cuando te salga la cejilla." },
  { id:"rock", name:"Rock de tres acordes", level:1, beats:4,
    chords:["A","D","E","D"],
    about:"Rasguea abajo-abajo-arriba y ya estás tocando rock and roll." },
  { id:"andaluza", name:"Cadencia andaluza", level:2, beats:4,
    chords:["Am","G","Fmaj7","E7"],
    about:"El descenso del flamenco y de medio rock español. Escúchalo bajar." },
  { id:"blues", name:"Doce compases en La", level:2, beats:4,
    chords:["A7","A7","A7","A7","D7","D7","A7","A7","E7","D7","A7","E7"],
    about:"La forma del blues. Doce compases que se repiten hasta que alguien diga basta." },
  { id:"bambuco", name:"Giro de bambuco", level:2, beats:6,
    chords:["Am","Dm","E7","Am"],
    about:"El giro menor de la música andina colombiana. En seis por ocho, acentuando uno y cuatro." },
  { id:"bossa", name:"Color de bossa", level:3, beats:4,
    chords:["Cmaj7","Am7","Dm7","G7"],
    about:"Las séptimas cambian el color entero. Toca suave y con los dedos, no con púa." },
  { id:"pop50", name:"Vuelta de los cincuenta", level:2, beats:4,
    chords:["C","Am","Fmaj7","G7"],
    about:"Doo-wop, baladas y boleros. Suena a nostalgia inmediata." }
];

function chordById(id){ return CHORDS.find(c => c.id === id); }

/* ── Dibujo del diagrama ──────────────────────────────────
   SVG puro, sin dependencias, escalable y con texto real
   para que un lector de pantalla pueda leerlo. */

function chordDiagram(chord, opts){
  const o = opts || {};
  const W = o.width || 132;
  const lefty = !!o.lefty;
  const ROWS = 5;                       /* trastes visibles */
  const pad = W * .14;
  const gw = W - pad * 2;               /* ancho de la rejilla */
  const cs = gw / 5;                    /* separación entre cuerdas */
  const top = W * .28;
  const rs = cs * .92;                  /* separación entre trastes */
  const H = top + rs * ROWS + W * .10;

  const played = chord.frets.filter(f => f > 0);
  const maxF = played.length ? Math.max(...played) : 0;
  const minF = played.length ? Math.min(...played) : 0;
  const base = maxF > ROWS ? minF : 1;  /* si no cabe, desplazamos el mástil */

  const sx = i => pad + (lefty ? (5 - i) : i) * cs;
  const fy = f => top + (f - base + .5) * rs;

  let s = '<svg class="chorddia" viewBox="0 0 ' + W + ' ' + H + '" width="100%" ' +
          'role="img" aria-label="' + ariaChord(chord) + '">';

  /* cejuela gruesa solo cuando el diagrama empieza en el traste 1 */
  if (base === 1){
    s += '<rect x="' + pad + '" y="' + (top - 3.4) + '" width="' + gw + '" height="3.4" ' +
         'rx="1.2" fill="currentColor" opacity=".85"/>';
  } else {
    s += '<text x="' + (pad - 6) + '" y="' + (top + rs * .72) + '" text-anchor="end" ' +
         'font-size="' + (W * .095) + '" fill="currentColor" opacity=".55" ' +
         'font-family="IBM Plex Mono, monospace">' + base + '</text>';
  }

  /* trastes */
  for (let r = 0; r <= ROWS; r++){
    const y = top + r * rs;
    s += '<line x1="' + pad + '" y1="' + y + '" x2="' + (pad + gw) + '" y2="' + y +
         '" stroke="currentColor" stroke-width="1" opacity=".28"/>';
  }
  /* cuerdas: la 6ª se dibuja más gruesa, como en el instrumento */
  for (let i = 0; i < 6; i++){
    const x = pad + i * cs;
    const thickness = 1.55 - (lefty ? (5 - i) : i) * .13;
    s += '<line x1="' + x + '" y1="' + top + '" x2="' + x + '" y2="' + (top + rs * ROWS) +
         '" stroke="currentColor" stroke-width="' + thickness.toFixed(2) + '" opacity=".42"/>';
  }

  /* cabeceras: X para cuerda muda, O para cuerda al aire */
  chord.frets.forEach((f, i) => {
    const x = sx(i), y = top - W * .075;
    if (f === -1){
      const r = W * .036;
      s += '<g stroke="currentColor" stroke-width="1.5" opacity=".5" stroke-linecap="round">' +
           '<line x1="' + (x-r) + '" y1="' + (y-r) + '" x2="' + (x+r) + '" y2="' + (y+r) + '"/>' +
           '<line x1="' + (x+r) + '" y1="' + (y-r) + '" x2="' + (x-r) + '" y2="' + (y+r) + '"/></g>';
    } else if (f === 0){
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + (W * .036) +
           '" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".6"/>';
    }
  });

  /* cejilla */
  if (chord.barre && chord.barre.fret >= base && chord.barre.fret < base + ROWS){
    const a = sx(chord.barre.from), b = sx(chord.barre.to);
    const x1 = Math.min(a, b), x2 = Math.max(a, b);
    const y = fy(chord.barre.fret), h = cs * .56;
    s += '<rect x="' + (x1 - h/2) + '" y="' + (y - h/2) + '" width="' + (x2 - x1 + h) +
         '" height="' + h + '" rx="' + (h/2) + '" fill="var(--brand)" opacity=".92"/>';
  }

  /* dedos — el número de la cejilla se escribe una sola vez, en su
     extremo: repetirlo en cada cuerda ensucia y no informa de nada */
  let barreLabelled = false;
  chord.frets.forEach((f, i) => {
    if (f <= 0) return;
    const inBarre = chord.barre && chord.barre.fret === f &&
                    i >= Math.min(chord.barre.from, chord.barre.to) &&
                    i <= Math.max(chord.barre.from, chord.barre.to);
    const x = sx(i), y = fy(f), r = cs * .3;
    if (!inBarre){
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="var(--brand)"/>';
    } else {
      if (barreLabelled) return;
      barreLabelled = true;
    }
    const n = chord.fingers && chord.fingers[i];
    if (n && o.fingers !== false){
      s += '<text x="' + x + '" y="' + (y + r * .38) + '" text-anchor="middle" ' +
           'font-size="' + (r * 1.18) + '" font-family="IBM Plex Mono, monospace" ' +
           'font-weight="600" fill="var(--brand-ink)">' + n + '</text>';
    }
  });

  return s + '</svg>';
}

/* Descripción textual — es lo que oye quien no ve el diagrama. */
function ariaChord(c){
  const parts = c.frets.map((f, i) => {
    const cuerda = 6 - i;
    if (f === -1) return "cuerda " + cuerda + " muda";
    if (f === 0)  return "cuerda " + cuerda + " al aire";
    return "cuerda " + cuerda + " traste " + f;
  });
  return c.full + ". " + parts.join(", ") + ".";
}

/* Frecuencias que suenan, para poder tocar el acorde. */
function chordFreqs(chord, tuningMidi, a4){
  const base = tuningMidi || [40,45,50,55,59,64];
  return chord.frets.map((f, i) => f < 0 ? 0 : midiToFreq(base[i] + f, a4));
}
