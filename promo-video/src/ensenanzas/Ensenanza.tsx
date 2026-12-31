import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { clamp, sec, useExit } from "../anim";
import type { Episodio } from "./episodios";

// Paleta: de la noche (el problema) al amanecer (la respuesta de Dios)
const C = {
  night: "#070a16",
  navy: "#121a33",
  dawn: "#3a2a4a",
  gold: "#f5c96a",
  amber: "#ffb04a",
  cream: "#fff6e5",
  muted: "#b8b2c8",
};
const SANS = "'Inter', -apple-system, sans-serif";
const SERIF = "'Caladea', 'Liberation Serif', Georgia, serif";
const GOLD_TEXT: React.CSSProperties = {
  background: `linear-gradient(180deg, ${C.cream} 0%, ${C.gold} 55%, ${C.amber} 100%)`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  filter: "drop-shadow(0 0 28px rgba(245,201,106,0.45))",
};

// Momentos clave (deben coincidir con scripts/make-audio-calm.mjs)
export const T = {
  problema: 3.5,
  versiculo: 8,
  pasos: 15,
  promesa: 22.5,
  cierre: 27,
  fin: 30,
};
export const DURACION = sec(T.fin);

const label: React.CSSProperties = {
  fontFamily: SANS,
  fontWeight: 600,
  fontSize: 34,
  letterSpacing: "0.32em",
  color: C.gold,
  textTransform: "uppercase",
  textAlign: "center",
};

