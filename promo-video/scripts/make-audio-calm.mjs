// Música tranquila para la serie de enseñanzas, 100% sintetizada con código.
// Tensión en "el problema" y un amanecer cálido cuando aparece la Palabra.
// Uso: node scripts/make-audio-calm.mjs → public/soundtrack-ensenanza.wav (30 s)
import { writeFileSync } from "node:fs";

const SR = 44100;
const DUR = 30;
const N = SR * DUR;
const L = new Float32Array(N);
const R = new Float32Array(N);

// Momentos clave (deben coincidir con T en src/ensenanzas/Ensenanza.tsx)
const PROBLEMA = 3.5;
const VERSICULO = 8;
const PASOS = 15;
const PASO_HITS = [15.6, 17.6, 19.6];
const PROMESA = 22.5;
const CIERRE = 27;
const END_FADE = 28.2;

const rand = (() => {
  let s = 987654321;
  return () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff) * 2 - 1;
})();
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

function add(t0, len, fn, pan = 0, gain = 1) {
  const start = Math.floor(t0 * SR);
  const n = Math.floor(len * SR);
  const gl = gain * Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = gain * Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < n; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= N) continue;
    const v = fn(i / SR);
    L[idx] += v * gl;
    R[idx] += v * gr;
  }
}

// Pad suave: sierras desafinadas filtradas, ataque y release lentos
function pad(t0, len, midis, g = 0.05, att = 1.2) {
  midis.forEach((m, k) => {
    [-0.1, 0.1].forEach((det, j) => {
      const f = mtof(m + det);
      let lp = 0;
      add(t0, len, (t) => {
        const saw = 2 * ((f * t + k * 0.21 + j * 0.37) % 1) - 1;
        lp += 0.025 * (saw - lp);
        const env = Math.min(1, t / att) * Math.min(1, (len - t) / 1.0);
        return lp * env;
      }, j === 0 ? -0.7 : 0.7, g);
    });
  });
}

// Piano sintético: armónicos con caída exponencial
function piano(t0, midi, g = 0.1, pan = 0, len = 2.5) {
  const f = mtof(midi);
  add(t0, len, (t) => {
    let v = 0;
    [1, 2, 3, 4].forEach((h, i) => {
      v += Math.sin(2 * Math.PI * f * h * 1.0007 ** i * t) * Math.exp(-t * (1.6 + i * 1.3)) / (h * 1.4);
    });
    return v * Math.min(1, t * 400);
  }, pan, g);
}

function chime(t0, midi, g = 0.08) {
  const f = mtof(midi);
  add(t0, 3, (t) =>
    (Math.sin(2 * Math.PI * f * t) + 0.35 * Math.sin(2 * Math.PI * f * 2.76 * t)) * Math.exp(-t * 1.8),
  0.25, g);
}

function swell(t0, len, g = 0.25) {
  let lp = 0;
  add(t0, len, (t) => {
    const x = t / len;
    lp += (0.004 + 0.06 * x) * (rand() - lp);
    return lp * Math.sin(Math.PI * x) ** 2 * 3;
  }, 0, g);
}

function heartbeat(t0, g = 0.35) {
  [0, 0.28].forEach((d, i) =>
    add(t0 + d, 0.35, (t) => Math.sin(2 * Math.PI * (48 + 30 * Math.exp(-t * 30)) * t) * Math.exp(-t * 14), 0, g * (i ? 0.7 : 1)),
  );
}

function tick(t0, g = 0.05) {
  let prev = 0;
  add(t0, 0.03, (t) => {
    const n = rand();
    const hp = n - prev;
    prev = n;
    return hp * Math.exp(-t * 150);
  }, 0.3, g);
}

// ── Gancho (0–3.5 s): pad grave y una nota de piano ──
pad(0, VERSICULO + 0.5, [45, 52, 60], 0.045, 1.5); // La menor, inquieto
piano(0.15, 69, 0.12);
piano(1.0, 72, 0.08, 0.3);
chime(0.6, 88, 0.05);

// ── Problema (3.5–8 s): latidos y reloj ──
for (let t = PROBLEMA; t < VERSICULO - 0.3; t += 0.85) heartbeat(t);
for (let t = PROBLEMA; t < VERSICULO - 0.2; t += 0.5) tick(t, 0.06);
pad(PROBLEMA, VERSICULO - PROBLEMA + 0.5, [46, 53], 0.03, 2.5); // disonancia sutil
swell(VERSICULO - 2.2, 2.4, 0.22);

// ── Amanecer (desde 8 s): progresión mayor con arpegio de piano ──
// Do – Sol/Si – Lam – Fa, cada acorde 2.5 s
const chords = [
  { pad: [48, 55, 64, 67], arp: [60, 64, 67, 72] },
  { pad: [47, 55, 62, 67], arp: [59, 62, 67, 71] },
  { pad: [45, 52, 60, 64], arp: [57, 60, 64, 69] },
  { pad: [41, 53, 60, 65], arp: [53, 57, 60, 65] },
];
const CH = 2.5;
chime(VERSICULO, 84, 0.12);
chime(VERSICULO + 0.08, 91, 0.08);
for (let k = 0; VERSICULO + k * CH < DUR; k++) {
  const t0 = VERSICULO + k * CH;
  const ch = chords[k % 4];
  pad(t0, CH + 0.8, ch.pad, 0.04, 0.8);
  piano(t0, ch.pad[0] - 12, 0.16, 0, 3);
  ch.arp.concat([ch.arp[2], ch.arp[1]]).forEach((m, i) => {
    const t = t0 + i * (CH / 6);
    if (t < END_FADE + 1) piano(t, m + 12, 0.07, i % 2 ? 0.45 : -0.45, 1.8);
  });
}

// Pasos: campanita en cada uno
PASO_HITS.forEach((t, i) => chime(t, 79 + [0, 4, 7][i], 0.1));
swell(PASOS - 0.8, 1.4, 0.12);
// Promesa: oleada cálida
swell(PROMESA - 1.2, 2.2, 0.2);
chime(PROMESA, 91, 0.1);
// Cierre
chime(CIERRE, 84, 0.1);
chime(CIERRE + 0.15, 88, 0.08);
chime(CIERRE + 0.3, 91, 0.07);

// ── Master ──
let peak = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const fade = t > END_FADE ? Math.max(0, 1 - (t - END_FADE) / (DUR - END_FADE)) : 1;
  const fin = Math.min(1, t / 0.02);
  L[i] = Math.tanh(L[i] * 1.2) * fade * fin;
  R[i] = Math.tanh(R[i] * 1.2) * fade * fin;
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const norm = 0.85 / peak;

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
  buf.writeInt16LE(Math.round(L[i] * norm * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(R[i] * norm * 32767), 46 + i * 4);
}
writeFileSync(new URL("../public/soundtrack-ensenanza.wav", import.meta.url), buf);
console.log("public/soundtrack-ensenanza.wav listo");
