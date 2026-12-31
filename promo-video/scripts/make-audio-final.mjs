// Música y efectos de sonido de un episodio de la serie (mismo guion para todos).
// Todo sintetizado con código (sin samples externos, libre de derechos).
// Los tiempos salen de src/cansado/episodios/lineas.json, el mismo archivo que usa el video.
// Uso: node scripts/make-audio-final.mjs <id> → public/eps/<id>/musica.wav y efectos.wav
//      (sin <id>, genera todos los episodios)
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const lineas = JSON.parse(readFileSync(new URL("../src/cansado/episodios/lineas.json", import.meta.url)));
const ID = process.argv[2];
if (!ID) {
  for (const id of Object.keys(lineas)) execFileSync(process.execPath, [new URL(import.meta.url).pathname, id], { stdio: "inherit" });
  process.exit(0);
}
const linea = lineas[ID];
mkdirSync(new URL(`../public/eps/${ID}/`, import.meta.url), { recursive: true });
const E = linea.eventos;
const SR = 44100;
const DUR = linea.total;
const N = Math.ceil(SR * DUR);

const pista = () => ({ L: new Float32Array(N), R: new Float32Array(N) });
const musica = pista();
const efectos = pista();

const rand = (() => {
  let s = 13572468;
  return () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff) * 2 - 1;
})();
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const k = (t, pts) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (t <= pts[i][0]) {
      const [t0, v0] = pts[i - 1];
      const [t1, v1] = pts[i];
      return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0);
    }
  }
  return pts[pts.length - 1][1];
};

function add(p, t0, len, fn, pan = 0, gain = 1) {
  const start = Math.floor(t0 * SR);
  const n = Math.floor(len * SR);
  const gl = gain * Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = gain * Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < n; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= N) continue;
    const v = fn(i / SR);
    p.L[idx] += v * gl;
    p.R[idx] += v * gr;
  }
}

// ---------- instrumentos ----------
function pad(p, t0, len, midis, g, brillo) {
  midis.forEach((m, kk) => {
    [-0.09, 0.09].forEach((det, j) => {
      const f = mtof(m + det);
      let lp = 0;
      add(p, t0, len, (t) => {
        const saw = 2 * ((f * t + kk * 0.23 + j * 0.41) % 1) - 1;
        lp += brillo * (saw - lp);
        return lp * Math.min(1, t / 1.2) * Math.min(1, (len - t) / 1.2);
      }, j === 0 ? -0.7 : 0.7, g);
    });
  });
}
function piano(p, t0, midi, g, pan = 0, len = 3.5) {
  const f = mtof(midi);
  add(p, t0, len, (t) => {
    let v = 0;
    [1, 2, 3, 4].forEach((h, i) => {
      v += (Math.sin(2 * Math.PI * f * h * 1.0006 ** i * t) * Math.exp(-t * (1.2 + i * 1.1))) / (h * 1.4);
    });
    return v * Math.min(1, t * 400);
  }, pan, g);
}
function campana(p, t0, midi, g, pan = 0) {
  const f = mtof(midi);
  add(p, t0, 2.2, (t) => (Math.sin(2 * Math.PI * f * t) + 0.4 * Math.sin(2 * Math.PI * f * 2.76 * t) * Math.exp(-t * 4)) * Math.exp(-t * 2.2) * Math.min(1, t * 800), pan, g);
}
function golpeGrave(p, t0, g, f0 = 70, f1 = 38, dur = 0.7) {
  let fase = 0;
  add(p, t0, dur, (t) => {
    const f = f1 + (f0 - f1) * Math.exp(-t * 9);
    fase += (2 * Math.PI * f) / SR;
    return Math.sin(fase) * Math.exp(-t * 5.5) * Math.min(1, t * 600);
  }, 0, g);
  let lp = 0;
  add(p, t0, 0.12, (t) => {
    lp += 0.12 * (rand() - lp);
    return lp * 3 * Math.exp(-t * 35);
  }, 0, g * 0.8);
}
function pop(p, t0, g, pan = 0) {
  let fase = 0;
  add(p, t0, 0.12, (t) => {
    const f = 520 + 700 * Math.exp(-t * 40);
    fase += (2 * Math.PI * f) / SR;
    return Math.sin(fase) * Math.exp(-t * 28) * Math.min(1, t * 2000);
  }, pan, g);
}
function ruido(p, t0, len, { desde, hasta, forma, g, pan = 0 }) {
  // ruido filtrado con un pasabanda que barre de `desde` a `hasta` Hz
  let lp1 = 0;
  let lp2 = 0;
  add(p, t0, len, (t) => {
    const x = t / len;
    const fc = desde * Math.pow(hasta / desde, x);
    const a = Math.min(0.99, (2 * Math.PI * fc) / SR);
    lp1 += a * (rand() - lp1);
    lp2 += a * 0.5 * (lp1 - lp2);
    return (lp1 - lp2) * forma(x) * 2.5;
  }, pan, g);
}
function brillo(p, t0, g) {
  [84, 88, 91, 96, 100].forEach((m, i) => campana(p, t0 + i * 0.07, m, g * (1 - i * 0.1), i % 2 ? 0.5 : -0.5));
}

