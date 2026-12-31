import React from "react";
import { DURACIONES } from "../duraciones";
import { Entrada, Escena } from "../Entrada";
import { DORADO, TEXTO } from "../estilo";

// 1. Gancho: entra palabra por palabra
const PALABRAS = ["¿Cansado", "de", "cargar", "con", "todo", "tú", "solo?"];
const DESTACADAS = new Set(["todo", "solo?"]);

export const Gancho: React.FC = () => (
  <Escena duracion={DURACIONES.gancho}>
    <div style={{ ...TEXTO, fontSize: 118, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 30 }}>
      {PALABRAS.map((p, i) => (
        <Entrada key={i} desde={0.3 + i * 0.32} style={DESTACADAS.has(p) ? DORADO : undefined}>
          {p}
        </Entrada>
      ))}
    </div>
  </Escena>
);
