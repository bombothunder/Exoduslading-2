import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COLORES } from "./estilo";
import { CRUCE, ESCALA, ESTRELLA, k, momentos, SUELO, suave } from "./tiempo";

// Hombre con barba, cabeza grande y sombreado suave.
// Camina por la ciudad con una mochila enorme, se acerca a Jesús en el lago,
// suelta la carga (que sube hacia la estrella) y termina rezando en su cuarto.

const LINEA = "#2a1d17";
const PIEL = "#eab48c";
const PIEL_SOMBRA = "#d0956d";
const PELO = "#3a2418";
const PELO_LUZ = "#6a4632";
const CAMISA = "#3f6aad";
const CAMISA_SOMBRA = "#2f5491";
const PANTALON = "#222c52";
const ZAPATO = "#563828";
const MOCHILA = "#a0683f";
const MOCHILA_OSCURA = "#7a4b2b";

const CARGAS = ["Deudas", "Trabajo", "Culpa", "Miedo"];

// Centro de la mochila (en unidades del dibujo)
const MOCHILA_C = { x: -88, y: -290 };

export const posicionHombre = (t: number) => {
  const { como, cie } = momentos();
  if (t < como) return 540;
  if (t < cie) return k(t, [
    [como + 1.4, 290],
    [como + 6.3, 420],
  ]);
  return 540;
};

