import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { ESCALA, JESUS_X, SUELO } from "../tiempo";

// Jesús con más detalle que el de los videos anteriores: rostro con volumen, ojos con iris y párpados,
// pelo y barba con mechones, manos con dedos y manto. Mismas medidas (pies en 0, cara en y = -452).
// brazos: ángulo de cada brazo · mira: hacia dónde mira (-1 a 1) · habla: tramos en los que mueve la boca

const LINEA = "#2b1a12";
const TAMANO = 0.85;
const lado = (s: number) => `scale(${s}, 1)`;

const melena = (v: number) =>
  `M 0 -524 C 6 -552 48 -554 70 -520 C 88 -492 74 -470 86 -444 C 100 -418 82 -402 94 -376 C 108 -350 88 -334 104 -306 C 114 -286 104 -270 ${88 + v} -262 C ${72 + v} -266 80 -286 70 -304 C 56 -328 78 -346 66 -370 C 52 -394 68 -410 58 -436 C 52 -456 60 -478 42 -498 C 28 -512 8 -512 0 -524 Z`;

// Mechones que siguen la caída del pelo, a cada lado de la raya
const MECHONES = Array.from({ length: 11 }, (_, i) => {
  const f = i / 10;
  return {
    d: `M ${3 + f * 8} ${-534 + f * -4} C ${34 + f * 14} ${-540 + f * 6} ${50 + f * 26} ${-508 + f * 4} ${52 + f * 26} ${-482} C ${54 + f * 22} -462 ${58 + f * 24} -456 ${60 + f * 26} -438 C ${66 + f * 28} -416 ${54 + f * 26} -402 ${64 + f * 26} -378 C ${76 + f * 28} -350 ${62 + f * 26} -336 ${72 + f * 28} -308 C ${80 + f * 28} -290 ${76 + f * 26} -278 ${76 + f * 18} -264`,
    claro: i % 3 === 1,
  };
});
const PELOS_BARBA = Array.from({ length: 17 }, (_, i) => {
  const a = -1 + (i / 16) * 2;
  const x = a * 44;
  const y0 = -396 + Math.abs(a) * -22;
  return `M ${x} ${y0} Q ${x * 0.94 + a * 5} ${y0 + 18} ${x * 0.66} ${-352 - Math.abs(a) * 26}`;
});

const Ojo: React.FC<{ mira: number; abierto: number; baja: number }> = ({ mira, abierto, baja }) => {
  const h = (7.6 - 2.2 * baja) * abierto;
  const y = 0.4 + 3 * baja;
  return (
    <g>
      <ellipse cx={0} cy={2} rx={23} ry={15} fill="#a96f4c" opacity={0.28} />
      {abierto > 0.25 ? (
        <>
          <clipPath id={`ojo${mira}_${Math.round(h * 10)}`}>
            <path d={`M -17 1 Q -5 ${-h - 3} 6 ${-h} Q 14 ${-h + 3} 18 2 Q 6 ${h} -4 ${h - 0.5} Q -12 ${h - 2} -17 1 Z`} />
          </clipPath>
          <g clipPath={`url(#ojo${mira}_${Math.round(h * 10)})`}>
            <rect x={-20} y={-16} width={42} height={32} fill="#fbf4ea" />
            <circle cx={mira * 5} cy={y - 0.7} r={8.6} fill="#3b2112" />
            <circle cx={mira * 5} cy={y} r={7.4} fill="url(#irisJ)" />
            <circle cx={mira * 5} cy={y - 0.7} r={3.6} fill="#140a06" />
            <circle cx={mira * 5 + 3} cy={y - 3.4} r={2.3} fill="#fff" />
            <circle cx={mira * 5 - 3} cy={y + 3} r={1.2} fill="#fff" opacity={0.7} />
            <rect x={-20} y={-16} width={42} height={10} fill="#4a2a1a" opacity={0.28} />
          </g>
          <path d={`M -18 1.5 Q -5 ${-h - 4} 6 ${-h - 0.8} Q 14 ${-h + 2} 20 3`} stroke={LINEA} strokeWidth={3.4} fill="none" strokeLinecap="round" />
          <path d={`M -11 ${h - 2.5} Q 4 ${h + 2.5} 17 3`} stroke="#8a5639" strokeWidth={1.4} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <path d="M -17 1 Q 1 9 19 2" stroke={LINEA} strokeWidth={3.2} fill="none" strokeLinecap="round" />
      )}
      <path d={`M -15 ${-h - 1.5} Q 2 ${-h - 8.5} 18 ${-h + 2.5}`} stroke="#9c6243" strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d="M -11 12 Q 3 17 15 10" stroke="#b27853" strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d="M -20 -19 C -10 -27 8 -27 25 -13 C 10 -19 -8 -20 -20 -14 Z" fill="#3a2114" />
    </g>
  );
};

