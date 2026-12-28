// Música instrumental suave para "Cansado de cargarlo todo", 100% sintetizada con código
// (sin samples externos, libre de derechos).
// Uso: node scripts/make-audio-cansado.mjs → public/musica-cansado.wav (60 s)
import { writeFileSync } from "node:fs";

const SR = 44100;
const DUR = 60;
const N = SR * DUR;
const L = new Float32Array(N);
const R = new Float32Array(N);

// La escena de la entrega empieza en el segundo 45 (ver src/cansado/duraciones.ts)
const ENTREGA = 45;
const END_FADE = 56.5;

const rand = (() => {
  let s = 24681357;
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

function pad(t0, len, midis, g, brillo) {
  midis.forEach((m, k) => {
    [-0.09, 0.09].forEach((det, j) => {
      const f = mtof(m + det);
      let lp = 0;
      add(t0, len, (t) => {
        const saw = 2 * ((f * t + k * 0.23 + j * 0.41) % 1) - 1;
        lp += brillo * (saw - lp);
        return lp * Math.min(1, t / 1.5) * Math.min(1, (len - t) / 1.5);
      }, j === 0 ? -0.7 : 0.7, g);
    });
  });
}

function piano(t0, midi, g, pan = 0, len = 3.5) {
  const f = mtof(midi);
  add(t0, len, (t) => {
    let v = 0;
    [1, 2, 3, 4].forEach((h, i) => {
      v += (Math.sin(2 * Math.PI * f * h * 1.0006 ** i * t) * Math.exp(-t * (1.2 + i * 1.1))) / (h * 1.4);
    });
    return v * Math.min(1, t * 400);
  }, pan, g);
}

function swell(t0, len, g) {
  let lp = 0;
  add(t0, len, (t) => {
    const x = t / len;
    lp += (0.003 + 0.05 * x) * (rand() - lp);
    return lp * Math.sin(Math.PI * x) ** 2 * 3;
  }, 0, g);
}

// Fa – Do/Mi – Rem – Sib, 4 s por acorde
const ACORDES = [
  { bajo: 41, pad: [53, 57, 60, 65], mel: [69, 72, 77] },
  { bajo: 40, pad: [52, 55, 60, 64], mel: [67, 72, 76] },
  { bajo: 38, pad: [50, 57, 62, 65], mel: [69, 74, 77] },
  { bajo: 34, pad: [50, 53, 58, 62], mel: [65, 70, 74] },
];
const CH = 4;

for (let k = 0; k * CH < DUR; k++) {
  const t0 = k * CH;
  const a = ACORDES[k % 4];
  const despues = t0 >= ENTREGA;
  // más brillo y volumen a medida que avanza, y un salto en la entrega
  const intensidad = Math.min(1, 0.45 + t0 / 70) + (despues ? 0.25 : 0);
  pad(t0, CH + 1.5, a.pad, 0.035 * intensidad, 0.018 + 0.02 * intensidad);
  piano(t0, a.bajo, 0.14 * intensidad, 0, 4);
  // melodía escasa: más notas a partir del segundo 15
  const notas = t0 < 15 ? [0] : despues ? [0, 1, 2, 1] : [0, 2];
  notas.forEach((n, i) => {
    const t = t0 + 0.5 + i * (CH / notas.length);
    if (t < END_FADE + 2) piano(t, a.mel[n] + (despues ? 12 : 0), 0.06 * intensidad, i % 2 ? 0.4 : -0.4);
  });
}

swell(ENTREGA - 2.5, 3.5, 0.18); // la luz se enciende
piano(ENTREGA + 0.6, 89, 0.06, 0.3, 5);
piano(ENTREGA + 0.75, 93, 0.05, -0.3, 5);

let peak = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const fade = t > END_FADE ? Math.max(0, 1 - (t - END_FADE) / (DUR - END_FADE)) : 1;
  const fin = Math.min(1, t / 1.5);
  L[i] = Math.tanh(L[i] * 1.2) * fade * fin;
  R[i] = Math.tanh(R[i] * 1.2) * fade * fin;
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const norm = 0.8 / peak;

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
writeFileSync(new URL("../public/musica-cansado.wav", import.meta.url), buf);
console.log("public/musica-cansado.wav listo");
