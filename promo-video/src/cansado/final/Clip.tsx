import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import lineas from "../episodios/lineas.json";
import { COLORES, FUENTE, TEXTO } from "../estilo";
import { E, EP, IdEpisodio, usarEpisodio } from "../tiempo";
import { Direccion } from "../dibujos/Direccion";
import { Bloque, Caja, Frase, Karaoke, Pop } from "./Textos";

// Rápido con clip propio: cada tema tiene su historia, su lugar y su estilo (public/clips/<tema>.mp4).
// Voces, música y tiempos son los de `<tema>-rapido`; el sonido del clip no se usa.
// Con `escena`, en vez del clip usa un dibujo hecho con código (mismos tiempos absolutos que las letras).
export const Clip: React.FC<{ id: IdEpisodio; escena?: React.FC }> = ({ id, escena: Escena }) => {
  const { fps } = useVideoConfig();
  const l = lineas[id] as unknown as { inicio: number; total: number; habla: number[][]; eventos: { entregoVoz: number; entregoFin: number }; voz: { archivo: string; en: number }[] };
  // 1 mientras alguien habla: música y efectos bajan para que la voz se entienda
  const tramos = [...l.habla, [l.eventos.entregoVoz, l.eventos.entregoFin], [l.voz[l.voz.length - 1].en, l.total - 0.3]];
  const hayVoz = (t: number) =>
    Math.max(0, ...tramos.map(([a, b]) => Math.min(1, Math.max(0, Math.min((t + l.inicio - a) / 0.08 + 1, (b - t - l.inicio) / 0.2 + 1)))));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {Escena ? (
        <Sequence from={-Math.round(l.inicio * fps)}>
          <ConEpisodio id={id}><Direccion><Escena /></Direccion></ConEpisodio>
        </Sequence>
      ) : (
      <OffthreadVideo muted src={staticFile(`clips/${id.replace("-rapido", "")}.mp4`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      )}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.4) 30%, rgba(0,0,0,0) 48%)" }} />
      <Sequence from={-Math.round(l.inicio * fps)}>
        <Letras id={id} />
      </Sequence>
      <Audio src={staticFile(`eps/${id}/musica.wav`)} volume={(f) => 0.42 - 0.36 * hayVoz(f / fps)} />
      <Audio src={staticFile(`eps/${id}/efectos.wav`)} volume={(f) => 0.45 - 0.37 * hayVoz(f / fps)} />
      {l.voz.map((v) => (
        <Sequence key={v.archivo} from={Math.round((v.en - l.inicio) * fps)} layout="none">
          <Audio src={staticFile(v.archivo)} volume={1.6} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// Deja cargados los tiempos y textos del episodio antes de dibujar lo de adentro
const ConEpisodio: React.FC<{ id: IdEpisodio; children: React.ReactElement }> = ({ id, children }) => {
  useCurrentFrame();
  usarEpisodio(id);
  return React.cloneElement(children);
};

const Letras: React.FC<{ id: IdEpisodio }> = ({ id }) => {
  usarEpisodio(id);
  const t = useCurrentFrame() / useVideoConfig().fps;
  const medio = EP.datos.medio;
  const ini = E.medio as number[];
  const palabras = EP.datos.oracion.texto.split(" ");
  return (
    <AbsoluteFill>
      {t < E.entrego && (
        <div style={{ position: "absolute", top: 230, left: 80, right: 80, textAlign: "center" }}>
          <span style={{ ...TEXTO, fontSize: 60, lineHeight: 1.3, color: COLORES.dorado }}>{EP.datos.rapido}</span>
        </div>
      )}
      {medio.map((f, i) => (
        <Bloque key={i} desde={i === 0 ? ini[0] - 1 : ini[i]} hasta={i + 1 < medio.length ? ini[i + 1] : E.entrego}>
          <Pop desde={i === 0 ? ini[0] - 1 : ini[i]} style={{ ...TEXTO, fontSize: 104 }}>
            <Frase antes={f.antes} caja={f.caja} cajaRoja={f.cajaRoja} despues={f.despues} />
          </Pop>
        </Bloque>
      ))}
      <Bloque desde={E.entrego} hasta={E.ctaEscribe}>
        <Karaoke palabras={palabras} desde={E.entregoVoz} hasta={E.entregoFin} claves={new Set([EP.datos.oracion.clave])} tamano={92} />
      </Bloque>
      <Bloque desde={E.ctaEscribe} hasta={EP.total + 1} gap={24}>
        <Pop desde={E.ctaEscribe} style={{ ...TEXTO, fontSize: 100 }}>
          Escribe <Caja>AMÉN</Caja> <span style={{ fontFamily: "'Noto Color Emoji', " + FUENTE }}>👇</span>
        </Pop>
        <Pop desde={E.ctaEscribe + 0.9} style={{ ...TEXTO, fontSize: 62 }}>
          {EP.datos.envia}
        </Pop>
        <Pop desde={E.ctaEscribe + 1.3} style={{ ...TEXTO, fontSize: 42 }}>
          @entregaloajesus
        </Pop>
      </Bloque>
    </AbsoluteFill>
  );
};
