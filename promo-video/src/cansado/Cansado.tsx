import React from "react";
import { AbsoluteFill, Audio, Series, staticFile, useVideoConfig } from "remotion";
import { DURACIONES } from "./duraciones";
import { Fondo } from "./Fondo";
import { Arreglalo } from "./escenas/Arreglalo";
import { Cierre } from "./escenas/Cierre";
import { ComoEstas } from "./escenas/ComoEstas";
import { Descanso } from "./escenas/Descanso";
import { Entrega } from "./escenas/Entrega";
import { Gancho } from "./escenas/Gancho";
import { Versiculo } from "./escenas/Versiculo";

export type CansadoProps = { musica: boolean };

export const Cansado: React.FC<CansadoProps> = ({ musica }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Fondo />
      <Series>
        <Series.Sequence durationInFrames={DURACIONES.gancho * fps}>
          <Gancho />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DURACIONES.versiculo * fps}>
          <Versiculo />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DURACIONES.arreglalo * fps}>
          <Arreglalo />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DURACIONES.comoEstas * fps}>
          <ComoEstas />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DURACIONES.descanso * fps}>
          <Descanso />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DURACIONES.entrega * fps}>
          <Entrega />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DURACIONES.cierre * fps}>
          <Cierre />
        </Series.Sequence>
      </Series>
      {musica && <Audio src={staticFile("musica-cansado.wav")} />}
    </AbsoluteFill>
  );
};
