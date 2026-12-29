import { Composition } from "remotion";
import { Promo } from "./Promo";
import { DigitaiflowPromo } from "./Digitaiflow";
import { DURACION, Ensenanza } from "./ensenanzas/Ensenanza";
import { ansiedad } from "./ensenanzas/episodios";
import { Cansado } from "./cansado/Cansado";
import { TOTAL_SEGUNDOS } from "./cansado/duraciones";
import { CansadoFinal, Episodio } from "./cansado/final/Final";
import { PerfilFoto } from "./cansado/Perfil";
import episodiosJson from "./cansado/episodios/episodios.json";
import { duracionEpisodio, IdEpisodio } from "./cansado/tiempo";

const TOTAL = duracionEpisodio("cansancio");

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="ExodusPromo"
      component={Promo}
      durationInFrames={600}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="DigitaiflowPromo"
      component={DigitaiflowPromo}
      durationInFrames={600}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="EnsenanzaAnsiedad"
      component={Ensenanza}
      defaultProps={{ ep: ansiedad, audio: "soundtrack-ensenanza.wav" }}
      durationInFrames={DURACION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="CansadoDeCargarlo"
      component={Cansado}
      defaultProps={{ musica: true, personaje: false, voz: true }}
      durationInFrames={TOTAL_SEGUNDOS * 30}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="CansadoConPersonaje"
      component={Cansado}
      defaultProps={{ musica: true, personaje: true, voz: true }}
      durationInFrames={TOTAL_SEGUNDOS * 30}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="CansadoFinal"
      component={CansadoFinal}
      defaultProps={{ musica: true, voz: true, efectos: true }}
      durationInFrames={Math.round(TOTAL * 30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition id="PerfilFoto" component={PerfilFoto} defaultProps={{ escala: 2.1, cx: 800, cy: 1215 }} durationInFrames={Math.round(TOTAL * 30)} fps={30} width={1080} height={1080} />
    {/* Serie @entregaloajesus: un episodio por día (datos en src/cansado/episodios/episodios.json) */}
    {episodiosJson.episodios.map((ep, n) => (
      <Composition
        key={ep.id}
        id={`Ep${n + 1}-${ep.id}`}
        component={Episodio}
        defaultProps={{ id: ep.id as IdEpisodio, musica: true, voz: true, efectos: true }}
        durationInFrames={Math.round(duracionEpisodio(ep.id as IdEpisodio) * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
    ))}
  </>
);
