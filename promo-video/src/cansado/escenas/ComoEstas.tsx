import React from "react";
import { DURACIONES } from "../duraciones";
import { Entrada, Escena } from "../Entrada";
import { DORADO, TEXTO } from "../estilo";

// 4. "Dijo: ven así como estás."
export const ComoEstas: React.FC = () => (
  <Escena duracion={DURACIONES.comoEstas}>
    <Entrada desde={0.3} style={{ ...TEXTO, fontSize: 96 }}>
      Dijo:
    </Entrada>
    <Entrada desde={1.4} style={{ ...TEXTO, fontSize: 128 }}>
      “Ven <span style={DORADO}>así como estás</span>.”
    </Entrada>
  </Escena>
);
