import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COLORES, FUENTE, TEXTO } from "../estilo";
import { E, k, TOTAL } from "../tiempo";

// Textos del video final. Entran rápido (pop de ~7 cuadros), con palabras clave en recuadro dorado.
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
const Pop: React.FC<{ desde: number; children: React.ReactNode; style?: React.CSSProperties; golpe?: boolean }> = ({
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
const Bloque: React.FC<{ desde: number; hasta: number; children: React.ReactNode; gap?: number }> = ({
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
const Karaoke: React.FC<{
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
        const limpia = p.replace(/[“”.,:]/g, "");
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

export const Textos: React.FC = () => {
  const t = useT();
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

  return (
    <>
      {/* 1. Gancho: ya está completo en el primer cuadro */}
      <Bloque desde={0} hasta={E.quedate}>
        <Pop desde={0} golpe style={{ ...TEXTO, fontSize: 116 }}>
          ¿Cansado de <Caja>cargarlo todo</Caja> solo?
        </Pop>
      </Bloque>

      {/* 2. Promesa abierta que se cierra al final */}
      <Bloque desde={E.quedate} hasta={E.versiculo} gap={18}>
        <Pop desde={E.quedate} style={{ ...TEXTO, fontSize: 46, color: COLORES.dorado, letterSpacing: "0.2em" }}>
          QUÉDATE
        </Pop>
        <Pop desde={E.quedate + 0.5} style={{ ...TEXTO, fontSize: 104 }}>
          Al final, la soltamos <span style={{ whiteSpace: "nowrap" }}><Caja>juntos</Caja>.</span>
        </Pop>
      </Bloque>

      {/* 3. Versículo en karaoke */}
      <Bloque desde={E.versiculo} hasta={E.noDijo} gap={30}>
        <Karaoke
          palabras={"“Venid a mí todos los que estáis trabajados y cargados, que yo os haré descansar.”".split(" ")}
          desde={E.versoVoz}
          hasta={E.versoFin}
          claves={new Set(["trabajados", "cargados", "descansar"])}
          tamano={80}
        />
        <Pop desde={E.versoFin} style={{ ...TEXTO, fontSize: 48, fontWeight: 700, color: COLORES.suave, letterSpacing: "0.08em" }}>
          Mateo 11:28
        </Pop>
      </Bloque>

      {/* 4. "Jesús NO dijo" + sello tachado */}
      <Bloque desde={E.noDijo} hasta={E.negro} gap={34}>
        <Pop desde={E.noDijo} golpe style={{ ...TEXTO, fontSize: 104 }}>
          Jesús <Caja color={ROJO} texto="#fff">NO</Caja> dijo:
        </Pop>
        <Pop desde={E.sello} golpe style={{ position: "relative", rotate: "-3deg" }}>
          <div
            style={{
              ...TEXTO,
              fontSize: 84,
              padding: "18px 34px",
              border: `8px solid ${COLORES.crema}`,
              borderRadius: 22,
              opacity: 1 - 0.45 * tachado,
            }}
          >
            “Arréglalo primero
            <br />y luego ven.”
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
      </Bloque>

      {/* 5. Ven así como estás */}
      <Bloque desde={E.lago} hasta={E.camina} gap={16}>
        <Pop desde={E.lago + 0.3} style={{ ...TEXTO, fontSize: 64, color: COLORES.suave }}>
          Dijo:
        </Pop>
        <Pop desde={E.lago + 0.7} style={{ ...TEXTO, fontSize: 116 }}>
          “Ven <span style={{ whiteSpace: "nowrap" }}><Caja>así como estás</Caja>.”</span>
        </Pop>
      </Bloque>

      {/* 6–7. Su descanso */}
      <Bloque desde={E.camina} hasta={E.noTeToca}>
        <Pop desde={E.camina + 0.1} style={{ ...TEXTO, fontSize: 100 }}>
          Su descanso <Caja color={ROJO} texto="#fff">no</Caja> es dejar de trabajar.
        </Pop>
      </Bloque>
      <Bloque desde={E.noTeToca} hasta={E.repite}>
        <Pop desde={E.noTeToca + 0.1} style={{ ...TEXTO, fontSize: 100 }}>
          Es dejar de cargar <span style={{ whiteSpace: "nowrap" }}><Caja>lo que no te toca</Caja>.</span>
        </Pop>
      </Bloque>

      {/* 8. Repite conmigo */}
      <Bloque desde={E.repite} hasta={E.entrego}>
        <Pop desde={E.repite} golpe style={{ ...TEXTO, fontSize: 120, color: COLORES.dorado }}>
          Repite conmigo:
        </Pop>
      </Bloque>

      {/* 9. La oración, palabra por palabra */}
      <Bloque desde={E.entrego} hasta={E.amen}>
        <Karaoke
          palabras={["Señor,", "hoy", "te", "entrego", "mi", "carga."]}
          desde={E.entregoVoz}
          hasta={E.entregoFin}
          claves={new Set(["carga"])}
          tamano={112}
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

      {/* 11. Llamado final: comentar, enviar, guardar */}
      <Bloque desde={E.cuarto} hasta={TOTAL + 1} gap={24}>
        <Pop desde={E.cuarto + 0.4} style={{ ...TEXTO, fontSize: 88 }}>
          ¿Se la entregaste?
        </Pop>
        <Pop desde={E.cuarto + 1.4} style={{ ...TEXTO, fontSize: 104, translate: `0 ${-rebote}px` }}>
          Escribe <Caja>AMÉN</Caja> <span style={{ fontFamily: "'Noto Color Emoji', " + FUENTE }}>👇</span>
        </Pop>
        <Pop desde={E.cuarto + 3.2} style={{ ...TEXTO, fontSize: 66, color: COLORES.suave }}>
          y envíaselo a alguien cansado
        </Pop>
        <Pop desde={E.guardalo} style={{ ...TEXTO, fontSize: 42, fontWeight: 700, color: COLORES.dorado, marginTop: 12 }}>
          Guárdalo para el día que pese más
        </Pop>
      </Bloque>
    </>
  );
};
