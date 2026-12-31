import React from "react";
import { AbsoluteFill, random } from "remotion";
import { E, EP, JESUS_X, k, suave, SUELO } from "../tiempo";
import { JesusDetalle } from "./JesusDetalle";

// Piezas compartidas por los rápidos dibujados: personas, cámara y tiempos.

export const LINEA = "#2a1d17";

// Momentos del video en segundos absolutos: a, b, c = las tres frases de Jesús; oracion; cta; fin
export const momentos = () => {
  const [a, b, c] = E.medio as number[];
  return { a, b, c, corte: a + Math.min(1.05, (b - a) * 0.55), oracion: E.entrego, vuelan: E.vuelan, cta: E.ctaEscribe, fin: EP.total };
};
export const paso = (t: number, desde: number, dur: number) => suave(k(t, [[desde, 0], [desde + dur, 1]]));
export const azar = (s: string, min: number, max: number) => min + random(s) * (max - min);

export type Aspecto = { piel: string; sombra: string; pelo: string; luz: string; peinado: "corto" | "rizado" | "largo" | "canoso" | "mechones"; camisa: string; camisaSombra: string; pantalon: string };
const BASE: Aspecto = { piel: "#eab48c", sombra: "#d0956d", pelo: "#3a2418", luz: "#6a4632", peinado: "corto", camisa: "#4a74b8", camisaSombra: "#33568f", pantalon: "#2c3357" };

