import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { E, ESCALA, JESUS_X, k, SUELO } from "./tiempo";

// Jesús en la orilla del lago, bajo la estrella. Aparece con el destello de "ven así como estás"
// y abre los brazos para recibir al hombre.

const LINEA = "#2a1d17";
const PIEL = "#dca57f";
const PIEL_SOMBRA = "#c08763";
const PELO = "#4a2c1c";
const TUNICA = "#f5f0e6";
const TUNICA_SOMBRA = "#d9cfbf";
const FAJA = "#d9a441";
const TAMANO = 0.85;

// habla: tramos [desde, hasta] en los que mueve la boca · deFrente: mira a cámara (opcionales)
export const Jesus: React.FC<{ habla?: number[][]; deFrente?: boolean }> = ({ habla, deFrente }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const opacidad = k(t, [
    [E.lago, 0],
    [E.lago + 0.5, 1],
    [E.cuarto - 0.5, 1],
    [E.cuarto, 0],
  ]);
  if (opacidad <= 0) return null;

  const abrir = k(t, [
    [E.lago + 0.3, 0],
    [E.lago + 1.5, 1],
  ]);
  const brazo = 58 * abrir + Math.sin(t * 1.8) * 4 * abrir;
  const respiro = 1 + Math.sin(t * 2) * 0.008;
  const ancho = 600 * TAMANO;
  const hablando = habla?.some(([a, b]) => t >= a && t <= b - 0.08) ?? false;
  const boca = hablando ? 3 + 9 * Math.abs(Math.sin(t * 11) * Math.sin(t * 4.3 + 1)) : 0;
  const ojo = habla && t % 2.7 > 2.58 ? 0.12 : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: JESUS_X - ancho / 2,
        top: SUELO - 640 * ESCALA * TAMANO,
        width: ancho,
        opacity: opacidad,
      }}
    >
      <svg viewBox="-260 -640 520 680" width={ancho} height={680 * ESCALA * TAMANO} style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="auraJesus">
            <stop offset="0" stopColor="#fff6dc" stopOpacity="0.7" />
            <stop offset="0.5" stopColor="#f6c66b" stopOpacity="0.22" />
            <stop offset="1" stopColor="#f6c66b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tunica" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={TUNICA_SOMBRA} />
            <stop offset="0.35" stopColor={TUNICA} />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id="caraJ" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={PIEL} />
            <stop offset="0.7" stopColor={PIEL} />
            <stop offset="1" stopColor={PIEL_SOMBRA} />
          </linearGradient>
        </defs>

        <circle cx={0} cy={-360} r={330} fill="url(#auraJesus)" />
        <ellipse cx={0} cy={4} rx={120} ry={14} fill="rgba(0,0,0,0.3)" />

        <g transform={`scale(1, ${respiro})`}>
          {/* pies con sandalias */}
          {[-40, 40].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={-6} rx={26} ry={12} fill={PIEL} stroke={LINEA} strokeWidth={3} />
              <line x1={x - 18} y1={-10} x2={x + 18} y2={-10} stroke="#7a4e2e" strokeWidth={5} />
            </g>
          ))}

          {/* pelo de atrás, cae sobre los hombros */}
          <path
            d="M -72 -452 C -82 -548 82 -548 72 -452 C 78 -404 82 -356 94 -324 L -94 -324 C -82 -356 -78 -404 -72 -452 Z"
            fill={PELO}
            stroke={LINEA}
            strokeWidth={4}
          />

          {/* túnica */}
          <path
            d="M -64 -374 C -92 -362 -102 -332 -104 -300 L -126 -14 Q 0 6 126 -14 L 104 -300 C 102 -332 92 -362 64 -374 Z"
            fill="url(#tunica)"
            stroke={LINEA}
            strokeWidth={4}
          />
          <path d="M -40 -120 L -46 -20 M 30 -110 L 36 -20" stroke={TUNICA_SOMBRA} strokeWidth={6} strokeLinecap="round" />
          <path d="M -28 -374 Q 0 -338 28 -374" fill="none" stroke={LINEA} strokeWidth={3} />
          <rect x={-100} y={-228} width={200} height={26} rx={10} fill={FAJA} stroke={LINEA} strokeWidth={3} />
          <path d="M 30 -204 L 26 -140 M 44 -204 L 46 -146" stroke={FAJA} strokeWidth={8} strokeLinecap="round" />

          {/* brazos con mangas anchas */}
          {[
            { x: -80, giro: brazo },
            { x: 80, giro: -brazo },
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.x}, -350) rotate(${b.giro})`}>
              <path d="M -22 0 L 22 0 L 34 150 Q 0 162 -34 150 Z" fill="url(#tunica)" stroke={LINEA} strokeWidth={4} strokeLinejoin="round" />
              <ellipse cx={0} cy={170} rx={17} ry={20} fill={PIEL} stroke={LINEA} strokeWidth={3} />
            </g>
          ))}

          {/* cuello y cara */}
          <rect x={-16} y={-392} width={32} height={26} fill={PIEL_SOMBRA} />
          <ellipse cx={0} cy={-452} rx={64} ry={74} fill="url(#caraJ)" stroke={LINEA} strokeWidth={4} />
          {/* pelo de adelante, con raya al medio */}
          <path
            d="M -66 -462 C -62 -526 -12 -534 0 -510 C 12 -534 62 -526 66 -462 C 54 -500 22 -508 0 -496 C -22 -508 -54 -500 -66 -462 Z"
            fill={PELO}
            stroke={LINEA}
            strokeWidth={4}
          />
          <path d="M -66 -462 C -70 -430 -66 -400 -60 -384" stroke={PELO} strokeWidth={12} fill="none" strokeLinecap="round" />
          <path d="M 66 -462 C 70 -430 66 -400 60 -384" stroke={PELO} strokeWidth={12} fill="none" strokeLinecap="round" />
          {/* barba */}
          <path
            d="M -58 -446 C -60 -386 -30 -356 0 -352 C 30 -356 60 -386 58 -446 C 48 -420 30 -414 0 -416 C -30 -414 -48 -420 -58 -446 Z"
            fill={PELO}
            stroke={LINEA}
            strokeWidth={4}
          />
          {boca > 0 ? (
            <ellipse cx={0} cy={-400} rx={14} ry={boca} fill="#6b231f" stroke="#8a3a34" strokeWidth={3} />
          ) : (
            <path d="M -18 -404 Q 0 -390 18 -404" stroke="#8a3a34" strokeWidth={5} fill="none" strokeLinecap="round" />
          )}
          <path d="M -24 -418 C -12 -426 -2 -422 0 -418 C 2 -422 12 -426 24 -418 C 12 -412 2 -414 0 -416 C -2 -414 -12 -412 -24 -418 Z" fill="#3a2214" />
          {/* nariz, mejillas, cejas y ojos que miran al hombre */}
          <path d="M -2 -454 Q -10 -436 2 -432" stroke={PIEL_SOMBRA} strokeWidth={4} fill="none" strokeLinecap="round" />
          <ellipse cx={-34} cy={-432} rx={11} ry={6} fill="#e8836f" opacity={0.4} />
          <ellipse cx={34} cy={-432} rx={11} ry={6} fill="#e8836f" opacity={0.4} />
          <path d="M -40 -482 Q -26 -490 -12 -484" stroke={PELO} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M 12 -484 Q 26 -490 40 -482" stroke={PELO} strokeWidth={6} fill="none" strokeLinecap="round" />
          {[-26, 26].map((cx) => (
            <g key={cx} transform={ojo < 1 ? `translate(0, ${-462 * (1 - ojo)}) scale(1, ${ojo})` : undefined}>
              <ellipse cx={cx} cy={deFrente ? -460 : -462} rx={9} ry={deFrente ? 8.5 : 11} fill="#fff" stroke={LINEA} strokeWidth={2.5} />
              <circle cx={deFrente ? cx : cx - 3} cy={-461} r={deFrente ? 6.5 : 5.5} fill="#2a1a12" />
              <circle cx={deFrente ? cx + 2 : cx - 1} cy={-464} r={1.8} fill="#fff" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};
