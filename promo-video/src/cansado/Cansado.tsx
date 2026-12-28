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
import { Hombre } from "./Hombre";
import { Jesus } from "./Jesus";
import { Escenarios } from "./escenarios/Escenarios";
import { Voz } from "./Voz";
import { Arreglalo } from "./escenas/Arreglalo";
import { Cierre } from "./escenas/Cierre";
import { ComoEstas } from "./escenas/ComoEstas";
import { Descanso } from "./escenas/Descanso";
import { Entrega } from "./escenas/Entrega";
import { Gancho } from "./escenas/Gancho";
import { Versiculo } from "./escenas/Versiculo";

// escenarios: personajes con sombreado suave (el hombre y Jesús) sobre ciudad, lago y cuarto
export type CansadoProps = { musica: boolean; personaje: boolean; voz: boolean; escenarios?: boolean };

// Volumen de la música cuando hay narración, para que la voz se entienda
const MUSICA_BAJO_VOZ = 0.35;

export const Cansado: React.FC<CansadoProps> = ({ musica, personaje, voz, escenarios = false }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      {escenarios ? <Escenarios /> : <Fondo />}
      {escenarios && (
        <>
          <Jesus />
          <Hombre />
        </>
      )}
      {personaje && !escenarios && (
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
      <Diseno.Provider value={personaje || escenarios ? "arriba" : "centro"}>
        <Series>
          <Series.Sequence durationInFrames={DURACIONES.gancho * fps}>
            <Gancho />
            {voz && <Voz archivo="1-gancho.mp3" desde={0.4} />}
          </Series.Sequence>
          <Series.Sequence durationInFrames={DURACIONES.versiculo * fps}>
            <Versiculo />
            {voz && <Voz archivo="2-versiculo.mp3" desde={0.4} />}
          </Series.Sequence>
          <Series.Sequence durationInFrames={DURACIONES.arreglalo * fps}>
            <Arreglalo />
            {voz && <Voz archivo="3-arreglalo.mp3" desde={0.4} />}
          </Series.Sequence>
          <Series.Sequence durationInFrames={DURACIONES.comoEstas * fps}>
            <ComoEstas />
            {voz && <Voz archivo="4-comoEstas.mp3" desde={0.4} />}
          </Series.Sequence>
          <Series.Sequence durationInFrames={DURACIONES.descanso * fps}>
            <Descanso />
            {voz && <Voz archivo="5-descanso.mp3" desde={0.4} />}
          </Series.Sequence>
          <Series.Sequence durationInFrames={DURACIONES.entrega * fps}>
            <Entrega />
            {voz && <Voz archivo="6-entrega.mp3" desde={0.8} />}
          </Series.Sequence>
          <Series.Sequence durationInFrames={DURACIONES.cierre * fps}>
            <Cierre />
            {voz && <Voz archivo="7-cierre.mp3" desde={0.3} />}
          </Series.Sequence>
        </Series>
      </Diseno.Provider>
      {musica && (
        <Audio src={staticFile("musica-cansado.wav")} volume={voz ? MUSICA_BAJO_VOZ : 1} />
      )}
    </AbsoluteFill>
  );
};