// ---------- música ----------
// Fa – Do/Mi – Rem – Sib, 4 s por acorde, desde que arranca "quédate"
const ACORDES = [
  { bajo: 41, pad: [53, 57, 60, 65], mel: [69, 72, 77] },
  { bajo: 40, pad: [52, 55, 60, 64], mel: [67, 72, 76] },
  { bajo: 38, pad: [50, 57, 62, 65], mel: [69, 74, 77] },
  { bajo: 34, pad: [50, 53, 58, 62], mel: [65, 70, 74] },
];
const CH = 4;
const base = pista();
for (let n = 0; E.quedate + n * CH < DUR; n++) {
  const t0 = E.quedate + n * CH;
  const a = ACORDES[n % 4];
  const luz = t0 >= E.lago - 1;
  const intensidad = luz ? 1 : 0.7;
  pad(base, t0, CH + 1.2, a.pad, 0.035 * intensidad, 0.02 + 0.02 * intensidad);
  piano(base, t0, a.bajo, 0.15 * intensidad, 0, 4);
  const notas = luz ? [0, 1, 2, 1] : [0, 2];
  notas.forEach((nn, i) => piano(base, t0 + 0.4 + i * (CH / notas.length), a.mel[nn] + (luz ? 12 : 0), 0.07 * intensidad, i % 2 ? 0.4 : -0.4));
}
// volumen de la música a lo largo del video: silencios y caídas que marcan los golpes
const volumen = (t) =>
  k(t, [
    [E.quedate, 0],
    [E.quedate + 0.6, 0.8],
    [E.versiculo, 1],
    [E.noDijo - 0.02, 1],
    [E.noDijo, 0],
    [E.noDijo + 0.3, 0],
    [E.noDijo + 0.6, 0.3],
    [E.negro - 0.05, 0.3],
    [E.negro, 0],
    [E.lago - 0.01, 0],
    [E.lago + 0.3, 1],
    [E.repite - 0.2, 1],
    [E.repite + 0.4, 0.45],
    [E.vuelan - 0.3, 0.45],
    [E.vuelan + 0.5, 1],
    [E.amen - 0.05, 1],
    [E.amen, 0],
    [E.acorde - 0.01, 0],
    [E.acorde, 0.8],
    [DUR - 1.6, 0.8],
    [DUR, 0],
  ]);