const Mano = () => (
  <g stroke={LINEA} strokeWidth={2.6} strokeLinejoin="round">
    <path d="M -13 -14 C -17 0 -18 10 -14 20 C -13 32 -11 40 -8 40 C -5 40 -5 34 -4 28 C -3 38 -1 44 2 44 C 5 44 5 36 5 28 C 7 36 9 39 11 38 C 14 37 13 26 14 18 C 18 22 22 24 24 21 C 26 17 20 8 16 0 L 13 -14 Z" fill="url(#manoJ)" />
    <ellipse cx={1} cy={8} rx={3.4} ry={4.6} fill="#8d3b2f" stroke="none" opacity={0.85} />
    <path d="M -4 27 L -4 16 M 5 27 L 4 15" fill="none" strokeWidth={1.8} stroke="#a5694a" />
  </g>
);

const Brazo: React.FC<{ s: number; giro: number }> = ({ s, giro }) => (
  <g transform={`translate(${72 * s}, -352) rotate(${-giro * s}) ${lado(s)}`}>
    <g transform="translate(0, 166)"><Mano /></g>
    <path d="M -26 -4 C -30 60 -40 110 -38 154 Q 0 172 38 150 C 36 104 28 50 24 -2 Z" fill="url(#tunicaJ)" stroke={LINEA} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M -36 152 Q 0 168 36 149 Q 2 156 -36 152 Z" fill="#a89a84" />
    <path d="M -14 20 C -16 70 -22 110 -20 148 M 4 30 C 8 80 8 116 6 152 M 18 40 C 22 80 24 110 24 144" stroke="#c9bca6" strokeWidth={3.4} fill="none" strokeLinecap="round" />
  </g>
);

