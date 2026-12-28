import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { inicio } from "./duraciones";
import { COLORES } from "./estilo";

// Personaje de trazo grueso y colores planos, con una mochila enorme.
// Camina encorvado, mira la luz, y en la escena de la entrega suelta la mochila,
// que sube hacia la luz; él se endereza y sonríe.

const TRAZO = "#2b2118";
const PIEL = "#f3d6b3";
const BUZO = "#6f8fc4";
const BUZO_OSCURO = "#56729f";
const PANTALON = "#2f3e6b";
const ZAPATO = "#6b4b3a";
const PELO = "#3b2a20";
const MOCHILA = "#9a6440";
const MOCHILA_OSCURA = "#74482c";

const CARGAS = ["Deudas", "Trabajo", "Culpa", "Miedo"];

// Interpola por segundos absolutos con extremos fijos
const k = (t: number, puntos: [number, number][]) =>
  interpolate(
    t,
    puntos.map((p) => p[0]),
    puntos.map((p) => p[1]),
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

export const Personaje: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const vers = inicio("versiculo");
  const arr = inicio("arreglalo");
  const como = inicio("comoEstas");
  const desc = inicio("descanso");
  const ent = inicio("entrega");
  const cie = inicio("cierre");
  const suelta = ent + 1.8; // momento en que suelta la mochila

  // Caminar: al principio, se detiene con el versículo y vuelve a andar con "ven así como estás"
  const caminar = k(t, [
    [0, 1],
    [vers + 0.3, 1],
    [vers + 1.3, 0],
    [como + 1.4, 0],
    [como + 2.4, 0.8],
    [ent + 0.2, 0.8],
    [ent + 1.2, 0],
  ]);
  const fase = t * Math.PI * 2 * 0.75;
  const paso = Math.sin(fase) * 24 * caminar;
  const rebote = Math.abs(Math.sin(fase)) * 7 * caminar;

  // Encorvado por el peso; se endereza al soltar la mochila
  const inclinacion = k(t, [
    [0, 16],
    [arr, 16],
    [arr + 1, 22],
    [como, 22],
    [como + 1, 15],
    [suelta, 15],
    [suelta + 1.6, -2],
    [suelta + 2.2, 0],
  ]);
  // Cabeza: mira la luz con el versículo, baja la mirada con "arréglalo primero"
  const cabeza = k(t, [
    [0, 8],
    [vers + 0.8, 8],
    [vers + 2, -20],
    [arr, -20],
    [arr + 1.2, 14],
    [como + 0.5, 14],
    [como + 1.5, -10],
    [desc, -10],
    [desc + 1, 4],
    [ent, 4],
    [ent + 1, -16],
    [suelta + 2.5, -16],
    [suelta + 3.5, -6],
  ]);
  // Ánimo: -1 triste, 1 contento
  const animo = k(t, [
    [0, -1],
    [como + 1.5, -1],
    [como + 2.5, -0.4],
    [desc + 1, -0.6],
    [suelta + 1.5, -0.6],
    [suelta + 2.5, 1],
  ]);

  // Mochila que sube hacia la luz
  const subida = k(t, [
    [suelta, 0],
    [suelta + 3.5, 1],
  ]);
  const aflojar = k(t, [
    [suelta - 0.6, 0],
    [suelta, 1],
  ]);
  const mochilaY = 30 * aflojar - 650 * subida ** 1.6;
  const mochilaX = -30 * subida;
  const mochilaOpacidad = k(t, [
    [suelta + 1.4, 1],
    [suelta + 2.6, 0],
  ]);
  const brilloMochila = k(t, [
    [suelta, 0],
    [suelta + 1.2, 1],
  ]);

  // Etiquetas de las cargas: aparecen con "lo que no te toca"
  const cargasEn = desc + 3.2;

  // Gotas de sudor mientras carga el peso
  const sudor = k(t, [
    [ent, 1],
    [ent + 0.6, 0],
  ]);
  const gota = (t * 0.7) % 1;

  // Brazo: sostiene la correa; al final se relaja y saluda en el cierre
  const brazo = k(t, [
    [0, -18],
    [suelta + 1.2, -18],
    [suelta + 2, 6],
    [cie + 0.3, 6],
    [cie + 1, -120],
  ]) + (t > cie + 1 ? Math.sin((t - cie) * 7) * 12 : paso * -0.5);

  const ceja = animo < 0 ? 7 * -animo : 0;

  return (
    <svg viewBox="-260 -640 520 680" width={600} height={785} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="aura">
          <stop offset="0" stopColor={COLORES.crema} stopOpacity="0.9" />
          <stop offset="0.5" stopColor={COLORES.dorado} stopOpacity="0.4" />
          <stop offset="1" stopColor={COLORES.dorado} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* sombra en el piso */}
      <ellipse cx={0} cy={4} rx={130 - rebote * 2} ry={18} fill="rgba(0,0,0,0.28)" />

      <g transform={`translate(0, ${-rebote})`}>
        {/* pierna de atrás */}
        <g transform={`rotate(${-paso}, 0, -175)`}>
          <rect x={-20} y={-178} width={40} height={165} rx={18} fill="#25315a" stroke={TRAZO} strokeWidth={7} />
          <rect x={-24} y={-30} width={66} height={30} rx={14} fill="#5a3e30" stroke={TRAZO} strokeWidth={7} />
        </g>
        {/* pierna de adelante */}
        <g transform={`rotate(${paso}, 0, -175)`}>
          <rect x={-20} y={-178} width={40} height={165} rx={18} fill={PANTALON} stroke={TRAZO} strokeWidth={7} />
          <rect x={-24} y={-30} width={66} height={30} rx={14} fill={ZAPATO} stroke={TRAZO} strokeWidth={7} />
        </g>

        {/* torso, cabeza, brazo y mochila: se inclinan juntos desde la cadera */}
        <g transform={`rotate(${inclinacion}, 0, -170)`}>
          {/* mochila */}
          <g opacity={mochilaOpacidad} transform={`translate(${mochilaX}, ${mochilaY})`}>
            <circle cx={-80} cy={-290} r={190} fill="url(#aura)" opacity={brilloMochila} />
            {/* saco de dormir arriba */}
            <rect x={-150} y={-420} width={130} height={46} rx={23} fill="#7d8f5a" stroke={TRAZO} strokeWidth={7} />
            <rect x={-158} y={-385} width={140} height={225} rx={34} fill={MOCHILA} stroke={TRAZO} strokeWidth={7} />
            <path d="M -158 -330 Q -88 -300 -18 -330" fill="none" stroke={TRAZO} strokeWidth={6} />
            <rect x={-142} y={-282} width={96} height={80} rx={16} fill={MOCHILA_OSCURA} stroke={TRAZO} strokeWidth={6} />
            <line x1={-120} y1={-262} x2={-68} y2={-262} stroke={TRAZO} strokeWidth={5} strokeLinecap="round" />
            {/* etiquetas de las cargas */}
            {CARGAS.map((c, i) => {
              const aparece = k(t, [
                [cargasEn + i * 0.35, 0],
                [cargasEn + i * 0.35 + 0.5, 1],
              ]);
              const x = -290;
              const y = -350 + i * 56 + Math.sin(t * 2 + i) * 3;
              return (
                <g key={c} opacity={aparece} transform={`translate(${x}, ${y}) scale(${0.6 + 0.4 * aparece})`}>
                  <line x1={110} y1={8} x2={140} y2={8} stroke={TRAZO} strokeWidth={4} />
                  <rect x={0} y={-14} width={110} height={44} rx={10} fill={COLORES.crema} stroke={TRAZO} strokeWidth={5} />
                  <text
                    x={55}
                    y={17}
                    textAnchor="middle"
                    fontFamily="Inter, sans-serif"
                    fontWeight={800}
                    fontSize={24}
                    fill={TRAZO}
                  >
                    {c}
                  </text>
                </g>
              );
            })}
          </g>

          {/* torso */}
          <rect x={-48} y={-368} width={100} height={212} rx={38} fill={BUZO} stroke={TRAZO} strokeWidth={7} />
          <path d="M -30 -200 L 34 -200" stroke={BUZO_OSCURO} strokeWidth={8} strokeLinecap="round" />
          {/* correa de la mochila */}
          <path
            d="M -44 -352 Q 10 -372 38 -330 L 26 -238"
            fill="none"
            stroke={MOCHILA_OSCURA}
            strokeWidth={16}
            strokeLinecap="round"
            opacity={1 - aflojar}
          />

          {/* cabeza */}
          <g transform={`rotate(${cabeza}, 4, -372)`}>
            <rect x={-10} y={-392} width={30} height={30} fill={PIEL} stroke={TRAZO} strokeWidth={6} />
            <circle cx={10} cy={-452} r={74} fill={PIEL} stroke={TRAZO} strokeWidth={7} />
            {/* pelo rizado */}
            {[
              [-50, -500, 34],
              [-18, -522, 34],
              [20, -526, 32],
              [52, -510, 28],
              [-62, -462, 28],
              [-48, -430, 22],
            ].map(([cx, cy, r], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} fill={PELO} stroke={TRAZO} strokeWidth={6} />
            ))}
            <path d="M -40 -505 q 10 -14 22 0 M 2 -518 q 10 -14 22 0" stroke="#5a4232" strokeWidth={4} fill="none" />
            {/* oreja */}
            <circle cx={-34} cy={-444} r={14} fill={PIEL} stroke={TRAZO} strokeWidth={6} />
            {/* cejas */}
            <line x1={22} y1={-478 + ceja} x2={44} y2={-482} stroke={TRAZO} strokeWidth={6} strokeLinecap="round" />
            <line x1={58} y1={-482} x2={78} y2={-478 + ceja} stroke={TRAZO} strokeWidth={6} strokeLinecap="round" />
            {/* ojos: cerrados y felices al final */}
            {animo > 0.6 ? (
              <>
                <path d="M 26 -456 q 9 -9 18 0" stroke={TRAZO} strokeWidth={6} fill="none" strokeLinecap="round" />
                <path d="M 60 -456 q 9 -9 18 0" stroke={TRAZO} strokeWidth={6} fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <ellipse cx={35} cy={-458} rx={7} ry={9 - (animo < 0 ? 2 : 0)} fill={TRAZO} />
                <ellipse cx={69} cy={-458} rx={7} ry={9 - (animo < 0 ? 2 : 0)} fill={TRAZO} />
              </>
            )}
            {/* mejillas */}
            <ellipse cx={20} cy={-430} rx={12} ry={7} fill="#e8a6a0" opacity={0.6} />
            <ellipse cx={80} cy={-430} rx={10} ry={6} fill="#e8a6a0" opacity={0.6} />
            {/* boca */}
            <path
              d={`M 40 -404 Q 54 ${-404 + 16 * animo} 68 -404`}
              stroke={TRAZO}
              strokeWidth={6}
              fill="none"
              strokeLinecap="round"
            />
            {/* gota de sudor */}
            <path
              d="M 0 0 q -9 14 0 20 q 9 -6 0 -20"
              fill="#9fd3ff"
              stroke={TRAZO}
              strokeWidth={3}
              transform={`translate(92, ${-500 + gota * 50})`}
              opacity={sudor * (1 - gota)}
            />
          </g>

          {/* brazo de adelante */}
          <g transform={`rotate(${brazo}, 12, -350)`}>
            <rect x={-6} y={-356} width={36} height={160} rx={18} fill={BUZO} stroke={TRAZO} strokeWidth={7} />
            <circle cx={12} cy={-190} r={20} fill={PIEL} stroke={TRAZO} strokeWidth={6} />
          </g>
        </g>
      </g>

      {/* destellos cuando la mochila sube */}
      {Array.from({ length: 8 }, (_, i) => {
        const p = k(t, [
          [suelta + 0.3 + i * 0.18, 0],
          [suelta + 1.6 + i * 0.18, 1],
        ]);
        const ang = (i / 8) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={-90 + Math.cos(ang) * 140 * p}
            cy={-320 + Math.sin(ang) * 140 * p - 300 * p}
            r={7 * (1 - p)}
            fill={COLORES.crema}
            opacity={(1 - p) * (p > 0 ? 1 : 0)}
          />
        );
      })}
    </svg>
  );
};
