// Calcula la línea de tiempo de cada episodio a partir de lo que dura cada toma de voz.
// Lee src/cansado/episodios/episodios.json y escribe src/cansado/episodios/lineas.json,
// que usan el video (Episodio.tsx) y el generador de música (make-audio-final.mjs).
// El episodio "cansancio" (lineaFija) conserva los tiempos ajustados a mano de src/cansado/final/linea.json.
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

const lineas = {};
for (const ep of datos.episodios) {
  if (ep.lineaFija) {
    // Mismos tiempos del corte final ya aprobado; las voces están en voz2/
    lineas[ep.id] = {
      total: fija.total,
      eventos: { ...fija.eventos, medio: [fija.eventos.lago, fija.eventos.camina, fija.eventos.noTeToca] },
      voz: fija.voz.map((v) => ({ archivo: `voz2/${v.archivo}`, en: v.en })),
    };
    continue;
  }
  const v = (n) => `eps/${ep.id}/${n}.mp3`;
  const voz = [];
  const pon = (archivo, en) => {
    voz.push({ archivo, en: r2(en) });
    return dur(archivo);
  };
  const ev = {};

  // 1. Gancho
  ev.caida = 0;
  const g = pon(v("01"), 0.15);
  // 2. Las cuatro cargas, una por toma
  let t = Math.max(1.9, 0.15 + g + 0.2);
  ev.cargas = [];
  for (let i = 0; i < 4; i++) {
    ev.cargas.push(r2(t));
    const d = pon(v(String(2 + i).padStart(2, "0")), t);
    t += Math.max(d + 0.12, 0.55);
  }
  // 3. Promesa
  ev.quedate = r2(t + 0.15);
  const dq = pon(compartida("quedate"), ev.quedate);
  // 4. Versículo
  ev.versiculo = r2(ev.quedate + dq + 0.4);
  ev.versoVoz = r2(ev.versiculo + 0.2);
  ev.versoFin = r2(ev.versoVoz + pon(v("06"), ev.versoVoz));
  // 5. "Jesús NO dijo" + mentira tachada + negro
  ev.noDijo = r2(ev.versoFin + 1.4);
  pon(compartida("nodijo"), ev.noDijo + 0.1);
  ev.sello = r2(ev.noDijo + 1.0);
  ev.tachado = r2(ev.sello + 0.1 + pon(v("07"), ev.sello + 0.1) + 0.2);
  ev.negro = r2(ev.tachado + 1.2);
  ev.lago = r2(ev.negro + 0.5);
  // 6. Jesús habla (lento, con pausas)
  ev.medio = [];
  t = ev.lago + 0.9;
  let fin = t;
  ["08", "09", "10"].forEach((n, i) => {
    const desde = i === 0 ? ev.lago : t - 0.3; // el texto entra un poco antes que la voz
    ev.medio.push(r2(desde));
    const d = pon(v(n), t);
    fin = t + d;
    t = fin + 0.9;
  });
  ev.camina = ev.medio[1];
  ev.noTeToca = ev.medio[2];
  // 7. Repite conmigo + oración
  ev.repite = r2(fin + 1.0);
  pon(compartida("repite"), ev.repite + 0.1);
  ev.entrego = r2(ev.repite + 1.3);
  ev.entregoVoz = r2(ev.entrego + 0.1);
  ev.entregoFin = r2(ev.entregoVoz + pon(v("11"), ev.entregoVoz));
  // 8. Las cargas vuelan a la estrella (casi 3 s solo con música) y Amén
  ev.vuelan = r2(ev.entregoFin - 0.3);
  ev.suelta = r2(ev.vuelan + 1.2);
  ev.amen = r2(ev.suelta + 2.8);
  pon(compartida("amen"), ev.amen + 0.2);
  ev.acorde = r2(ev.amen + 1.0);
  ev.cuarto = r2(ev.amen + 1.6);
  // 9. Llamado final
  pon(compartida("cta"), ev.cuarto + 0.4);
  ev.guardalo = r2(ev.cuarto + 4.3);
  const total = Math.ceil((ev.cuarto + 7.8) * 10) / 10;

  lineas[ep.id] = { total, eventos: ev, voz };
}

writeFileSync(`${raiz}src/cansado/episodios/lineas.json`, JSON.stringify(lineas, null, 2) + "\n");
for (const [id, l] of Object.entries(lineas)) console.log(id.padEnd(10), `${l.total.toFixed(1)} s`);