for (let i = 0; i < N; i++) {
  const v = volumen(i / SR);
  musica.L[i] += base.L[i] * v;
  musica.R[i] += base.R[i] * v;
}
// tensión grave mientras está el cartel "arréglalo primero"
add(musica, E.noDijo + 0.3, E.negro - E.noDijo - 0.3, (t) => {
  const len = E.negro - E.noDijo - 0.3;
  return (Math.sin(2 * Math.PI * 55 * t) + 0.5 * Math.sin(2 * Math.PI * 58.3 * t)) * Math.min(1, t / 0.5) * Math.min(1, (len - t) / 0.1);
}, 0, 0.08);
// acorde final después del silencio del "amén"
[41, 53, 57, 60, 65, 69, 72].forEach((m, i) => piano(musica, E.acorde + i * 0.03, m, 0.13, i % 2 ? 0.3 : -0.3, 5));
pad(musica, E.acorde, 4, [53, 57, 60, 65], 0.04, 0.03);

// ---------- efectos ----------
ruido(efectos, 0, 0.32, { desde: 300, hasta: 2500, forma: (x) => x * x, g: 0.35 }); // la mochila cae
golpeGrave(efectos, 0.32, 0.9); // golpe de la mochila
E.cargas.forEach((t, i) => pop(efectos, t, 0.45, [-0.4, 0.4, -0.2, 0.2][i])); // una etiqueta por carga
if (!E.corto) pop(efectos, E.quedate + 0.5, 0.25);
campana(efectos, E.versoFin, 88, 0.12); // aparece la cita del versículo
golpeGrave(efectos, E.noDijo, 1, 90, 34, 1.1); // "Jesús NO dijo"
if (!E.corto) {
  golpeGrave(efectos, E.sello, 0.7, 120, 60, 0.4); // sello
  ruido(efectos, E.sello, 0.05, { desde: 1500, hasta: 3000, forma: (x) => 1 - x, g: 0.5 });
}
if (!E.corto) ruido(efectos, E.tachado, 0.28, { desde: 1800, hasta: 6000, forma: (x) => (0.6 + 0.4 * Math.sin(x * 60)) * (1 - x * 0.5), g: 0.5 }); // tachado
brillo(efectos, E.lago, 0.14); // destello de la estrella
ruido(efectos, E.camina - 0.1, 0.7, { desde: 400, hasta: 1600, forma: (x) => Math.sin(Math.PI * x), g: 0.3 }); // whoosh
if (!E.corto) golpeGrave(efectos, E.repite, 0.35, 70, 45, 0.6);
// subida mientras vuelan las cargas, y la suelta
ruido(efectos, E.vuelan - 0.3, E.suelta + 0.3 - E.vuelan, { desde: 300, hasta: 5000, forma: (x) => x * x, g: 0.4 });
[0, 1, 2, 3].forEach((i) => campana(efectos, E.vuelan + i * 0.3, 84 + i * 3, 0.1, i % 2 ? 0.4 : -0.4));
golpeGrave(efectos, E.suelta + 0.3, 0.45, 60, 40, 0.9);
brillo(efectos, E.suelta + 2.3, 0.16); // la mochila llega a la estrella
pop(efectos, E.ctaEscribe, 0.3); // "escribe AMÉN"

if (ID === "ansiedad-rapido") {
  // relojes que se aceleran y celular que vibra, hasta que Jesús lo frena todo
  const fin = E.medio[1];
  for (let t = linea.inicio + 0.05, n = 0, paso = 0.2; t < fin - 0.05; t += paso, paso = Math.max(0.07, paso * 0.92), n++) {
    ruido(efectos, t, 0.03, { desde: n % 2 ? 2500 : 4200, hasta: n % 2 ? 2000 : 3600, forma: (x) => 1 - x, g: 0.55, pan: n % 2 ? 0.5 : -0.5 });
  }
  [0.35, 1.25].forEach((d) => add(efectos, linea.inicio + d, 0.32, (t) => Math.sign(Math.sin(2 * Math.PI * 150 * t)) * (Math.sin(2 * Math.PI * 24 * t) > 0 ? 1 : 0.2) * 0.5, 0.3, 0.12));
  golpeGrave(efectos, fin, 0.8, 75, 34, 1); // silencio de golpe
}

