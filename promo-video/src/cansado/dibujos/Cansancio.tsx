import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import lineas from "../episodios/lineas.json";
import { CARGAS, k } from "../tiempo";
import { azar, Camara, JesusEn, Lienzo, LINEA, momentos, paso, Persona, PrimerPlano, zoom } from "./comun";

// Cansancio: sube una montaña con una roca enorme encima. Jesús la toma, la suelta al vacío y llegan juntos a la cima.

const YO = { peinado: "canoso" as const, pelo: "#c9c9d2", luz: "#f1f1f6", piel: "#dba27a", sombra: "#bb8059", camisa: "#5a6fb0", camisaSombra: "#425389", pantalon: "#6a4a34" };

const Montana: React.FC<{ avance: number; dia: number }> = ({ avance, dia }) => (
  <>
    <defs>
      <linearGradient id="cieloN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a1420" /><stop offset="0.6" stopColor="#b5482f" /><stop offset="1" stopColor="#f0a04b" /></linearGradient>
      <linearGradient id="cieloN2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c6fae" /><stop offset="0.6" stopColor="#f7b98c" /><stop offset="1" stopColor="#fff0c4" /></linearGradient>
    </defs>
    <rect x={-500} y={-500} width={2100} height={3000} fill="url(#cieloN)" />
    <rect x={-500} y={-500} width={2100} height={3000} fill="url(#cieloN2)" opacity={dia} />
    <path d="M -500 1500 L -60 1010 L 170 1240 L 420 900 L 760 1290 L 1010 1040 L 1600 1500 V 2400 H -500 Z" fill={dia > 0.5 ? "#8fa3c9" : "#7a2f2c"} />
    <path d="M 420 900 L 352 992 L 410 1010 L 446 980 L 500 992 Z M -60 1010 L -120 1076 L -60 1090 L 6 1076 Z" fill="#fff2e2" opacity={0.85} />
    {/* ladera, sube hacia la derecha */}
    <g transform={`translate(0, ${1700}) rotate(-13, 540, 0)`}>
      <rect x={-900} y={0} width={3000} height={1600} fill={dia > 0.5 ? "#7a8a52" : "#4a2320"} stroke={LINEA} strokeWidth={8} />
      {Array.from({ length: 16 }, (_, i) => {
        const x = ((i * 190 - avance * 240 + 9000) % 3040) - 900;
        return <path key={i} d={`M ${x} ${60 + (i % 3) * 90} q 30 -34 74 -8 q 22 30 -14 36 q -56 12 -60 -28`} fill={dia > 0.5 ? "#96a566" : "#6b3730"} />;
      })}
    </g>
  </>
);
const Roca: React.FC<{ x: number; y: number; z: number; giro?: number; bajos?: boolean }> = ({ x, y, z, giro = 0, bajos }) => (
  <g transform={`translate(${x}, ${y}) rotate(${giro}) scale(${z})`} strokeLinejoin="round">
    <path d="M -290 40 L -250 -130 L -110 -230 L 70 -244 L 230 -150 L 300 20 L 220 170 L 30 214 L -180 180 Z" fill="#8a8590" stroke={LINEA} strokeWidth={9} />
    <path d="M -250 -130 L -110 -230 L 70 -244 L 10 -150 L -150 -90 Z" fill="#b4aebb" />
    <path d="M 230 -150 L 300 20 L 220 170 L 30 214 L 170 60 Z" fill="#676270" />
    <path d="M -210 60 L -140 90 L -120 150 M 90 -120 L 130 -60 L 110 -20" stroke="#4d4955" strokeWidth={8} fill="none" strokeLinecap="round" />
    {CARGAS.slice(0, 4).map((c, i) => (
      (!bajos || i > 2) && <text key={c} x={[-110, 112, -60, 40][i]} y={[-70, -104, 24, 122][i] + 20} textAnchor="middle" transform={`rotate(${[-7, 6, 5, -6][i]})`} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={56} fill="#fff" stroke={LINEA} strokeWidth={10} paintOrder="stroke">{c}</text>
    ))}
  </g>
);
const Piedritas: React.FC<{ t: number }> = ({ t }) => (
  <g fill="#8a6a5c" stroke={LINEA} strokeWidth={4}>
    {Array.from({ length: 9 }, (_, i) => {
      const p = (t * 1.3 + i / 9) % 1;
      return <circle key={i} cx={560 - 620 * p + azar(`p${i}`, -60, 160)} cy={1610 + 170 * p - Math.abs(Math.sin(p * 14)) * 80} r={azar(`q${i}`, 9, 24)} />;
    })}
  </g>
);

