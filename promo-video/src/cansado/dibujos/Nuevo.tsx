import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import lineas from "../episodios/lineas.json";
import { k } from "../tiempo";
import { azar, Camara, Cara, Destello, JesusEn, Lienzo, LINEA, momentos, paso, Persona, PrimerPlano, zoom } from "./comun";

// Empezar de nuevo: ella maneja de noche con el pasado persiguiéndola y el asiento de al lado vacío.
// Llega al "fin del camino"; Jesús la espera ahí. La barrera se rompe, amanece y él viaja con ella.

const ELLA = { piel: "#dca27c", sombra: "#bf835e", pelo: "#5a2a22", luz: "#8f4a38", peinado: "mechones" as const, camisa: "#e0a13c", camisaSombra: "#b67c25", pantalon: "#3b4a72" };
const PASADO: [string, number, number, number, number][] = [["FRACASO", 190, 960, -8, 76], ["YA ES TARDE", 560, 860, 3, 84], ["ERRORES", 900, 980, 8, 74], ["OTRA VEZ", 90, 1150, -12, 58], ["NO PUEDES", 1010, 1170, 10, 58]];
const H = 1060; // horizonte

// luz: 0 noche, 1 día. vel: qué tan rápido se aleja la carretera
const Camino: React.FC<{ t: number; luz: number; vel: number; sol?: number }> = ({ t, luz, vel, sol = luz }) => (
  <>
    <defs>
      <linearGradient id="nocheN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070a1c" /><stop offset="1" stopColor="#343a70" /></linearGradient>
      <linearGradient id="diaN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3d6fb8" /><stop offset=".6" stopColor="#ff9d6e" /><stop offset="1" stopColor="#ffe3a0" /></linearGradient>
      <radialGradient id="solN"><stop offset="0" stopColor="#fff8dc" /><stop offset=".25" stopColor="#ffe08a" stopOpacity=".9" /><stop offset="1" stopColor="#ffb85c" stopOpacity="0" /></radialGradient>
    </defs>
    <rect x={-600} y={-300} width={2300} height={H + 340} fill="url(#nocheN)" />
    <rect x={-600} y={-1200} width={2300} height={905} fill="#070a1c" />
    <rect x={-600} y={-1200} width={2300} height={905} fill="#3d6fb8" opacity={luz} />
    <rect x={-600} y={-300} width={2300} height={H + 340} fill="url(#diaN)" opacity={luz} />
    <circle cx={540} cy={H + 60 - 130 * sol} r={620} fill="url(#solN)" opacity={sol} />
    <circle cx={540} cy={H + 60 - 130 * sol} r={104} fill="#fff6d0" opacity={sol} />
    {[["#1a2044", "#a8618a", 0], ["#141938", "#7d8f5e", 40]].map(([n, d, y], i) => (
      <g key={i} transform={`translate(0, ${y})`}>
        <path d="M -600 1080 L -200 930 L 60 1020 L 300 950 L 470 1060 L 620 1060 L 820 940 L 1050 1010 L 1300 920 L 1700 1080 Z" fill={n as string} />
        <path d="M -600 1080 L -200 930 L 60 1020 L 300 950 L 470 1060 L 620 1060 L 820 940 L 1050 1010 L 1300 920 L 1700 1080 Z" fill={d as string} opacity={luz} />
      </g>
    ))}
    <rect x={-600} y={H} width={2300} height={1300} fill="#10152c" />
    <rect x={-600} y={H} width={2300} height={1300} fill="#74b25c" opacity={luz} />
    {luz > 0 && Array.from({ length: 46 }, (_, i) => {
      const p = (azar(`fp${i}`, 0, 1) - t * vel * 0.35) % 1;
      const q = (p < 0 ? p + 1 : p) ** 2.2;
      const s = i % 2 ? 1 : -1;
      return <circle key={i} cx={540 + s * (40 + 1150 * q + azar(`fx${i}`, 0, 420) * (0.2 + q))} cy={H + 20 + 980 * q} r={3 + 20 * q} fill={["#fff", "#ffd84d", "#ff8fa3", "#c9a4ff"][i % 4]} opacity={luz} />;
    })}
    <path d={`M 500 ${H} H 580 L 1480 2160 H -400 Z`} fill="#23273a" />
    <path d={`M 500 ${H} H 580 L 1480 2160 H -400 Z`} fill="#8b7f86" opacity={luz * 0.8} />
    {Array.from({ length: 9 }, (_, i) => {
      const p = (((i / 9 - t * vel * 0.35) % 1) + 1) % 1;
      const y = H + 1050 * p ** 2.2;
      const y2 = H + 1050 * Math.min(1.1, p + 0.055) ** 2.2;
      const w = (y - H) * 0.03;
      const w2 = (y2 - H) * 0.03;
      return <path key={i} d={`M ${540 - w} ${y} H ${540 + w} L ${540 + w2} ${y2} H ${540 - w2} Z`} fill="#ffd45e" />;
    })}
  </>
);

