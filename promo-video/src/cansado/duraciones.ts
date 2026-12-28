// Duración de cada escena, en segundos. Cambiá un número y el resto se acomoda solo.
export const DURACIONES = {
  gancho: 5,
  versiculo: 10,
  arreglalo: 10,
  comoEstas: 10,
  descanso: 10,
  entrega: 10,
  cierre: 5,
} as const;

export type Escena = keyof typeof DURACIONES;

export const ORDEN: Escena[] = ["gancho", "versiculo", "arreglalo", "comoEstas", "descanso", "entrega", "cierre"];

// Segundo en que empieza cada escena
export const inicio = (escena: Escena) => {
  let t = 0;
  for (const e of ORDEN) {
    if (e === escena) return t;
    t += DURACIONES[e];
  }
  return t;
};

export const TOTAL_SEGUNDOS = ORDEN.reduce((s, e) => s + DURACIONES[e], 0);
