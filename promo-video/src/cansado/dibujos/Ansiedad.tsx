import React from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORES } from "../estilo";
import lineas from "../episodios/lineas.json";
import { Estrellas, Luna } from "../escenarios/Cielo";
import { Clip } from "../final/Clip";
import { JesusDetalle } from "./JesusDetalle";
import { CARGAS, E, IdEpisodio, JESUS_X, k, suave, SUELO } from "../tiempo";

// Ansiedad: insomnio visto desde arriba, con los pensamientos girando sobre la cama.
// 1) remolino  2) los ojos  3) Jesús lo congela  4) primer plano  5) los pensamientos se van  6) duerme y Jesús vela

const LINEA = "#2a1d17";
const PIEL = "#eab48c";
const SOMBRA = "#d0956d";
const PELO = "#3a2418";

// ---------- cara de frente ----------
const Cara: React.FC<{ t: number; dormido: number; alerta: number }> = ({ t, dormido, alerta }) => {
  const salto = Math.floor(t * 5);
  const px = alerta * (random(`px${salto}`) - 0.5) * 16;
  const py = alerta * (random(`py${salto}`) - 0.5) * 12;
  const parpado = 1 - dormido;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {[-98, 98].map((x) => (
        <ellipse key={x} cx={x} cy={8} rx={18} ry={26} fill={SOMBRA} stroke={LINEA} strokeWidth={5} />
      ))}
      <ellipse cx={0} cy={0} rx={98} ry={112} fill={PIEL} stroke={LINEA} strokeWidth={6} />
      {/* ojeras */}
      {[-38, 38].map((x) => (
        <path key={x} d={`M ${x - 24} 24 Q ${x} 42 ${x + 24} 24`} stroke="#a8708a" strokeWidth={7} fill="none" opacity={0.75 * parpado} />
      ))}
      <path d="M -94 22 C -98 92 -50 138 0 140 C 50 138 98 92 94 22 C 76 58 44 56 0 52 C -44 56 -76 58 -94 22 Z" fill={PELO} stroke={LINEA} strokeWidth={6} />
      <path d="M -40 62 C -22 48 -8 52 0 60 C 8 52 22 48 40 62 C 20 72 8 70 0 68 C -8 70 -20 72 -40 62 Z" fill="#2a1810" />
      {dormido > 0.5 ? (
        <path d="M -22 82 Q 0 100 22 82" stroke="#e2a08a" strokeWidth={7} fill="none" />
      ) : (
        <path d={`M -20 ${90 + Math.sin(t * 30) * 2} Q 0 ${76 + Math.sin(t * 26) * 2} 20 ${90 - Math.sin(t * 30) * 2}`} stroke="#e2a08a" strokeWidth={7} fill="none" />
      )}
      <path d="M -4 12 Q -14 36 6 38" stroke={SOMBRA} strokeWidth={7} fill="none" />
      {/* ojos */}
      {[-38, 38].map((x) => (
        <g key={x}>
          {dormido < 0.85 ? (
            <g transform={`translate(${x}, -4) scale(1, ${Math.max(0.12, parpado)})`}>
              <ellipse rx={25 + 3 * alerta} ry={27 + 5 * alerta} fill="#fff" stroke={LINEA} strokeWidth={5} />
              <circle cx={px} cy={py} r={10} fill="#2a1a12" />
              <circle cx={px + 4} cy={py - 4} r={3.4} fill="#fff" />
              {/* venitas del cansancio */}
              <path d="M -24 6 l 10 -2 M 24 8 l -9 -3 M -20 -12 l 8 4" stroke="#e58b8b" strokeWidth={2.4} />
            </g>
          ) : (
            <path d={`M ${x - 24} -2 Q ${x} 16 ${x + 24} -2`} stroke={LINEA} strokeWidth={7} fill="none" />
          )}
          <path
            d={x < 0 ? `M -66 ${-46 + 8 * dormido} Q -40 ${-62 + 10 * dormido} -14 ${-60 + 20 * dormido}` : `M 66 ${-46 + 8 * dormido} Q 40 ${-62 + 10 * dormido} 14 ${-60 + 20 * dormido}`}
            stroke={PELO}
            strokeWidth={13}
            fill="none"
          />
        </g>
      ))}
      <path
        d="M -102 -10 C -122 -96 -70 -152 0 -148 C 70 -152 122 -96 102 -10 C 90 -50 78 -72 56 -84 C 40 -66 12 -92 -8 -80 C -30 -92 -44 -66 -62 -80 C -82 -66 -92 -44 -102 -10 Z"
        fill={PELO}
        stroke={LINEA}
        strokeWidth={6}
      />
      <path d="M -58 -122 Q -10 -140 44 -126" stroke="#6a4632" strokeWidth={8} fill="none" />
    </g>
  );
};

