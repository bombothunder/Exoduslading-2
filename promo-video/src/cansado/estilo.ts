import type React from "react";

export const COLORES = {
  noche: "#0a1030",
  azul: "#18234f",
  dorado: "#f6c66b",
  ambar: "#ffb24d",
  crema: "#fff7e8",
  suave: "#d9d4e6",
};

export const FUENTE = "'Inter', -apple-system, sans-serif";

export const TEXTO: React.CSSProperties = {
  fontFamily: FUENTE,
  fontWeight: 800,
  color: COLORES.crema,
  textAlign: "center",
  letterSpacing: "-0.02em",
  lineHeight: 1.15,
  textShadow: "0 6px 30px rgba(0,0,0,0.45), 0 2px 8px rgba(0,0,0,0.35)",
};

export const DORADO: React.CSSProperties = { color: COLORES.dorado };
