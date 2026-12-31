import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import lineas from "../episodios/lineas.json";
import { Escenarios } from "../escenarios/Escenarios";
import { COLORES, FUENTE, TEXTO } from "../estilo";
import { Hombre } from "../Hombre";
import { Jesus } from "../Jesus";
import { E, EP, IdEpisodio, JESUS_X, k, suave, SUELO, usarEpisodio } from "../tiempo";
import { Bloque, Caja, Frase, Karaoke, Pop } from "./Textos";

// Formato rápido de @entregaloajesus (~11 s). En los videos anteriores quedaba el 26 % al segundo 3,
// así que la entrada tiene golpe de cámara, voz desde el cuadro 0 y un corte cerca del segundo.
// Jesús habla en el primer cuadro (3 frases, un plano por frase), oración con las cargas volando y "escribe AMÉN".
// Los tiempos son absolutos y empiezan en `inicio`; un Sequence negativo los trae al cuadro 0.

const linea = (id: IdEpisodio) => lineas[id] as unknown as { total: number; inicio: number; habla: number[][] };
export const duracionRapido = (id: IdEpisodio) => linea(id).total - linea(id).inicio;

const CARA = { x: JESUS_X, y: SUELO - 440 };

// Un plano por frase: primer plano, plano medio, primer plano más cerca; después el lago completo
const plano = (t: number) => {
  const cerca = (z: number, y: number, desde: number, x = 540) => ({ z: z * (1 + 0.035 * (t - desde)), x, y, solo: x === 540 });
  const [a, b, c] = E.medio as number[];
  const corte = a + Math.min(1.1, (b - a) * 0.55);
  if (t < corte) {
    // entra de golpe: la cámara arranca pegada a la cara y se abre en 0,3 s, con sacudida
    const g = 1 - suave(k(t, [[a, 0], [a + 0.3, 1]]));
    const s = k(t, [[a + 0.2, 1], [a + 0.55, 0]]) * 16;
    const c0 = cerca(2.1 + 1.5 * g, 1330, a);
    return { ...c0, x: c0.x + Math.sin(t * 93) * s, y: c0.y + Math.cos(t * 71) * s };
  }
  if (t < b) return cerca(2.9, 1390, corte);
  if (t < c) return cerca(1.5, 1270, b, 740);
  if (t < E.entrego) return cerca(2.5, 1350, c);
  return null;
};

export const Rapido: React.FC<{ id: IdEpisodio }> = ({ id }) => {
  const { fps } = useVideoConfig();
  const { inicio } = linea(id);
  return (
    <AbsoluteFill style={{ background: "#0a1030" }}>
      <Sequence from={-Math.round(inicio * fps)}>
        <Escena id={id} />
      </Sequence>
      <Audio src={staticFile(`eps/${id}/musica.wav`)} volume={0.42} />
      <Audio src={staticFile(`eps/${id}/efectos.wav`)} volume={0.7} />
      {(lineas[id].voz as { archivo: string; en: number }[]).map((v) => (
        <Sequence key={v.archivo} from={Math.round((v.en - inicio) * fps)} layout="none">
          <Audio src={staticFile(v.archivo)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const Escena: React.FC<{ id: IdEpisodio }> = ({ id }) => {
  usarEpisodio(id);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const p = plano(t);
  const abierto = 1 + 0.1 * suave(k(t, [[E.entrego, 1], [E.entrego + 0.7, 0]])) + 0.05 * k(t, [[E.ctaEscribe, 0], [EP.total, 1]]);
  const transform = p
    ? `translate(${p.x - CARA.x * p.z}px, ${p.y - CARA.y * p.z}px) scale(${p.z})`
    : `translate(${540 * (1 - abierto)}px, ${1300 * (1 - abierto)}px) scale(${abierto})`;
  const destello = 0.22 * k(t, [[E.suelta + 2.2, 0], [E.suelta + 2.35, 1], [E.suelta + 2.8, 0]]);
  const medio = EP.datos.medio;
  const inicios = E.medio as number[];
  const palabras = EP.datos.oracion.texto.split(" ");
  const rebote = Math.abs(Math.sin((t - E.ctaEscribe) * 5)) * 14;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transformOrigin: "0 0", transform }}>
        <Escenarios />
        <Jesus habla={linea(id).habla} deFrente={p?.solo} />
        {/* en los primeros planos no se dibuja: quedaría cortado en el borde */}
        {!p?.solo && <Hombre />}
      </AbsoluteFill>
      {/* sombra arriba para leer el texto sobre la estrella */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,8,28,0.82) 0%, rgba(5,8,28,0.62) 38%, rgba(5,8,28,0) 56%)" }} />

      {/* A quién le habla: fijo mientras habla Jesús */}
      {t < E.entrego && (
        <div style={{ position: "absolute", top: 230, left: 80, right: 80, textAlign: "center" }}>
          <span style={{ ...TEXTO, fontSize: 60, lineHeight: 1.3, color: COLORES.dorado }}>{EP.datos.rapido}</span>
        </div>
      )}
      {medio.map((f, i) => (
        <Bloque key={i} desde={i === 0 ? inicios[0] - 1 : inicios[i]} hasta={i + 1 < medio.length ? inicios[i + 1] : E.entrego}>
          {/* la primera frase ya está completa en el primer cuadro (también sirve de portada) */}
          <Pop
            desde={i === 0 ? inicios[0] - 1 : inicios[i]}
            style={{ ...TEXTO, fontSize: 108, ...(i === 0 ? { translate: `0 ${-60 * (1 - suave(k(t, [[inicios[0], 0], [inicios[0] + 0.25, 1]])))}px` } : {}) }}
          >
            <Frase antes={f.antes} caja={f.caja} cajaRoja={f.cajaRoja} despues={f.despues} />
          </Pop>
        </Bloque>
      ))}
      <Bloque desde={E.entrego} hasta={E.ctaEscribe}>
        <Karaoke palabras={palabras} desde={E.entregoVoz} hasta={E.entregoFin} claves={new Set([EP.datos.oracion.clave])} tamano={palabras.length > 6 ? 96 : 112} />
      </Bloque>
      <Bloque desde={E.ctaEscribe} hasta={EP.total + 1} gap={24}>
        <Pop desde={E.ctaEscribe} style={{ ...TEXTO, fontSize: 100, translate: `0 ${-rebote}px` }}>
          Escribe <Caja>AMÉN</Caja> <span style={{ fontFamily: "'Noto Color Emoji', " + FUENTE }}>👇</span>
        </Pop>
        <Pop desde={E.ctaEscribe + 0.9} style={{ ...TEXTO, fontSize: 62, color: COLORES.suave }}>
          {EP.datos.envia}
        </Pop>
        <Pop desde={E.ctaEscribe + 1.3} style={{ ...TEXTO, fontSize: 42 }}>
          @entregaloajesus
        </Pop>
      </Bloque>
      <AbsoluteFill style={{ background: "#fff6dc", opacity: destello }} />
    </AbsoluteFill>
  );
};
