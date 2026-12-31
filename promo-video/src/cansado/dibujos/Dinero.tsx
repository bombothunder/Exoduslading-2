import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import lineas from "../episodios/lineas.json";
import { k } from "../tiempo";
import { azar, Camara, Destello, JesusEn, Lienzo, LINEA, momentos, paso, Persona, PrimerPlano, zoom } from "./comun";

// Dinero: su casa se inunda de facturas. Jesús abre la puerta, el agua baja y la mesa queda servida.

const YO = { piel: "#b97a50", sombra: "#96603c", pelo: "#1f1613", luz: "#4a3830", camisa: "#3f9a6d", camisaSombra: "#2b7350" };
const TEXTOS = ["RENTA", "LUZ", "DEUDA", "VENCIDO", "AGUA", "TARJETA"];

const Factura: React.FC<{ i: number }> = ({ i }) => (
  <g>
    <path d="M -58 -76 H 58 V 70 l -19 -14 l -19 14 l -20 -14 l -20 14 l -19 -14 l -19 14 Z" fill="#fffaf0" stroke={LINEA} strokeWidth={5} strokeLinejoin="round" />
    <text y={-34} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={23} fill={i % 2 ? "#d13c3c" : "#3a3350"}>{TEXTOS[i % 6]}</text>
    <path d="M -38 -14 H 38 M -38 6 H 20" stroke="#b9b1c9" strokeWidth={7} strokeLinecap="round" />
    <text x={18} y={44} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={32} fill="#d13c3c">$</text>
  </g>
);
const Sala: React.FC<{ puerta: number; dia: number }> = ({ puerta, dia }) => (
  <>
    <defs>
      <linearGradient id="paredD" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a1c2e" />
        <stop offset="1" stopColor="#7a4a4a" />
      </linearGradient>
      <linearGradient id="paredD2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8a4d3a" />
        <stop offset="1" stopColor="#f2c48a" />
      </linearGradient>
      <radialGradient id="luzD"><stop offset="0" stopColor="#fff3cf" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
    </defs>
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#paredD)" />
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#paredD2)" opacity={dia} />
    <rect x={-300} y={1660} width={1700} height={700} fill={dia > 0.5 ? "#9c6238" : "#4a2c2c"} />
    <g stroke={LINEA} strokeWidth={6}>
      <rect x={120} y={860} width={190} height={150} fill="#f0d7a8" />
      <path d="M 124 1006 L 184 926 L 224 972 L 256 940 L 306 1006 Z" fill="#6fa36c" strokeWidth={4} />
      {/* puerta */}
      <rect x={560} y={890} width={400} height={776} fill="#5a3424" />
      <rect x={592} y={922} width={336} height={744} fill={puerta > 0.05 ? "#fff0c4" : "#8a5436"} />
      <g transform={`translate(592, 0) scale(${1 - 0.86 * puerta}, 1) translate(-592, 0)`}>
        <rect x={592} y={922} width={336} height={744} fill="#a8683f" />
        <rect x={632} y={970} width={256} height={270} fill="#8f5532" />
        <rect x={632} y={1290} width={256} height={320} fill="#8f5532" />
        <circle cx={900} cy={1300} r={16} fill="#f6c66b" />
      </g>
    </g>
    <circle cx={760} cy={1250} r={620} fill="url(#luzD)" opacity={puerta * 0.75} />
  </>
);
// Mar de papeles: y es la altura de la superficie
const Mar: React.FC<{ t: number; y: number; frente?: boolean }> = ({ t, y, frente }) => (
  <g>
    <path
      d={`M -300 ${y + 26 * Math.sin(t * 3)} Q 0 ${y - 50} 270 ${y + 14 * Math.sin(t * 4)} T 820 ${y + 18 * Math.sin(t * 3.4 + 1)} T 1400 ${y} V 2500 H -300 Z`}
      fill={frente ? "#d9cbb8" : "#b8a797"}
      stroke={LINEA}
      strokeWidth={5}
    />
    {Array.from({ length: frente ? 40 : 14 }, (_, i) => {
      const fila = Math.floor(i / 8);
      const x = -40 + (i % 8) * 165 + (fila % 2) * 70 + Math.sin(t * 2 + i) * 22;
      return (
        <g key={i} transform={`translate(${x}, ${y + 26 + fila * 118 + Math.sin(t * 3.4 + i * 1.7) * 18}) rotate(${azar(`g${i}`, -50, 50) + Math.sin(t * 2.4 + i) * 9}) scale(1.05)`}>
          <Factura i={i * 5 + fila} />
        </g>
      );
    })}
  </g>
);
const Lluvia: React.FC<{ t: number; n?: number; opacity?: number }> = ({ t, n = 14, opacity = 1 }) => (
  <g opacity={opacity}>
    {Array.from({ length: n }, (_, i) => {
      const p = (t * azar(`v${i}`, 0.7, 1.15) + azar(`f${i}`, 0, 1)) % 1;
      const y = 560 + p * 1100;
      return (
        <g key={i} opacity={k(y, [[600, 0], [760, 1]])} transform={`translate(${(i % 2 ? azar(`x${i}`, 790, 1070) : azar(`x${i}`, 10, 290)) + Math.sin(t * 5 + i) * 30}, ${y}) rotate(${Math.sin(t * 4 + i * 2) * 60}) scale(${azar(`s${i}`, 0.7, 1.15)})`}>
          <Factura i={i} />
        </g>
      );
    })}
  </g>
);
const Mesa = () => (
  <g stroke={LINEA} strokeWidth={6} strokeLinejoin="round">
    <path d="M 60 1560 H 1020 L 1070 1650 H 10 Z" fill="#fff4e0" />
    <path d="M 10 1650 H 1070 V 1720 Q 1010 1760 960 1720 Q 900 1760 840 1720 Q 780 1760 720 1720 Q 660 1760 600 1720 Q 540 1760 480 1720 Q 420 1760 360 1720 Q 300 1760 240 1720 Q 180 1760 120 1720 Q 60 1760 10 1720 Z" fill="#e2553f" />
    <path d="M 120 1720 V 2100 M 960 1720 V 2100" strokeWidth={40} stroke="#7a4a2c" />
    <path d="M 400 1600 C 390 1500 460 1470 540 1470 C 630 1470 690 1500 680 1600 Z" fill="#d98f45" />
    <path d="M 460 1490 l 30 60 M 530 1475 l 30 66 M 600 1482 l 26 62" stroke="#a8652a" strokeWidth={10} strokeLinecap="round" />
    <path d="M 756 1604 V 1470 Q 756 1440 780 1430 V 1400 H 830 V 1430 Q 854 1440 854 1470 V 1604 Z" fill="#fdfdf7" />
    <g transform="translate(262, 1570)">
      <path d="M -96 -10 H 96 Q 86 46 0 46 Q -86 46 -96 -10 Z" fill="#6aa3d8" />
      <circle cx={-46} cy={-34} r={34} fill="#e8503f" /><circle cx={4} cy={-46} r={36} fill="#f3b13c" /><circle cx={52} cy={-32} r={33} fill="#7fb24a" />
    </g>
  </g>
);