export const JesusDetalle: React.FC<{ habla?: number[][]; mira?: number; baja?: number; brazos?: [number, number]; lagrima?: number }> = ({ habla = [], mira = 0, baja = 0, brazos = [58, 58], lagrima = 0 }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const ancho = 600 * TAMANO;
  const hablando = habla.some(([a, b]) => t >= a && t <= b - 0.08);
  const boca = hablando ? 1.5 + 6.5 * Math.abs(Math.sin(t * 11) * Math.sin(t * 4.3 + 1)) : 0;
  const c = t % 2.9;
  const abierto = c > 2.72 ? Math.abs(c - 2.81) / 0.09 : 1;
  const cabeza = Math.sin(t * 1.1) * 1.4 + mira * 3;
  const vaiven = Math.sin(t * 1.6) * 2.5;

  return (
    <div style={{ position: "absolute", left: JESUS_X - ancho / 2, top: SUELO - 640 * ESCALA * TAMANO, width: ancho }}>
      <svg viewBox="-260 -640 520 680" width={ancho} height={680 * ESCALA * TAMANO} style={{ overflow: "visible" }}>
        <defs>
          <filter id="difuJ" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
          <clipPath id="caraJD"><path d="M -58 -476 C -62 -432 -54 -396 -28 -374 C -12 -362 12 -362 28 -374 C 54 -396 62 -432 58 -476 C 56 -534 -56 -534 -58 -476 Z" /></clipPath>
          <clipPath id="melenaJ"><path d={melena(0)} /></clipPath>
          <radialGradient id="auraJD">
            <stop offset="0" stopColor="#fff3cf" stopOpacity="0.95" />
            <stop offset="0.4" stopColor="#ffd98a" stopOpacity="0.4" />
            <stop offset="1" stopColor="#f6c66b" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pielJ" cx="0.42" cy="0.36" r="0.75">
            <stop offset="0" stopColor="#efbf98" />
            <stop offset="0.55" stopColor="#d9a077" />
            <stop offset="1" stopColor="#a86d49" />
          </radialGradient>
          <linearGradient id="manoJ" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e6b48c" />
            <stop offset="1" stopColor="#b97e58" />
          </linearGradient>
          <radialGradient id="irisJ">
            <stop offset="0.3" stopColor="#5a3218" />
            <stop offset="1" stopColor="#a8693a" />
          </radialGradient>
          <linearGradient id="peloJ" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7a4a2c" />
            <stop offset="0.45" stopColor="#54301c" />
            <stop offset="1" stopColor="#3a2013" />
          </linearGradient>
          <linearGradient id="tunicaJ" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0" stopColor="#cfc3ae" />
            <stop offset="0.4" stopColor="#f6f0e2" />
            <stop offset="1" stopColor="#ddd2bf" />
          </linearGradient>
          <linearGradient id="mantoJ" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#c0553f" />
            <stop offset="1" stopColor="#7d2d27" />
          </linearGradient>
        </defs>

        <circle cx={0} cy={-440} r={330} fill="url(#auraJD)" />

        {/* aureola */}
        <g opacity={0.92}>
          <circle cx={0} cy={-466} r={122} fill="#ffe9a8" opacity={0.34} />
          <circle cx={0} cy={-466} r={122} fill="none" stroke="#ffd76e" strokeWidth={7} />
          <circle cx={0} cy={-466} r={111} fill="none" stroke="#fff3cf" strokeWidth={2.4} opacity={0.8} />
          {Array.from({ length: 24 }, (_, i) => (
            <line key={i} x1={0} y1={-132} x2={0} y2={i % 2 ? -146 : -158} transform={`translate(0, -466) rotate(${i * 15 + t * 3})`} stroke="#ffd76e" strokeWidth={3.6} strokeLinecap="round" opacity={0.75} />
          ))}
        </g>

        {/* pelo de atrás */}
        <path
          d={`M -66 -470 C -94 -420 -78 -396 -98 -352 C -112 -320 -96 -300 -100 ${-268 + vaiven} C -50 -290 50 -290 100 ${-268 - vaiven} C 96 -300 112 -320 98 -352 C 78 -396 94 -420 66 -470 Z`}
          fill="#34200f"
          stroke={LINEA}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />

        <Brazo s={-1} giro={brazos[0] + vaiven} />
        <Brazo s={1} giro={brazos[1] - vaiven} />

        {/* túnica con pliegues */}
        <path d="M -48 -376 C -84 -366 -98 -340 -98 -300 L -124 -10 Q 0 10 124 -10 L 98 -300 C 98 -340 84 -366 48 -376 Z" fill="url(#tunicaJ)" stroke={LINEA} strokeWidth={3.6} />
        <path d="M -52 -330 C -44 -290 -54 -250 -44 -222 M 12 -320 C 18 -290 8 -256 14 -222 M 58 -326 C 54 -290 62 -256 54 -222 M -70 -190 C -74 -120 -88 -60 -86 -14 M -28 -190 C -26 -120 -36 -60 -32 -10 M 18 -190 C 24 -130 18 -60 26 -8 M 64 -190 C 72 -120 74 -60 84 -14" stroke="#c4b69f" strokeWidth={4} fill="none" strokeLinecap="round" />
        {/* escote y cuello */}
        <path d="M -30 -392 L -30 -372 Q 0 -318 30 -372 L 30 -392 Z" fill="#c78c65" stroke={LINEA} strokeWidth={2.6} />
        <path d="M -30 -386 Q 0 -340 30 -386 L 30 -366 Q 0 -338 -30 -366 Z" fill="#8a5337" opacity={0.55} />
        <path d="M -40 -379 Q -4 -300 2 -300 Q 8 -300 40 -379" fill="none" stroke="#b9a988" strokeWidth={8} strokeLinejoin="round" />
        {/* manto cruzado */}
        <path d="M 46 -378 C 88 -366 102 -338 102 -300 L 108 -226 C 60 -214 -20 -214 -100 -190 L -104 -236 C -30 -262 26 -300 46 -378 Z" fill="url(#mantoJ)" stroke={LINEA} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M 64 -362 C 58 -300 0 -250 -84 -222 M 82 -348 C 80 -290 20 -244 -60 -214 M 96 -320 C 92 -276 50 -244 -10 -222" stroke="#5f1f1c" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.75} />
        <path d="M 56 -368 C 46 -308 -10 -260 -92 -234" stroke="#e08a6c" strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.8} />

        <g transform={`rotate(${cabeza}, 0, -380)`}>
          {/* cara */}
          <path d="M -58 -476 C -62 -432 -54 -396 -28 -374 C -12 -362 12 -362 28 -374 C 54 -396 62 -432 58 -476 C 56 -534 -56 -534 -58 -476 Z" fill="url(#pielJ)" stroke={LINEA} strokeWidth={3.4} />
          {/* volumen: sienes, pómulos y costado */}
          <g clipPath="url(#caraJD)"><g filter="url(#difuJ)">
          <path d="M 58 -480 C 62 -434 54 -398 30 -376 C 44 -404 46 -440 42 -480 Z" fill="#94593a" opacity={0.32} />
          <path d="M -57 -480 C -60 -440 -54 -410 -40 -390 C -48 -420 -48 -450 -46 -480 Z" fill="#94593a" opacity={0.22} />
          <ellipse cx={-33} cy={-432} rx={13} ry={7} fill="#dd7f64" opacity={0.35} />
          <ellipse cx={33} cy={-432} rx={13} ry={7} fill="#dd7f64" opacity={0.35} />
          <ellipse cx={-8} cy={-504} rx={26} ry={9} fill="#ffe2c0" opacity={0.4} />
          </g></g>

          {/* barba */}
          <path d="M -58 -450 C -57 -410 -50 -384 -32 -364 C -20 -346 -8 -338 0 -338 C 8 -338 20 -346 32 -364 C 50 -384 57 -410 58 -450 C 52 -432 46 -420 34 -416 C 20 -422 10 -424 0 -420 C -10 -424 -20 -422 -34 -416 C -46 -420 -52 -432 -58 -450 Z" fill="url(#peloJ)" stroke={LINEA} strokeWidth={2.8} strokeLinejoin="round" />
          {PELOS_BARBA.map((d, i) => (
            <path key={i} d={d} stroke={i % 3 ? "#2c180d" : "#96613a"} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.75} />
          ))}
          {/* boca */}
          <path d={`M -18 -403 C -12 ${-396 + boca} -7 ${-393 + boca * 1.4} 0 ${-393 + boca * 1.4} C 7 ${-393 + boca * 1.4} 12 ${-396 + boca} 18 -403 C 8 -400 -8 -400 -18 -403 Z`} fill="#c0705c" />
          {boca > 1 && <path d={`M -14 -401.5 C -10 ${-399 + boca} -6 ${-398 + boca * 1.2} 0 ${-398 + boca * 1.2} C 6 ${-398 + boca * 1.2} 10 ${-399 + boca} 14 -401.5 C 6 -400 -6 -400 -14 -401.5 Z`} fill="#4a1512" />}
          <path d="M -21 -406 Q -10 -399 0 -400.5 Q 10 -399 21 -406" stroke="#6e2f25" strokeWidth={2.4} fill="none" strokeLinecap="round" />
          {/* bigote */}
          <path d="M 0 -417 C -10 -424 -24 -416 -34 -400 C -24 -406 -12 -405 0 -408 C 12 -405 24 -406 34 -400 C 24 -416 10 -424 0 -417 Z" fill="#4a2a18" stroke={LINEA} strokeWidth={1.8} strokeLinejoin="round" />
          <path d="M -6 -416 Q -18 -412 -26 -404 M 6 -416 Q 18 -412 26 -404" stroke="#96613a" strokeWidth={1.6} fill="none" strokeLinecap="round" />

          {/* nariz */}
          <path d="M 5 -470 C 9 -452 12 -440 13 -432 C 8 -424 -2 -422 -9 -426 C -2 -432 2 -450 5 -470 Z" fill="#9c6041" opacity={0.35} />
          <path d="M -2 -468 L -1 -434" stroke="#ffe0bd" strokeWidth={4.4} strokeLinecap="round" opacity={0.5} />
          <path d="M -12 -432 Q -13 -425 -6 -425 Q 0 -421 6 -425 Q 13 -425 12 -432" stroke="#80472c" strokeWidth={2.6} fill="none" strokeLinecap="round" />

          {/* ojos (el derecho es el espejo del izquierdo) */}
          <g transform="translate(27, -462)"><Ojo mira={mira} abierto={abierto} baja={baja} /></g>
          <g transform="translate(-27, -462) scale(-1, 1)"><Ojo mira={-mira} abierto={abierto} baja={baja} /></g>

          {lagrima > 0 && (
            <g>
              <path d={`M -31 -450 L -33 ${-450 + 34 * Math.min(1, lagrima)}`} stroke="#d8f1ff" strokeWidth={3} strokeLinecap="round" opacity={0.75} />
              <path d="M 0 -9 Q 7 3 0 7 Q -7 3 0 -9" fill="#bfe8ff" stroke="#5aa6d6" strokeWidth={1.4} transform={`translate(-33, ${-448 + 36 * Math.min(1, lagrima)})`} />
            </g>
          )}
          {/* pelo de adelante, con raya al medio y mechones */}
          {[-1, 1].map((s) => (
            <g key={s} transform={lado(s)}>
              <path
                d={melena(s * vaiven)}
                fill="url(#peloJ)"
                stroke={LINEA}
                strokeWidth={3.2}
                strokeLinejoin="round"
              />
              <g clipPath="url(#melenaJ)">
                {MECHONES.map((m, i) => (
                  <path key={i} d={m.d} stroke={m.claro ? "#b27a4c" : "#2c180d"} strokeWidth={m.claro ? 2.6 : 1.8} fill="none" strokeLinecap="round" opacity={m.claro ? 0.7 : 0.5} />
                ))}
              </g>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};
