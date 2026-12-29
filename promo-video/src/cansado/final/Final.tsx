import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Escenarios } from "../escenarios/Escenarios";
import { caraHombre, Hombre } from "../Hombre";
import { Jesus } from "../Jesus";
import { E, EP, IdEpisodio, k, suave, usarEpisodio } from "../tiempo";
import { Textos } from "./Textos";

// Versión final de "Cansado de cargarlo todo", pensada para retención:
// gancho en el primer cuadro, un cambio cada 2–5 s, promesa abierta ("al final la soltamos juntos")
// que se cierra con la oración, y llamado a comentar AMÉN.

// Cámara: zoom inicial, acercamiento brusco con "NO dijo", acercamiento a la cara con "repite conmigo"
const camara = (t: number) => {
  let escala = 1;
  let ox = 540;
  let oy = 1250;
  if (t < E.quedate) {
    escala = 1 + 0.7 * (1 - suave(k(t, [[0, 0], [0.6, 1]])));
    oy = 1300;
  } else if (t < E.noDijo) {
    escala = 1 + 0.08 * k(t, [[E.versiculo + 0.3, 0], [E.noDijo, 1]]);
    oy = 1200;
  } else if (t < E.lago) {
    escala = 1.2;
  } else if (t >= E.repite && t < E.vuelan) {
    const cara = caraHombre(t);
    ox = cara.x;
    oy = cara.y;
    escala =
      1 +
      0.4 * suave(k(t, [[E.repite, 0], [E.repite + 1.2, 1]])) -
      0.4 * suave(k(t, [[E.entregoFin - 0.6, 0], [E.vuelan, 1]]));
  } else if (t >= E.amen && t < E.cuarto) {
    const cara = caraHombre(t);
    ox = cara.x;
    oy = cara.y;
    escala = 1 + 0.08 * k(t, [[E.amen, 0], [E.cuarto, 1]]);
  }
  const sacudida =
    22 * k(t, [[E.noDijo, 1], [E.noDijo + 0.4, 0]]) +
    16 * k(t, [[E.sello, 1], [E.sello + 0.3, 0]]) +
    12 * k(t, [[0.32, 1], [0.6, 0]]);
  return {
    escala,
    ox,
    oy,
    dx: Math.sin(t * 93) * sacudida,
    dy: Math.cos(t * 71) * sacudida,
  };
};

type Props = { musica: boolean; voz: boolean; efectos: boolean };

// Un episodio de la serie @entregaloajesus. Mismo guion para todos; cambian los datos (episodios.json).
export const Episodio: React.FC<Props & { id: IdEpisodio }> = ({ id, ...resto }) => {
  usarEpisodio(id); // antes de dibujar a los hijos: todos leen E / EP / CARGAS de este episodio
  return <Escena {...resto} />;
};

// Corte final original de "Cansado de cargarlo todo" (episodio 1)
export const CansadoFinal: React.FC<Props> = (props) => <Episodio id="cansancio" {...props} />;

const Escena: React.FC<Props> = ({ musica, voz, efectos }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const c = camara(t);

  const negro = k(t, [
    [E.negro, 0],
    [E.negro + 0.05, 1],
    [E.lago - 0.05, 1],
    [E.lago, 0],
  ]);
  const destello =
    k(t, [[E.lago - 0.01, 0], [E.lago, 0.95], [E.lago + 0.45, 0]]) + 0.55 * k(t, [[E.suelta + 2.2, 0], [E.suelta + 2.4, 1], [E.suelta + 3, 0]]);

  return (
    <AbsoluteFill style={{ background: "#0a1030" }}>
      <AbsoluteFill
        style={{
          transformOrigin: `${c.ox}px ${c.oy}px`,
          scale: String(c.escala),
          translate: `${c.dx}px ${c.dy}px`,
        }}
      >
        <Escenarios />
        <Jesus />
        <Hombre />
      </AbsoluteFill>
      <AbsoluteFill style={{ translate: `${c.dx * 0.5}px ${c.dy * 0.5}px` }}>
        <Textos />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#fff6dc", opacity: destello }} />
      <AbsoluteFill style={{ background: "#000", opacity: negro }} />

      {voz &&
        EP.voz.map((v) => (
          <Sequence key={`${v.archivo}@${v.en}`} from={Math.round(v.en * fps)} layout="none">
            <Audio src={staticFile(v.archivo)} />
          </Sequence>
        ))}
      {musica && <Audio src={staticFile(`eps/${EP.id}/musica.wav`)} volume={0.42} />}
      {efectos && <Audio src={staticFile(`eps/${EP.id}/efectos.wav`)} volume={0.85} />}
    </AbsoluteFill>
  );
};
