import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import lineas from "../episodios/lineas.json";
import { k } from "../tiempo";
import { azar, Camara, JesusEn, Lienzo, LINEA, momentos, paso, Persona, PrimerPlano, zoom } from "./comun";

// Tristeza: su corazón de cristal se rompe bajo la lluvia. Jesús llora con él y lo une con oro.

const YO = { piel: "#d79a6e", sombra: "#b77a50", pelo: "#241a22", luz: "#54404e", peinado: "rizado" as const, camisa: "#6c5aa8", camisaSombra: "#4f4083", pantalon: "#2c3357" };
const PIEZAS: [string, number, number][] = [
  ["M 0 -70 C -50 -170 -190 -150 -200 -30 L -90 -20 L -40 -60 Z", -1, -0.7],
  ["M 0 -70 C 50 -170 190 -150 200 -30 L 110 -10 L 30 -40 Z", 1, -0.7],
  ["M -200 -30 C -196 40 -130 110 -70 155 L -30 60 L -90 -20 Z", -1, 0.35],
  ["M 200 -30 C 196 40 130 110 70 155 L 40 70 L 110 -10 Z", 1, 0.35],
  ["M -70 155 L 0 212 L 70 155 L 40 70 L -30 60 Z", 0.1, 1],
  ["M 0 -70 L -40 -60 L -90 -20 L -30 60 L 40 70 L 110 -10 L 30 -40 Z", 0, -0.1],
];
const GRIETAS = "M 0 -70 L -40 -60 L -90 -20 L -200 -30 M 0 -70 L 30 -40 L 110 -10 L 200 -30 M -90 -20 L -30 60 L -70 155 M 110 -10 L 40 70 L 70 155 M -30 60 L 40 70";

