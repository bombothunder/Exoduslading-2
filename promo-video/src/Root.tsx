import { Composition } from "remotion";
import { Promo } from "./Promo";
import { DigitaiflowPromo } from "./Digitaiflow";
import { DURACION, Ensenanza } from "./ensenanzas/Ensenanza";
import { ansiedad } from "./ensenanzas/episodios";
import { Cansado } from "./cansado/Cansado";
import { TOTAL_SEGUNDOS } from "./cansado/duraciones";
import { CansadoFinal, Episodio } from "./cansado/final/Final";
import { Rapido, duracionRapido } from "./cansado/final/Rapido";
import { Clip } from "./cansado/final/Clip";
import { DibujoAnsiedad } from "./cansado/dibujos/Ansiedad";
import { EscenaCansancio } from "./cansado/dibujos/Cansancio";
import { EscenaMiedo } from "./cansado/dibujos/Miedo";
import { EscenaSoledad } from "./cansado/dibujos/Soledad";
import { EscenaCulpa } from "./cansado/dibujos/Culpa";
import { EscenaDinero } from "./cansado/dibujos/Dinero";
import { EscenaTristeza } from "./cansado/dibujos/Tristeza";
import { EscenaNuevo } from "./cansado/dibujos/Nuevo";
import { PerfilFoto } from "./cansado/Perfil";
import episodiosJson from "./cansado/episodios/episodios.json";
import { duracionEpisodio, IdEpisodio } from "./cansado/tiempo";

const dibujo = (id: string, escena: React.FC): React.FC => () => <Clip id={id as IdEpisodio} escena={escena} />;
const DIBUJOS: Record<string, React.FC> = {
  cansancio: dibujo("cansancio-rapido", EscenaCansancio),
  miedo: dibujo("miedo-rapido", EscenaMiedo),
  ansiedad: DibujoAnsiedad,
  soledad: dibujo("soledad-rapido", EscenaSoledad),
  culpa: dibujo("culpa-rapido", EscenaCulpa),
  dinero: dibujo("dinero-rapido", EscenaDinero),
  tristeza: dibujo("tristeza-rapido", EscenaTristeza),
  nuevo: dibujo("nuevo-rapido", EscenaNuevo),
};

// Episodios con versión larga y corta; "nuevo" solo tiene la rápida dibujada
const COMPLETOS = episodiosJson.episodios.filter((ep) => !("soloRapido" in ep));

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
    {COMPLETOS.flatMap((ep, n) =>
      [ep.id, `${ep.id}-30`].map((id) => (
        <Composition
          key={id}
          id={`Ep${n + 1}-${id.replace(/-30$/, "-30s")}`}
          component={Episodio}
          defaultProps={{ id: id as IdEpisodio, musica: true, voz: true, efectos: true }}
          durationInFrames={Math.round(duracionEpisodio(id as IdEpisodio) * 30)}
          fps={30}
          width={1080}
          height={1920}
        />
      )),
    )}
    {/* Rápidos dibujados con código, cada uno con su propia escena */}
    {episodiosJson.episodios.map((ep, n) => (
      <Composition
        key={`${ep.id}-dibujo`}
        id={`D${n + 1}-${ep.id}`}
        component={DIBUJOS[ep.id]}
        durationInFrames={Math.round(duracionRapido(`${ep.id}-rapido` as IdEpisodio) * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
    ))}
    {/* Rápidos con clip propio: una historia distinta por tema */}
    {COMPLETOS.map((ep, n) => (
      <Composition
        key={`${ep.id}-clip`}
        id={`C${n + 1}-${ep.id}`}
        component={Clip}
        defaultProps={{ id: `${ep.id}-rapido` as IdEpisodio }}
        durationInFrames={Math.round(duracionRapido(`${ep.id}-rapido` as IdEpisodio) * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
    ))}
    {/* Formato rápido (~11 s): Jesús habla desde el primer cuadro */}
    {COMPLETOS.map((ep, n) => (
      <Composition
        key={`${ep.id}-rapido`}
        id={`R${n + 1}-${ep.id}`}
        component={Rapido}
        defaultProps={{ id: `${ep.id}-rapido` as IdEpisodio }}
        durationInFrames={Math.round(duracionRapido(`${ep.id}-rapido` as IdEpisodio) * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
    ))}
  </>
);
