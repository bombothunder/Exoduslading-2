import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COLORES, FUENTE, TEXTO } from "../estilo";
import { E, EP, k } from "../tiempo";

// Textos de cada episodio (salen de episodios/episodios.json vía EP.datos). Entran rápido (pop de ~7 cuadros), con palabras clave en recuadro dorado.
// Todos los tiempos vienen de linea.json (segundos absolutos).

const OSCURO = "#1a1433";
const ROJO = "#e4574c";

const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

// Palabra en recuadro, como las etiquetas de los videos de referencia
export const Caja: React.FC<{ children: React.ReactNode; color?: string; texto?: string; giro?: number }> = ({
  children,
  color = COLORES.dorado,
  texto = OSCURO,
  giro = -2,
}) => (
  <span
    style={{
      display: "inline-block",
      background: color,
      color: texto,
      padding: "0 0.22em",
      borderRadius: "0.18em",
      rotate: `${giro}deg`,
      textShadow: "none",
      boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
    }}
  >
    {children}
  </span>
);

// Entrada tipo pop: crece un poco de más y vuelve, en ~0.25 s
export const Pop: React.FC<{ desde: number; children: React.ReactNode; style?: React.CSSProperties; golpe?: boolean }> = ({
  desde,
  children,
  style,
  golpe = false,
}) => {
  const t = useT();
  if (t < desde) return null;
  const escala = golpe
    ? k(t, [
        [desde, 1.7],
        [desde + 0.16, 0.96],
        [desde + 0.26, 1],
      ])
    : k(t, [
        [desde, 0.6],
        [desde + 0.14, 1.08],
        [desde + 0.25, 1],
      ]);
  const opacidad = golpe ? 1 : k(t, [
    [desde, 0],
    [desde + 0.1, 1],
  ]);
  return <div style={{ ...style, scale: String(escala), opacity: opacidad }}>{children}</div>;
};

// Bloque de texto visible entre `desde` y `hasta`, en la mitad de arriba
export const Bloque: React.FC<{ desde: number; hasta: number; children: React.ReactNode; gap?: number }> = ({
  desde,
  hasta,
  children,
  gap = 26,
}) => {
  const t = useT();
  if (t < desde || t >= hasta) return null;
  const salida = k(t, [
    [hasta - 0.15, 1],
    [hasta, 0],
  ]);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        height: 960,
        padding: "190px 80px 40px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap,
        opacity: salida,
      }}
    >
      {children}
    </div>
  );
};

// Karaoke: las palabras se encienden a medida que la voz las dice
export const Karaoke: React.FC<{
  palabras: string[];
  desde: number;
  hasta: number;
  claves?: Set<string>;
  tamano: number;
}> = ({ palabras, desde, hasta, claves = new Set(), tamano }) => {
  const t = useT();
  const largo = palabras.reduce((s, p) => s + p.length + 1, 0);
  let acumulado = 0;
  return (
    <div style={{ ...TEXTO, fontSize: tamano, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: "0.3em", rowGap: "0.08em" }}>
      {palabras.map((p, i) => {
        const en = desde + (acumulado / largo) * (hasta - desde);
        acumulado += p.length + 1;
        const dicha = t >= en;
        const limpia = p.replace(/[“”.,:;]/g, "");
        const encendida = k(t, [
          [en, 0],
          [en + 0.12, 1],
        ]);
        const contenido = claves.has(limpia) && dicha ? <Caja>{p}</Caja> : p;
        return (
          <span key={i} style={{ opacity: 0.3 + 0.7 * encendida, scale: String(1 + 0.1 * k(t, [[en, 0], [en + 0.08, 1], [en + 0.2, 0]])) }}>
            {contenido}
          </span>
        );
      })}
    </div>
  );
};

