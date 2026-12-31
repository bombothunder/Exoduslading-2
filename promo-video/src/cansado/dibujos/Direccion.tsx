import React from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { EP, k, suave } from "../tiempo";
import { azar, momentos } from "./comun";
import planos from "./planos.json";

// Cámara y efectos de los videos dibujados. planos.json dice en qué momento cambia cada plano
// (ancla + segundos), a qué punto mira, el zoom y los ángulos:
// rx > 0 = desde abajo, rx < 0 = desde arriba, ry = de costado, rz = cámara inclinada.

type Plano = { ancla: string; mas: number; x: number; y: number; z: number; rx: number; ry: number; rz: number; z2: number; rz2: number; entra: string };
type Tema = keyof typeof planos;
const CX = 540;
const CY = 1260;

// Partículas en primer plano: dan profundidad
const AIRE: Record<string, { color: string; n: number; vx: number; vy: number; forma: "punto" | "hoja" | "papel" | "raya" | "gota" }> = {
  cansancio: { color: "#ffcf9a", n: 26, vx: -260, vy: 70, forma: "punto" },
  miedo: { color: "#0c2a2a", n: 16, vx: -520, vy: 260, forma: "hoja" },
  ansiedad: { color: "#cfd6ff", n: 18, vx: 40, vy: -70, forma: "punto" },
  soledad: { color: "#ffe6a6", n: 14, vx: -1500, vy: 0, forma: "raya" },
  culpa: { color: "#ffe9b0", n: 30, vx: 26, vy: -46, forma: "punto" },
  dinero: { color: "#fffaf0", n: 10, vx: 120, vy: 620, forma: "papel" },
  nuevo: { color: "#ffd9a0", n: 14, vx: 900, vy: 0, forma: "raya" },
  tristeza: { color: "#cfe3ff", n: 12, vx: -40, vy: 240, forma: "gota" },
};
const FORMAS = {
  punto: <circle r={9} />,
  hoja: <path d="M 0 -34 Q 26 0 0 34 Q -26 0 0 -34 Z" />,
  papel: <path d="M -52 -68 H 52 V 66 l -17 -12 l -17 12 l -18 -12 l -18 12 l -17 -12 l -17 12 Z" />,
  raya: <rect x={-150} y={-3} width={300} height={6} rx={3} />,
  gota: <path d="M 0 -26 Q 18 6 0 18 Q -18 6 0 -26 Z" />,
};
const mod = (x: number, n: number) => ((x % n) + n) % n;

const Aire: React.FC<{ tema: string; t: number; opacity: number }> = ({ tema, t, opacity }) => {
  const a = AIRE[tema];
  const capa = (cerca: boolean) => (
    <g fill={a.color} style={{ filter: cerca ? "blur(9px)" : "blur(1.5px)" }}>
      {Array.from({ length: cerca ? Math.ceil(a.n / 4) : a.n }, (_, i) => {
        const id = `${tema}${cerca}${i}`;
        const s = cerca ? azar(id, 2, 3.4) : azar(id, 0.35, 1);
        const v = cerca ? 1.9 : 0.6 + s * 0.6;
        const x = mod(azar(`${id}x`, 0, 1500) + a.vx * v * t + Math.sin(t * 1.7 + i) * 26, 1500) - 210;
        const y = mod(azar(`${id}y`, 0, 1400) + a.vy * v * t, 1400) + 700;
        // las de cerca van por los bordes, lejos de las caras
        const borde = k(Math.abs(x - 540), [[260, 0], [420, cerca ? 0.6 : 0.8]]);
        return <g key={i} opacity={borde * k(y, [[720, 0], [900, 1]])} transform={`translate(${x}, ${y}) rotate(${a.forma === "raya" ? 0 : azar(`${id}r`, 0, 360) + t * 120 * (i % 2 ? 1 : -1) * (a.forma === "gota" ? 0 : 1)}) scale(${s})`}>{FORMAS[a.forma]}</g>;
      })}
    </g>
  );
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }} opacity={opacity}>
      {capa(false)}
      {capa(true)}
    </svg>
  );
};

// Rayos de luz que bajan mientras está Jesús
const Rayos: React.FC<{ t: number; opacity: number }> = ({ t, opacity }) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0, mixBlendMode: "screen", filter: "blur(16px)" }} opacity={opacity}>
    <defs>
      <linearGradient id="rayoD" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe2a0" stopOpacity="0.55" />
        <stop offset="1" stopColor="#ffe2a0" stopOpacity="0" />
      </linearGradient>
    </defs>
    {[-34, -19, -6, 9, 23, 38].map((g, i) => (
      <path key={g} d="M -14 0 L 14 0 L 130 1750 L -130 1750 Z" fill="url(#rayoD)" transform={`translate(620, 40) rotate(${g + Math.sin(t * 0.7 + i * 2) * 4})`} opacity={0.45 + 0.4 * Math.sin(t * 1.6 + i * 1.7)} />
    ))}
  </svg>
);

