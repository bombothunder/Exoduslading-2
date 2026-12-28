import { interpolate } from "remotion";
import { inicio } from "./duraciones";

// Interpola por segundos absolutos, con extremos fijos
export const k = (t: number, puntos: [number, number][]) =>
  interpolate(
    t,
    puntos.map((p) => p[0]),
    puntos.map((p) => p[1]),
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

export const suave = (x: number) => x * x * (3 - 2 * x);

// Momentos clave del video (en segundos), atados a DURACIONES
export const momentos = () => {
  const vers = inicio("versiculo");
  const arr = inicio("arreglalo");
  const como = inicio("comoEstas");
  const desc = inicio("descanso");
  const ent = inicio("entrega");
  const cie = inicio("cierre");
  return { vers, arr, como, desc, ent, cie, suelta: ent + 1.8 };
};

// Cambios de escenario: ciudad → lago (con "ven así como estás") → cuarto (cierre)
export const CRUCE = 0.6; // medio cruce, en segundos

// Cuánto camina el hombre en la ciudad (0 = quieto, 1 = paso normal)
export const caminarCiudad = (t: number) => {
  const { vers } = momentos();
  return k(t, [
    [0, 1],
    [vers + 0.3, 1],
    [vers + 1.3, 0],
  ]);
};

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
