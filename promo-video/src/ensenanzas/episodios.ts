// Episodios de la serie "Enseñanzas de Dios aplicadas a problemas".
// Para un episodio nuevo: copiá uno, cambiá los textos y registralo en src/Root.tsx.
// Textos bíblicos: Reina-Valera 1960.

export type Episodio = {
  // Gancho (0–3.5 s)
  gancho: [string, string];
  ganchoSub: string;
  // El problema (3.5–8 s): tres palabras que aparecen y una frase final
  problema: [string, string, string];
  problemaFrase: string;
  // Lo que dice Dios (8–15 s)
  versiculo: { texto: string; cita: string };
  // Cómo aplicarlo (15–22.5 s)
  pasos: [Paso, Paso, Paso];
  // La promesa (22.5–27 s)
  promesa: { texto: string; cita: string };
  // Cierre (27–30 s)
  cierre: string;
  cierreSub: string;
};

type Paso = { titulo: string; detalle: string; cita?: string };

export const ansiedad: Episodio = {
  gancho: ["¿TE SIENTES", "ANSIOSO?"],
  ganchoSub: "Dios tiene algo que decirte",
  problema: ["Las cuentas.", "El trabajo.", "El futuro."],
  problemaFrase: "Tu mente no se detiene.",
  versiculo: {
    texto:
      "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias.",
    cita: "Filipenses 4:6",
  },
  pasos: [
    { titulo: "Ora antes de preocuparte", detalle: "Convierte cada preocupación en una petición" },
    { titulo: "Da gracias", detalle: "Recuerda lo que Él ya hizo por ti" },
    {
      titulo: "Entrégale tu carga",
      detalle: "Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros",
      cita: "1 Pedro 5:7",
    },
  ],
  promesa: {
    texto:
      "Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús.",
    cita: "Filipenses 4:7",
  },
  cierre: "Compártelo con alguien que lo necesita hoy",
  cierreSub: "Sígueme para más enseñanzas",
};
