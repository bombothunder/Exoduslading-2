import React from "react";
import { DURACIONES } from "../duraciones";
import { Entrada, Escena } from "../Entrada";
import { DORADO, TEXTO } from "../estilo";

// 7. Cierre
export const Cierre: React.FC = () => (
  <Escena duracion={DURACIONES.cierre}>
    <Entrada desde={0.2} style={{ ...TEXTO, fontSize: 96 }}>
      Compártelo con alguien que esté <span style={DORADO}>cansado</span>.
    </Entrada>
  </Escena>
);
