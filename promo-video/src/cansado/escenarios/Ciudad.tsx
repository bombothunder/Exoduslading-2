import React from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { recorrido } from "../tiempo";
import { Estrellas, Luna } from "./Cielo";

// Ciudad de noche. Los edificios se desplazan mientras el hombre camina (parallax).

const ANCHO = 2160; // ancho de un tramo de ciudad; se repite
const BASE = 1650; // línea de la vereda

type Edificio = { x: number; w: number; h: number; techo: number; ventanas: { x: number; y: number }[] };

const generar = (semilla: string, minW: number, maxW: number, minH: number, maxH: number, encendidas: number) => {
  const lista: Edificio[] = [];
  let x = 0;
  let i = 0;
  while (x < ANCHO - minW) {
    const w = Math.min(minW + random(`${semilla}w${i}`) * (maxW - minW), ANCHO - x);
    const h = minH + random(`${semilla}h${i}`) * (maxH - minH);
    const ventanas: { x: number; y: number }[] = [];
    for (let vy = 46; vy < h - 50; vy += 62) {
      for (let vx = 22; vx < w - 40; vx += 50) {
        if (random(`${semilla}v${i}-${vx}-${vy}`) < encendidas) ventanas.push({ x: vx, y: vy });
      }
    }
    lista.push({ x, w, h, techo: random(`${semilla}t${i}`), ventanas });
    x += w + 8 + random(`${semilla}g${i}`) * 24;
    i++;
  }
  return lista;
};

const LEJOS = generar("lejos", 110, 190, 260, 560, 0.28);
const CERCA = generar("cerca", 190, 300, 330, 640, 0.38);

const Capa: React.FC<{ edificios: Edificio[]; mover: number; color: string; borde: string; luz: string }> = ({
  edificios,
  mover,
  color,
  borde,
  luz,
}) => (
  <g transform={`translate(${-(mover % ANCHO)}, 0)`}>
    {[0, ANCHO].map((dx) => (
      <g key={dx} transform={`translate(${dx}, 0)`}>
        {edificios.map((e) => (
          <g key={e.x}>
            <rect x={e.x} y={BASE - e.h} width={e.w} height={e.h} fill={color} rx={6} />
            <rect x={e.x} y={BASE - e.h} width={e.w} height={10} fill={borde} rx={4} />
            {e.techo > 0.65 && (
              <rect x={e.x + e.w * 0.3} y={BASE - e.h - 34} width={e.w * 0.25} height={34} fill={color} rx={4} />
            )}
            {e.techo < 0.2 && (
              <line x1={e.x + e.w * 0.7} y1={BASE - e.h} x2={e.x + e.w * 0.7} y2={BASE - e.h - 60} stroke={color} strokeWidth={6} />
            )}
            {e.ventanas.map((v) => (
              <rect key={`${v.x}-${v.y}`} x={e.x + v.x} y={BASE - e.h + v.y} width={24} height={32} rx={4} fill={luz} />
            ))}
          </g>
        ))}
      </g>
    ))}
  </g>
);

const Farola: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <ellipse cx={x + 40} cy={BASE + 70} rx={150} ry={34} fill="url(#conoFarola)" />
    <circle cx={x + 56} cy={BASE - 360} r={150} fill="url(#brilloFarola)" />
    <rect x={x - 7} y={BASE - 380} width={14} height={400} rx={6} fill="#0c1030" />
    <path d={`M ${x} ${BASE - 376} Q ${x + 10} ${BASE - 410} ${x + 56} ${BASE - 396}`} stroke="#0c1030" strokeWidth={10} fill="none" />
    <path d={`M ${x + 34} ${BASE - 396} L ${x + 78} ${BASE - 396} L ${x + 68} ${BASE - 372} L ${x + 44} ${BASE - 372} Z`} fill="#0c1030" />
    <ellipse cx={x + 56} cy={BASE - 368} rx={14} ry={6} fill="#ffe6a8" />
  </g>
);

export const Ciudad: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = recorrido(frame / fps, fps);
  const cerca = d * 150;
  const vereda = d * 230;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="cieloCiudad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#090e2c" />
          <stop offset="0.55" stopColor="#1c2458" />
          <stop offset="0.8" stopColor="#3b356f" />
          <stop offset="1" stopColor="#4a3c6e" />
        </linearGradient>
        <radialGradient id="brilloFarola">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="conoFarola">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vereda" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2d3160" />
          <stop offset="1" stopColor="#1a1d3e" />
        </linearGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#cieloCiudad)" />
      <Estrellas semilla="ciudad" cantidad={70} hasta={1150} />
      <Luna id="lunaCiudad" x={870} y={175} r={58} />

      <Capa edificios={LEJOS} mover={d * 45} color="#232a5e" borde="#2c3470" luz="rgba(246,198,107,0.45)" />
      <Capa edificios={CERCA} mover={cerca} color="#151a3f" borde="#1d2350" luz="rgba(255,210,130,0.8)" />

      {/* farolas, a la par de los edificios cercanos */}
      <g transform={`translate(${-(cerca % 540)}, 0)`}>
        {[0, 540, 1080, 1620].map((x) => (
          <Farola key={x} x={x + 200} />
        ))}
      </g>

      {/* vereda y calle */}
      <rect x={0} y={BASE} width={1080} height={1920 - BASE} fill="url(#vereda)" />
      <rect x={0} y={BASE} width={1080} height={12} fill="#40467d" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = i * 160 - (vereda % 160);
        return <line key={i} x1={x} y1={BASE + 12} x2={x - 60} y2={1780} stroke="#24285a" strokeWidth={4} />;
      })}
      <rect x={0} y={1780} width={1080} height={14} fill="#4a4f86" />
      <rect x={0} y={1794} width={1080} height={126} fill="#11132c" />
      {Array.from({ length: 6 }, (_, i) => {
        const x = i * 260 - ((vereda * 1.2) % 260);
        return <rect key={i} x={x} y={1856} width={130} height={10} rx={5} fill="#c9b37a" opacity={0.5} />;
      })}
    </svg>
  );
};
