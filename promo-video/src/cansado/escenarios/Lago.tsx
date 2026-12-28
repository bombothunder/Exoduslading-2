import React from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { ESTRELLA, k, momentos } from "../tiempo";
import { Estrellas } from "./Cielo";

// Lago de noche con una estrella brillante que crece hacia el final.
// La estrella está justo arriba de Jesús y se refleja en el agua.

export const brilloEstrella = (t: number) => {
  const { como, ent } = momentos();
  return k(t, [
    [como, 0.35],
    [ent, 0.5],
    [ent + 4, 1],
  ]);
};

const ORILLA = "M 0 1640 Q 300 1618 540 1630 Q 800 1644 1080 1622 L 1080 1920 L 0 1920 Z";

export const Lago: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const luz = brilloEstrella(t);
  const { x: ex, y: ey } = ESTRELLA;
  const reflejoY = 1560;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="cieloLago" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1034" />
          <stop offset="0.5" stopColor="#1c2462" />
          <stop offset="0.74" stopColor="#3e3a7a" />
        </linearGradient>
        <linearGradient id="agua" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a3a86" />
          <stop offset="1" stopColor="#121b4e" />
        </linearGradient>
        <linearGradient id="orilla" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#252b58" />
          <stop offset="1" stopColor="#121531" />
        </linearGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#fffaf0" stopOpacity="1" />
          <stop offset="0.12" stopColor="#ffe9b0" stopOpacity="0.85" />
          <stop offset="0.45" stopColor="#f6c66b" stopOpacity="0.25" />
          <stop offset="1" stopColor="#f6c66b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="reflejo">
          <stop offset="0" stopColor="#fff3cf" stopOpacity="0.9" />
          <stop offset="0.4" stopColor="#f6c66b" stopOpacity="0.3" />
          <stop offset="1" stopColor="#f6c66b" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={1080} height={1920} fill="url(#cieloLago)" />
      <Estrellas semilla="lago" cantidad={90} hasta={1350} />

      {/* estrella: halo, rayos y núcleo */}
      <circle cx={ex} cy={ey} r={160 + 260 * luz} fill="url(#halo)" opacity={0.55 + 0.45 * luz} />
      <g transform={`translate(${ex}, ${ey}) rotate(${t * 6})`} opacity={0.35 + 0.65 * luz}>
        {Array.from({ length: 12 }, (_, i) => {
          const largo = (i % 2 ? 90 : 160) + 220 * luz;
          return (
            <path
              key={i}
              d={`M -5 0 L 0 ${-largo} L 5 0 Z`}
              fill="#fff3cf"
              opacity={0.55}
              transform={`rotate(${i * 30})`}
            />
          );
        })}
      </g>
      <circle cx={ex} cy={ey} r={16 + 12 * luz} fill="#fffdf6" />

      {/* colinas */}
      <path d="M 0 1430 Q 180 1330 380 1400 Q 560 1460 720 1380 Q 900 1300 1080 1390 L 1080 1500 L 0 1500 Z" fill="#1b2256" />
      <path d="M 0 1470 Q 250 1420 500 1470 Q 760 1515 1080 1452 L 1080 1500 L 0 1500 Z" fill="#141a45" />

      {/* agua con el reflejo de la estrella */}
      <rect x={0} y={1490} width={1080} height={170} fill="url(#agua)" />
      <ellipse cx={ex} cy={reflejoY} rx={150 + 120 * luz} ry={40 + 20 * luz} fill="url(#reflejo)" opacity={0.5 + 0.5 * luz} />
      {[0, 1, 2].map((i) => {
        const p = ((t * 0.18 + i / 3) % 1) * 1;
        return (
          <ellipse
            key={i}
            cx={ex}
            cy={reflejoY}
            rx={80 + p * 320}
            ry={18 + p * 70}
            fill="none"
            stroke="#c9d6ff"
            strokeWidth={3}
            opacity={0.35 * (1 - p) * (0.5 + luz * 0.5)}
          />
        );
      })}
      {Array.from({ length: 10 }, (_, i) => {
        const w = (220 - i * 16) * (0.6 + 0.4 * random(`ondaw${i}`));
        const y = 1500 + i * 15;
        const dx = Math.sin(t * 1.4 + i) * 14;
        return <rect key={i} x={ex - w / 2 + dx} y={y} width={w} height={3} rx={2} fill="#ffe9b0" opacity={0.18 + 0.4 * luz * (1 - i / 10)} />;
      })}
      {Array.from({ length: 14 }, (_, i) => (
        <rect
          key={i}
          x={random(`lx${i}`) * 1000}
          y={1500 + random(`ly${i}`) * 140}
          width={40 + random(`lw${i}`) * 90}
          height={2}
          fill="#7f95e6"
          opacity={0.25}
        />
      ))}

      {/* orilla con piedras y pasto */}
      <path d={ORILLA} fill="url(#orilla)" />
      {Array.from({ length: 11 }, (_, i) => {
        const x = 20 + i * 100 + random(`px${i}`) * 40;
        const y = 1630 + Math.sin(i) * 6;
        const rx = 30 + random(`pr${i}`) * 26;
        return (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.42} fill="#3a4277" />
            <ellipse cx={x - rx * 0.2} cy={y - rx * 0.15} rx={rx * 0.55} ry={rx * 0.18} fill="#4c5590" />
          </g>
        );
      })}
      {Array.from({ length: 16 }, (_, i) => {
        const x = random(`gx${i}`) * 1080;
        const y = 1690 + random(`gy${i}`) * 200;
        const s = 0.7 + random(`gs${i}`) * 0.7;
        const mov = Math.sin(t * 1.5 + i) * 4;
        return (
          <path
            key={i}
            d={`M ${x} ${y} q ${-8 + mov} ${-30 * s} ${-16 + mov} ${-46 * s} M ${x} ${y} q ${2 + mov} ${-36 * s} ${4 + mov} ${-56 * s} M ${x} ${y} q ${10 + mov} ${-28 * s} ${20 + mov} ${-40 * s}`}
            stroke="#2f6a5a"
            strokeWidth={6}
            strokeLinecap="round"
            fill="none"
          />
        );
      })}
    </svg>
  );
};