export const EscenaDinero: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const m = momentos();
  const habla = lineas["dinero-rapido"].habla;
  const u = t - m.a;

  // 1: las facturas lo tapan · 2: apenas le queda la cara afuera
  if (t < m.b) {
    if (t < m.corte)
      return (
        <Lienzo transform={zoom(1.06 + 0.06 * u, 540, 1300, Math.sin(u * 5) * 2)}>
          <Sala puerta={0} dia={0} />
          <Mar t={t} y={1400 - 160 * u} />
          <Persona t={t} x={540 + Math.sin(u * 6) * 20} y={1890 + Math.sin(u * 7) * 16} z={1.62} brazos={[142 + 20 * Math.sin(u * 15), 142 + 20 * Math.cos(u * 15)]} giro={Math.sin(u * 6) * 6} alerta={1} aspecto={YO} />
          <Mar t={t + 2} y={1500 - 190 * u} frente />
          <Lluvia t={t} />
        </Lienzo>
      );
    const d = t - m.corte;
    return (
      <Lienzo transform={zoom(1 + 0.05 * d, 540, 1200, Math.sin(d * 4) * 2)}>
        <Sala puerta={0} dia={0} />
        <Mar t={t} y={1130} />
        <Persona t={t} x={540} y={2540 + 26 * Math.sin(d * 5)} z={3.1} giro={Math.sin(d * 5) * 3} alerta={1} mira={[0.4, -1]} aspecto={YO} />
        <Mar t={t + 2} y={1440 - 12 * d} frente />
        <Lluvia t={t} n={9} />
      </Lienzo>
    );
  }
  // 3: se abre la puerta y el mar baja
  if (t < m.c) {
    const p = paso(t, m.b, 0.45);
    const q = paso(t, m.b + 0.2, 1.3);
    return (
      <Camara z={1.03} cy={1300}>
        <Lienzo><Sala puerta={p} dia={0.55 * q} /></Lienzo>
        <JesusEn x={760} y={1700} z={1.42} habla={habla} mira={-0.6} brazos={[60, 60]} />
        <Lienzo>
          <Persona t={t} x={270} y={1790} z={1.35} brazos={[20, 34]} mira={[1, -0.6]} cabeza={6} aspecto={YO} />
          <Mar t={t} y={1390 + 420 * q} frente />
        </Lienzo>
      </Camara>
    );
  }
  if (t < m.oracion)
    return (
      <AbsoluteFill>
        <Lienzo transform={zoom(1.5, 760, 1250)}><Sala puerta={1} dia={0.7} /></Lienzo>
        <PrimerPlano d={t - m.c} habla={habla} />
      </AbsoluteFill>
    );
  // 5: las facturas suben y desaparecen; aparece la mesa
  if (t < m.cta) {
    const p = paso(t, m.vuelan, 0.5);
    return (
      <Lienzo transform={zoom(1.03 + 0.03 * (t - m.oracion), 540, 1400)}>
        <Sala puerta={1} dia={0.7 + 0.3 * p} />
        <Persona t={t} x={540} y={1870} z={1.5} brazos={[120 - 90 * p, 120 - 90 * p]} dormido={1 - p} animo={1} mira={[0, 0.8]} aspecto={YO} />
        <g transform={`translate(0, ${420 * (1 - p)})`} opacity={p}><Mesa /></g>
        {Array.from({ length: 14 }, (_, i) => {
          const q = paso(t, m.oracion + 0.1 + (i % 7) * 0.11, 0.8);
          const x = 70 + (i % 7) * 156;
          const y = 1500 + (i % 3) * 110 - 900 * q;
          return (
            <g key={i} opacity={k(q, [[0.75, 1], [1, 0]])}>
              <g transform={`translate(${x}, ${y}) rotate(${azar(`r${i}`, -30, 30) + 90 * q}) scale(${1.1 - 0.6 * q})`} opacity={k(q, [[0.4, 1], [0.65, 0]])}><Factura i={i} /></g>
              <Destello x={x} y={y} r={46} opacity={k(q, [[0.35, 0], [0.6, 1]])} />
            </g>
          );
        })}
      </Lienzo>
    );
  }
  // 6: comen juntos
  const d = t - m.cta;
  return (
    <Camara z={1.1 - 0.03 * d} cy={1500}>
      <Lienzo><Sala puerta={0} dia={1} /></Lienzo>
      <JesusEn x={740} y={1830} z={1.45} habla={[]} mira={-0.7} brazos={[46, 20]} />
      <Lienzo>
        <Persona t={t} x={330} y={1850} z={1.45} brazos={[24, 24]} animo={1} mira={[0.8, 0]} aspecto={YO} />
        <Mesa />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${490 + i * 50} ${1450 - ((d * 40 + i * 20) % 60)} q 16 -20 0 -40 t 0 -40`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.45} />)}
      </Lienzo>
    </Camara>
  );
};