// El pasado: una nube negra con palabras que la persigue
const Nube: React.FC<{ t: number; u: number; cerca?: boolean }> = ({ t, u, cerca }) => (
  <g transform={zoom(1 + 0.1 * u, 540, 1100)}>
    {Array.from({ length: 16 }, (_, i) => (
      <circle key={i} cx={-160 + i * 92} cy={1010 + Math.sin(i * 2.3) * 90 + Math.sin(t * 5 + i) * 14} r={150 + azar(`n${i}`, 0, 70)} fill={i % 3 ? "#0a0b16" : "#1b1428"} />
    ))}
    {PASADO.map(([txt, x, y, g, s], i) => (
      <text key={txt} x={x + Math.sin(t * 13 + i * 2) * 6} y={y + Math.cos(t * 11 + i) * 6} textAnchor="middle" transform={`rotate(${g}, ${x}, ${y})`} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={s} fill="#ff6a58" opacity={(0.72 + 0.28 * Math.sin(t * 17 + i * 2)) * (cerca && (i === 1 || i === 2) ? 0 : 1)}>{txt}</text>
    ))}
  </g>
);

const COLOR = "#2f9c98";
const AutoAtras: React.FC = () => (
  <g stroke={LINEA} strokeWidth={6}>
    <path d="M 120 1450 Q 130 1290 220 1270 H 860 Q 950 1290 960 1450 Z" fill="#1f6d6b" />
    {[350, 730].map((x) => <g key={x}><rect x={x - 125} y={1190} width={250} height={320} rx={50} fill="#7a4030" /><rect x={x - 74} y={1110} width={148} height={110} rx={36} fill="#8f4d39" /></g>)}
  </g>
);
const AutoFrente: React.FC<{ placa: string; faros: number; giro: number }> = ({ placa, faros, giro }) => (
  <g stroke={LINEA} strokeWidth={6} strokeLinejoin="round">
    <defs><radialGradient id="faroN"><stop offset="0" stopColor="#fffbe0" /><stop offset=".3" stopColor="#ffe58a" stopOpacity=".7" /><stop offset="1" stopColor="#ffe58a" stopOpacity="0" /></radialGradient></defs>
    <g transform={`rotate(${giro}, 730, 1440)`}><ellipse cx={730} cy={1440} rx={104} ry={62} fill="none" stroke="#1c1c26" strokeWidth={22} /></g>
    <path d="M 118 1450 L 196 1020 Q 540 972 884 1020 L 962 1450 Z" fill="#cfeaff" fillOpacity={0.1} stroke="none" />
    <path d="M 240 1400 L 330 1010 L 420 1002 L 330 1400 Z" fill="#fff" opacity={0.1} stroke="none" />
    <path d="M 118 1450 L 196 1020 Q 540 972 884 1020 L 962 1450" fill="none" stroke={LINEA} strokeWidth={34} />
    <path d="M 118 1450 L 196 1020 Q 540 972 884 1020 L 962 1450" fill="none" stroke="#d9dde6" strokeWidth={21} />
    {[90, 850].map((x) => <rect key={x} x={x} y={1700} width={140} height={150} rx={34} fill="#17171f" />)}
    <path d="M 84 1452 Q 540 1368 996 1452 L 1040 1610 Q 540 1540 40 1610 Z" fill={COLOR} />
    <path d="M 380 1412 Q 540 1396 700 1412 L 730 1560 Q 540 1546 350 1560 Z" fill="#fff" opacity={0.16} stroke="none" />
    <path d="M 40 1600 Q 540 1532 1040 1600 L 1050 1720 Q 1046 1772 990 1774 H 90 Q 34 1772 30 1720 Z" fill="#268380" />
    <rect x={300} y={1604} width={480} height={76} rx={36} fill="#17303a" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${345 + i * 49} 1610 V 1674`} stroke="#c9d2dc" strokeWidth={7} />)}
    <rect x={16} y={1712} width={1048} height={52} rx={26} fill="#d9dde6" />
    <rect x={435} y={1694} width={210} height={84} rx={12} fill="#fff8e6" />
    <text x={540} y={1756} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={56} fill="#26324f" stroke="none">{placa}</text>
    {[165, 915].map((x) => (
      <g key={x}><circle cx={x} cy={1644} r={60} fill="#d9dde6" /><circle cx={x} cy={1644} r={44} fill="#fff6c8" /><circle cx={x} cy={1644} r={230} fill="url(#faroN)" stroke="none" opacity={faros} /></g>
    ))}
  </g>
);

// roto: 0 entera, 1 los pedazos salieron volando
const Barrera: React.FC<{ roto: number }> = ({ roto }) => (
  <g stroke={LINEA} strokeWidth={6}>
    {roto === 0 && [130, 950].map((x) => <rect key={x} x={x - 20} y={1400} width={40} height={300} fill="#5b4a43" />)}
    {[1430, 1550].flatMap((y, f) =>
      Array.from({ length: 8 }, (_, i) => {
        const lado = i < 4 ? -1 : 1;
        const id = `b${f}${i}`;
        return (
          <g key={id} opacity={k(roto, [[0.7, 1], [1, 0]])} transform={`translate(${70 + i * 134 + lado * roto * azar(id, 150, 800)}, ${y - roto * azar(id + "y", 250, 700) + roto * roto * 900}) rotate(${lado * roto * azar(id + "r", 200, 700)})`}>
            <path d="M -67 -36 H 67 V 36 H -67 Z" fill={(i + f) % 2 ? "#f4f0e8" : "#d9483b"} />
          </g>
        );
      }),
    )}
    <g transform={`translate(${250 - 500 * roto}, ${1090 - 300 * roto + 900 * roto * roto}) rotate(${-4 - 300 * roto})`} opacity={k(roto, [[0.7, 1], [1, 0]])}>
      {roto === 0 && <rect x={-14} y={60} width={28} height={520} fill="#5b4a43" />}
      <rect x={-190} y={-84} width={380} height={168} rx={18} fill="#ffc93c" />
      <text textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={62} fill="#26201c" stroke="none"><tspan x={0} y={-10}>FIN DEL</tspan><tspan x={0} y={56}>CAMINO</tspan></text>
    </g>
  </g>
);
const Mariposa: React.FC<{ x: number; y: number; z: number; t: number; color: string; giro?: number }> = ({ x, y, z, t, color, giro = 0 }) => {
  const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 11));
  return (
    <g transform={`translate(${x}, ${y}) rotate(${giro}) scale(${z})`} stroke={LINEA} strokeWidth={4} strokeLinejoin="round">
      {[-1, 1].map((s) => <g key={s} transform={`scale(${s * a}, 1)`} fill={color}><path d="M 4 0 C 20 -60 84 -64 78 -18 C 74 6 36 10 4 4 Z" /><path d="M 4 4 C 34 8 62 26 46 50 C 30 66 8 36 4 10 Z" /><circle cx={52} cy={-24} r={9} fill="#fff8e0" stroke="none" /></g>)}
      <ellipse rx={6} ry={26} fill={LINEA} stroke="none" />
    </g>
  );
};
const ALAS = ["#ffb03b", "#ff7f8f", "#7fc8ff", "#ffe066", "#c79bff"];

export const EscenaNuevo: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const m = momentos();
  const habla = lineas["nuevo-rapido"].habla;
  const u = t - m.a;

  if (t < m.b) {
    // 1: huye a toda velocidad con el pasado encima; el asiento de al lado va vacío
    if (t < m.corte) {
      const tiembla = Math.sin(t * 61) * 5;
      return (
        <Lienzo transform={zoom(1 + 0.05 * u, 540, 1350, Math.sin(t * 7) * 1.4)}>
          <Camino t={t} luz={0} vel={5} />
          <Nube t={t} u={u} cerca={u > 0.5} />
          <g transform={`translate(${Math.sin(t * 5) * 16}, ${tiembla})`}>
            <AutoAtras />
            <defs><clipPath id="dentroA"><rect x={-300} y={300} width={1700} height={1330} /></clipPath></defs>
            <g clipPath="url(#dentroA)"><Persona t={t} x={730} y={1826} z={1.5} brazos={[26, 26]} alerta={1} mira={[-0.3, -0.5]} cabeza={Math.sin(t * 6) * 5} aspecto={ELLA} /></g>
            <AutoFrente placa="AYER" faros={0.9} giro={Math.sin(t * 9) * 16} />
          </g>
          {Array.from({ length: 34 }, (_, i) => {
            const y = 760 + ((azar(`ly${i}`, 0, 1300) + t * 2100) % 1300);
            return <path key={i} d={`M ${azar(`lx${i}`, -100, 1180)} ${y} l -16 78`} stroke="#b9cdf5" strokeWidth={4} opacity={0.4} />;
          })}
        </Lienzo>
      );
    }
    // 2: en el retrovisor solo ve su pasado
    const d = t - m.corte;
    return (
      <Lienzo transform={zoom(1 + 0.05 * d, 540, 1250)}>
        <Camino t={t} luz={0} vel={5} />
        <rect x={-600} y={-300} width={2300} height={2700} fill="#05060f" opacity={0.55} />
        <defs><clipPath id="espejoN"><rect x={60} y={985} width={960} height={530} rx={150} /></clipPath></defs>
        <path d="M 540 700 V 1000" stroke="#14141c" strokeWidth={54} />
        <g clipPath="url(#espejoN)">
          <rect x={0} y={900} width={1080} height={700} fill="#241a33" />
          <Nube t={t} u={0} />
          <g transform={`translate(540, 1300) rotate(${Math.sin(t * 5) * 2}) scale(2.05)`}><Cara t={t} llanto={1} alerta={0.3} mira={[0, -0.3]} aspecto={ELLA} /></g>
          <text x={215} y={1420} textAnchor="middle" transform="rotate(-12, 215, 1420)" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={64} fill="#ff6a58">PASADO</text>
          <text x={880} y={1440} textAnchor="middle" transform="rotate(10, 880, 1440)" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={64} fill="#ff6a58">CULPA</text>
          <path d="M 120 1500 L 420 960 H 560 L 260 1540 Z" fill="#fff" opacity={0.07} />
        </g>
        <rect x={60} y={985} width={960} height={530} rx={150} fill="none" stroke="#0c0c12" strokeWidth={44} />
        <rect x={60} y={985} width={960} height={530} rx={150} fill="none" stroke="#5a5f70" strokeWidth={12} />
      </Lienzo>
    );
  }
  // 3: fin del camino; Jesús la espera
  if (t < m.c) {
    const p = paso(t, m.b - 0.05, 0.7);
    return (
      <Camara z={1.02 + 0.03 * (t - m.b)} cy={1300}>
        <Lienzo>
          <Camino t={0} luz={0.16 * p} vel={0} sol={0} />
          <Barrera roto={0} />
          <circle cx={715} cy={1150} r={760} fill="url(#solN)" opacity={0.6 * p} />
        </Lienzo>
        <JesusEn x={735} y={1800} z={1.58} habla={habla} mira={-0.6} brazos={[72, 74]} />
        <Lienzo><Persona t={t} x={250} y={1810} z={1.2} brazos={[10, 20 + 26 * p]} mira={[1, -0.7]} cabeza={7} llanto={0.7} aspecto={ELLA} /></Lienzo>
      </Camara>
    );
  }
  if (t < m.oracion)
    return (
      <AbsoluteFill>
        <Lienzo transform={zoom(1.2, 540, 1100)}><Camino t={0} luz={k(t, [[m.c, 0.25], [m.oracion, 0.8]])} vel={0} /></Lienzo>
        <PrimerPlano d={t - m.c} habla={habla} />
      </AbsoluteFill>
    );
  // 5: ora; la barrera estalla, amanece y las tablas se vuelven mariposas
  if (t < m.cta) {
    const p = paso(t, m.vuelan - 0.1, 0.7);
    const roto = k(t, [[m.vuelan, 0], [m.vuelan + 1, 1]]);
    return (
      <Lienzo transform={zoom(1.06 - 0.02 * (t - m.oracion), 540, 1350, t > m.vuelan && t < m.vuelan + 0.25 ? Math.sin(t * 90) * 1.4 : 0)}>
        <Camino t={0} luz={0.2 + 0.8 * p} vel={0} />
        {roto < 1 && <Barrera roto={roto} />}
        <Persona t={t} x={540} y={1790} z={1.5} brazos={[14 + 92 * p, 14 + 92 * p]} dormido={p > 0.9 ? 0 : 1} animo={k(p, [[0, 0.1], [0.4, 1]])} mira={[0, -0.7]} aspecto={ELLA} />
        {Array.from({ length: 12 }, (_, i) => {
          const q = paso(t, m.vuelan + 0.2 + i * 0.05, 2);
          const s = i % 2 ? 1 : -1;
          return <g key={i} opacity={k(q, [[0, 0], [0.12, 1]])}><Mariposa x={540 + s * (250 + azar(`mx${i}`, 0, 260) * (0.4 + q)) + Math.sin(t * 5 + i) * 20} y={1560 - azar(`my${i}`, 200, 720) * q} z={0.55 + azar(`mz${i}`, 0, 0.6)} t={t + i * 0.3} color={ALAS[i % 5]} giro={s * 18} /></g>;
        })}
      </Lienzo>
    );
  }
  // 6: el asiento ya no va vacío
  const d = t - m.cta;
  const salto = Math.sin(t * 9) * 4;
  return (
    <AbsoluteFill>
      <Lienzo><Camino t={t} luz={1} vel={2.2} /></Lienzo>
      <AbsoluteFill style={{ transform: `translateY(${salto}px)` }}>
        <Lienzo><AutoAtras /></Lienzo>
        <AbsoluteFill style={{ clipPath: "inset(0px 0px 290px 0px)" }}><JesusEn x={360} y={1845} z={1.48} habla={[]} mira={0.6} brazos={[14, 30]} /></AbsoluteFill>
        <Lienzo>
          <defs><clipPath id="dentroB"><rect x={-300} y={300} width={1700} height={1330} /></clipPath></defs>
          <g clipPath="url(#dentroB)"><Persona t={t} x={735} y={1836} z={1.45} brazos={[24, 24]} animo={1} mira={[-0.7, -0.1]} cabeza={-5 + 3 * Math.sin(d * 3)} aspecto={ELLA} /></g>
          <AutoFrente placa="HOY" faros={0.15} giro={Math.sin(d * 2) * 6} />
        </Lienzo>
      </AbsoluteFill>
      <Lienzo>
        {Array.from({ length: 7 }, (_, i) => <Mariposa key={i} x={[60, 1010, 130, 985, 40, 1040, 540][i] + Math.sin(t * 2 + i) * 30} y={[1010, 960, 1290, 1300, 1560, 1520, 955][i] + Math.cos(t * 2.6 + i) * 34} z={i === 6 ? 0.45 : 0.75} t={t + i * 0.4} color={ALAS[i % 5]} giro={i % 2 ? 14 : -14} />)}
        <Destello x={915} y={1610} r={40 + 20 * Math.sin(d * 5)} color="#fff" opacity={0.8} />
      </Lienzo>
    </AbsoluteFill>
  );
};
