import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import lineas from "../episodios/lineas.json";
import { k } from "../tiempo";
import { azar, Camara, JesusEn, Lienzo, LINEA, momentos, paso, Persona, PrimerPlano, zoom } from "./comun";

// Miedo: corre por un bosque perseguido por una sombra gigante. Con la luz de Jesús se ve qué era: un gatito.

const YO = { camisa: "#d8573f", camisaSombra: "#a83d2b", pantalon: "#33405e" };

const Arbol: React.FC<{ x: number; y: number; s: number; color: string }> = ({ x, y, s, color }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`} fill={color}>
    <path d="M -34 0 C -20 -200 -30 -500 -36 -1700 L 30 -1700 C 24 -500 24 -200 40 0 Z" />
    <path d="M -20 -420 Q -120 -500 -150 -640 Q -80 -560 -14 -520 Z M 14 -300 Q 120 -390 170 -520 Q 90 -440 16 -390 Z M 6 -600 Q 90 -680 110 -800 Q 50 -720 0 -690 Z" />
  </g>
);
const Bosque: React.FC<{ avance: number; luz: number }> = ({ avance, luz }) => (
  <>
    <defs>
      <linearGradient id="cieloM" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#071a1f" />
        <stop offset="1" stopColor="#1d5a57" />
      </linearGradient>
      <linearGradient id="albaM" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3f86a0" />
        <stop offset="1" stopColor="#ffe3a1" />
      </linearGradient>
    </defs>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#cieloM)" />
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#albaM)" opacity={luz} />
    {Array.from({ length: 9 }, (_, i) => (
      <Arbol key={i} x={-60 + i * 150} y={1330} s={0.95 + (i % 3) * 0.1} color={luz > 0.5 ? "#4c8a7a" : "#123f41"} />
    ))}
    <rect x={-400} y={1310} width={1880} height={1000} fill={luz > 0.5 ? "#4d8a55" : "#0e2f2f"} />
    <path d="M 470 1310 L 610 1310 L 1180 2200 L -100 2200 Z" fill={luz > 0.5 ? "#d9b77a" : "#25514c"} />
    {/* árboles que pasan hacia la cámara */}
    {Array.from({ length: 8 }, (_, i) => {
      const p = (avance + i / 8) % 1;
      const s = 0.55 + 2.4 * p * p;
      const l = i % 2 ? 1 : -1;
      return { p, s, l, i };
    })
      .sort((m, n) => m.p - n.p)
      .map(({ p, s, l, i }) => (
        <g key={i} opacity={k(p, [[0, 0], [0.12, 1]])}>
          <Arbol x={540 + l * (300 + 900 * p * p)} y={1340 + 620 * p * p} s={s} color={luz > 0.5 ? "#2f6a58" : "#071f22"} />
        </g>
      ))}
  </>
);
const Sombra: React.FC<{ t: number; s: number; opacity?: number }> = ({ t, s, opacity = 1 }) => (
  <g transform={`translate(540, 1420) scale(${s})`} opacity={opacity}>
    <path
      d={`M -420 40 C -480 -260 -400 -520 -270 -600 L -300 -800 L -140 -680 Q 0 -720 140 -680 L 300 -800 L 270 -600 C 400 -520 480 -260 420 40 Z`}
      fill="#04090c"
    />
    {[-1, 1].map((l) => (
      <g key={l} transform={`scale(${l}, 1) rotate(${Math.sin(t * 7 + l) * 7}, 360, -200)`}>
        <path d="M 330 -330 C 520 -420 600 -300 560 -130 L 600 10 L 536 -60 L 520 60 L 480 -60 L 430 30 L 440 -90 C 470 -210 430 -230 340 -190 Z" fill="#04090c" />
      </g>
    ))}
    {[-120, 120].map((x) => (
      <g key={x} transform={`translate(${x}, -500) scale(${x < 0 ? 1 : -1}, 1)`}>
        <path d="M -74 -44 Q 0 -30 66 30 Q -30 56 -74 -44 Z" fill="#ffdf4d" />
        <ellipse cx={-6 + Math.sin(t * 8) * 6} cy={6} rx={9} ry={20} fill="#1a0d00" />
      </g>
    ))}
    <path d="M -190 -330 L -140 -270 L -95 -335 L -45 -262 L 0 -335 L 45 -262 L 95 -335 L 140 -270 L 190 -330 Q 120 -190 0 -186 Q -120 -190 -190 -330 Z" fill="#f4f0df" />
  </g>
);
const Gato: React.FC<{ x: number; y: number; z: number; t: number }> = ({ x, y, z, t }) => (
  <g transform={`translate(${x}, ${y}) scale(${z})`} stroke={LINEA} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M 44 -20 Q 104 -30 ${92 + Math.sin(t * 4) * 12} -96`} fill="none" strokeWidth={24} />
    <path d={`M 44 -20 Q 104 -30 ${92 + Math.sin(t * 4) * 12} -96`} fill="none" stroke="#33313d" strokeWidth={15} />
    <path d="M -46 0 C -54 -70 -30 -100 0 -100 C 30 -100 54 -70 46 0 Z" fill="#33313d" />
    <path d="M -22 0 Q -24 -52 0 -56 Q 24 -52 22 0 Z" fill="#f3eee4" stroke="none" />
    <path d="M -60 -120 L -58 -186 L -24 -158 Q 0 -164 24 -158 L 58 -186 L 60 -120 Q 58 -74 0 -72 Q -58 -74 -60 -120 Z" fill="#33313d" />
    {[-25, 25].map((o) => (
      <g key={o} stroke="none">
        <circle cx={o} cy={-122} r={15} fill="#ffdf4d" />
        <ellipse cx={o} cy={-121} rx={7} ry={11} fill="#1a0d00" />
        <circle cx={o + 4} cy={-127} r={4} fill="#fff" />
      </g>
    ))}
    <path d="M -5 -103 L 5 -103 L 0 -98 Z M 0 -98 Q -6 -88 -13 -93 M 0 -98 Q 6 -88 13 -93" fill="#f0a0a0" strokeWidth={3} stroke="#f3eee4" />
  </g>
);