// Líneas de velocidad alrededor del centro, al empezar y cuando se libera la carga
const Lineas: React.FC<{ t: number; opacity: number; color: string }> = ({ t, opacity, color }) => {
  const paso = Math.floor(t * 15);
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }} opacity={opacity}>
      {Array.from({ length: 30 }, (_, i) => {
        const ang = (i / 30) * 360 + random(`l${i}${paso}`) * 9;
        const r = 610 + random(`r${i}${paso}`) * 210;
        return <path key={i} d={`M ${r} 0 L 1500 ${-9 - random(`w${i}`) * 15} L 1500 ${9 + random(`w${i}`) * 15} Z`} fill={color} transform={`translate(540, 1260) rotate(${ang})`} />;
      })}
    </svg>
  );
};

export const Direccion: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const m = momentos();
  const tema = EP.id.replace("-rapido", "") as Tema;
  const lista = (planos[tema] as Plano[]).map((p) => ({ ...p, en: m[p.ancla as keyof typeof m] + p.mas }));
  // el video empieza medio cuadro antes o después del primer ancla, según redondeo
  const n = Math.max(0, lista.reduce((u, p, i) => (t >= p.en - 1e-4 ? i : u), 0));
  const p = lista[n];
  const sig = lista[n + 1];
  const fin = sig ? sig.en : m.fin;
  const d = t - p.en;
  const f = k(t, [[p.en, 0], [Math.max(p.en + 0.01, fin), 1]]);
  const ang = 1 - 0.45 * suave(f); // los ángulos se van enderezando: la cámara "orbita"

  // entrada al plano y salida hacia el siguiente
  let dx = 0, z = p.z + (p.z2 - p.z) * f, rz = p.rz + (p.rz2 - p.rz) * suave(f), desenfoque = 0, blanco = 0, sacude = 0;
  const lado = n % 2 ? 1 : -1;
  if (p.entra === "barrido") {
    const q = (1 - k(d, [[0, 0], [0.17, 1]])) ** 2;
    dx += 300 * lado * q;
    desenfoque = 60 * q;
  }
  if (sig?.entra === "barrido") {
    const q = k(t, [[sig.en - 0.12, 0], [sig.en, 1]]) ** 2;
    dx += 300 * lado * q; // el siguiente entra del lado contrario
    desenfoque = Math.max(desenfoque, 60 * q);
  }
  if (p.entra === "golpe") {
    const q = (1 - k(d, [[0, 0], [0.22, 1]])) ** 3;
    if (n > 0) z *= 1 + 0.28 * q;
    sacude = (1 - k(d, [[0, 0], [0.4, 1]])) ** 2;
  }
  if (p.entra === "destello") {
    blanco = 0.75 * (1 - k(d, [[0, 0], [0.32, 1]])) ** 2;
    z *= 1 + 0.12 * (1 - suave(k(d, [[0, 0], [0.45, 1]])));
  }
  const sx = Math.sin(t * 95) * 13 * sacude + Math.sin(t * 2.1) * 5; // pulso de cámara en mano
  const sy = Math.cos(t * 83) * 13 * sacude + Math.cos(t * 1.7) * 5;

  const conJesus = Math.max(k(t, [[m.b, 0], [m.b + 0.3, 1], [m.oracion, 1], [m.oracion + 0.4, 0.35]]), k(t, [[m.cta, 0], [m.cta + 0.4, 0.8]]));
  const tension = t < m.b ? k(t, [[m.a, 0.75], [m.a + 0.5, 0.35], [m.corte, 0.35], [m.corte + 0.15, 0.6]]) : 0;
  const libera = k(t, [[m.vuelan - 0.05, 0], [m.vuelan + 0.05, 0.5], [m.vuelan + 0.6, 0]]);

  return (
    <AbsoluteFill style={{ background: "#0b0d18", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id="barridoD" x="-20%" y="0%" width="140%" height="100%"><feGaussianBlur stdDeviation={`${desenfoque} 0`} /></filter>
      </svg>
      <AbsoluteFill style={{ filter: desenfoque > 0.5 ? "url(#barridoD)" : undefined }}>
        <AbsoluteFill style={{ perspective: 1700, perspectiveOrigin: `${CX}px ${CY}px` }}>
          <AbsoluteFill
            style={{
              transformOrigin: `${p.x}px ${p.y}px`,
              transform: `translate(${CX - p.x + dx + sx}px, ${CY - p.y + sy}px) rotateX(${p.rx * ang}deg) rotateY(${p.ry * ang}deg) rotateZ(${rz}deg) scale(${z})`,
            }}
          >
            {children}
          </AbsoluteFill>
        </AbsoluteFill>
      </AbsoluteFill>
      <Rayos t={t} opacity={conJesus * 0.8} />
      <Aire tema={tema} t={t - m.a} opacity={t < m.oracion ? 0.9 : 0.6} />
      {tension > 0 && <Lineas t={t} opacity={tension * 0.5} color="#05060c" />}
      {libera > 0 && <Lineas t={t} opacity={libera} color="#fff3cf" />}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 62%, rgba(0,0,0,0) 52%, rgba(4,5,14,${t < m.b ? 0.62 : 0.3}) 100%)` }} />
      {blanco > 0.01 && <AbsoluteFill style={{ background: "#fff6dc", opacity: blanco }} />}
    </AbsoluteFill>
  );
};
