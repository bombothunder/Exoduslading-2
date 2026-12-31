import React from "react";
import { DURACIONES } from "../duraciones";
import { Entrada, Escena } from "../Entrada";
import { COLORES, TEXTO } from "../estilo";

// 6. La oración de entrega (el fondo se ilumina en esta escena, ver Fondo.tsx)
export const Entrega: React.FC = () => (
  <Escena duracion={DURACIONES.entrega}>
    <Entrada desde={0.6} style={{ ...TEXTO, fontSize: 100 }}>
      Señor,
    </Entrada>
    <Entrada desde={1.8} style={{ ...TEXTO, fontSize: 100 }}>
      hoy te entrego
      <br />
      <span style={{ color: COLORES.crema, textShadow: `0 0 40px ${COLORES.dorado}, 0 6px 30px rgba(0,0,0,0.35)` }}>
        mi carga.
      </span>
    </Entrada>
  </Escena>
);
