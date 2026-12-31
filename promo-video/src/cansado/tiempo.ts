import { interpolate } from "remotion";
import datos from "./episodios/episodios.json";
import lineas from "./episodios/lineas.json";

// Tiempos (en segundos) del episodio que se está renderizando. Salen de episodios/lineas.json,
// que calcula scripts/linea-episodios.mjs a partir de las tomas de voz.
// Cada composición llama a usarEpisodio(id) al empezar a dibujar cada cuadro, antes que sus hijos;
// así todos los componentes leen los datos de su episodio sin pasarlos por props.
export type IdEpisodio = keyof typeof lineas;
export type Eventos = (typeof lineas)["miedo"]["eventos"];
export type DatosEpisodio = (typeof datos.episodios)[number] & {
  medio: { etiqueta?: string; antes: string; caja?: string; cajaRoja?: string; despues: string }[];
};

export const E: Eventos = { ...lineas.cansancio.eventos };
export const EP = {
  id: "cansancio" as IdEpisodio,
  total: lineas.cansancio.total,
  voz: lineas.cansancio.voz,
  datos: datos.episodios[0] as DatosEpisodio,
};
export const CARGAS: string[] = [...datos.episodios[0].cargas];

export const duracionEpisodio = (id: IdEpisodio) => lineas[id].total;

export const usarEpisodio = (id: IdEpisodio) => {
  if (EP.id === id && EP.total === lineas[id].total) return;
  const l = lineas[id];
  Object.assign(E, l.eventos);
  EP.id = id;
  EP.total = l.total;
  EP.voz = l.voz;
  const base = id.replace(/-(30|rapido)$/, "");
  EP.datos = datos.episodios.find((e) => e.id === base) as DatosEpisodio;
  CARGAS.splice(0, CARGAS.length, ...EP.datos.cargas);
};

// Interpola por segundos absolutos, con extremos fijos
export const k = (t: number, puntos: [number, number][]) =>
  interpolate(
    t,
    puntos.map((p) => p[0]),
    puntos.map((p) => p[1]),
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

export const suave = (x: number) => x * x * (3 - 2 * x);

// Cambios de escenario: ciudad → lago (corte durante el negro) → cuarto (fundido)
export const CRUCE_LAGO = 0.2;
export const CRUCE_CUARTO = 0.5;

// Cuánto camina el hombre en la ciudad (0 = quieto, 1 = paso normal)
export const caminarCiudad = (t: number) =>
  k(t, [
    [0.4, 0],
    [0.9, 1],
    [E.versiculo + 0.2, 1],
    [E.versiculo + 1, 0],
  ]);

// Segundos de caminata acumulados hasta `t` (para mover el fondo de la ciudad)
export const recorrido = (t: number, fps: number) => {
  let d = 0;
  for (let f = 0; f < t * fps; f++) d += caminarCiudad(f / fps) / fps;
  return d;
};

// Posiciones en pantalla (px) compartidas por el hombre, Jesús y el lago
export const SUELO = 1659; // línea de los pies
export const ESTRELLA = { x: 800, y: 1015 };
export const JESUS_X = 800;
export const ESCALA = 600 / 520; // escala del SVG de los personajes (px por unidad)
