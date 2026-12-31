import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import lineas from "../episodios/lineas.json";
import { k } from "../tiempo";
import { azar, Camara, Destello, JesusEn, Lienzo, LINEA, momentos, paso, Persona, PrimerPlano, zoom } from "./comun";

// Soledad: en una estación llena, gente gris pasa sin verlo. Jesús se sienta a su lado y todo se detiene.

const YO = { piel: "#8f5a3a", sombra: "#704329", pelo: "#17100d", luz: "#3f2f28", peinado: "rizado" as const, camisa: "#f0a62f", camisaSombra: "#c47d18", pantalon: "#3d4a70" };

const Estacion: React.FC<{ tren: number; color: number }> = ({ tren, color }) => (
  <>
    <defs>
      <linearGradient id="paredS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f2630" /><stop offset="1" stopColor="#66707e" /></linearGradient>
      <linearGradient id="paredS2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d3f5e" /><stop offset="1" stopColor="#79b5b8" /></linearGradient>
    </defs>
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#paredS)" />
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#paredS2)" opacity={color} />
    {/* tren que pasa */}
    <g>
      <rect x={-300} y={860} width={1700} height={520} fill={color > 0.5 ? "#d9e6e6" : "#89929e"} stroke={LINEA} strokeWidth={6} />
      <rect x={-300} y={1230} width={1700} height={44} fill={color > 0.5 ? "#e2553f" : "#5e6672"} />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={((i * 260 + tren) % 2340) - 520} y={930} width={196} height={230} rx={26} fill="#ffe6a6" stroke={LINEA} strokeWidth={6} />
      ))}
    </g>
    <rect x={-300} y={1380} width={1700} height={1000} fill={color > 0.5 ? "#5f7f8e" : "#3b434e"} />
    <rect x={-300} y={1410} width={1700} height={26} fill="#f3c33c" opacity={0.5 + 0.5 * color} />
  </>
);
const Banco = () => (
  <g stroke={LINEA} strokeWidth={6}>
    <rect x={130} y={1400} width={820} height={64} rx={14} fill="#a86a3c" />
    <rect x={130} y={1484} width={820} height={64} rx={14} fill="#a86a3c" />
    <rect x={110} y={1590} width={860} height={56} rx={14} fill="#8a522c" />
    <path d="M 190 1646 V 1770 M 890 1646 V 1770" strokeWidth={30} />
  </g>
);
// Persona gris mirando el celular, de perfil simple
const Gris: React.FC<{ x: number; y: number; z: number; t: number; s: number; i: number; opacity?: number }> = ({ x, y, z, t, s, i, opacity = 1 }) => {
  const p = Math.sin(t * 13 + i * 2) * 26;
  const c = ["#59616d", "#4a515c", "#6b7380"][i % 3];
  return (
    <g transform={`translate(${x}, ${y - Math.abs(p) * 0.4}) scale(${z * s}, ${z})`} opacity={opacity} stroke="#23272e" strokeWidth={5} strokeLinejoin="round">
      <path d={`M -14 -190 L ${-20 - p} 0 M 14 -190 L ${20 + p} 0`} strokeWidth={42} strokeLinecap="round" stroke="#2f353e" />
      <path d="M -62 -190 C -70 -300 -56 -370 0 -374 C 56 -370 70 -300 62 -190 Z" fill={c} />
      <ellipse cx={8} cy={-436} rx={58} ry={66} fill="#8d95a1" />
      <path d="M -52 -430 C -62 -520 40 -540 62 -470 C 20 -480 -10 -470 -22 -420 Z" fill="#363c46" />
      <path d="M 10 -330 L 72 -280 L 96 -330" fill="none" strokeWidth={30} stroke={c} strokeLinecap="round" />
      <rect x={84} y={-388} width={36} height={62} rx={8} fill="#bfe6ff" />
    </g>
  );
};
const Gente: React.FC<{ t: number; frente?: boolean; opacity?: number; v?: number }> = ({ t, frente, opacity = 1, v = 1 }) => (
  <g opacity={opacity}>
    {Array.from({ length: frente ? 5 : 8 }, (_, i) => {
      const s = i % 2 ? 1 : -1;
      const largo = 1900;
      const p = (azar(`${frente}g${i}`, 0, 1) + t * v * azar(`${frente}v${i}`, frente ? 0.55 : 0.3, frente ? 0.85 : 0.5)) % 1;
      return <Gris key={i} i={i} t={t * v} s={s} x={s > 0 ? -400 + largo * p : 1480 - largo * p} y={frente ? 2010 + (i % 2) * 60 : 1560 + (i % 3) * 20} z={frente ? 1.95 : 1.2} />;
    })}
  </g>
);