type PropsCara = { t: number; dormido?: number; alerta?: number; animo?: number; llanto?: number; mira?: [number, number]; aspecto?: Partial<Aspecto> };
// animo: -1 triste, 1 contento · alerta: ojos muy abiertos y temblor
export const Cara: React.FC<PropsCara> = ({ t, dormido = 0, alerta = 0, animo = -1, llanto = 0, mira = [0, 0], aspecto }) => {
  const A = { ...BASE, ...aspecto };
  const salto = Math.floor(t * 5);
  const px = mira[0] * 10 + alerta * (random(`px${salto}`) - 0.5) * 16;
  const py = mira[1] * 9 + alerta * (random(`py${salto}`) - 0.5) * 12;
  const parpadeo = alerta < 0.5 && t % 3.1 > 2.98 ? 0.1 : 1;
  const parpado = (1 - dormido) * parpadeo;
  const contento = Math.max(dormido, k(animo, [[-0.2, 0], [0.6, 1]]));
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {A.peinado === "largo" && <path d="M -112 -40 C -132 60 -120 130 -96 170 L 96 170 C 120 130 132 60 112 -40 Z" fill={A.pelo} stroke={LINEA} strokeWidth={6} />}
      {A.peinado === "mechones" && [-1, 1].map((s) => <path key={s} transform={`scale(${s}, 1)`} d="M 40 -120 C 128 -100 134 30 126 110 C 122 170 142 200 118 232 C 96 246 70 226 72 190 C 76 130 84 60 60 0 Z" fill={A.pelo} stroke={LINEA} strokeWidth={6} />)}
      {[-98, 98].map((x) => (
        <ellipse key={x} cx={x} cy={8} rx={18} ry={26} fill={A.sombra} stroke={LINEA} strokeWidth={5} />
      ))}
      <ellipse cx={0} cy={0} rx={98} ry={112} fill={A.piel} stroke={LINEA} strokeWidth={6} />
      <path d="M 92 -20 C 98 50 60 104 10 108 C 56 80 72 30 68 -30 Z" fill={A.sombra} opacity={0.45} />
      {[-38, 38].map((x) => (
        <path key={x} d={`M ${x - 24} 24 Q ${x} 42 ${x + 24} 24`} stroke="#a8708a" strokeWidth={7} fill="none" opacity={0.75 * (1 - contento)} />
      ))}
      {[-56, 56].map((x) => (
        <ellipse key={x} cx={x} cy={38} rx={18} ry={11} fill="#e8705f" opacity={0.12 + 0.28 * contento} />
      ))}
      <path d="M -92 34 C -88 92 -46 112 0 112 C 46 112 88 92 92 34 C 74 66 44 62 0 60 C -44 62 -74 66 -92 34 Z" fill="#8a6a5c" opacity={A.peinado === "largo" || A.peinado === "mechones" ? 0 : 0.26} />
      {A.peinado === "canoso" && <path d="M 0 54 C -14 46 -40 50 -50 70 C -34 74 -14 72 0 64 C 14 72 34 74 50 70 C 40 50 14 46 0 54 Z" fill={A.pelo} stroke={LINEA} strokeWidth={4} />}
      {contento > 0.5 ? (
        dormido > 0.5 ? (
          <path d="M -22 82 Q 0 100 22 82" stroke="#7a3a30" strokeWidth={7} fill="none" />
        ) : (
          <path d="M -32 74 Q 0 84 32 74 Q 22 104 0 104 Q -22 104 -32 74 Z" fill="#fff" stroke="#7a3a30" strokeWidth={6} />
        )
      ) : alerta > 0.7 ? (
        <ellipse cx={0} cy={86} rx={17} ry={13 + Math.sin(t * 30) * 3} fill="#5a1f1a" stroke="#7a3a30" strokeWidth={5} />
      ) : (
        <path d={`M -20 ${90 + Math.sin(t * 24) * 1.5} Q 0 76 20 ${90 - Math.sin(t * 24) * 1.5}`} stroke="#7a3a30" strokeWidth={7} fill="none" />
      )}
      <path d="M -4 12 Q -14 36 6 38" stroke={A.sombra} strokeWidth={7} fill="none" />
      {[-38, 38].map((x) => (
        <g key={x}>
          {parpado > 0.15 ? (
            <g transform={`translate(${x}, -4) scale(1, ${parpado})`}>
              <ellipse rx={24 + 4 * alerta} ry={24 + 8 * alerta} fill="#fff" stroke={LINEA} strokeWidth={5} />
              <circle cx={px} cy={py} r={11} fill="#2a1a12" />
              <circle cx={px + 4} cy={py - 4} r={3.6} fill="#fff" />
              {alerta > 0.5 && <path d="M -24 6 l 10 -2 M 24 8 l -9 -3 M -20 -12 l 8 4" stroke="#e58b8b" strokeWidth={2.4} />}
            </g>
          ) : (
            <path d={`M ${x - 24} -2 Q ${x} 16 ${x + 24} -2`} stroke={LINEA} strokeWidth={7} fill="none" />
          )}
          <g transform={x < 0 ? undefined : "scale(-1, 1)"}>
            <path d={`M -66 ${-46 + 4 * contento} Q -40 ${-62 - 2 * contento} -14 ${-60 + 14 * contento}`} stroke={A.peinado === "canoso" ? "#8f8f9c" : A.pelo} strokeWidth={A.peinado === "mechones" ? 8 : 13} fill="none" />
            {A.peinado === "mechones" && parpado > 0.15 && <path d="M -62 -14 l -14 -8 M -58 -24 l -11 -12" stroke={LINEA} strokeWidth={5} />}
          </g>
        </g>
      ))}
      {llanto > 0 &&
        [-46, 46].map((x, i) => {
          const p = (t * 1.1 + i * 0.5) % 1;
          return (
            <g key={x} opacity={llanto}>
              <path d={`M ${x} 24 L ${x * 1.12} ${24 + 62 * p}`} stroke="#cfeeff" strokeWidth={7} opacity={0.6} />
              <path d="M 0 -14 Q 11 4 0 11 Q -11 4 0 -14" fill="#9edcff" stroke="#4d9bcb" strokeWidth={3} transform={`translate(${x * 1.12}, ${26 + 70 * p})`} />
            </g>
          );
        })}
      {A.peinado === "rizado" ? (
        <g fill={A.pelo} stroke={LINEA} strokeWidth={6}>
          {[[-92, -44, 32], [-84, -92, 38], [-46, -128, 42], [4, -140, 44], [52, -126, 42], [86, -90, 38], [94, -44, 32]].map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
          <path d="M -88 -52 C -60 -96 60 -96 88 -52 C 80 -120 40 -136 0 -136 C -40 -136 -80 -120 -88 -52 Z" stroke="none" />
          <path d="M -60 -118 q 14 -16 30 -6 M 6 -140 q 16 -12 30 2" stroke={A.luz} strokeWidth={7} fill="none" />
        </g>
      ) : (
        <>
          <path
            d="M -102 -10 C -122 -96 -70 -152 0 -148 C 70 -152 122 -96 102 -10 C 90 -50 78 -72 56 -84 C 40 -66 12 -92 -8 -80 C -30 -92 -44 -66 -62 -80 C -82 -66 -92 -44 -102 -10 Z"
            fill={A.pelo}
            stroke={LINEA}
            strokeWidth={6}
          />
          <path d="M -58 -122 Q -10 -140 44 -126" stroke={A.luz} strokeWidth={8} fill="none" />
        </>
      )}
    </g>
  );
};

