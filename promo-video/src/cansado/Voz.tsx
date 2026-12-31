import React from "react";
import { Audio, Sequence, staticFile, useVideoConfig } from "remotion";

// Una frase de la narración. `desde` está en segundos, relativo al inicio de la escena.
// Las tomas están en public/voz/ (ElevenLabs, Multilingual v2, voz "Brian").
export const Voz: React.FC<{ archivo: string; desde: number }> = ({ archivo, desde }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(desde * fps)} layout="none">
      <Audio src={staticFile(`voz/${archivo}`)} />
    </Sequence>
  );
};