export const EscenaSoledad: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const m = momentos();
  const habla = lineas["soledad-rapido"].habla;
  const u = t - m.a;

  if (t < m.b) {
    if (t < m.corte)
      return (
        <Lienzo transform={zoom(1.02 + 0.16 * u, 540, 1350)}>
          <Estacion tren={u * 2600} color={0} />
          <Gente t={t} />
          <Banco />
          <Persona t={t} x={540} y={1770} z={1.5} sentado brazos={[6, 6]} cabeza={-4} mira={[0, 0.8]} aspecto={YO} />
          <Gente t={t + 0.4} frente opacity={0.94} />
        </Lienzo>
      );
    const d = t - m.corte;
    return (
      <Lienzo transform={zoom(1 + 0.12 * d, 540, 1200)}>
        <Estacion tren={u * 2600} color={0} />
        <Gente t={t} v={1.3} />
        <Persona t={t} x={540} y={2620} z={3.2} llanto={1} mira={[Math.sin(d * 9), 0.2]} aspecto={YO} />
        <g opacity={k(d, [[0.05, 0.8], [0.25, 0]])}><Gente t={t} frente v={1.5} /></g>
      </Lienzo>
    );
  }
  // 3: Jesús en el banco; la gente se desvanece
  if (t < m.c) {
    const p = paso(t, m.b, 0.7);
    return (
      <Camara z={1.02 + 0.04 * (t - m.b)} cy={1400}>
        <Lienzo><Estacion tren={900} color={p} /><Gente t={m.b} opacity={1 - p} v={1} /><Banco /></Lienzo>
        <JesusEn x={705} y={1800} z={1.5} habla={habla} mira={-0.8} brazos={[64, 14]} />
        <Lienzo><Persona t={t} x={340} y={1770} z={1.42} sentado mira={[1, -0.6]} cabeza={7} animo={-1} aspecto={YO} /></Lienzo>
      </Camara>
    );
  }
  if (t < m.oracion)
    return (
      <AbsoluteFill>
        <Lienzo transform={zoom(1.5, 540, 1150)}><Estacion tren={760} color={1} /></Lienzo>
        <PrimerPlano d={t - m.c} habla={habla} />
      </AbsoluteFill>
    );
  // 5: la gente vuelve, ahora con luz en el pecho: él también los ve
  if (t < m.cta) {
    const p = paso(t, m.vuelan - 0.3, 1);
    return (
      <Lienzo transform={zoom(1.18 - 0.05 * (t - m.oracion), 540, 1350)}>
        <Estacion tren={760} color={1} />
        <defs><radialGradient id="luzS"><stop offset="0" stopColor="#fff0c4" /><stop offset="1" stopColor="#ffe2a0" stopOpacity="0" /></radialGradient></defs>
        <circle cx={540} cy={1330} r={200 + 700 * p} fill="url(#luzS)" opacity={0.8 * p} />
        <Banco />
        <Persona t={t} x={540} y={1770} z={1.6} sentado brazos={[30, 30]} dormido={1 - p} animo={1} aspecto={YO} pecho={<path d="M 0 -232 C -46 -268 -30 -306 0 -284 C 30 -306 46 -268 0 -232 Z" fill="#ffe9b0" opacity={p} />} />
        {Array.from({ length: 9 }, (_, i) => {
          const q = paso(t, m.oracion + 0.4 + i * 0.12, 0.9);
          return <Destello key={i} x={540 + Math.cos(i * 0.7) * (250 + 200 * q)} y={1260 + Math.sin(i * 0.7) * (270 + 170 * q)} r={40} opacity={Math.sin(Math.PI * q) * 0.95} />;
        })}
      </Lienzo>
    );
  }
  // 6: adentro del tren, con el sol y la ciudad pasando
  const d = t - m.cta;
  return (
    <Camara z={1.08 - 0.02 * d} cy={1500}>
      <Lienzo>
        <defs><linearGradient id="solS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b7fb8" /><stop offset="0.6" stopColor="#ffb98a" /><stop offset="1" stopColor="#ffe2a0" /></linearGradient></defs>
        <rect x={-200} y={-200} width={1500} height={2400} fill="#2f5f78" />
        <clipPath id="ventanaS"><rect x={70} y={800} width={940} height={560} rx={60} /></clipPath>
        <g clipPath="url(#ventanaS)">
          <rect x={70} y={800} width={940} height={560} fill="url(#solS)" />
          <circle cx={520} cy={1180} r={130} fill="#fff0c0" />
          {Array.from({ length: 16 }, (_, i) => (
            <rect key={i} x={((i * 130 - d * 420 + 4160) % 2080) - 300} y={1360 - azar(`e${i}`, 120, 360)} width={112} height={400} fill={i % 2 ? "#3f5f8a" : "#54759c"} />
          ))}
        </g>
        <rect x={70} y={800} width={940} height={560} rx={60} fill="none" stroke={LINEA} strokeWidth={14} />
        <rect x={-100} y={1440} width={1300} height={270} rx={50} fill="#d9583f" stroke={LINEA} strokeWidth={7} />
        <rect x={-100} y={1650} width={1300} height={500} fill="#23475c" />
      </Lienzo>
      <JesusEn x={720} y={1830 + Math.sin(d * 11) * 3} z={1.5} habla={[]} mira={-0.8} brazos={[62, 14]} />
      <Lienzo><Persona t={t} x={360} y={1840 + Math.sin(d * 11 + 1) * 3} z={1.5} sentado animo={1} mira={[0.8, -0.4]} cabeza={9} aspecto={YO} /></Lienzo>
    </Camara>
  );
};
