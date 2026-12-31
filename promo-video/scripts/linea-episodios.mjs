// Calcula la línea de tiempo de cada episodio a partir de lo que dura cada toma de voz.
// Lee src/cansado/episodios/episodios.json y escribe src/cansado/episodios/lineas.json,
// que usan el video (Final.tsx) y el generador de música (make-audio-final.mjs).
//
// Por cada episodio genera dos versiones:
//   <id>       versión larga (43–49 s)
//   <id>-30    versión corta (~30 s): sin "QUÉDATE", sin "Jesús NO dijo" ni "Repite conmigo",
//              pausas más cortas y un cierre de una sola frase.
// La larga de "cansancio" (lineaFija) conserva los tiempos ajustados a mano de src/cansado/final/linea.json.
// Uso: node scripts/linea-episodios.mjs
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const raiz = new URL("..", import.meta.url).pathname;
const datos = JSON.parse(readFileSync(`${raiz}src/cansado/episodios/episodios.json`, "utf8"));
const fija = JSON.parse(readFileSync(`${raiz}src/cansado/final/linea.json`, "utf8"));

const dur = (ruta) =>
  Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", `${raiz}public/${ruta}`]).toString());
const r2 = (x) => Math.round(x * 100) / 100;

const C = datos.voces.compartidas;
const compartida = (n) => `voz2/${C[n]}`;
const CTA_CORTO = "voz2/17-cta-corto.mp3";

// Tomas de voz de cada episodio: gancho, 4 cargas, versículo, mentira, 3 frases del centro, oración
const tomas = (ep) => {
  if (ep.lineaFija) {
    const f = (n) => `voz2/${fija.voz[n].archivo}`;
    return { gancho: f(0), cargas: [f(1), f(2), f(3), f(4)], verso: f(6), mentira: f(8), medio: [f(9), f(10), f(11)], oracion: f(13) };
  }
  const v = (n) => `eps/${ep.id}/${n}.mp3`;
  return { gancho: v("01"), cargas: ["02", "03", "04", "05"].map(v), verso: v("06"), mentira: v("07"), medio: ["08", "09", "10"].map(v), oracion: v("11") };
};

const construir = (ep, corto) => {
  const T = tomas(ep);
  const voz = [];
  const pon = (archivo, en) => {
    voz.push({ archivo, en: r2(en) });
    return dur(archivo);
  };
  // Pausas de cada versión
  const P = corto
    ? { cargasDesde: 1.6, entreCargas: 0.08, cargaMin: 0.5, alLago: 0.5, entreFrases: 0.4, antesOracion: 0.4, vueloSuelta: 1.0, sueltaAmen: 1.65, amenCuarto: 0.8 }
    : { cargasDesde: 1.9, entreCargas: 0.12, cargaMin: 0.55, alLago: 0.9, entreFrases: 0.9, antesOracion: 1.0, vueloSuelta: 1.2, sueltaAmen: 2.8, amenCuarto: 1.6 };
  const ev = { corto };

  // 1. Gancho
  ev.caida = 0;
  const g = pon(T.gancho, corto ? 0.1 : 0.15);
  // 2. Las cuatro cargas, una por toma
  let t = Math.max(P.cargasDesde, (corto ? 0.1 : 0.15) + g + (corto ? 0.12 : 0.2));
  ev.cargas = [];
  T.cargas.forEach((archivo) => {
    ev.cargas.push(r2(t));
    t += Math.max(pon(archivo, t) + P.entreCargas, P.cargaMin);
  });
  // 3. Promesa "QUÉDATE" (solo en la larga) y versículo
  if (corto) {
    ev.versiculo = r2(t + 0.25);
    ev.quedate = r2(ev.versiculo - 0.7); // sin texto ni voz: solo marca cuándo levanta la cabeza
  } else {
    ev.quedate = r2(t + 0.15);
    ev.versiculo = r2(ev.quedate + pon(compartida("quedate"), ev.quedate) + 0.4);
  }
  ev.versoVoz = r2(ev.versiculo + (corto ? 0.15 : 0.2));
  ev.versoFin = r2(ev.versoVoz + pon(T.verso, ev.versoVoz));
  // 4. Larga: "Jesús NO dijo" + mentira tachada. Corta: golpe y medio segundo de negro.
  if (corto) {
    ev.noDijo = r2(ev.versoFin + 0.15);
    ev.sello = r2(ev.noDijo + 0.3);
    ev.tachado = r2(ev.noDijo + 0.5);
    ev.negro = r2(ev.noDijo + 0.8);
    ev.lago = r2(ev.negro + 0.35);
  } else {
    ev.noDijo = r2(ev.versoFin + 1.4);
    pon(compartida("nodijo"), ev.noDijo + 0.1);
    ev.sello = r2(ev.noDijo + 1.0);
    ev.tachado = r2(ev.sello + 0.1 + pon(T.mentira, ev.sello + 0.1) + 0.2);
    ev.negro = r2(ev.tachado + 1.2);
    ev.lago = r2(ev.negro + 0.5);
  }
  // 5. Jesús habla (o la enseñanza), una frase por vez
  ev.medio = [];
  t = ev.lago + P.alLago;
  let fin = t;
  T.medio.forEach((archivo, i) => {
    ev.medio.push(r2(i === 0 ? ev.lago : t - 0.25)); // el texto entra un poco antes que la voz
    fin = t + pon(archivo, t);
    t = fin + P.entreFrases;
  });
  ev.camina = ev.medio[1];
  ev.noTeToca = ev.medio[2];
  // 6. "Repite conmigo" (solo en la larga) + oración
  if (corto) {
    ev.entrego = r2(fin + P.antesOracion);
    ev.repite = r2(ev.entrego - 0.3); // sin texto ni voz: solo marca cuándo se acerca la cámara
  } else {
    ev.repite = r2(fin + P.antesOracion);
    pon(compartida("repite"), ev.repite + 0.1);
    ev.entrego = r2(ev.repite + 1.3);
  }
  ev.entregoVoz = r2(ev.entrego + 0.1);
  ev.entregoFin = r2(ev.entregoVoz + pon(T.oracion, ev.entregoVoz));
  // 7. Las cargas vuelan a la estrella (solo con música) y Amén
  ev.vuelan = r2(ev.entregoFin - 0.3);
  ev.suelta = r2(ev.vuelan + P.vueloSuelta);
  ev.amen = r2(ev.suelta + P.sueltaAmen);
  pon(compartida("amen"), ev.amen + (corto ? 0.1 : 0.2));
  ev.acorde = r2(ev.amen + (corto ? 0.5 : 1.0));
  ev.cuarto = r2(ev.amen + P.amenCuarto);
  // 8. Llamado final
  if (corto) {
    pon(CTA_CORTO, ev.cuarto + 0.25);
    ev.ctaPregunta = r2(ev.cuarto + 0.1);
    ev.ctaEscribe = r2(ev.cuarto + 0.5);
    ev.ctaEnvia = r2(ev.cuarto + 1.4);
    ev.guardalo = r2(ev.cuarto + 2.1);
    ev.ctaCuenta = r2(ev.cuarto + 2.5);
  } else {
    pon(compartida("cta"), ev.cuarto + 0.4);
    ev.ctaPregunta = r2(ev.cuarto + 0.4);
    ev.ctaEscribe = r2(ev.cuarto + 1.4);
    ev.ctaEnvia = r2(ev.cuarto + 3.2);
    ev.guardalo = r2(ev.cuarto + 4.3);
    ev.ctaCuenta = r2(ev.cuarto + 5.1);
  }
  const total = Math.ceil((ev.cuarto + (corto ? 3.6 : 7.8)) * 10) / 10;
  return { total, eventos: ev, voz };
};

