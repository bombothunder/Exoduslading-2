import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import lineas from "../episodios/lineas.json";
import { k } from "../tiempo";
import { azar, Camara, Destello, JesusEn, Lienzo, LINEA, momentos, paso, Persona, PrimerPlano, zoom } from "./comun";

// Culpa: preso en una celda con sus errores escritos en la pared. Jesús abre la reja, borra la pared y rompe la cadena.

const YO = { piel: "#f0c4a0", sombra: "#d6a07a", pelo: "#a8622e", luz: "#d08a4c", camisa: "#8d93a3", camisaSombra: "#6a7080", pantalon: "#565c6b" };
const MARCAS: [string, number, number, number, number][] = [
  ["FALLÉ", 190, 900, -9, 78], ["MENTÍ", 850, 850, 7, 72], ["MI CULPA", 800, 1010, -5, 60], ["OTRA VEZ", 210, 1060, 6, 58], ["NO SIRVO", 860, 1190, 9, 56], ["LO ARRUINÉ", 200, 1230, -7, 50],
];

const Celda: React.FC<{ t: number; borrado: number; luz: number }> = ({ t, borrado, luz }) => (
  <>
    <defs>
      <linearGradient id="piedra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#17171f" /><stop offset="1" stopColor="#4a4650" /></linearGradient>
      <radialGradient id="luzC"><stop offset="0" stopColor="#fff0c4" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
    </defs>
    <rect x={-400} y={-400} width={1900} height={2800} fill="url(#piedra)" />
    <g stroke="#0f0f15" strokeWidth={6} fill="none" opacity={0.55}>
      {Array.from({ length: 9 }, (_, f) => (
        <path key={f} d={`M -400 ${780 + f * 110} H 1500 ${Array.from({ length: 9 }, (_, c) => `M ${-340 + c * 230 + (f % 2) * 115} ${780 + f * 110} v 110`).join(" ")}`} />
      ))}
    </g>
    {MARCAS.map(([txt, x, y, g, s], i) => {
      const q = k(borrado, [[i * 0.12, 0], [i * 0.12 + 0.35, 1]]);
      return (
        <text key={txt} x={x} y={y} textAnchor="middle" transform={`rotate(${g}, ${x}, ${y})`} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={s} fill={q > 0 ? "#ffe9b0" : "#e0574b"} opacity={(1 - q) * (0.86 + 0.14 * Math.sin(t * 20 + i))}>{txt}</text>
      );
    })}
    <rect x={-400} y={1640} width={1900} height={800} fill="#2b2932" />
    <circle cx={690} cy={1200} r={900} fill="url(#luzC)" opacity={luz} />
  </>
);
const Reja: React.FC<{ abre: number }> = ({ abre }) => (
  <g transform={`translate(${-1250 * abre}, 0)`}>
    <g stroke="#0c0c11" strokeWidth={6} fill="#6d7280">
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-20 + i * 176} y={700} width={36} height={1400} rx={14} />)}
      <rect x={-300} y={1000} width={1700} height={34} /><rect x={-300} y={1580} width={1700} height={34} />
    </g>
  </g>
);
const Cadena: React.FC<{ de: [number, number]; a: [number, number]; n?: number; roto?: number }> = ({ de, a, n = 9, roto = 0 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const f = i / (n - 1);
      const comba = Math.sin(Math.PI * f) * 60;
      const lado = f < 0.5 ? -1 : 1;
      const x = de[0] + (a[0] - de[0]) * f + lado * roto * azar(`c${i}`, 80, 420);
      const y = de[1] + (a[1] - de[1]) * f + comba - roto * azar(`d${i}`, 100, 420) + roto * roto * 900;
      return <ellipse key={i} cx={0} cy={0} rx={27} ry={15} transform={`translate(${x}, ${y}) rotate(${(Math.atan2(a[1] - de[1], a[0] - de[0]) * 180) / Math.PI + (i % 2 ? 20 : -20) + roto * 400 * lado})`} fill="none" stroke="#17171f" strokeWidth={17} />;
    })}
    {Array.from({ length: n }, (_, i) => {
      const f = i / (n - 1);
      const comba = Math.sin(Math.PI * f) * 60;
      const lado = f < 0.5 ? -1 : 1;
      const x = de[0] + (a[0] - de[0]) * f + lado * roto * azar(`c${i}`, 80, 420);
      const y = de[1] + (a[1] - de[1]) * f + comba - roto * azar(`d${i}`, 100, 420) + roto * roto * 900;
      return <ellipse key={i} cx={0} cy={0} rx={27} ry={15} transform={`translate(${x}, ${y}) rotate(${(Math.atan2(a[1] - de[1], a[0] - de[0]) * 180) / Math.PI + (i % 2 ? 20 : -20) + roto * 400 * lado})`} fill="none" stroke="#a9afbd" strokeWidth={9} />;
    })}
  </g>
);
const Bola: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 120 }) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle r={r} fill="#2f3340" stroke="#0c0c11" strokeWidth={7} />
    <path d={`M ${-r * 0.62} ${-r * 0.3} Q ${-r * 0.4} ${-r * 0.72} ${r * 0.1} ${-r * 0.76}`} stroke="#7a8092" strokeWidth={12} fill="none" strokeLinecap="round" />
    <text y={20} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={r * 0.44} fill="#ff8b7c">CULPA</text>
  </g>
);
const Paloma: React.FC<{ x: number; y: number; z: number; t: number }> = ({ x, y, z, t }) => {
  const ala = Math.sin(t * 16) * 46;
  return (
    <g transform={`translate(${x}, ${y}) scale(${z})`} fill="#fff" stroke={LINEA} strokeWidth={4} strokeLinejoin="round">
      <path d={`M -6 -4 Q -40 ${-60 + ala} -84 ${-46 + ala} Q -56 ${-10 + ala * 0.4} -20 12 Z`} fill="#e6ecf4" />
      <path d="M -70 26 L -40 4 Q -10 -18 26 -14 Q 40 -36 60 -22 L 76 -14 L 60 -8 Q 50 26 6 28 Q -24 30 -70 26 Z" />
      <path d={`M 4 -4 Q -10 ${-70 + ala} 30 ${-84 + ala} Q 44 ${-34 + ala * 0.4} 24 10 Z`} />
      <circle cx={52} cy={-19} r={3.5} fill={LINEA} stroke="none" />
    </g>
  );
};