export const EscenaMiedo: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const m = momentos();
  const habla = lineas["miedo-rapido"].habla;
  const u = t - m.a;

  // 1: corre hacia la cámara con la sombra encima · 2: su cara
  if (t < m.b) {
    if (t < m.corte)
      return (
        <Lienzo transform={zoom(1.05 + 0.12 * u, 540, 1300, Math.sin(u * 13) * 1.3)}>
          <Bosque avance={u * 1.5} luz={0} />
          <Sombra t={t} s={1.02 + 0.3 * u} />
          <Persona t={t} x={540 + Math.sin(u * 9) * 22} y={1740 - Math.abs(Math.sin(u * 13)) * 34} z={1.32} caminar={2.6} brazos={[62 + 34 * Math.sin(u * 13), 62 - 34 * Math.sin(u * 13)]} alerta={1} aspecto={YO} />
        </Lienzo>
      );
    return (
      <Lienzo transform={zoom(1 + 0.2 * (t - m.corte), 540, 1250, -4)}>
        <Bosque avance={u * 1.5} luz={0} />
        <Sombra t={t} s={1.9} />
        <Persona t={t} x={540} y={2650} z={3.2} alerta={1} mira={[-1, -0.6]} aspecto={YO} />
      </Lienzo>
    );
  }
  // 3: Jesús le corta el paso a la sombra
  if (t < m.c) {
    const p = paso(t, m.b, 0.5);
    return (
      <Camara z={1 + 0.035 * (t - m.b)} cy={1300}>
        <Lienzo>
          <Bosque avance={0.3} luz={0.18 * p} />
          <Sombra t={t} s={1.3 - 0.35 * p} opacity={1 - 0.45 * p} />
          <defs><radialGradient id="luzM"><stop offset="0" stopColor="#ffe9ae" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient></defs>
          <circle cx={690} cy={1150} r={760 * p} fill="url(#luzM)" />
        </Lienzo>
        <JesusEn x={710} y={1790} z={1.55} habla={habla} mira={-0.6} brazos={[74, 50]} />
        <Lienzo><Persona t={t} x={270} y={1800} z={1.25} brazos={[14, 18]} mira={[1, -0.8]} cabeza={6} aspecto={YO} /></Lienzo>
      </Camara>
    );
  }
  if (t < m.oracion)
    return (
      <AbsoluteFill>
        <Lienzo transform={zoom(1.3, 540, 1200)}><Bosque avance={0.3} luz={0.75} /></Lienzo>
        <PrimerPlano d={t - m.c} habla={habla} />
      </AbsoluteFill>
    );
  // 5: amanece y la sombra se achica hasta ser un gatito
  if (t < m.cta) {
    const p = paso(t, m.vuelan - 0.4, 0.9);
    const susto = 1 - p;
    return (
      <Lienzo transform={zoom(1.04 + 0.1 * p, 640, 1500)}>
        <Bosque avance={0.3} luz={p} />
        <g transform={`translate(${740 * p}, ${1690 * p}) scale(${1 - p}) `} opacity={k(p, [[0.75, 1], [0.95, 0]])}><Sombra t={t} s={1.05} /></g>
        <g opacity={k(p, [[0.6, 0], [0.85, 1]])}><Gato x={760} y={1700} z={1.5} t={t} /></g>
        <Persona t={t} x={330} y={1720} z={1.4} brazos={[20 + 40 * susto, 20 + 60 * susto]} alerta={susto > 0.6 ? 0.9 : 0} animo={p > 0.9 ? 1 : -1} mira={[0.9, p]} cabeza={8 * p} aspecto={YO} />
      </Lienzo>
    );
  }
  // 6: siguen el camino juntos
  const d = t - m.cta;
  return (
    <Camara z={1.1 - 0.03 * d} cy={1500}>
      <Lienzo><Bosque avance={0.3 + d * 0.1} luz={1} /></Lienzo>
      <JesusEn x={680} y={1740} z={1.42} habla={[]} mira={-0.7} brazos={[52, 16]} />
      <Lienzo>
        <Persona t={t} x={350} y={1770} z={1.3} caminar={1} brazos={[14 + 10 * Math.sin(d * 6), 14]} animo={1} mira={[0.8, -0.5]} aspecto={YO} />
        <Gato x={890} y={1800 - Math.abs(Math.sin(d * 6)) * 12} z={1.05} t={t} />
      </Lienzo>
    </Camara>
  );
};