// abierto: 0 entero, 1 hecho pedazos · oro: brillo de las uniones
const Corazon: React.FC<{ x: number; y: number; z: number; abierto: number; oro?: number; giro?: number }> = ({ x, y, z, abierto, oro = 0, giro = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${giro}) scale(${z})`} strokeLinejoin="round">
    {oro > 0 && <circle r={330} fill="url(#oroT)" opacity={oro * 0.55} />}
    {PIEZAS.map(([d, dx, dy], i) => (
      <g key={i} transform={`translate(${dx * 260 * abierto}, ${dy * 240 * abierto + 300 * abierto * abierto}) rotate(${abierto * azar(`gz${i}`, -130, 130)})`}>
        <path d={d} fill={i % 2 ? "#f0567a" : "#d93a62"} stroke={LINEA} strokeWidth={7} />
      </g>
    ))}
    {abierto < 0.05 && <path d={GRIETAS} fill="none" stroke={oro > 0 ? "#ffd76e" : "#fff"} strokeWidth={oro > 0 ? 13 : 9} opacity={oro > 0 ? 1 : 0.9} strokeLinecap="round" />}
    {abierto < 0.4 && <path d="M -150 -60 Q -140 -112 -90 -118" stroke="#ffd2de" strokeWidth={16} fill="none" strokeLinecap="round" opacity={1 - abierto * 2.5} />}
  </g>
);
const Calle: React.FC<{ dia: number }> = ({ dia }) => (
  <>
    <defs>
      <linearGradient id="cieloT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141b3a" /><stop offset="1" stopColor="#4f6a9c" /></linearGradient>
      <linearGradient id="cieloT2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a6fc0" /><stop offset="0.7" stopColor="#ffc9b8" /><stop offset="1" stopColor="#ffe9c4" /></linearGradient>
      <radialGradient id="oroT"><stop offset="0" stopColor="#fff0b8" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd76e" stopOpacity="0" /></radialGradient>
    </defs>
    <rect x={-300} y={-300} width={1700} height={2700} fill="url(#cieloT)" />
    <rect x={-300} y={-300} width={1700} height={2700} fill="url(#cieloT2)" opacity={dia} />
    {Array.from({ length: 8 }, (_, i) => {
      const h = azar(`h${i}`, 260, 560);
      return (
        <g key={i}>
          <rect x={-120 + i * 170} y={1560 - h} width={160} height={h} fill={dia > 0.5 ? "#a9a0cc" : "#26335e"} />
          {Array.from({ length: Math.floor(h / 90) }, (_, f) => <rect key={f} x={-86 + i * 170 + (f % 2) * 56} y={1590 - h + f * 84} width={34} height={42} fill="#ffd98a" opacity={azar(`w${i}${f}`, 0, 1) > 0.5 ? 0.85 : 0.12} />)}
        </g>
      );
    })}
    <rect x={-300} y={1550} width={1700} height={900} fill={dia > 0.5 ? "#8fbf7a" : "#2b3a63"} />
    {dia < 0.9 && [[230, 1800, 170], [830, 1740, 210], [560, 1880, 260]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={26} fill="#7d9cd0" opacity={0.4 * (1 - dia)} />)}
  </>
);
const Lluvia: React.FC<{ t: number; opacity?: number }> = ({ t, opacity = 1 }) => (
  <g stroke="#cfe3ff" strokeWidth={5} strokeLinecap="round" opacity={0.6 * opacity}>
    {Array.from({ length: 60 }, (_, i) => {
      const y = ((t * 1900 + i * 173) % 1500) + 560;
      const x = azar(`ll${i}`, -20, 1200) - (y - 560) * 0.12;
      return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 66} opacity={k(y, [[600, 0], [800, 1]])} />;
    })}
  </g>
);

export const EscenaTristeza: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const m = momentos();
  const habla = lineas["tristeza-rapido"].habla;
  const u = t - m.a;

  // 1: el corazón estalla · 2: su cara
  if (t < m.b) {
    if (t < m.corte) {
      const ab = k(u, [[0.12, 0], [0.3, 0.3], [1.05, 0.95]]);
      const golpe = u < 0.35 ? Math.sin(u * 80) * 2.2 : 0;
      return (
        <Lienzo transform={zoom(1.02 + 0.1 * u, 540, 1250, golpe)}>
          <Calle dia={0} />
          <Persona t={t} x={540} y={1790} z={1.45} brazos={[70 - 40 * u, 70 - 40 * u]} alerta={u < 0.6 ? 0.9 : 0} llanto={u > 0.5 ? 1 : 0} mira={[0, 0.9]} aspecto={YO} />
          <Lluvia t={t} />
          <Corazon x={540} y={1330 + 40 * u} z={1.75 + 0.35 * u} abierto={ab} />
          {Array.from({ length: 16 }, (_, i) => {
            const an = (i / 16) * Math.PI * 2;
            const r = k(u, [[0.12, 0], [0.9, 760]]);
            return u > 0.12 ? <path key={i} d="M 0 -20 L 14 10 L -14 12 Z" fill="#ffc2d1" stroke={LINEA} strokeWidth={3} transform={`translate(${540 + Math.cos(an) * r}, ${1330 + Math.sin(an) * r}) rotate(${i * 50 + u * 500})`} /> : null;
          })}
        </Lienzo>
      );
    }
    const d = t - m.corte;
    return (
      <Lienzo transform={zoom(1 + 0.09 * d, 540, 1200)}>
        <Calle dia={0} />
        <Persona t={t} x={540} y={2610} z={3.15} llanto={1} mira={[0, 0.7]} aspecto={YO} />
        <Lluvia t={t} />
      </Lienzo>
    );
  }
  // 3: "yo también lloré": Jesús, con una lágrima
  if (t < m.c)
    return (
      <AbsoluteFill>
        <Lienzo transform={zoom(1.4, 540, 1200)}><Calle dia={0.25} /></Lienzo>
        <Lienzo><Lluvia t={t} opacity={0.6} /></Lienzo>
        <PrimerPlano d={t - m.b} z={2.85} habla={habla} lagrima={k(t, [[m.b + 0.1, 0.05], [m.c, 1]])} />
      </AbsoluteFill>
    );
  // 4: a su lado, con el brazo encima
  if (t < m.oracion)
    return (
      <Camara z={1.04 + 0.05 * (t - m.c)} cy={1350}>
        <Lienzo><Calle dia={0.35} /></Lienzo>
        <JesusEn x={690} y={1800} z={1.6} habla={habla} mira={-0.7} brazos={[70, 20]} />
        <Lienzo>
          <Persona t={t} x={345} y={1810} z={1.45} llanto={1} mira={[0.8, -0.5]} cabeza={12} giro={3} aspecto={YO} />
          <Lluvia t={t} opacity={k(t, [[m.c, 1], [m.oracion, 0.25]])} />
        </Lienzo>
      </Camara>
    );
  // 5: los pedazos vuelven y se unen con oro
  if (t < m.cta) {
    const p = paso(t, m.oracion + 0.15, 0.95);
    const oro = paso(t, m.oracion + 1.0, 0.5);
    return (
      <Lienzo transform={zoom(1.05 + 0.04 * (t - m.oracion), 540, 1300)}>
        <Calle dia={0.35 + 0.6 * oro} />
        <Persona t={t} x={540} y={1850} z={1.35} brazos={[70, 70]} dormido={1} aspecto={YO} />
        <Corazon x={540} y={1470} z={1.05} abierto={1 - p < 0.02 ? 0 : 1 - p} oro={oro} />
      </Lienzo>
    );
  }
  // 6: paró la lluvia; arcoíris y flores
  const d = t - m.cta;
  return (
    <Camara z={1.1 - 0.03 * d} cy={1500}>
      <Lienzo>
        <Calle dia={1} />
        {["#e8605a", "#f3a14a", "#f7d95c", "#7fc27a", "#6aa3d8", "#9a7fd0"].map((c, i) => <circle key={c} cx={540} cy={1560} r={740 - i * 26} fill="none" stroke={c} strokeWidth={26} opacity={0.5} />)}
        <rect x={-300} y={1550} width={1700} height={900} fill="#8fbf7a" />
        {Array.from({ length: 16 }, (_, i) => {
          const s = paso(d, 0.1 + (i % 8) * 0.1, 0.5);
          return (
            <g key={i} transform={`translate(${30 + i * 68}, ${1660 + (i % 4) * 66}) scale(${s})`}>
              <path d="M 0 0 V 50" stroke="#3f8a4a" strokeWidth={8} />
              {[0, 72, 144, 216, 288].map((g) => <ellipse key={g} cx={0} cy={-17} rx={11} ry={17} transform={`rotate(${g})`} fill={["#f0567a", "#fff", "#ffd84d"][i % 3]} />)}
              <circle r={9} fill="#f6a52f" />
            </g>
          );
        })}
      </Lienzo>
      <JesusEn x={715} y={1800} z={1.5} habla={[]} mira={-0.8} brazos={[62, 16]} />
      <Lienzo>
        <Persona t={t} x={355} y={1810} z={1.45} brazos={[12, 14]} animo={1} mira={[0.8, -0.4]} cabeza={7} aspecto={YO} pecho={<Corazon x={0} y={-272} z={0.2 + 0.012 * Math.sin(d * 7)} abierto={0} oro={0.8} />} />
      </Lienzo>
    </Camara>
  );
};