type PropsPersona = PropsCara & { x: number; y: number; z?: number; brazos?: [number, number]; giro?: number; cabeza?: number; caminar?: number; sentado?: boolean; pecho?: React.ReactNode; opacity?: number };
// Persona de frente, con los pies en (x, y). brazos: 0 = abajo, 90 = a los lados, 165 = arriba
export const Persona: React.FC<PropsPersona> = ({ x, y, z = 1, brazos = [8, 8], giro = 0, cabeza = 0, caminar = 0, sentado, pecho, opacity = 1, ...cara }) => {
  const A = { ...BASE, ...cara.aspecto };
  const p = Math.sin(cara.t * 9) * caminar;
  const aire = Math.sin(cara.t * 2.4) * 2;
  const brazo = (s: number, g: number) => (
    <g transform={`translate(${54 * s}, ${-332 + aire}) rotate(${-g * s})`}>
      <rect x={-19} y={-12} width={38} height={132} rx={19} fill={s < 0 ? A.camisaSombra : A.camisa} stroke={LINEA} strokeWidth={4} />
      <ellipse cx={0} cy={132} rx={18} ry={21} fill={A.piel} stroke={LINEA} strokeWidth={3.5} />
      <path d="M -6 144 V 134 M 5 145 V 134" stroke={A.sombra} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
  const pies = sentado ? 0 : 1;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${giro}) scale(${z})`} opacity={opacity}>
      <ellipse cx={0} cy={4} rx={92} ry={13} fill="#000" opacity={0.25} />
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${28 * s}, ${pies * -12 * Math.max(0, p * s)})`}>
          <rect x={-21} y={sentado ? -118 : -182} width={42} height={sentado ? 108 : 170} rx={17} fill={A.pantalon} stroke={LINEA} strokeWidth={4} />
          <path d="M -27 2 Q -29 -26 0 -28 Q 29 -26 27 2 Z" fill="#5a3a2a" stroke={LINEA} strokeWidth={4} />
        </g>
      ))}
      <g transform={sentado ? "translate(0, 62)" : undefined}>
        {sentado && [-1, 1].map((s) => <ellipse key={s} cx={30 * s} cy={-176} rx={33} ry={27} fill={A.pantalon} stroke={LINEA} strokeWidth={4} />)}
        <path d={`M -44 ${-352 + aire} Q -68 -346 -66 -300 L -56 -178 Q 0 -164 56 -178 L 66 -300 Q 68 -346 44 ${-352 + aire} Z`} fill={A.camisa} stroke={LINEA} strokeWidth={4} />
        <path d="M 40 -340 Q 60 -336 58 -296 L 50 -184 Q 38 -178 26 -176 Q 44 -260 40 -340 Z" fill={A.camisaSombra} opacity={0.7} />
        <path d={`M -24 ${-354 + aire} Q 0 ${-328 + aire} 24 ${-354 + aire}`} fill={A.sombra} stroke={LINEA} strokeWidth={4} />
        {pecho}
        {brazo(-1, brazos[0])}
        {brazo(1, brazos[1])}
        <g transform={`translate(${cara.alerta ? Math.sin(cara.t * 37) * 2 * cara.alerta : 0}, ${-424 + aire}) rotate(${cabeza}) scale(0.64)`}>
          <Cara {...cara} />
        </g>
      </g>
    </g>
  );
};

export const Lienzo: React.FC<{ children: React.ReactNode; transform?: string; style?: React.CSSProperties }> = ({ children, transform, style }) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", ...style }}>
    <g transform={transform}>{children}</g>
  </svg>
);
export const zoom = (z: number, cx: number, cy: number, giro = 0) => `translate(${cx} ${cy}) rotate(${giro}) scale(${z}) translate(${-cx} ${-cy})`;
// Cámara para capas mezcladas (svg + Jesús)
export const Camara: React.FC<{ z?: number; cx?: number; cy?: number; giro?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z = 1, cx = 540, cy = 1200, giro = 0, dx = 0, dy = 0, children }) => (
  <AbsoluteFill style={{ transformOrigin: `${cx}px ${cy}px`, transform: `translate(${dx}px, ${dy}px) rotate(${giro}deg) scale(${z})` }}>{children}</AbsoluteFill>
);

type PropsJesus = { x: number; y: number; z: number; habla: number[][]; mira?: number; baja?: number; brazos?: [number, number]; lagrima?: number; opacity?: number };
// Jesús con los pies en (x, y). La cara queda 443 * z más arriba.
export const JesusEn: React.FC<PropsJesus> = ({ x, y, z, opacity = 1, ...resto }) => (
  <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${x - JESUS_X * z}px, ${y - SUELO * z}px) scale(${z})`, opacity }}>
    <JesusDetalle {...resto} />
  </AbsoluteFill>
);
export const PrimerPlano: React.FC<{ d: number; habla: number[][]; z?: number; mira?: number; lagrima?: number; brazos?: [number, number] }> = ({ d, z = 2.75, ...r }) => {
  const zz = z + 0.14 * d;
  return <JesusEn x={540} y={1260 + 443 * zz} z={zz} {...r} />;
};
export const Destello: React.FC<{ x: number; y: number; r?: number; color?: string; opacity?: number }> = ({ x, y, r = 44, color = "#ffe9b0", opacity = 1 }) => (
  <path d="M 0 -44 Q 6 -6 44 0 Q 6 6 0 44 Q -6 6 -44 0 Q -6 -6 0 -44 Z" transform={`translate(${x}, ${y}) scale(${r / 44})`} fill={color} opacity={opacity} />
);