export const EscenaCulpa: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const m = momentos();
  const habla = lineas["culpa-rapido"].habla;
  const u = t - m.a;
  const tira = Math.sin(u * 11);

  // 1: tironea de la cadena detrás de la reja · 2: su cara
  if (t < m.b) {
    if (t < m.corte)
      return (
        <Lienzo transform={zoom(1.02 + 0.14 * u, 540, 1300, tira * 0.9)}>
          <Celda t={t} borrado={0} luz={0} />
          <Bola x={880} y={1690} r={150} />
          <Persona t={t} x={470 - 24 * tira} y={1760} z={1.55} giro={-7 - 5 * tira} brazos={[50 + 14 * tira, 78]} alerta={0.6} aspecto={YO} />
          <Cadena de={[690 - 24 * tira, 1200 - 10 * tira]} a={[880, 1550]} n={8} />
          <Reja abre={0} />
        </Lienzo>
      );
    const d = t - m.corte;
    return (
      <Lienzo transform={zoom(1.05 + 0.12 * d, 540, 1200, 3)}>
        <Celda t={t} borrado={0} luz={0} />
        <Persona t={t} x={540} y={2610} z={3.15} llanto={1} mira={[0, 0.9]} aspecto={YO} />
        <g transform="translate(-80, -250) scale(1.2)"><Reja abre={0} /></g>
      </Lienzo>
    );
  }
  // 3: la reja se abre y la pared se borra
  if (t < m.c) {
    const p = paso(t, m.b - 0.05, 0.5);
    return (
      <Camara z={1.02 + 0.03 * (t - m.b)} cy={1300}>
        <Lienzo><Celda t={t} borrado={k(t, [[m.b + 0.2, 0], [m.b + 1.2, 1]])} luz={0.8 * p} /></Lienzo>
        <JesusEn x={715} y={1800} z={1.58} habla={habla} mira={-0.6} brazos={[70, 74]} />
        <Lienzo>
          <Persona t={t} x={265} y={1800} z={1.25} brazos={[10, 24]} mira={[1, -0.8]} cabeza={7} aspecto={YO} />
          <Bola x={90} y={1760} r={92} />
          <Cadena de={[226, 1520]} a={[110, 1690]} n={5} />
          <Reja abre={p} />
        </Lienzo>
      </Camara>
    );
  }
  if (t < m.oracion)
    return (
      <AbsoluteFill>
        <Lienzo transform={zoom(1.3, 540, 1200)}><Celda t={t} borrado={2} luz={1} /></Lienzo>
        <PrimerPlano d={t - m.c} habla={habla} />
      </AbsoluteFill>
    );
  // 5: levanta los brazos, la cadena estalla y salen palomas
  if (t < m.cta) {
    const p = paso(t, m.vuelan - 0.15, 0.4);
    const roto = k(t, [[m.vuelan, 0], [m.vuelan + 0.9, 1]]);
    return (
      <Lienzo transform={zoom(1.12 - 0.04 * (t - m.oracion), 540, 1350, t > m.vuelan && t < m.vuelan + 0.25 ? Math.sin(t * 90) * 1.4 : 0)}>
        <Celda t={t} borrado={2} luz={0.7 + 0.3 * p} />
        <Persona t={t} x={540} y={1770} z={1.55} brazos={[40 + 110 * p, 40 + 110 * p]} dormido={p > 0.9 ? 0 : 1} animo={1} mira={[0, -0.8]} aspecto={YO} />
        {roto < 1 && <Cadena de={[390 - 110 * p, 1400 - 470 * p]} a={[690 + 110 * p, 1400 - 470 * p]} n={11} roto={roto} />}
        {Array.from({ length: 7 }, (_, i) => {
          const q = paso(t, m.vuelan + 0.15 + i * 0.08, 1.4);
          return <g key={i} opacity={k(q, [[0, 0], [0.15, 1], [0.9, 1], [1, 0]])}><Paloma x={540 + (i < 3.5 ? -1 : 1) * (270 + (i % 4) * 110 * q)} y={1330 - 640 * q + (i % 3) * 90} z={0.8 + 0.5 * q} t={t + i} /></g>;
        })}
      </Lienzo>
    );
  }
  // 6: afuera, en el campo
  const d = t - m.cta;
  return (
    <Camara z={1.1 - 0.03 * d} cy={1500}>
      <Lienzo>
        <defs><linearGradient id="campoC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f7fc4" /><stop offset="1" stopColor="#d4f0ff" /></linearGradient></defs>
        <rect x={-300} y={-300} width={1700} height={2600} fill="url(#campoC)" />
        <circle cx={170} cy={930} r={96} fill="#ffe27a" /><circle cx={170} cy={930} r={150} fill="#ffe27a" opacity={0.3} />
        {[[760, 830, 1], [980, 1010, 0.7], [330, 1090, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + d * 14}, ${y}) scale(${s})`} fill="#fff" opacity={0.92}><ellipse rx={130} ry={36} /><ellipse cx={-30} cy={-34} rx={60} ry={44} /><ellipse cx={44} cy={-26} rx={50} ry={36} /></g>)}
        <path d="M -300 1420 Q 200 1240 620 1390 T 1400 1340 V 2300 H -300 Z" fill="#7dbd62" />
        <path d="M -300 1590 Q 400 1460 1400 1580 V 2300 H -300 Z" fill="#58a14c" />
        {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={azar(`fx${i}`, 0, 1080)} cy={azar(`fy${i}`, 1620, 1900)} r={11} fill={["#fff", "#ffd84d", "#ff8fa3"][i % 3]} />)}
        <Paloma x={(d * 220) % 1300 - 60} y={1010 - d * 30} z={1} t={t} />
      </Lienzo>
      <JesusEn x={710} y={1790} z={1.48} habla={[]} mira={-0.7} brazos={[60, 18]} />
      <Lienzo>
        <Persona t={t} x={350} y={1800} z={1.42} brazos={[128 + 12 * Math.sin(d * 7), 20]} animo={1} mira={[0.4, -0.3]} aspecto={YO} />
        <Cadena de={[880, 1840]} a={[1020, 1830]} n={4} />
      </Lienzo>
    </Camara>
  );
};
