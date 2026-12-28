import React from "react";
import { random, useCurrentFrame } from "remotion";

// Estrellas que titilan
export const Estrellas: React.FC<{ semilla: string; cantidad: number; hasta: number; x0?: number; x1?: number; y0?: number }> = ({
  semilla,
  cantidad,
  hasta,
  x0 = 0,
  x1 = 1080,
  y0 = 0,
}) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: cantidad }, (_, i) => {
        const r = 1.2 + random(`${semilla}r${i}`) * 2.6;
        const brillo = 0.35 + 0.65 * Math.abs(Math.sin(frame / (18 + random(`${semilla}p${i}`) * 30) + i));
        return (
          <circle
            key={i}
            cx={x0 + random(`${semilla}x${i}`) * (x1 - x0)}
            cy={y0 + random(`${semilla}y${i}`) * (hasta - y0)}
            r={r}
            fill="#fff6dc"
            opacity={brillo}
          />
        );
      })}
    </g>
  );
};

// Luna en cuarto creciente, con resplandor
export const Luna: React.FC<{ id: string; x: number; y: number; r: number }> = ({ id, x, y, r }) => (
  <g>
    <defs>
      <radialGradient id={`${id}-brillo`}>
        <stop offset="0" stopColor="#fff2c8" stopOpacity="0.35" />
        <stop offset="1" stopColor="#fff2c8" stopOpacity="0" />
      </radialGradient>
      <mask id={`${id}-mascara`}>
        <circle cx={x} cy={y} r={r} fill="white" />
        <circle cx={x + r * 0.45} cy={y - r * 0.32} r={r * 0.88} fill="black" />
      </mask>
    </defs>
    <circle cx={x} cy={y} r={r * 2.4} fill={`url(#${id}-brillo)`} />
    <circle cx={x} cy={y} r={r} fill="#fff1c9" mask={`url(#${id}-mascara)`} />
  </g>
);