export const Hombre: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { vers, arr, como, desc, ent, cie, suelta } = momentos();

  // Camina en la ciudad; se para con el versículo; da unos pasos hacia Jesús en el lago
  const caminar = k(t, [
    [0, 1],
    [vers + 0.3, 1],
    [vers + 1.3, 0],
    [como + 1.4, 0],
    [como + 2.2, 0.8],
    [como + 5.5, 0.8],
    [como + 6.3, 0],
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
  // Cabeza (negativo = mira hacia arriba)
  const cabeza = k(t, [
    [0, 8],
    [vers + 0.8, 8],
    [vers + 2, -18],
    [arr, -18],
    [arr + 1.2, 14],
    [como + 0.5, 14],
    [como + 1.5, -8],
    [desc, -8],
    [desc + 1, 4],
    [ent, 4],
    [ent + 1, -16],
    [suelta + 2.5, -16],
    [suelta + 3.5, -6],
    [cie, -6],
    [cie + 1, -4],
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
  // Ojos cerrados en paz: después de soltar la carga y al rezar
  const ojosCerrados = (t > suelta + 2.2 && t < cie - 0.2) || t > cie + 0.4;

  // Mochila: se afloja, sube en arco hasta la estrella y se desvanece en la luz
  const xHombre = posicionHombre(t);
  const destinoX = (ESTRELLA.x - xHombre) / ESCALA - MOCHILA_C.x;
  const destinoY = (ESTRELLA.y - (SUELO - 640 * ESCALA + (640 + MOCHILA_C.y) * ESCALA)) / ESCALA;
  const subida = suave(k(t, [
    [suelta, 0],
    [suelta + 3.5, 1],
  ]));
  const aflojar = k(t, [
    [suelta - 0.6, 0],
    [suelta, 1],
  ]);
  const mochilaX = destinoX * subida;
  const mochilaY = 30 * aflojar * (1 - subida) + destinoY * subida - 170 * Math.sin(Math.PI * subida);
  const mochilaEscala = 1 - 0.8 * subida;
  const mochilaOpacidad = k(t, [
    [suelta + 2.4, 1],
    [suelta + 3.5, 0],
  ]);
  const brilloMochila = k(t, [
    [suelta, 0],
    [suelta + 1.2, 1],
  ]);
  const cargasEn = desc + 3.2;

  // Gotas de sudor mientras carga el peso
  const sudor = k(t, [
    [ent, 1],
    [ent + 0.6, 0],
  ]);
  const gota = (t * 0.7) % 1;

  // Brazo: sostiene la correa; se relaja al soltar; en el cierre junta las manos para rezar
  const brazo = k(t, [
    [0, -18],
    [suelta + 1.2, -18],
    [suelta + 2, 6],
  ]) + paso * -0.5;
  const rezo = k(t, [
    [cie + 0.2, 0],
    [cie + 1, 1],
  ]);

  // Se funde en los cambios de escenario
  const opacidad = k(t, [
    [como - 0.7, 1],
    [como - 0.15, 0],
    [como + 0.15, 0],
    [como + 0.7, 1],
    [cie - 0.7, 1],
    [cie - 0.15, 0],
    [cie + 0.15, 0],
    [cie + 0.7, 1],
  ]);
  const respiro = Math.sin(t * 2.2) * 2;

  const mochila = (
            <g
              opacity={mochilaOpacidad}
              transform={`translate(${mochilaX}, ${mochilaY}) translate(${MOCHILA_C.x}, ${MOCHILA_C.y}) scale(${mochilaEscala}) translate(${-MOCHILA_C.x}, ${-MOCHILA_C.y})`}
            >
              <circle cx={MOCHILA_C.x} cy={MOCHILA_C.y} r={200} fill="url(#auraMochila)" opacity={brilloMochila} />
              <rect x={-150} y={-424} width={128} height={46} rx={23} fill="#6f8a5a" stroke={LINEA} strokeWidth={4} />
              <line x1={-120} y1={-424} x2={-120} y2={-378} stroke="#55704a" strokeWidth={5} />
              <line x1={-52} y1={-424} x2={-52} y2={-378} stroke="#55704a" strokeWidth={5} />
              <rect x={-160} y={-388} width={144} height={228} rx={36} fill={MOCHILA} stroke={LINEA} strokeWidth={4} />
              <rect x={-160} y={-388} width={40} height={228} rx={20} fill={MOCHILA_OSCURA} opacity={0.5} />
              <path d="M -160 -330 Q -88 -298 -16 -330" fill="none" stroke={LINEA} strokeWidth={4} />
              <rect x={-144} y={-284} width={98} height={82} rx={18} fill={MOCHILA_OSCURA} stroke={LINEA} strokeWidth={4} />
              <rect x={-104} y={-268} width={18} height={12} rx={3} fill="#e2c07a" />
              {/* etiquetas de las cargas */}
              {CARGAS.map((c, i) => {
                const aparece = k(t, [
                  [cargasEn + i * 0.35, 0],
                  [cargasEn + i * 0.35 + 0.5, 1],
                ]);
                const y = -350 + i * 56 + Math.sin(t * 2 + i) * 3;
                return (
                  <g key={c} opacity={aparece} transform={`translate(-272, ${y}) scale(${0.6 + 0.4 * aparece})`}>
                    <line x1={112} y1={8} x2={130} y2={8} stroke={LINEA} strokeWidth={3} />
                    <rect x={0} y={-14} width={112} height={44} rx={12} fill={COLORES.crema} stroke={LINEA} strokeWidth={3} />
                    <text x={56} y={17} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={24} fill={LINEA}>
                      {c}
                    </text>
                  </g>
                );
              })}
            </g>
  );
  const ceja = animo < 0 ? 7 * -animo : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: xHombre - 300,
        top: SUELO - 640 * ESCALA,
        width: 600,
        opacity: opacidad,
      }}
    >
      <svg viewBox="-260 -640 520 680" width={600} height={680 * ESCALA} style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="auraMochila">
            <stop offset="0" stopColor={COLORES.crema} stopOpacity="0.9" />
            <stop offset="0.5" stopColor={COLORES.dorado} stopOpacity="0.4" />
            <stop offset="1" stopColor={COLORES.dorado} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="caraH" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={PIEL_SOMBRA} />
            <stop offset="0.45" stopColor={PIEL} />
          </linearGradient>
          <linearGradient id="camisaH" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={CAMISA_SOMBRA} />
            <stop offset="0.6" stopColor={CAMISA} />
          </linearGradient>
          <linearGradient id="peloH" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a2f20" />
            <stop offset="1" stopColor={PELO} />
          </linearGradient>
        </defs>

        <ellipse cx={0} cy={4} rx={130 - rebote * 2} ry={16} fill="rgba(0,0,0,0.3)" />

        <g transform={`translate(0, ${-rebote})`}>
          {/* piernas */}
          {[
            { giro: -paso, color: "#1a2244" },
            { giro: paso, color: PANTALON },
          ].map((p, i) => (
            <g key={i} transform={`rotate(${p.giro}, 0, -175)`}>
              <rect x={-21} y={-180} width={42} height={168} rx={19} fill={p.color} stroke={LINEA} strokeWidth={4} />
              <path d="M -24 -14 Q -24 -34 4 -34 L 30 -34 Q 50 -30 50 -12 L 50 0 L -24 0 Z" fill={ZAPATO} stroke={LINEA} strokeWidth={4} />
            </g>
          ))}

          <g transform={`rotate(${inclinacion}, 0, -170)`}>
            {subida < 0.3 && mochila}

            {/* torso: camisa de jean */}
            <g transform={`translate(0, ${respiro * 0.5})`}>
              <rect x={-54} y={-374} width={110} height={224} rx={42} fill="url(#camisaH)" stroke={LINEA} strokeWidth={4} />
              <path d="M 0 -372 L 24 -338 L 50 -368" fill="#2d4f88" stroke={LINEA} strokeWidth={3} strokeLinejoin="round" />
              {[-320, -280, -240, -200].map((y) => (
                <circle key={y} cx={26} cy={y} r={4} fill="#d9e3f5" />
              ))}
              <rect x={-52} y={-172} width={106} height={18} rx={6} fill="#5a3a26" />
              {/* correa de la mochila */}
              <path
                d="M -46 -354 Q 12 -376 40 -334 L 28 -240"
                fill="none"
                stroke={MOCHILA_OSCURA}
                strokeWidth={15}
                strokeLinecap="round"
                opacity={1 - aflojar}
              />
            </g>

            {/* cabeza */}
            <g transform={`rotate(${cabeza}, 10, -380)`}>
              <rect x={-6} y={-394} width={34} height={34} fill={PIEL_SOMBRA} />
              <circle cx={-34} cy={-448} r={15} fill={PIEL} stroke={LINEA} strokeWidth={3} />
              <ellipse cx={18} cy={-456} rx={78} ry={86} fill="url(#caraH)" stroke={LINEA} strokeWidth={4} />
              {/* pelo */}
              <path
                d="M -62 -452 C -80 -524 -40 -564 16 -562 C 72 -564 106 -532 100 -488 C 84 -508 60 -512 40 -504 C 20 -522 -6 -520 -20 -500 C -32 -490 -40 -472 -46 -452 Z"
                fill="url(#peloH)"
                stroke={LINEA}
                strokeWidth={4}
              />
              <path d="M -20 -540 Q 12 -556 48 -546" stroke={PELO_LUZ} strokeWidth={6} fill="none" strokeLinecap="round" />
              {/* barba */}
              <path
                d="M -48 -458 C -54 -398 -22 -354 22 -352 C 66 -352 98 -392 98 -446 C 86 -426 72 -420 58 -422 C 44 -434 28 -434 14 -424 C 0 -422 -20 -432 -30 -464 Z"
                fill={PELO}
                stroke={LINEA}
                strokeWidth={4}
              />
              <path d="M -20 -392 Q 10 -372 40 -380" stroke={PELO_LUZ} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
              {/* boca */}
              {animo > 0.3 ? (
                <g>
                  <path d={`M 38 -414 Q 56 ${-414 + 30 * animo} 76 -414 Z`} fill="#7a2c2c" stroke={LINEA} strokeWidth={3} strokeLinejoin="round" />
                  <path d={`M 46 ${-414 + 14 * animo} Q 56 ${-414 + 22 * animo} 66 ${-414 + 14 * animo}`} fill="#e07a7a" />
                </g>
              ) : (
                <path
                  d={`M 42 -408 Q 56 ${-408 + 12 * animo} 70 -408`}
                  stroke="#7a2c2c"
                  strokeWidth={5}
                  fill="none"
                  strokeLinecap="round"
                />
              )}
              {/* bigote */}
              <path d="M 30 -422 C 42 -436 58 -436 66 -428 C 74 -436 88 -432 92 -420 C 78 -414 62 -416 60 -420 C 52 -414 38 -414 30 -422 Z" fill="#2e1c12" />
              {/* nariz */}
              <path d="M 90 -470 Q 112 -452 94 -436" fill={PIEL} stroke={LINEA} strokeWidth={3} strokeLinecap="round" />
              {/* mejillas */}
              <ellipse cx={28} cy={-442} rx={14} ry={7} fill="#e8836f" opacity={0.45} />
              <ellipse cx={84} cy={-444} rx={9} ry={6} fill="#e8836f" opacity={0.45} />
              {/* cejas */}
              <path d={`M 22 ${-490 + ceja} Q 34 -500 48 -494`} stroke={PELO} strokeWidth={7} fill="none" strokeLinecap="round" />
              <path d={`M 62 -496 Q 74 -502 86 ${-490 + ceja}`} stroke={PELO} strokeWidth={7} fill="none" strokeLinecap="round" />
              {/* ojos */}
              {ojosCerrados ? (
                <>
                  <path d="M 26 -468 Q 36 -460 46 -468" stroke={LINEA} strokeWidth={5} fill="none" strokeLinecap="round" />
                  <path d="M 64 -468 Q 74 -460 84 -468" stroke={LINEA} strokeWidth={5} fill="none" strokeLinecap="round" />
                </>
              ) : (
                <>
                  {[36, 74].map((cx) => (
                    <g key={cx}>
                      <ellipse cx={cx} cy={-470} rx={9} ry={animo < 0 ? 9 : 11} fill="#fff" stroke={LINEA} strokeWidth={2.5} />
                      <circle cx={cx + 3} cy={-469} r={5.5} fill="#2a1a12" />
                      <circle cx={cx + 5} cy={-472} r={1.8} fill="#fff" />
                      {animo < 0 && <path d={`M ${cx - 11} -476 L ${cx + 11} -478`} stroke={PIEL_SOMBRA} strokeWidth={6} />}
                    </g>
                  ))}
                </>
              )}
              {/* gota de sudor */}
              <path
                d="M 0 0 q -9 14 0 20 q 9 -6 0 -20"
                fill="#9fd3ff"
                stroke={LINEA}
                strokeWidth={2}
                transform={`translate(104, ${-512 + gota * 50})`}
                opacity={sudor * (1 - gota)}
              />
            </g>

            {/* brazo suelto */}
            <g opacity={1 - rezo} transform={`rotate(${brazo}, 12, -350)`}>
              <rect x={-8} y={-358} width={40} height={152} rx={20} fill={CAMISA} stroke={LINEA} strokeWidth={4} />
              <rect x={-8} y={-224} width={40} height={18} rx={6} fill={CAMISA_SOMBRA} />
              <ellipse cx={12} cy={-192} rx={18} ry={21} fill={PIEL} stroke={LINEA} strokeWidth={3} />
            </g>
            {/* brazos rezando: manos juntas frente al pecho */}
            <g opacity={rezo}>
              <path d="M 10 -348 L 26 -246 L 78 -300" stroke={LINEA} strokeWidth={44} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 10 -348 L 26 -246 L 78 -300" stroke={CAMISA} strokeWidth={36} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 66 -292 C 60 -330 72 -362 84 -366 C 96 -362 104 -330 98 -292 Z" fill={PIEL} stroke={LINEA} strokeWidth={3} />
              <line x1={83} y1={-362} x2={82} y2={-298} stroke={PIEL_SOMBRA} strokeWidth={3} />
            </g>
            {/* al subir, la mochila pasa por delante */}
            {subida >= 0.3 && mochila}
          </g>
        </g>
      </svg>
    </div>
  );
};