// Versión rápida (~11 s): empieza con Jesús hablando en el primer cuadro.
// Usa la misma línea de la corta y arranca a verla desde `inicio` (lo anterior no se muestra);
// los tiempos siguen siendo absolutos, así los personajes y el lago no cambian.
const construirRapido = (ep, corta) => {
  const T = tomas(ep);
  const ev = { ...corta.eventos };
  const inicio = r2(ev.lago + 1.8);
  const voz = [];
  const pon = (archivo, en) => {
    voz.push({ archivo, en: r2(en) });
    return en + dur(archivo);
  };
  const PAUSA = 0.2;
  let t = inicio + 0.02;
  ev.medio = [];
  const habla = T.medio.map((archivo, i) => {
    ev.medio.push(r2(i === 0 ? inicio : t - 0.12));
    const desde = t;
    const hasta = pon(archivo, t);
    t = hasta + PAUSA;
    return [r2(desde), r2(hasta)];
  });
  ev.camina = ev.medio[1];
  ev.noTeToca = ev.medio[2];
  ev.entrego = r2(t - 0.1);
  ev.repite = r2(Math.max(ev.entrego - 0.2, ev.noTeToca + 1.05));
  ev.entregoVoz = r2(t);
  ev.entregoFin = r2(pon(T.oracion, t));
  ev.vuelan = r2(ev.entregoVoz + 0.7);
  ev.suelta = r2(Math.max(ev.entregoFin - 0.2, ev.vuelan + 0.9));
  ev.cta = r2(ev.entregoFin + 0.3);
  const fin = pon(CTA_CORTO, ev.cta + 0.05);
  ev.amen = r2(ev.suelta + 1.65);
  ev.acorde = r2(ev.amen + 0.05);
  const total = Math.ceil(Math.max(fin + 0.7, ev.suelta + 2.7) * 10) / 10;
  ev.cuarto = r2(total + 2); // el cuarto no se llega a ver
  ev.ctaPregunta = ev.ctaEscribe = ev.ctaEnvia = ev.guardalo = ev.ctaCuenta = ev.cta;
  return { total, inicio, habla, eventos: ev, voz };
};

const lineas = {};
for (const ep of datos.episodios) {
  if (ep.soloRapido) {
    // Solo existe la versión rápida: no usa nada de lo anterior a `inicio`
    lineas[`${ep.id}-rapido`] = construirRapido(ep, lineas["culpa-30"]);
    continue;
  }
  if (ep.lineaFija) {
    // Larga: mismos tiempos del corte final ya aprobado
    const e = fija.eventos;
    lineas[ep.id] = {
      total: fija.total,
      eventos: {
        corto: false,
        ...e,
        medio: [e.lago, e.camina, e.noTeToca],
        ctaPregunta: r2(e.cuarto + 0.4),
        ctaEscribe: r2(e.cuarto + 1.4),
        ctaEnvia: r2(e.cuarto + 3.2),
        ctaCuenta: r2(e.guardalo + 0.8),
      },
      voz: fija.voz.map((v) => ({ archivo: `voz2/${v.archivo}`, en: v.en })),
    };
  } else {
    lineas[ep.id] = construir(ep, false);
  }
  lineas[`${ep.id}-30`] = construir(ep, true);
  lineas[`${ep.id}-rapido`] = construirRapido(ep, lineas[`${ep.id}-30`]);
}

writeFileSync(`${raiz}src/cansado/episodios/lineas.json`, JSON.stringify(lineas, null, 2) + "\n");
for (const [id, l] of Object.entries(lineas)) console.log(id.padEnd(14), `${(l.total - (l.inicio ?? 0)).toFixed(1)} s`);
