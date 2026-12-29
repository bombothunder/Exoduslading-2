import { AbsoluteFill } from "remotion";
import { Escenarios } from "./escenarios/Escenarios";
import { Jesus } from "./Jesus";
import { usarEpisodio } from "./tiempo";

// Foto de perfil cuadrada: Jesús con los brazos abiertos bajo la estrella, sin el hombre ni textos.
// Reutiliza la escena del lago: se exporta con --frame en un momento tranquilo (después de E.camina).
export const PerfilFoto: React.FC<{ escala: number; cx: number; cy: number }> = ({ escala, cx, cy }) => {
  usarEpisodio("cansancio");
  return (
  <AbsoluteFill style={{ background: "#0a1030", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: 1080,
          height: 1920,
          left: 0,
          top: 0,
          transformOrigin: "0 0",
          transform: `translate(${540 - cx * escala}px, ${540 - cy * escala}px) scale(${escala})`,
        }}
      >
        <Escenarios />
        <Jesus />
      </div>
    {/* viñeta suave para que el centro resalte en el círculo */}
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 48%, transparent 55%, rgba(5,8,30,0.55) 100%)" }} />
  </AbsoluteFill>
);
};
