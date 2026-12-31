import React from "react";
import { DURACIONES } from "../duraciones";
import { Entrada, Escena } from "../Entrada";
import { DORADO, TEXTO } from "../estilo";

// 3. "Jesús no dijo: arréglalo primero y luego ven."
export const Arreglalo: React.FC = () => (
  <Escena duracion={DURACIONES.arreglalo}>
    <Entrada desde={0.3} style={{ ...TEXTO, fontSize: 96 }}>
      Jesús no dijo:
    </Entrada>
    <Entrada desde={1.6} style={{ ...TEXTO, fontSize: 104 }}>
      “<span style={DORADO}>arréglalo primero</span> y luego ven.”
    </Entrada>
  </Escena>
);
