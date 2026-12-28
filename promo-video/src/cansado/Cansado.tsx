import React from "react";
import {
  AbsoluteFill,
  Audio,
  Series,
  staticFile,
  useVideoConfig,
} from "remotion";
import { DURACIONES } from "./duraciones";
import { Diseno } from "./Entrada";
import { Fondo } from "./Fondo";
import { Personaje } from "./Personaje";
import { Arreglalo } from "./escenas/Arreglalo";
import { Cierre } from "./escenas/Cierre";
import { ComoEstas } from "./escenas/ComoEstas";
import { Descanso } from "./escenas/Descanso";
import { Entrega } from "./escenas/Entrega";
import { Gancho } from "./escenas/Gancho";
import { Versiculo } from "./escenas/Versiculo";

export type CansadoProps = { musica: boolean; personaje: boolean };

export const Cansado: React.FC<CansadoProps> = ({ musica, personaje }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Fondo />
      {personaje && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 920,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Personaje />
        </div>
      )}
      <Diseno.Provider value={personaje ? "arriba" : "centro"}>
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
      </Diseno.Provider>
      {musica && <Audio src={staticFile("musica-cansado.wav")} />}
    </AbsoluteFill>
  );
};
