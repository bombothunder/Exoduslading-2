import React from "react";
import { DURACIONES } from "../duraciones";
import { Entrada, Escena } from "../Entrada";
import { COLORES, DORADO, TEXTO } from "../estilo";

// 2. Versículo (Reina-Valera 1909)
export const Versiculo: React.FC = () => (
  <Escena duracion={DURACIONES.versiculo}>
    <Entrada desde={0.3} style={{ ...TEXTO, fontSize: 80 }}>
      “Venid a mí todos los que estáis <span style={DORADO}>trabajados y cargados</span>, que yo os haré{" "}
      <span style={DORADO}>descansar</span>.”
    </Entrada>
    <Entrada desde={2.2} style={{ ...TEXTO, fontSize: 46, fontWeight: 600, color: COLORES.suave, letterSpacing: "0.08em" }}>
      Mateo 11:28
    </Entrada>
  </Escena>
);