export const EscenaCansancio: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const m = momentos();
  const habla = lineas["cansancio-rapido"].habla;
  const u = t - m.a;
  const esfuerzo = Math.sin(u * 8);

  // 1: aplastado por la roca · 2: su cara
  if (t < m.b) {
    if (t < m.corte)
      return (
        <Lienzo transform={zoom(1.03 + 0.1 * u, 540, 1300, esfuerzo)}>
          <Montana avance={u * 1.1} dia={0} />
          <Persona t={t} x={540} y={1760} z={1.3} giro={9 + esfuerzo * 2} caminar={1.3} brazos={[158, 158]} alerta={0.75} mira={[0.6, 0.8]} aspecto={YO} />
          <Roca x={560 + esfuerzo * 8} y={905 + Math.abs(esfuerzo) * 12} z={1} giro={esfuerzo * 3} />
          <Piedritas t={t} />
        </Lienzo>
      );
    const d = t - m.corte;
    return (
      <Lienzo transform={zoom(1 + 0.08 * d, 540, 1250, 5 + esfuerzo)}>
        <Montana avance={1.2} dia={0} />
        <Persona t={t} x={540} y={2700 + 16 * d} z={3.1} giro={2} alerta={0.72} mira={[0, 1]} aspecto={YO} />
        <Roca x={560} y={960 + Math.sin(t * 40) * 5 + 22 * d} z={1.5} bajos />
        {[0, 1, 2, 3].map((i) => {
          const p = (d * 1.4 + i * 0.25) % 1;
          return <path key={i} d="M 0 -26 Q 20 8 0 20 Q -20 8 0 -26" fill="#a9e0ff" stroke="#4d9bcb" strokeWidth={5} transform={`translate(${[250, 830, 210, 870][i]}, ${1290 + 330 * p}) scale(1.2)`} opacity={1 - p * 0.6} />;
        })}
      </Lienzo>
    );
  }
  // 3: Jesús pone el hombro y levanta la roca con él
  if (t < m.c) {
    const p = paso(t, m.b + 0.15, 0.9);
    return (
      <Camara z={1.02 + 0.02 * (t - m.b)} cy={1400}>
        <Lienzo><Montana avance={1.2} dia={0.35 * p} /></Lienzo>
        <Lienzo><Roca x={330 + 590 * p} y={1130 - 150 * p} z={0.86 - 0.2 * p} giro={14 * p} /></Lienzo>
        <JesusEn x={715} y={1745} z={1.42} habla={habla} mira={-0.7} brazos={[50, 140]} />
        <Lienzo>
          <Persona t={t} x={300} y={1820} z={1.25} giro={-2} brazos={[20 + 120 * (1 - p), 24 + 110 * (1 - p)]} mira={[1, -0.8]} cabeza={6} aspecto={YO} />
        </Lienzo>
      </Camara>
    );
  }
  if (t < m.oracion)
    return (
      <AbsoluteFill>
        <Lienzo transform={zoom(1.35, 540, 1150)}><Montana avance={1.2} dia={0.8} /></Lienzo>
        <PrimerPlano d={t - m.c} habla={habla} />
      </AbsoluteFill>
    );
  // 5: la roca rueda montaña abajo y se hace polvo
  if (t < m.cta) {
    const q = k(t, [[m.vuelan - 0.35, 0], [m.vuelan + 0.95, 1]]);
    const p = paso(t, m.vuelan, 0.8);
    return (
      <Lienzo transform={zoom(1.06 - 0.02 * (t - m.oracion), 540, 1400)}>
        <Montana avance={1.2} dia={0.5 + 0.5 * p} />
        <Persona t={t} x={650} y={1690} z={1.42} brazos={[30 + 110 * p, 30 + 110 * p]} dormido={1 - p} animo={1} mira={[-0.6, 0.5]} aspecto={YO} />
        <Roca x={290 - 760 * q * q} y={1500 + 330 * q * q - Math.abs(Math.sin(q * 9)) * 60} z={0.86} giro={-420 * q * q} />
        {q > 0.15 && Array.from({ length: 10 }, (_, i) => {
          const r = (q * 2.4 + i / 10) % 1;
          return <circle key={i} cx={azar(`pol${i}`, 20, 420) - 160 * q} cy={1780 - 150 * r} r={30 + 60 * r} fill="#e8d3bb" opacity={0.55 * (1 - r)} />;
        })}
      </Lienzo>
    );
  }
  // 6: la cima, sobre las nubes
  const d = t - m.cta;
  return (
    <Camara z={1.12 - 0.03 * d} cy={1500}>
      <Lienzo>
        <Montana avance={1.2} dia={1} />
        <circle cx={540} cy={1190} r={300} fill="#fff3cf" opacity={0.3} /><circle cx={540} cy={1190} r={190} fill="#fff8e0" opacity={0.85} />
        {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={-100 + i * 160 + Math.sin(d * 0.5 + i) * 20} cy={1450 + (i % 3) * 44} rx={180} ry={76} fill="#fff" opacity={0.9} />)}
        <path d="M -300 2200 L 60 1760 Q 300 1690 540 1700 Q 800 1690 1020 1760 L 1400 2200 Z" fill="#7a8a52" stroke={LINEA} strokeWidth={8} />
      </Lienzo>
      <JesusEn x={715} y={1780} z={1.46} habla={[]} mira={-0.7} brazos={[60, 16]} />
      <Lienzo><Persona t={t} x={355} y={1790} z={1.4} brazos={[92 + 8 * Math.sin(d * 3), 16]} animo={1} mira={[0.7, -0.4]} aspecto={YO} /></Lienzo>
    </Camara>
  );
};