// Sonidos propios de cada historia dibujada, en segundos desde el primer cuadro
if (ID.endsWith("-rapido")) {
  const o = linea.inicio, jesus = E.medio[1], vuelan = E.vuelan;
  const soplo = (t, len, desde, hasta, g, pan = 0) => ruido(efectos, t, len, { desde, hasta, forma: (x) => Math.sin(Math.PI * x), g, pan });
  const metal = (t, g, pan = 0) => [1900, 2750, 4100].forEach((f) => add(efectos, t, 0.16, (x) => Math.sin(2 * Math.PI * f * x) * Math.exp(-x * 34), pan, g));
  if (ID === "miedo-rapido") {
    for (let t = o; t < jesus - 0.05; t += 0.24) golpeGrave(efectos, t, 0.34, 120, 60, 0.13); // pisadas
    soplo(o, jesus - o, 300, 900, 0.3);
    add(efectos, vuelan + 0.5, 0.38, (x) => Math.sin(2 * Math.PI * (720 * x + 260 * Math.sin(Math.PI * x / 0.38) * 0.2)) * Math.sin(Math.PI * x / 0.38), 0.2, 0.13); // maullido
  }
  if (ID === "dinero-rapido") {
    for (let t = o, n = 0; t < jesus - 0.1; t += 0.13, n++) soplo(t, 0.11, 5200, 2600, 0.3, n % 2 ? 0.5 : -0.5); // papeles
    golpeGrave(efectos, jesus, 0.7, 90, 45, 0.5); // puerta
    soplo(jesus + 0.15, 1.2, 1800, 250, 0.4);
  }
  if (ID === "soledad-rapido") {
    for (let t = o, n = 0; t < jesus - 0.1; t += n % 2 ? 0.3 : 0.14, n++) golpeGrave(efectos, t, 0.3, 150, 90, 0.09); // tren
    soplo(o, jesus - o, 500, 1700, 0.34);
  }
  if (ID === "culpa-rapido") {
    for (let t = o, n = 0; t < jesus - 0.15; t += 0.19, n++) metal(t, 0.07, n % 2 ? 0.3 : -0.3); // cadena
    golpeGrave(efectos, jesus + 0.3, 0.8, 85, 40, 0.6); // reja
    [0, 0.05, 0.12, 0.2].forEach((d) => metal(vuelan + d, 0.12)); // se rompe
    for (let n = 0; n < 7; n++) soplo(vuelan + 0.2 + n * 0.11, 0.09, 900, 500, 0.4, n % 2 ? 0.6 : -0.6); // alas
  }
  if (ID === "cansancio-rapido") {
    for (let t = o; t < jesus - 0.1; t += 0.4) { golpeGrave(efectos, t, 0.6, 80, 38, 0.3); soplo(t, 0.22, 500, 200, 0.4); }
    for (let n = 0; n < 6; n++) golpeGrave(efectos, vuelan - 0.1 + n * 0.17, 0.75 - n * 0.1, 75, 34, 0.35); // la roca rueda
  }
  if (ID === "nuevo-rapido") {
    const motor = (t0, len, f, g) => { let fase = 0; add(efectos, t0, len, (x) => { fase += (2 * Math.PI * (f + 4 * Math.sin(x * 9))) / SR; return (Math.sin(fase) + 0.6 * Math.sin(2 * fase) + 0.35 * Math.sin(3 * fase)) * Math.min(1, x * 6) * Math.min(1, (len - x) * 6); }, 0, g); };
    motor(o, jesus - o, 62, 0.13); // acelera de noche
    soplo(o, jesus - o, 400, 1500, 0.34);
    add(efectos, jesus - 0.28, 0.4, (x) => Math.sin(2 * Math.PI * (1150 - 500 * x) * x) * (0.6 + 0.4 * Math.sin(x * 260)) * Math.exp(-x * 5), 0, 0.12); // frenada
    [0, 0.05, 0.13].forEach((d, n) => golpeGrave(efectos, vuelan + d, 0.7 - n * 0.15, 150, 55, 0.3)); // la barrera se rompe
    for (let n = 0; n < 6; n++) campana(efectos, vuelan + 0.4 + n * 0.16, [84, 86, 89, 91, 93, 96][n], 0.07, n % 2 ? 0.5 : -0.5);
    motor(E.cta, DUR - E.cta - 0.1, 48, 0.05);
    soplo(E.cta, DUR - E.cta, 700, 1800, 0.18);
  }
  if (ID === "tristeza-rapido") {
    golpeGrave(efectos, o + 0.12, 0.8, 120, 40, 0.5);
    for (let n = 0; n < 12; n++) add(efectos, o + 0.12 + n * 0.045, 0.3, (x) => Math.sin(2 * Math.PI * (2300 + ((n * 977) % 2600)) * x) * Math.exp(-x * 18), n % 2 ? 0.6 : -0.6, 0.09); // cristal
    ruido(efectos, o, E.entrego - o + 0.3, { desde: 3000, hasta: 2400, forma: (x) => Math.min(1, (1 - x) * 4), g: 0.13 }); // lluvia
  }
}

