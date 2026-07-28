/* ═══════════════════════════════════════════════════════════
   Yo Guitarra — armazón compartido
   Tema, nivel de usuario, navegación, avisos, almacenamiento
   y el motor de audio que usan el afinador, los acordes y el
   metrónomo. Sin dependencias.
   ═══════════════════════════════════════════════════════════ */
"use strict";

const YG = (() => {

/* ── 1 · Iconos ─────────────────────────────────────────────
   Trazo 1.75 y caja de 24 en todos: un solo lenguaje visual.
   Nunca emojis — cambian de forma en cada sistema. */

const PATHS = {
  inicio:   '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-6h5v6"/>',
  afinador: '<path d="M2 12h3"/><path d="M19 12h3"/><path d="M7 7v10"/><path d="M11 4v16"/><path d="M15 8.5v7"/>',
  acordes:  '<path d="M4 6h16"/><path d="M4 6v13"/><path d="M9.33 6v13"/><path d="M14.67 6v13"/><path d="M20 6v13"/><path d="M4 11h16"/><path d="M4 16h16"/>',
  metronomo:'<path d="M9.2 3h5.6l4.2 18H5z"/><path d="m12 17 4-9"/><circle cx="12" cy="17" r="1.4"/>',
  biblioteca:'<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H10v18H5.5A1.5 1.5 0 0 1 4 19.5z"/><path d="M10 3h4.5A1.5 1.5 0 0 1 16 4.5v15a1.5 1.5 0 0 1-1.5 1.5H10z"/><path d="m17.5 5 2.6 14.2"/>',

  sol:      '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8"/>',
  luna:     '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  ajustes:  '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 9 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 9a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
  cerrar:   '<path d="M18 6 6 18M6 6l12 12"/>',
  abajo:    '<path d="m6 9 6 6 6-6"/>',
  derecha:  '<path d="m9 6 6 6-6 6"/>',
  atras:    '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  check:    '<path d="m20 6-11 11-5-5"/>',
  play:     '<path d="M6 4.5v15l13-7.5z"/>',
  pausa:    '<path d="M8 4.5v15M16 4.5v15"/>',
  estrella: '<path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.8l5.9-.9z"/>',
  mas:      '<path d="M12 5v14M5 12h14"/>',
  buscar:   '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  descarga: '<path d="M12 3v12"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M4 20h16"/>',
  papelera: '<path d="M4 7h16"/><path d="M9.5 7V4.5h5V7"/><path d="M6.5 7 7.5 20h9L17.5 7"/>',
  info:     '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.7h.01"/>',
  alerta:   '<path d="M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 16.5h.01"/>',
  micro:    '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3.5"/>',
  instalar: '<path d="M12 3v11"/><path d="m8 10.5 4 4 4-4"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  altavoz:  '<path d="M11 5 6.5 9H3v6h3.5L11 19z"/><path d="M15.5 8.8a4.5 4.5 0 0 1 0 6.4"/><path d="M18.4 6a8.5 8.5 0 0 1 0 12"/>',
  reloj:    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.4 2"/>',
  chispa:   '<path d="M12 3 13.8 9 20 10.8 13.8 12.6 12 18.6 10.2 12.6 4 10.8 10.2 9z"/>',
  brujula:  '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5.2-5.2 2 2-5.2z"/>',
  mano:     '<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 11V4.5a1.5 1.5 0 0 1 3 0V11"/><path d="M14 11.5V6.5a1.5 1.5 0 0 1 3 0V15"/><path d="M8 12v-1a1.5 1.5 0 0 0-3 0v4a6 6 0 0 0 6 6h1.5a5.5 5.5 0 0 0 5.5-5.5"/>'
};

function icon(name, size){
  const d = PATHS[name];
  if (!d) return "";
  const s = size || 20;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" ' +
    'stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ' +
    'aria-hidden="true" focusable="false">' + d + '</svg>';
}

/* ── 2 · Almacenamiento ─────────────────────────────────────
   Envoltorio tolerante: en incógnito localStorage lanza, y la
   app tiene que seguir funcionando aunque no recuerde nada. */

const store = {
  get(key, fallback){
    try{
      const raw = localStorage.getItem("yg." + key);
      return raw === null ? fallback : JSON.parse(raw);
    }catch(e){ return fallback; }
  },
  set(key, value){
    try{ localStorage.setItem("yg." + key, JSON.stringify(value)); }catch(e){}
    return value;
  },
  del(key){ try{ localStorage.removeItem("yg." + key); }catch(e){} }
};

/* ── 3 · Tema y nivel ───────────────────────────────────── */

const THEMES = ["dark", "light"];

function getTheme(){
  const saved = store.get("theme", null);
  if (THEMES.includes(saved)) return saved;
  return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}
function setTheme(t){
  document.documentElement.dataset.theme = t;
  store.set("theme", t);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = t === "light" ? "#FAF7F0" : "#0C0C0B";
  document.dispatchEvent(new CustomEvent("yg:theme", { detail:{ theme:t } }));
}
function toggleTheme(){
  const next = getTheme() === "dark" ? "light" : "dark";
  setTheme(next);
  toast(next === "light" ? "Tema claro" : "Tema oscuro");
}

/* Dos niveles, no cinco. «Aprendiz» esconde todo lo que no
   hace falta para afinar y tocar; «Taller» lo destapa. */
function getLevel(){ return store.get("level", "aprendiz") === "taller" ? "taller" : "aprendiz"; }
function setLevel(l){
  const v = l === "taller" ? "taller" : "aprendiz";
  document.documentElement.dataset.level = v;
  store.set("level", v);
  document.dispatchEvent(new CustomEvent("yg:level", { detail:{ level:v } }));
  return v;
}

/* ── 4 · Avisos ─────────────────────────────────────────── */

let toastEl = null, toastTimer = null;
function toast(msg, ms){
  if (!toastEl){
    toastEl = document.createElement("div");
    toastEl.className = "toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), ms || 3200);
}

/* Región para lector de pantalla: se anuncia solo cuando el
   texto cambia de verdad, para no interrumpir a cada cuadro. */
let liveEl = null, liveLast = "";
function announce(text){
  if (text === liveLast) return;
  liveLast = text;
  if (!liveEl){
    liveEl = document.createElement("p");
    liveEl.className = "sr-only";
    liveEl.setAttribute("aria-live", "polite");
    liveEl.setAttribute("aria-atomic", "true");
    document.body.appendChild(liveEl);
  }
  liveEl.textContent = text;
}

/* ── 5 · Navegación ─────────────────────────────────────── */

const TABS = [
  { id:"inicio",     href:"index.html",       label:"Inicio" },
  { id:"afinador",   href:"afinador.html",    label:"Afinador" },
  { id:"acordes",    href:"acordes.html",     label:"Acordes" },
  { id:"metronomo",  href:"metronomo.html",   label:"Metrónomo" },
  { id:"biblioteca", href:"biblioteca.html",  label:"Biblioteca" }
];

function mountTabbar(current){
  const nav = document.createElement("nav");
  nav.className = "tabbar";
  nav.setAttribute("aria-label", "Secciones de la app");
  nav.innerHTML = TABS.map(t =>
    '<a href="' + t.href + '"' + (t.id === current ? ' aria-current="page"' : '') + '>' +
      icon(t.id, 21) + '<span>' + t.label + '</span>' +
    '</a>'
  ).join("");
  document.body.appendChild(nav);
}

/* Cabecera común: marca a la izquierda, tema y nivel a la derecha. */
function mountTopbar(host){
  if (!host) return;
  const level = getLevel();
  host.insertAdjacentHTML("beforeend",
    '<div class="grow"></div>' +
    '<button class="btn sm ghost" id="ygLevel" type="button" ' +
      'aria-pressed="' + (level === "taller") + '" ' +
      'title="Cambia cuántos controles se muestran">' +
      '<span>' + (level === "taller" ? "Taller" : "Aprendiz") + '</span>' +
    '</button>' +
    '<button class="btn sm ghost" id="ygTheme" type="button" aria-label="Cambiar entre tema claro y oscuro">' +
      icon(getTheme() === "dark" ? "sol" : "luna", 18) +
    '</button>'
  );

  const themeBtn = host.querySelector("#ygTheme");
  themeBtn.addEventListener("click", () => {
    toggleTheme();
    themeBtn.innerHTML = icon(getTheme() === "dark" ? "sol" : "luna", 18);
  });

  const lvlBtn = host.querySelector("#ygLevel");
  lvlBtn.addEventListener("click", () => {
    const next = setLevel(getLevel() === "taller" ? "aprendiz" : "taller");
    lvlBtn.querySelector("span").textContent = next === "taller" ? "Taller" : "Aprendiz";
    lvlBtn.setAttribute("aria-pressed", String(next === "taller"));
    toast(next === "taller"
      ? "Modo taller — todos los controles a la vista"
      : "Modo aprendiz — solo lo esencial");
  });
}

/* ── 6 · Audio compartido ───────────────────────────────────
   Un solo AudioContext para toda la pestaña. Los navegadores
   solo lo dejan arrancar dentro de un gesto del usuario. */

const audio = {
  ctx:null,
  get context(){
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  }
};

/* Cuerda pulsada por Karplus-Strong: ráfaga de ruido metida en
   una línea de retardo con filtro pasa-bajos en la realimentación.
   Suena a cuerda de verdad y ocupa treinta líneas. */
const pluckCache = new Map();
function pluckBuffer(freq, seconds){
  const ctx = audio.context;
  const sr = ctx.sampleRate;
  const key = Math.round(freq * 4) + "@" + seconds;
  const hit = pluckCache.get(key);
  if (hit) return hit;

  const n = Math.floor(sr * seconds);
  const buf = ctx.createBuffer(1, n, sr);
  const out = buf.getChannelData(0);
  const N = Math.max(2, Math.round(sr / freq));
  const line = new Float32Array(N);

  /* excitación: ruido suavizado — un pulso limpio suena a clave */
  let prev = 0;
  for (let i = 0; i < N; i++){
    const white = Math.random() * 2 - 1;
    prev = prev * .55 + white * .45;
    line[i] = prev;
  }

  /* cuanto más aguda la nota, antes se apaga: igual que la cuerda */
  const damp = Math.min(.999, .9955 - (freq / 5200));
  let idx = 0, last = 0;
  for (let i = 0; i < n; i++){
    const cur = line[idx];
    const filtered = (cur + last) * .5 * damp;
    last = cur;
    line[idx] = filtered;
    idx = (idx + 1) % N;
    /* rampa final para que no corte con un chasquido */
    const tail = i > n - 1200 ? (n - i) / 1200 : 1;
    out[i] = cur * .5 * tail;
  }
  pluckCache.set(key, buf);
  return buf;
}

function pluck(freq, opts){
  const o = opts || {};
  const ctx = audio.context;
  const src = ctx.createBufferSource();
  src.buffer = pluckBuffer(freq, o.seconds || 2.2);
  const g = ctx.createGain();
  g.gain.value = o.gain == null ? .5 : o.gain;
  const t = ctx.currentTime + (o.delay || 0);
  src.connect(g); g.connect(ctx.destination);
  src.start(t);
  return src;
}

/* Rasgueo: las cuerdas no suenan a la vez, se abren unos ms. */
function strum(freqs, opts){
  const o = opts || {};
  const spread = o.spread == null ? .028 : o.spread;
  const list = o.up ? [...freqs].reverse() : freqs;
  list.forEach((f, i) => {
    if (f > 0) pluck(f, { delay:i * spread, gain:o.gain, seconds:o.seconds });
  });
}

/* Tono senoidal con armónicos suaves — la referencia del afinador. */
function tone(freq, seconds){
  const ctx = audio.context;
  const dur = seconds || 2.6;
  const real = new Float32Array([0, 1, .46, .28, .16, .09, .05]);
  const wave = ctx.createPeriodicWave(real, new Float32Array(real.length));
  const osc = ctx.createOscillator();
  osc.setPeriodicWave(wave);
  osc.frequency.value = freq;
  const g = ctx.createGain(), t0 = ctx.currentTime;
  g.gain.setValueAtTime(.0001, t0);
  g.gain.exponentialRampToValueAtTime(.18, t0 + .012);
  g.gain.exponentialRampToValueAtTime(.10, t0 + dur * .6);
  g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
  osc.connect(g); g.connect(ctx.destination);
  osc.start(t0); osc.stop(t0 + dur + .05);
  return { osc, gain:g };
}

/* ── 7 · Instalación como app ───────────────────────────── */

let deferredInstall = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredInstall = e;
  document.querySelectorAll("[data-install]").forEach(b => b.classList.remove("hidden"));
});
async function promptInstall(){
  if (!deferredInstall){
    toast("Usa el menú del navegador ▸ Añadir a la pantalla de inicio");
    return;
  }
  deferredInstall.prompt();
  await deferredInstall.userChoice;
  deferredInstall = null;
  document.querySelectorAll("[data-install]").forEach(b => b.classList.add("hidden"));
}

/* ── 8 · Arranque de página ─────────────────────────────── */

function boot(page){
  document.documentElement.dataset.theme = getTheme();
  document.documentElement.dataset.level = getLevel();
  mountTopbar(document.querySelector("[data-topbar]"));
  mountTabbar(page);

  document.querySelectorAll("[data-install]").forEach(b => {
    b.addEventListener("click", promptInstall);
    if (!deferredInstall) b.classList.add("hidden");
  });

  if ("serviceWorker" in navigator && location.protocol === "https:"){
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  /* El navegador puede vaciar el almacenamiento local de un sitio
     poco visitado. Pedirlo persistente lo evita en Chrome. */
  if (navigator.storage && navigator.storage.persist){
    navigator.storage.persisted().then(on => { if (!on) navigator.storage.persist(); }).catch(() => {});
  }
}

/* ── 9 · Diario de práctica ─────────────────────────────────
   Un contador de minutos por día. Sirve para una sola cosa:
   que al abrir la app se vea que ayer sí se practicó. */

const DAY = d => (d || new Date()).toISOString().slice(0, 10);

const practice = {
  all(){ return store.get("practice", {}); },
  add(minutes){
    if (!(minutes > 0)) return;
    const log = this.all();
    const k = DAY();
    log[k] = Math.round((log[k] || 0) + minutes);
    /* solo se guardan noventa días: el diario no es un archivo */
    const keys = Object.keys(log).sort();
    while (keys.length > 90) delete log[keys.shift()];
    store.set("practice", log);
    return log[k];
  },
  today(){ return this.all()[DAY()] || 0; },
  lastDays(n){
    const log = this.all(), out = [];
    for (let i = n - 1; i >= 0; i--){
      const d = new Date();
      d.setDate(d.getDate() - i);
      out.push({ date:DAY(d), minutes:log[DAY(d)] || 0 });
    }
    return out;
  },
  streak(){
    const log = this.all();
    let n = 0;
    for (let i = 0; i < 365; i++){
      const d = new Date();
      d.setDate(d.getDate() - i);
      if (log[DAY(d)] > 0) n++;
      else if (i > 0) break;              /* hoy todavía cuenta como pendiente */
    }
    return n;
  }
};

/* ── 10 · Ayudas varias ─────────────────────────────────── */

const esc = s => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* Cierra una hoja modal con Escape y devuelve el foco donde estaba. */
function openSheet(sheet, opener){
  sheet.classList.add("open");
  document.body.style.overflow = "hidden";
  sheet._opener = opener || document.activeElement;
  const first = sheet.querySelector("button,[href],input,select,textarea");
  if (first) first.focus({ preventScroll:true });
}
function closeSheet(sheet){
  sheet.classList.remove("open");
  document.body.style.overflow = "";
  if (sheet._opener && sheet._opener.focus) sheet._opener.focus({ preventScroll:true });
  sheet._opener = null;
}

return {
  icon, store, toast, announce, boot, esc, practice,
  getTheme, setTheme, toggleTheme, getLevel, setLevel,
  audio, pluck, strum, tone, pluckBuffer,
  promptInstall, openSheet, closeSheet, TABS
};
})();
