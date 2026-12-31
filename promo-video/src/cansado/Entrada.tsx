import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const SUAVE = Easing.bezier(0.16, 1, 0.3, 1);

// Entrada lenta: fade + leve subida. `desde` está en segundos, relativo a la escena.
export const Entrada: React.FC<{
  desde?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ desde = 0, children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        ...style,
        opacity: interpolate(frame, [desde * fps, (desde + 1.4) * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: SUAVE,
        }),
        translate: interpolate(frame, [desde * fps, (desde + 1.6) * fps], ["0px 40px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: SUAVE,
        }),
      }}
    >
      {children}
    </div>
  );
};

// "centro": el texto ocupa toda la pantalla. "arriba": deja la mitad de abajo libre para el personaje.
export const Diseno = React.createContext<"centro" | "arriba">("centro");

// Contenedor de escena: ubica el contenido dentro del área segura y lo desvanece al final.
export const Escena: React.FC<{ duracion: number; children: React.ReactNode }> = ({ duracion, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const diseno = React.useContext(Diseno);
  return (
    <div
      style={{
        position: "absolute",
        ...(diseno === "arriba" ? { left: 0, right: 0, top: 0, height: 960 } : { inset: 0 }),
        padding: diseno === "arriba" ? "190px 80px 40px" : "160px 90px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: diseno === "arriba" ? 32 : 48,
        opacity: interpolate(frame, [(duracion - 0.8) * fps, duracion * fps], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      {children}
    </div>
  );
};