// Cortes de cámara de los dibujados (dibujos/planos.json): barrido, golpe y destello suenan distinto
if (ID.endsWith("-rapido")) {
  const [a, b, c] = E.medio;
  const anclas = { a, b, c, corte: a + Math.min(1.05, (b - a) * 0.55), oracion: E.entrego, vuelan: E.vuelan, cta: E.ctaEscribe };
  const planos = JSON.parse(readFileSync(new URL("../src/cansado/dibujos/planos.json", import.meta.url)))[ID.replace("-rapido", "")] ?? [];
  planos.forEach((pl, n) => {
    const t = anclas[pl.ancla] + pl.mas;
    if (n === 0) return;
    if (pl.entra === "barrido") ruido(efectos, t - 0.13, 0.32, { desde: 700, hasta: 4200, forma: (x) => Math.sin(Math.PI * x) ** 2, g: 0.5, pan: n % 2 ? 0.4 : -0.4 });
    if (pl.entra === "golpe") golpeGrave(efectos, t, 0.42, 95, 45, 0.3);
    if (pl.entra === "destello") { ruido(efectos, t - 0.3, 0.36, { desde: 1200, hasta: 7000, forma: (x) => x * x, g: 0.34 }); brillo(efectos, t, 0.1); }
  });
}

// ---------- exportar ----------
const N0 = Math.floor((linea.inicio ?? 0) * SR); // en la versión rápida, lo anterior a `inicio` no se guarda
if (linea.inicio) {
  golpeGrave(efectos, linea.inicio, 0.6, 80, 40, 0.8);
  brillo(efectos, linea.inicio, 0.1);
}
function guardar(p, nombre, techo) {
  p.L = p.L.subarray(N0);
  p.R = p.R.subarray(N0);
  const N = p.L.length;
  let pico = 0;
  for (let i = 0; i < N; i++) {
    p.L[i] = Math.tanh(p.L[i] * 1.2);
    p.R[i] = Math.tanh(p.R[i] * 1.2);
    pico = Math.max(pico, Math.abs(p.L[i]), Math.abs(p.R[i]));
  }
  const norm = techo / pico;
  const buf = Buffer.alloc(44 + N * 4);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + N * 4, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(N * 4, 40);
  for (let i = 0; i < N; i++) {
    buf.writeInt16LE(Math.round(p.L[i] * norm * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(p.R[i] * norm * 32767), 46 + i * 4);
  }
  writeFileSync(new URL(`../public/${nombre}`, import.meta.url), buf);
  console.log(`public/${nombre} listo`);
}
guardar(musica, `eps/${ID}/musica.wav`, 0.8);
guardar(efectos, `eps/${ID}/efectos.wav`, 0.9);
