import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { CRUCE_CUARTO, CRUCE_LAGO, E, k } from "../tiempo";
import { Ciudad } from "./Ciudad";
import { Cuarto } from "./Cuarto";
import { Lago } from "./Lago";

// Escenarios del video y sus cambios:
// ciudad (gancho → arréglalo), lago (ven así como estás → amén), cuarto (llamado final).
export const Escenarios: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ciudad = k(t, [
    [E.lago - CRUCE_LAGO, 1],
    [E.lago, 0],
  ]);
  const cuarto = k(t, [
    [E.cuarto - CRUCE_CUARTO, 0],
    [E.cuarto + CRUCE_CUARTO, 1],
  ]);

  return (
    <AbsoluteFill style={{ background: "#0a1030" }}>
      {/* el lago queda debajo; la ciudad y el cuarto se funden encima */}
      {ciudad < 1 && cuarto < 1 && <Lago />}
      {ciudad > 0 && (
        <AbsoluteFill style={{ opacity: ciudad }}>
          <Ciudad />
        </AbsoluteFill>
      )}
      {cuarto > 0 && (
        <AbsoluteFill style={{ opacity: cuarto }}>
          <Cuarto />
        </AbsoluteFill>
      )}
      {/* sombra arriba para que el texto se lea bien */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(5,8,28,0.55) 0%, rgba(5,8,28,0.25) 40%, rgba(5,8,28,0) 55%)",
        }}
      />
    </AbsoluteFill>
  );
};
