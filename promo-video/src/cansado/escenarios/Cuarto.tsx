import React from "react";
import { useCurrentFrame } from "remotion";
import { Estrellas, Luna } from "./Cielo";

// Cuarto de noche: ventana con luna, cuadros iluminados, cama y lámpara.
export const Cuarto: React.FC = () => {
  const frame = useCurrentFrame();
  const parpadeo = 0.92 + 0.08 * Math.sin(frame / 9);
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="pared" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d1b48" />
          <stop offset="0.7" stopColor="#35306a" />
          <stop offset="1" stopColor="#3f3876" />
        </linearGradient>
        <linearGradient id="piso" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a3658" />
          <stop offset="1" stopColor="#2a1f3a" />
        </linearGradient>
        <radialGradient id="luzCuarto">
          <stop offset="0" stopColor="#fff0c4" stopOpacity="0.75" />
          <stop offset="0.35" stopColor="#f6c66b" stopOpacity="0.25" />
          <stop offset="1" stopColor="#f6c66b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="luzLampara">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="paisaje" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe3a0" />
          <stop offset="1" stopColor="#f3b86a" />
        </linearGradient>
        <clipPath id="vidrio">
          <rect x={100} y={1030} width={280} height={310} />
        </clipPath>
      </defs>

      <rect width={1080} height={1920} fill="url(#pared)" />

      {/* ventana */}
      <g clipPath="url(#vidrio)">
        <rect x={100} y={1030} width={280} height={310} fill="#121a4a" />
        <Estrellas semilla="ventana" cantidad={18} x0={100} x1={380} y0={1030} hasta={1340} />
        <Luna id="lunaCuarto" x={290} y={1110} r={36} />
      </g>
      <rect x={100} y={1030} width={280} height={310} fill="none" stroke="#5b4c94" strokeWidth={20} rx={6} />
      <line x1={240} y1={1030} x2={240} y2={1340} stroke="#5b4c94" strokeWidth={12} />
      <line x1={100} y1={1185} x2={380} y2={1185} stroke="#5b4c94" strokeWidth={12} />
      <rect x={84} y={1338} width={312} height={22} rx={6} fill="#6a5aa6" />

      {/* luz cálida y cuadros */}
      <circle cx={870} cy={1010} r={360 * parpadeo} fill="url(#luzCuarto)" />
      {[
        { x: 690, y: 1060, w: 170, h: 124 },
        { x: 884, y: 1092, w: 120, h: 96 },
      ].map((c, i) => (
        <g key={i}>
          <rect x={c.x - 10} y={c.y - 10} width={c.w + 20} height={c.h + 20} rx={6} fill="#b98d55" />
          <rect x={c.x} y={c.y} width={c.w} height={c.h} fill="url(#paisaje)" />
          <path
            d={`M ${c.x} ${c.y + c.h * 0.7} Q ${c.x + c.w * 0.3} ${c.y + c.h * 0.45} ${c.x + c.w * 0.6} ${c.y + c.h * 0.65} Q ${c.x + c.w * 0.8} ${c.y + c.h * 0.55} ${c.x + c.w} ${c.y + c.h * 0.62} L ${c.x + c.w} ${c.y + c.h} L ${c.x} ${c.y + c.h} Z`}
            fill="#5f9e5e"
          />
          <path
            d={`M ${c.x} ${c.y + c.h * 0.85} Q ${c.x + c.w * 0.5} ${c.y + c.h * 0.7} ${c.x + c.w} ${c.y + c.h * 0.88} L ${c.x + c.w} ${c.y + c.h} L ${c.x} ${c.y + c.h} Z`}
            fill="#477f4a"
          />
        </g>
      ))}

      {/* piso */}
      <rect x={0} y={1600} width={1080} height={320} fill="url(#piso)" />
      <rect x={0} y={1600} width={1080} height={10} fill="#5a4470" />
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1={0} y1={1650 + i * 50} x2={1080} y2={1650 + i * 50} stroke="#2e2240" strokeWidth={3} opacity={0.6} />
      ))}

      {/* cama */}
      <rect x={30} y={1430} width={46} height={330} rx={14} fill="#8a5a3a" />
      <rect x={66} y={1600} width={330} height={60} rx={16} fill="#e9e4f4" />
      <ellipse cx={130} cy={1592} rx={58} ry={24} fill="#f6f2ff" />
      <rect x={150} y={1610} width={250} height={130} rx={24} fill="#3f62b0" />
      <rect x={150} y={1610} width={250} height={22} rx={11} fill="#5b7fd0" />
      <rect x={60} y={1730} width={340} height={22} rx={8} fill="#6b4329" />

      {/* mesa de luz con lámpara */}
      <circle cx={940} cy={1470} r={240 * parpadeo} fill="url(#luzLampara)" />
      <rect x={860} y={1560} width={170} height={170} rx={10} fill="#7a5236" />
      <rect x={872} y={1600} width={146} height={6} fill="#5c3c26" />
      <rect x={932} y={1490} width={16} height={70} fill="#c9a36a" />
      <ellipse cx={940} cy={1560} rx={40} ry={8} fill="#c9a36a" />
      <path d="M 892 1500 L 988 1500 L 966 1430 L 914 1430 Z" fill="#ffe2a6" />
    </svg>
  );
};