// ---------- pensamientos ----------
const Reloj: React.FC<{ giro: number }> = ({ giro }) => (
  <g>
    {[-34, 34].map((x) => (
      <circle key={x} cx={x} cy={-54} r={20} fill="#d94f4f" stroke={LINEA} strokeWidth={5} />
    ))}
    <circle r={62} fill="#ef6a5e" stroke={LINEA} strokeWidth={6} />
    <circle r={46} fill="#fff7e8" stroke={LINEA} strokeWidth={4} />
    <line x2={0} y2={-34} stroke={LINEA} strokeWidth={7} strokeLinecap="round" transform={`rotate(${giro})`} />
    <line x2={0} y2={-23} stroke={LINEA} strokeWidth={8} strokeLinecap="round" transform={`rotate(${giro / 6 + 80})`} />
  </g>
);
const Celular: React.FC<{ n: number }> = ({ n }) => (
  <g>
    <rect x={-44} y={-74} width={88} height={148} rx={16} fill="#20264d" stroke={LINEA} strokeWidth={6} />
    <rect x={-34} y={-60} width={68} height={118} rx={6} fill="#7fd0ff" />
    {[-46, -14, 18].map((y) => (
      <rect key={y} x={-27} y={y} width={54} height={22} rx={7} fill="#fff" />
    ))}
    <circle cx={42} cy={-70} r={27} fill="#ff3b4e" stroke="#fff" strokeWidth={5} />
    <text x={42} y={-59} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={31} fill="#fff">{n}</text>
  </g>
);
const Cuenta: React.FC = () => (
  <g>
    <path d="M -50 -66 L 50 -66 L 50 60 l -17 -12 l -16 12 l -17 -12 l -17 12 l -16 -12 l -17 12 Z" fill="#fffdf6" stroke={LINEA} strokeWidth={6} strokeLinejoin="round" />
    <text y={-8} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={56} fill="#d94f4f">$</text>
    <path d="M -30 14 H 30 M -30 32 H 14" stroke="#b9b3c9" strokeWidth={7} strokeLinecap="round" />
  </g>
);
const Burbuja: React.FC = () => (
  <g>
    <path d="M -66 -46 Q -66 -66 -46 -66 H 46 Q 66 -66 66 -46 V 14 Q 66 34 46 34 H 0 L -30 64 L -26 34 H -46 Q -66 34 -66 14 Z" fill="#b79bff" stroke={LINEA} strokeWidth={6} strokeLinejoin="round" />
    <text y={12} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={72} fill="#fff">?!</text>
  </g>
);
const Palabra: React.FC<{ texto: string }> = ({ texto }) => {
  const w = texto.length * 30 + 48;
  return (
    <g>
      <rect x={-w / 2} y={-38} width={w} height={76} rx={18} fill={COLORES.crema} stroke={LINEA} strokeWidth={6} />
      <text y={16} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={44} fill={LINEA}>{texto}</text>
    </g>
  );
};
const TIPOS = ["palabra", "reloj", "celular", "cuenta", "burbuja"] as const;
const COSAS = Array.from({ length: 16 }, (_, i) => ({
  tipo: i % 4 === 0 ? "palabra" : TIPOS[1 + ((i - 1 - Math.floor(i / 4)) % 4)],
  palabra: CARGAS_IDX(i),
  ang: (i / 16) * Math.PI * 2 * 1.0 + (i % 2) * 0.22,
  radio: i % 2 ? 330 : 520,
  giro: (random(`g${i}`) - 0.5) * 40,
  escala: i % 2 ? 0.92 : 1.15,
}));
function CARGAS_IDX(i: number) {
  return Math.floor(i / 4) % 4;
}
const Cosa: React.FC<{ i: number; giro: number; t: number }> = ({ i, giro, t }) => {
  const c = COSAS[i];
  if (c.tipo === "palabra") return <Palabra texto={CARGAS[c.palabra]} />;
  if (c.tipo === "reloj") return <Reloj giro={giro} />;
  if (c.tipo === "celular") return <Celular n={Math.min(99, 12 + i + Math.floor(Math.max(0, t) * 14))} />;
  if (c.tipo === "cuenta") return <Cuenta />;
  return <Burbuja />;
};

