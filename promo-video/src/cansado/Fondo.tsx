import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { inicio, TOTAL_SEGUNDOS } from "./duraciones";
import { COLORES } from "./estilo";

// Degradado de azul noche a dorado, con una luz que crece hacia el final
// y se vuelve más brillante en la escena de la entrega.
export const Fondo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrega = inicio("entrega") * fps;
  const luz = interpolate(
    frame,
    [0, entrega, entrega + 4 * fps, TOTAL_SEGUNDOS * fps],
    [0.12, 0.42, 1, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <AbsoluteFill style={{ background: COLORES.noche, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${COLORES.noche} 0%, ${COLORES.azul} 45%, #4a3a52 75%, #b07a3c 100%)`,
        }}
      />
      {/* la luz: crece desde abajo y sube */}
      <AbsoluteFill
        style={{
          opacity: luz,
          background: `radial-gradient(ellipse 85% 55% at 50% 100%, rgba(255,214,140,0.95) 0%, rgba(246,198,107,0.55) 30%, rgba(255,178,77,0.15) 60%, transparent 80%)`,
          scale: interpolate(luz, [0, 1], [0.8, 1.35]),
          transformOrigin: "50% 100%",
        }}
      />
      <AbsoluteFill
        style={{
          opacity: interpolate(luz, [0.4, 1], [0, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          background: "radial-gradient(circle at 50% 50%, rgba(255,240,210,0.6) 0%, transparent 60%)",
        }}
      />
      {/* partículas de luz que suben despacio */}
      {Array.from({ length: 36 }, (_, i) => {
        const size = 3 + random(`t${i}`) * 6;
        const velocidad = 0.3 + random(`v${i}`) * 0.7;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: random(`x${i}`) * 1080 + Math.sin(frame / 50 + i) * 18,
              top: 1920 - ((random(`y${i}`) * 1920 + frame * velocidad) % 2000),
              width: size,
              height: size,
              borderRadius: "50%",
              background: COLORES.dorado,
              opacity: (0.15 + random(`o${i}`) * 0.4) * (0.4 + luz * 0.6),
              boxShadow: `0 0 ${size * 3}px ${COLORES.dorado}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
