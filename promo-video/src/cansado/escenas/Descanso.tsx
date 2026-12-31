import React from "react";
import { DURACIONES } from "../duraciones";
import { Entrada, Escena } from "../Entrada";
import { DORADO, TEXTO } from "../estilo";

// 5. Qué es su descanso
export const Descanso: React.FC = () => (
  <Escena duracion={DURACIONES.descanso}>
    <Entrada desde={0.3} style={{ ...TEXTO, fontSize: 88 }}>
      Su descanso no es dejar de trabajar.
    </Entrada>
    <Entrada desde={3.2} style={{ ...TEXTO, fontSize: 88 }}>
      Es dejar de cargar solo <span style={DORADO}>lo que no te toca</span>.
    </Entrada>
  </Escena>
);
