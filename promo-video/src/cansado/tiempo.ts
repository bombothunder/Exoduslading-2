import { interpolate } from "remotion";
import linea from "./final/linea.json";

// Todos los tiempos del video final están en final/linea.json (en segundos).
// El video y el generador de música y efectos (scripts/make-audio-final.mjs) leen el mismo archivo.
export const E = linea.eventos;
export const TOTAL = linea.total;
export const VOZ = linea.voz;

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