// Los objetos se borran al pasar por la zona del texto
const bajoTexto = (y: number) => k(y, [[640, 0], [800, 1]]);

// ---------- cama desde arriba ----------
const Arriba: React.FC<{ t: number; dormido: number; alerta: number; luz: number }> = ({ t, dormido, alerta, luz }) => {
  const respira = Math.sin(t * (alerta > 0.5 ? 9 : 2)) * (alerta > 0.5 ? 5 : 7);
  return (
    <g>
      <rect x={-900} y={-600} width={2900} height={3200} fill="#1b1a45" />
      {Array.from({ length: 16 }, (_, i) => (
        <line key={i} x1={-900 + i * 190} x2={-900 + i * 190} y1={-600} y2={2600} stroke="#25245a" strokeWidth={6} />
      ))}
      <ellipse cx={540} cy={1560} rx={640} ry={560} fill="#33307a" />
      <ellipse cx={540} cy={1560} rx={580} ry={500} fill="none" stroke="#5751b0" strokeWidth={10} strokeDasharray="34 26" />
      <rect x={196} y={892} width={688} height={76} rx={26} fill="#7a4b2b" stroke={LINEA} strokeWidth={7} />
      <rect x={216} y={940} width={648} height={1300} rx={44} fill="#ece7f8" stroke={LINEA} strokeWidth={7} />
      <rect x={330} y={984} width={420} height={250} rx={76} fill="#fff" stroke={LINEA} strokeWidth={6} />
      <path d="M 372 1030 q 30 20 24 60 M 708 1040 q -26 24 -20 60" stroke="#cfc8e4" strokeWidth={8} fill="none" strokeLinecap="round" />
      <circle cx={540} cy={1150} r={420} fill="url(#luzCama)" opacity={luz} />
      {/* cuello y hombros */}
      <path d="M 392 1420 Q 400 1290 500 1272 L 580 1272 Q 680 1290 688 1420 Z" fill="#8fb1e8" stroke={LINEA} strokeWidth={6} />
      <g transform={`translate(${540 + alerta * Math.sin(t * 37) * 3}, 1140) rotate(${alerta * Math.sin(t * 6) * 5})`}>
        <Cara t={t} dormido={dormido} alerta={alerta} />
      </g>
      {/* cobija y manos que la agarran */}
      <path d={`M 190 ${1380 + respira} Q 540 ${1326 + respira} 890 ${1380 + respira} L 900 2260 L 180 2260 Z`} fill="#3f62b0" stroke={LINEA} strokeWidth={7} />
      <path d={`M 190 ${1380 + respira} Q 540 ${1326 + respira} 890 ${1380 + respira} L 892 ${1450 + respira} Q 540 ${1398 + respira} 188 ${1450 + respira} Z`} fill="#6d90e0" stroke={LINEA} strokeWidth={6} />
      <path d="M 360 1560 Q 420 1760 350 2000 M 700 1540 Q 660 1720 730 1960" stroke="#33518f" strokeWidth={12} fill="none" strokeLinecap="round" />
      {[430, 650].map((x) => (
        <g key={x} transform={`translate(${x + alerta * Math.sin(t * 41 + x) * 3}, ${1374 + respira})`}>
          <rect x={-42} y={-24} width={84} height={56} rx={27} fill={PIEL} stroke={LINEA} strokeWidth={5} />
          <path d="M -16 -20 V 8 M 4 -20 V 8 M 23 -16 V 8" stroke={SOMBRA} strokeWidth={5} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

// ---------- cuarto de lado ----------
const Lado: React.FC<{ t: number; dormido: number; alba: number }> = ({ t, dormido, alba }) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2320} fill="url(#paredA)" />
    <rect x={-200} y={-200} width={1480} height={2320} fill="#f3b86a" opacity={0.1 * alba} />
    {/* ventanal */}
    <rect x={90} y={640} width={900} height={760} rx={450} fill="#2b2a6c" />
    <clipPath id="vidrioA"><path d="M 130 1360 V 1060 A 410 410 0 0 1 950 1060 V 1360 Z" /></clipPath>
    <g clipPath="url(#vidrioA)">
      <rect x={130} y={640} width={820} height={760} fill="url(#cieloA)" />
      <Estrellas semilla="ansiedad" cantidad={46} x0={130} x1={950} y0={660} hasta={1300} />
      {[[260, 1130, 210], [720, 1080, 250], [520, 1190, 300], [880, 1200, 180]].map(([x, y, w], i) => (
        <g key={i} transform={`translate(${Math.sin(t * 0.3 + i) * 14}, 0)`} fill={i % 2 ? "#f3a9a4" : "#c58bc0"} opacity={0.55}>
          <ellipse cx={x} cy={y} rx={w * 0.6} ry={15} />
          <ellipse cx={x + w * 0.12} cy={y - 14} rx={w * 0.3} ry={17} />
        </g>
      ))}
      <Luna id="lunaA" x={270} y={960} r={56} />
      <path d="M 130 1290 Q 300 1210 480 1280 T 950 1240 V 1400 H 130 Z" fill="#3a3172" />
      <path d="M 130 1330 Q 360 1270 560 1325 T 950 1300 V 1400 H 130 Z" fill="#241f56" />
    </g>
    <path d="M 130 1360 V 1060 A 410 410 0 0 1 950 1060 V 1360 Z" fill="none" stroke="#6a5aa6" strokeWidth={22} />
    <rect x={90} y={1350} width={900} height={34} rx={10} fill="#7a69b8" />
    <rect x={-200} y={1690} width={1480} height={500} fill="#33264a" />
  </g>
);
const CamaLado: React.FC<{ t: number; dormido: number; alerta: number }> = ({ t, dormido, alerta }) => {
  const r = Math.sin(t * 2) * 7;
  return (
    <g>
      <rect x={-40} y={1430} width={70} height={420} rx={24} fill="#8a5a3a" stroke={LINEA} strokeWidth={6} />
      <rect x={10} y={1640} width={1010} height={140} rx={34} fill="#ece7f8" stroke={LINEA} strokeWidth={6} />
      <rect x={34} y={1560} width={300} height={104} rx={50} fill="#fff" stroke={LINEA} strokeWidth={6} />
      <g transform="translate(220, 1520) rotate(-72) scale(0.92)">
        <Cara t={t} dormido={dormido} alerta={alerta} />
      </g>
      <path d={`M 330 1690 C 340 ${1520 + r} 480 ${1500 + r} 640 ${1540 + r} C 800 1560 960 1560 1030 1620 L 1040 1800 L 326 1800 Z`} fill="#3f62b0" stroke={LINEA} strokeWidth={6} />
      <path d={`M 330 1690 C 338 ${1530 + r} 390 ${1510 + r} 440 ${1506 + r} C 410 1590 412 1700 420 1800 L 326 1800 Z`} fill="#6d90e0" stroke={LINEA} strokeWidth={6} />
      <rect x={-20} y={1776} width={1080} height={56} rx={16} fill="#6b4329" stroke={LINEA} strokeWidth={6} />
    </g>
  );
};

const Defs = () => (
  <defs>
    <radialGradient id="luzCama">
      <stop offset="0" stopColor="#ffe9b0" stopOpacity="0.85" />
      <stop offset="1" stopColor="#f6c66b" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="paredA" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#17163f" />
      <stop offset="1" stopColor="#3d3678" />
    </linearGradient>
    <linearGradient id="cieloA" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#101a5c" />
      <stop offset="0.45" stopColor="#4a4fb0" />
      <stop offset="0.75" stopColor="#d8839a" />
      <stop offset="1" stopColor="#ffc987" />
    </linearGradient>
  </defs>
);
const Lienzo: React.FC<{ children: React.ReactNode; transform?: string }> = ({ children, transform }) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <g transform={transform}>{children}</g>
  </svg>
);
// Coloca a Jesús con los pies en (x, y) y el tamaño dado
const JesusEn: React.FC<{ x: number; y: number; z: number; habla: number[][]; mira?: number; baja?: number; brazos?: [number, number] }> = ({ x, y, z, ...resto }) => (
  <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${x - JESUS_X * z}px, ${y - SUELO * z}px) scale(${z})` }}>
    <JesusDetalle {...resto} />
  </AbsoluteFill>
);
const zoom = (z: number, cx: number, cy: number, giro = 0) => `translate(${cx} ${cy}) rotate(${giro}) scale(${z}) translate(${-cx} ${-cy})`;

const Escena: React.FC = () => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const [a, b, c] = E.medio as number[];
  const habla = lineas["ansiedad-rapido"].habla;
  const u = t - a; // segundos desde el primer cuadro
  const vuelta = u * 1.9; // el remolino gira rápido desde el inicio

  const remolino = (quieto: boolean) =>
    COSAS.map((o, i) => {
      const v = quieto ? (b - a) * 1.9 : vuelta;
      const ang = o.ang + v * (i % 2 ? 1 : 0.75);
      const flota = quieto ? Math.sin(t * 2 + i) * 6 : 0;
      return { i, x: 540 + Math.cos(ang) * o.radio, y: 1200 + Math.sin(ang) * o.radio * 1.12 + flota, giro: o.giro + (quieto ? 0 : Math.sin(u * 9 + i) * 14), escala: o.escala };
    });

  // 1 y 2: remolino visto desde arriba, y corte a los ojos
  if (t < b) {
    const corte = a + 1.05;
    if (t < corte) {
      const g = 1 - suave(k(t, [[a, 0], [a + 0.35, 1]]));
      const z = 1.04 + 0.7 * g + 0.1 * u;
      return (
        <Lienzo transform={zoom(z, 540, 1140, -7 + 9 * u + 10 * g)}>
          <Defs />
          <Arriba t={t} dormido={0} alerta={1} luz={0.25} />
          {remolino(false).map((o) => (
            <g key={o.i} opacity={bajoTexto(o.y)} transform={`translate(${o.x}, ${o.y}) rotate(${o.giro}) scale(${o.escala})`}>
              <Cosa i={o.i} giro={u * 900 + o.i * 40} t={u} />
            </g>
          ))}
        </Lienzo>
      );
    }
    const d = t - corte;
    const tiembla = Math.sin(t * 70) * 5;
    return (
      <Lienzo transform={zoom(2.75 + 0.5 * d, 540, 1175, tiembla * 0.25)}>
        <Defs />
        <Arriba t={t} dormido={0} alerta={1} luz={0.15} />
        {/* cosas que pasan por delante de la cara */}
        {[0, 1, 2, 3].map((i) => {
          const p = (d * 1.5 + i * 0.27) % 1.08;
          return (
            <g key={i} transform={`translate(${i % 2 ? 840 - p * 620 : 240 + p * 620}, ${[1010, 1300, 1330, 1000][i]}) rotate(${-20 + 60 * p}) scale(0.5)`}>
              <Cosa i={[4, 1, 0, 6][i]} giro={u * 900} t={u} />
            </g>
          );
        })}
      </Lienzo>
    );
  }

  // 3: Jesús al lado de la cama, todo quieto en el aire
  if (t < c) {
    const z = 1.02 + 0.05 * (t - b);
    const tr = `translate(${540 * (1 - z)}px, ${1300 * (1 - z)}px) scale(${z})`;
    return (
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: tr }}>
        <Lienzo><Defs /><Lado t={t} dormido={0} alba={0.4} /></Lienzo>
        <JesusEn x={690} y={1810} z={1.45} habla={habla} />
        <Lienzo>
          <CamaLado t={t} dormido={0} alerta={0.25} />
          {[
            [150, 1230, 1], [330, 1010, 4], [930, 870, 6], [985, 1290, 3], [120, 850, 5], [425, 1300, 7],
          ].map(([x, y, i]) => (
            <g key={i} transform={`translate(${x}, ${y + Math.sin(t * 2 + i) * 6}) rotate(${COSAS[i].giro}) scale(0.78)`}>
              <Cosa i={i} giro={i * 50} t={2} />
            </g>
          ))}
        </Lienzo>
      </AbsoluteFill>
    );
  }

  // 4: primer plano de Jesús
  if (t < E.entrego) {
    const z = 2.75 + 0.14 * (t - c);
    return (
      <AbsoluteFill>
        <Lienzo transform={zoom(1.6, 540, 1200)}><Defs /><Lado t={t} dormido={0} alba={1} /></Lienzo>
        <JesusEn x={540} y={1260 + 443 * z} z={z} habla={habla} />
      </AbsoluteFill>
    );
  }

  // 5: desde arriba otra vez; con la oración, cada pensamiento sube y se vuelve estrella
  if (t < E.ctaEscribe) {
    const d = t - E.entrego;
    const calma = k(t, [[E.vuelan, 0], [E.ctaEscribe - 0.3, 1]]);
    return (
      <Lienzo transform={zoom(1.12 - 0.05 * d, 540, 1160, 3 - 2 * d)}>
        <Defs />
        <Arriba t={t} dormido={suave(k(t, [[E.vuelan + 0.9, 0], [E.vuelan + 1.5, 1]]))} alerta={0} luz={0.2 + 0.8 * calma} />
        {remolino(true).map((o) => {
          const ini = E.vuelan - 0.35 + ((o.i * 7) % 16) * 0.085;
          const p = suave(k(t, [[ini, 0], [ini + 0.75, 1]]));
          const x = o.x + (o.x - 540) * 0.7 * p;
          const y = o.y - 900 * p * p;
          return (
            <g key={o.i} transform={`translate(${x}, ${y})`}>
              <g opacity={k(p, [[0.35, 1], [0.6, 0]]) * bajoTexto(y)} transform={`rotate(${o.giro + p * 80}) scale(${o.escala * (1 - 0.6 * p)})`}>
                <Cosa i={o.i} giro={o.i * 40} t={2} />
              </g>
              <path d="M 0 -44 Q 6 -6 44 0 Q 6 6 0 44 Q -6 6 -44 0 Q -6 -6 0 -44 Z" fill="#ffe9b0" opacity={k(p, [[0.3, 0], [0.55, 1], [1, 0.9]])} />
            </g>
          );
        })}
      </Lienzo>
    );
  }

  // 6: duerme en paz y Jesús se queda despierto a su lado
  const d = t - E.ctaEscribe;
  const z = 1.16 - 0.045 * d;
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${430 * (1 - z)}px, ${1560 * (1 - z)}px) scale(${z})` }}>
      <Lienzo><Defs /><Lado t={t} dormido={1} alba={1} /></Lienzo>
      <JesusEn x={740} y={1810} z={1.45} habla={[]} mira={-0.9} baja={1} brazos={[62, 14]} />
      <Lienzo>
        <CamaLado t={t} dormido={1} alerta={0} />
        {[0, 1, 2].map((i) => {
          const p = (d * 0.45 + i / 3) % 1;
          return (
            <text key={i} x={300 + 70 * p + Math.sin(p * 6) * 14} y={1430 - 200 * p} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={44 + 34 * p} fill="#fff" opacity={Math.sin(Math.PI * p) * 0.85}>z</text>
          );
        })}
      </Lienzo>
    </AbsoluteFill>
  );
};

export const DibujoAnsiedad: React.FC = () => <Clip id={"ansiedad-rapido" as IdEpisodio} escena={Escena} />;