// Fondo: noche fría que amanece en el segundo 8, con rayos de luz y partículas
const Cielo: React.FC = () => {
  const f = useCurrentFrame();
  const dawn = interpolate(f, [sec(T.versiculo) - 10, sec(T.versiculo) + 40], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const rays = interpolate(f, [sec(T.versiculo), sec(T.versiculo) + 60], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: C.night, overflow: "hidden" }}>
      <AbsoluteFill
        style={{ background: `linear-gradient(180deg, ${C.night} 0%, ${C.navy} 60%, #1a2342 100%)` }}
      />
      <AbsoluteFill
        style={{
          opacity: dawn,
          background: `radial-gradient(ellipse 90% 60% at 50% 8%, rgba(255,214,140,0.55) 0%, rgba(255,176,74,0.18) 35%, transparent 70%), linear-gradient(180deg, #2a1f3d 0%, ${C.dawn} 45%, ${C.night} 100%)`,
        }}
      />
      {/* rayos de luz desde arriba */}
      <AbsoluteFill style={{ opacity: rays * 0.5 }}>
        {Array.from({ length: 9 }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: -200,
              width: 90 + (i % 3) * 40,
              height: 2600,
              marginLeft: -60,
              transformOrigin: "50% 0%",
              transform: `rotate(${-40 + i * 10 + Math.sin(f / 70 + i) * 2}deg)`,
              background: "linear-gradient(180deg, rgba(255,230,170,0.35), transparent 70%)",
              filter: "blur(18px)",
            }}
          />
        ))}
      </AbsoluteFill>
      {/* partículas de polvo de luz */}
      {Array.from({ length: 40 }, (_, i) => {
        const x = random(`x${i}`) * 1080;
        const speed = 0.4 + random(`s${i}`) * 0.9;
        const y = 1920 - ((random(`y${i}`) * 1920 + f * speed) % 2000);
        const size = 3 + random(`r${i}`) * 6;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + Math.sin(f / 40 + i) * 20,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: dawn > 0.5 ? C.gold : "#8fa3d9",
              opacity: (0.15 + random(`o${i}`) * 0.45) * (0.4 + dawn * 0.6),
              boxShadow: `0 0 ${size * 3}px ${dawn > 0.5 ? C.gold : "#8fa3d9"}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Texto que aparece palabra por palabra
const PalabraAPalabra: React.FC<{
  texto: string;
  desde: number;
  porPalabra: number;
  style: React.CSSProperties;
}> = ({ texto, desde, porPalabra, style }) => {
  const f = useCurrentFrame();
  const palabras = texto.split(" ");
  return (
    <div style={style}>
      {palabras.map((p, i) => {
        const at = desde + i * porPalabra;
        const o = interpolate(f, [at, at + 8], [0, 1], clamp);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              marginRight: "0.28em",
              opacity: o,
              transform: `translateY(${(1 - o) * 18}px)`,
              filter: `blur(${(1 - o) * 6}px)`,
            }}
          >
            {p}
          </span>
        );
      })}
    </div>
  );
};

// ── Escena 1: gancho ──
const Gancho: React.FC<{ ep: Episodio }> = ({ ep }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame: f - 4, fps, config: { damping: 14 } });
  const b = spring({ frame: f - 18, fps, config: { damping: 12, stiffness: 160 } });
  const sub = interpolate(f, [45, 65], [0, 1], clamp);
  const exit = useExit(sec(T.problema));
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 70, ...exit }}>
      <div
        style={{
          fontFamily: SANS,
          fontWeight: 900,
          fontSize: 120,
          color: C.cream,
          letterSpacing: "-0.03em",
          lineHeight: 0.95,
          textAlign: "center",
        }}
      >
        <div style={{ opacity: a, transform: `translateY(${(1 - a) * 50}px)` }}>{ep.gancho[0]}</div>
        <div style={{ ...GOLD_TEXT, fontSize: 150, opacity: b, transform: `scale(${interpolate(b, [0, 1], [1.4, 1])})` }}>
          {ep.gancho[1]}
        </div>
      </div>
      <div
        style={{
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: 54,
          color: C.muted,
          marginTop: 50,
          opacity: sub,
          transform: `translateY(${(1 - sub) * 20}px)`,
        }}
      >
        {ep.ganchoSub}
      </div>
    </AbsoluteFill>
  );
};

// ── Escena 2: el problema (tenso, frío) ──
const Problema: React.FC<{ ep: Episodio }> = ({ ep }) => {
  const f = useCurrentFrame();
  const dur = sec(T.versiculo - T.problema);
  const exit = useExit(dur, 12);
  const fraseAt = sec(2.9);
  const frase = interpolate(f, [fraseAt, fraseAt + 10], [0, 1], clamp);
  const jitter = f > fraseAt ? Math.sin(f * 1.7) * 2.5 : 0;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", ...exit }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
        {ep.problema.map((p, i) => {
          const at = sec(0.2 + i * 0.85);
          const o = interpolate(f, [at, at + 6], [0, 1], clamp);
          const dim = f > fraseAt ? 0.3 : 1;
          return (
            <div
              key={p}
              style={{
                fontFamily: SANS,
                fontWeight: 800,
                fontSize: 96,
                color: "#c9d3f0",
                opacity: o * dim,
                transform: `scale(${interpolate(o, [0, 1], [1.25, 1])}) translateX(${(i - 1) * 30}px)`,
                letterSpacing: "-0.02em",
              }}
            >
              {p}
            </div>
          );
        })}
        <div
          style={{
            fontFamily: SERIF,
            fontStyle: "italic",
            fontSize: 72,
            color: C.cream,
            marginTop: 60,
            opacity: frase,
            transform: `translateX(${jitter}px)`,
            textAlign: "center",
          }}
        >
          {ep.problemaFrase}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Escena 3 y 5: versículo palabra por palabra ──
const Versiculo: React.FC<{ texto: string; cita: string; titulo: string; dur: number; grande?: boolean }> = ({
  texto,
  cita,
  titulo,
  dur,
  grande,
}) => {
  const f = useCurrentFrame();
  const exit = useExit(dur, 12);
  const palabras = texto.split(" ").length;
  const porPalabra = Math.min(6, Math.floor((dur - 70) / palabras));
  const fin = 20 + palabras * porPalabra;
  const tituloIn = interpolate(f, [0, 15], [0, 1], clamp);
  const citaIn = interpolate(f, [fin, fin + 15], [0, 1], clamp);
  const linea = interpolate(f, [8, 40], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 90px", ...exit }}>
      <div style={{ ...label, opacity: tituloIn }}>{titulo}</div>
      <div style={{ width: 160 * linea, height: 3, background: C.gold, margin: "34px 0 50px", borderRadius: 2 }} />
      <PalabraAPalabra
        texto={`“${texto}”`}
        desde={20}
        porPalabra={porPalabra}
        style={{
          fontFamily: SERIF,
          fontSize: grande ? 76 : 70,
          lineHeight: 1.3,
          color: C.cream,
          textAlign: "center",
          textShadow: "0 4px 30px rgba(0,0,0,0.5)",
        }}
      />
      <div
        style={{
          ...GOLD_TEXT,
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 50,
          marginTop: 56,
          letterSpacing: "0.04em",
          opacity: citaIn,
          transform: `translateY(${(1 - citaIn) * 20}px)`,
        }}
      >
        {cita}
      </div>
    </AbsoluteFill>
  );
};

// ── Escena 4: cómo aplicarlo ──
const Pasos: React.FC<{ ep: Episodio }> = ({ ep }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sec(T.promesa - T.pasos);
  const exit = useExit(dur, 12);
  const tituloIn = spring({ frame: f, fps, config: { damping: 16 } });
  const hits = [sec(0.6), sec(2.6), sec(4.6)];
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 300, ...exit }}>
      <div style={{ ...label, opacity: tituloIn }}>Cómo aplicarlo hoy</div>
      <div
        style={{
          fontFamily: SANS,
          fontWeight: 900,
          fontSize: 110,
          marginTop: 14,
          letterSpacing: "-0.03em",
          opacity: tituloIn,
          ...GOLD_TEXT,
        }}
      >
        3 PASOS
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 34, marginTop: 80, width: 920 }}>
        {ep.pasos.map((p, i) => {
          const s = spring({ frame: f - hits[i], fps, config: { damping: 16, stiffness: 120 } });
          if (f < hits[i]) return <div key={i} style={{ height: 0 }} />;
          const glow = interpolate(f - hits[i], [0, 8, 40], [0, 1, 0.3], clamp);
          return (
            <div
              key={i}
              style={{
                display: "flex",
                gap: 34,
                alignItems: "flex-start",
                padding: "36px 40px",
                borderRadius: 28,
                background: "rgba(255, 246, 229, 0.07)",
                border: `2px solid rgba(245,201,106,${0.2 + glow * 0.5})`,
                boxShadow: `0 0 ${50 * glow}px rgba(245,201,106,${0.35 * glow})`,
                opacity: s,
                transform: `translateY(${(1 - s) * 60}px)`,
              }}
            >
              <div
                style={{
                  width: 84,
                  height: 84,
                  flexShrink: 0,
                  borderRadius: "50%",
                  background: `linear-gradient(180deg, ${C.gold}, ${C.amber})`,
                  color: C.night,
                  fontFamily: SANS,
                  fontWeight: 900,
                  fontSize: 46,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {i + 1}
              </div>
              <div>
                <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 52, color: C.cream, lineHeight: 1.1 }}>
                  {p.titulo}
                </div>
                <div
                  style={{
                    fontFamily: SERIF,
                    fontStyle: p.cita ? "italic" : "normal",
                    fontSize: 36,
                    color: C.muted,
                    marginTop: 10,
                    lineHeight: 1.3,
                  }}
                >
                  {p.cita ? `“${p.detalle}”` : p.detalle}
                  {p.cita && <span style={{ color: C.gold, fontStyle: "normal", fontWeight: 700 }}> — {p.cita}</span>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ── Escena 6: cierre ──
const IconoCompartir: React.FC = () => (
  <svg width={110} height={110} viewBox="0 0 24 24" fill="none" stroke={C.gold} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
    <path d="M16 6l-4-4-4 4" />
    <path d="M12 2v13" />
  </svg>
);

const Cierre: React.FC<{ ep: Episodio }> = ({ ep }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const icon = spring({ frame: f, fps, config: { damping: 10, stiffness: 140 } });
  const t = spring({ frame: f - 10, fps, config: { damping: 16 } });
  const sub = interpolate(f, [35, 50], [0, 1], clamp);
  const bob = Math.sin(f / 8) * 8;
  const out = interpolate(f, [sec(T.fin - T.cierre) - 18, sec(T.fin - T.cierre)], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 90, opacity: out }}>
      <div style={{ transform: `scale(${icon}) translateY(${bob}px)`, filter: "drop-shadow(0 0 30px rgba(245,201,106,0.6))" }}>
        <IconoCompartir />
      </div>
      <div
        style={{
          fontFamily: SANS,
          fontWeight: 900,
          fontSize: 84,
          color: C.cream,
          textAlign: "center",
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
          marginTop: 50,
          opacity: t,
          transform: `translateY(${(1 - t) * 30}px)`,
        }}
      >
        {ep.cierre}
      </div>
      <div style={{ ...label, marginTop: 50, opacity: sub }}>{ep.cierreSub}</div>
    </AbsoluteFill>
  );
};

export const Ensenanza: React.FC<{ ep: Episodio; audio: string }> = ({ ep, audio }) => (
  <AbsoluteFill style={{ background: C.night }}>
    <Cielo />
    <Sequence from={0} durationInFrames={sec(T.problema)}>
      <Gancho ep={ep} />
    </Sequence>
    <Sequence from={sec(T.problema)} durationInFrames={sec(T.versiculo - T.problema)}>
      <Problema ep={ep} />
    </Sequence>
    <Sequence from={sec(T.versiculo)} durationInFrames={sec(T.pasos - T.versiculo)}>
      <Versiculo
        texto={ep.versiculo.texto}
        cita={ep.versiculo.cita}
        titulo="Lo que dice Dios"
        dur={sec(T.pasos - T.versiculo)}
      />
    </Sequence>
    <Sequence from={sec(T.pasos)} durationInFrames={sec(T.promesa - T.pasos)}>
      <Pasos ep={ep} />
    </Sequence>
    <Sequence from={sec(T.promesa)} durationInFrames={sec(T.cierre - T.promesa)}>
      <Versiculo
        texto={ep.promesa.texto}
        cita={ep.promesa.cita}
        titulo="Su promesa para ti"
        dur={sec(T.cierre - T.promesa)}
        grande
      />
    </Sequence>
    <Sequence from={sec(T.cierre)} durationInFrames={sec(T.fin - T.cierre)}>
      <Cierre ep={ep} />
    </Sequence>
    <Audio src={staticFile(audio)} />
  </AbsoluteFill>
);