// Una frase con una parte opcional en recuadro (dorado o rojo)
export const Frase: React.FC<{ antes: string; caja?: string; cajaRoja?: string; despues: string }> = ({ antes, caja, cajaRoja, despues }) => {
  const recuadro = caja ? <Caja>{caja}</Caja> : cajaRoja ? <Caja color={ROJO} texto="#fff">{cajaRoja}</Caja> : null;
  // El recuadro y la puntuación que lo sigue no se separan de línea
  const m = despues.match(/^([^\s]*)(.*)$/s);
  const pegado = m ? m[1] : "";
  const resto = m ? m[2] : despues;
  return (
    <>
      {antes}
      <span style={{ whiteSpace: "nowrap" }}>
        {recuadro}
        {pegado}
      </span>
      {resto}
    </>
  );
};

export const Textos: React.FC = () => {
  const t = useT();
  const d = EP.datos;
  const tachado = k(t, [
    [E.tachado, 0],
    [E.tachado + 0.25, 1],
  ]);
  const amenEscala = k(t, [
    [E.amen, 0.7],
    [E.amen + 0.2, 1.06],
    [E.amen + 0.35, 1],
    [E.cuarto, 1.08],
  ]);
  const rebote = Math.abs(Math.sin((t - E.cuarto) * 5)) * 14;
  const palabrasVerso = d.versiculo.texto.split(" ");
  const tamanoVerso = palabrasVerso.length > 18 ? 68 : palabrasVerso.length > 14 ? 74 : 80;
  const palabrasOracion = d.oracion.texto.split(" ");
  const largoGancho = (d.gancho.antes + d.gancho.caja + d.gancho.despues).length;
  const medio = d.medio as { etiqueta?: string; antes: string; caja?: string; cajaRoja?: string; despues: string }[];
  const inicios = E.medio as number[];

  return (
    <>
      {/* 1. Gancho: ya está completo en el primer cuadro */}
      <Bloque desde={0} hasta={E.corto ? E.versiculo : E.quedate}>
        <Pop desde={0} golpe style={{ ...TEXTO, fontSize: largoGancho > 32 ? 100 : 116 }}>
          <Frase antes={d.gancho.antes} caja={d.gancho.caja} despues={d.gancho.despues} />
        </Pop>
      </Bloque>

      {/* 2. Promesa abierta que se cierra al final (solo en la versión larga) */}
      {!E.corto && <Bloque desde={E.quedate} hasta={E.versiculo} gap={18}>
        <Pop desde={E.quedate} style={{ ...TEXTO, fontSize: 46, color: COLORES.dorado, letterSpacing: "0.2em" }}>
          QUÉDATE
        </Pop>
        <Pop desde={E.quedate + 0.5} style={{ ...TEXTO, fontSize: 104 }}>
          Al final, la soltamos <span style={{ whiteSpace: "nowrap" }}><Caja>juntos</Caja>.</span>
        </Pop>
      </Bloque>}

      {/* 3. Versículo en karaoke */}
      <Bloque desde={E.versiculo} hasta={E.noDijo} gap={30}>
        <Karaoke
          palabras={palabrasVerso}
          desde={E.versoVoz}
          hasta={E.versoFin}
          claves={new Set(d.versiculo.claves)}
          tamano={tamanoVerso}
        />
        <Pop desde={E.versoFin} style={{ ...TEXTO, fontSize: 48, fontWeight: 700, color: COLORES.suave, letterSpacing: "0.08em" }}>
          {d.versiculo.cita}
        </Pop>
      </Bloque>

      {/* 4. "Jesús NO dijo" + sello tachado (solo en la versión larga) */}
      {!E.corto && <Bloque desde={E.noDijo} hasta={E.negro} gap={34}>
        <Pop desde={E.noDijo} golpe style={{ ...TEXTO, fontSize: 104 }}>
          Jesús <Caja color={ROJO} texto="#fff">NO</Caja> dijo:
        </Pop>
        <Pop desde={E.sello} golpe style={{ position: "relative", rotate: "-3deg" }}>
          <div
            style={{
              ...TEXTO,
              fontSize: Math.max(...d.mentira.split("\n").map((l) => l.length)) > 17 ? 70 : 84,
              padding: "18px 34px",
              border: `8px solid ${COLORES.crema}`,
              borderRadius: 22,
              opacity: 1 - 0.45 * tachado,
            }}
          >
            {d.mentira.split("\n").map((linea, i) => (
              <React.Fragment key={i}>
                {i > 0 && <br />}
                {linea}
              </React.Fragment>
            ))}
          </div>
          {/* tachado en X */}
          {[-1, 1].map((s) => (
            <div
              key={s}
              style={{
                position: "absolute",
                left: "-4%",
                width: "108%",
                top: "50%",
                marginTop: -11,
                height: 22,
                background: ROJO,
                borderRadius: 11,
                rotate: `${s * 14}deg`,
                scale: `${tachado} 1`,
                boxShadow: "0 6px 18px rgba(0,0,0,0.4)",
              }}
            />
          ))}
        </Pop>
      </Bloque>}

      {/* 5. El centro: lo que dice Jesús (o la enseñanza), una frase por vez */}
      {medio.map((f, i) => {
        const desde = inicios[i];
        const hasta = i + 1 < medio.length ? inicios[i + 1] : E.repite;
        return (
          <Bloque key={i} desde={desde} hasta={hasta} gap={16}>
            {f.etiqueta && (
              <Pop desde={desde + 0.3} style={{ ...TEXTO, fontSize: 64, color: COLORES.suave }}>
                {f.etiqueta}
              </Pop>
            )}
            <Pop desde={desde + (f.etiqueta ? 0.7 : 0.1)} style={{ ...TEXTO, fontSize: f.etiqueta ? 116 : 100 }}>
              <Frase antes={f.antes} caja={f.caja} cajaRoja={f.cajaRoja} despues={f.despues} />
            </Pop>
          </Bloque>
        );
      })}

      {/* 8. Repite conmigo (solo en la versión larga) */}
      {!E.corto && (
        <Bloque desde={E.repite} hasta={E.entrego}>
          <Pop desde={E.repite} golpe style={{ ...TEXTO, fontSize: 120, color: COLORES.dorado }}>
            Repite conmigo:
          </Pop>
        </Bloque>
      )}

      {/* 9. La oración, palabra por palabra */}
      <Bloque desde={E.entrego} hasta={E.amen}>
        <Karaoke
          palabras={palabrasOracion}
          desde={E.entregoVoz}
          hasta={E.entregoFin}
          claves={new Set([d.oracion.clave])}
          tamano={palabrasOracion.length > 6 ? 96 : 112}
        />
      </Bloque>

      {/* 10. Amén */}
      <Bloque desde={E.amen} hasta={E.cuarto}>
        <div
          style={{
            ...TEXTO,
            fontSize: 190,
            scale: String(amenEscala),
            opacity: k(t, [
              [E.amen, 0],
              [E.amen + 0.12, 1],
            ]),
            textShadow: "0 0 60px rgba(246,198,107,0.9), 0 6px 30px rgba(0,0,0,0.4)",
          }}
        >
          Amén.
        </div>
      </Bloque>

      {/* 11. Llamado final: comentar, enviar, guardar, seguir */}
      <Bloque desde={E.cuarto} hasta={EP.total + 1} gap={22}>
        <Pop desde={E.ctaPregunta} style={{ ...TEXTO, fontSize: 88 }}>
          ¿Se la entregaste?
        </Pop>
        <Pop desde={E.ctaEscribe} style={{ ...TEXTO, fontSize: 104, translate: `0 ${-rebote}px` }}>
          Escribe <Caja>AMÉN</Caja> <span style={{ fontFamily: "'Noto Color Emoji', " + FUENTE }}>👇</span>
        </Pop>
        <Pop desde={E.ctaEnvia} style={{ ...TEXTO, fontSize: 62, color: COLORES.suave }}>
          {d.envia}
        </Pop>
        <Pop desde={E.guardalo} style={{ ...TEXTO, fontSize: 42, fontWeight: 700, color: COLORES.dorado, marginTop: 8 }}>
          Guárdalo para el día que pese más
        </Pop>
        <Pop desde={E.ctaCuenta} style={{ ...TEXTO, fontSize: 40, fontWeight: 800, color: COLORES.crema, opacity: 0.85 }}>
          Entrégalo a Jesús 🙏 @entregaloajesus
        </Pop>
      </Bloque>
    </>
  );
};
