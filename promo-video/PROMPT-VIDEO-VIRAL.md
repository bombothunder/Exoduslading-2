# Prompt maestro: videos cristianos animados para TikTok y Reels

## 1. Resumen de lo que aprendimos

**Lo que ya hicimos** ("Cansado de cargarlo todo", Mateo 11:28)
- La versión de 60 s con solo texto se veía linda, pero era lenta.
- El revisor de calidad le puso **4,5/10** en retención. Marcó tres momentos donde la gente se iría: el primer segundo, en que no pasaba nada, y dos tramos de 8 a 9 s con la imagen quieta.
- La versión final de **43 s** tiene un gancho cada 2 a 5 s. Tiene etiquetas de carga sincronizadas con la voz, versículo en karaoke, un "Jesús **NO** dijo" con un sello tachado, un corte a negro, "Repite conmigo", las cargas volando a la luz y un llamado a escribir AMÉN.

**Lo que funciona en TikTok** (búsqueda de diciembre de 2026, animaciones cristianas en español)
| Patrón | Ejemplo real |
|---|---|
| **Dios o Jesús le habla directo a la persona** ("hijo"), con pocas frases y silencios | @ignanimados, "Entrega tus cargas": 4,1 M vistas |
| **Cortos de 18 a 40 s**: son los que tienen más likes y guardados en proporción a sus vistas | @sadmonarchanim (37 s): 8,1 M vistas, 27 % de likes. @mjosa_illustrator (38 s): 11,3 M vistas |
| **Abren con una frase de identificación** ("A veces uno carga con cosas que nadie ve…") | @andres__jx: 5,7 M vistas |
| **Muchísimos guardados y compartidos**: el contenido se guarda "para después" y se manda a alguien | Entre 100 mil y 310 mil guardados por video |
| **Historia con giro**: la gente aguanta un video largo si hay relato | @jasmimcuentos (fábula de 156 s): 29,5 M vistas |

**La fórmula:** arranque rápido y con ganchos, como nuestro video, y un centro **íntimo y lento**, como los virales, con Jesús hablando en primera persona y un silencio. Se cierra con un llamado a comentar, guardar y compartir.

---

## 2. Prompt para copiar y pegar

> Reemplazá lo que está entre `[CORCHETES]`. Al final hay un ejemplo completo.

```
Usá la skill de Remotion para crear un video vertical cristiano animado para TikTok e Instagram Reels.
Explicame en simple cada paso.

=== DATOS DEL EPISODIO ===
Tema (el problema de la persona): [Cansancio / Ansiedad / Miedo / Soledad / Culpa / Dinero]
Frase gancho (identificación, máximo 7 palabras, como pregunta): "[¿Cansado de cargarlo todo solo?]"
4 cargas concretas (1 palabra cada una, en MAYÚSCULAS): [DEUDAS, CULPA, MIEDO, TRABAJO]
Versículo (Reina-Valera 1960, texto exacto): "[texto]" — [Libro cap:vers]
Mentira que la gente cree (para tachar): "[Arréglalo primero y luego ven]"
Lo que Jesús le dice en primera persona (2 a 4 frases cortas, le habla de "hijo" o "hija"):
  "[Hijo, dame eso que cargas.]"
  "[No tienes que poder con todo.]"
  "[Yo estoy aquí.]"
Oración para repetir (una línea): "[Señor, hoy te entrego mi carga.]"

=== FORMATO ===
- 1080x1920, 30 fps, H.264, en español.
- Hacé DOS versiones de la misma historia: una CORTA de 30 s y una LARGA de 45 s.
- Todos los tiempos van en un solo archivo JSON (linea.json), que leen el video y el script de audio,
  para poder ajustar todo desde un lugar.
- Cada escena es un componente aparte.
- Dejá el texto en el tercio superior y el personaje abajo, sin nada importante en los 250 px de abajo
  ni en la franja derecha (ahí van los botones de TikTok).

=== ESTRUCTURA DE 30 s (adaptá la de 45 s estirando el centro) ===
0,0–1,5 s  GANCHO: la frase gancho ya está completa en el PRIMER cuadro (nada de pantalla vacía).
           Pasa algo físico de inmediato: una mochila enorme cae sobre el personaje, con golpe y sacudida de cámara.
1,5–4 s    LAS CARGAS: las 4 etiquetas aparecen una por una pegadas a la mochila, cada una con un "pop",
           sincronizadas con la voz que las nombra. El personaje se encorva más con cada una.
4–6 s      PROMESA: "Quédate. Al final, la soltamos juntos." (genera intriga y se cumple al final).
6–11 s     VERSÍCULO en karaoke: las palabras se iluminan mientras la voz las lee y las 2 o 3 palabras clave
           quedan en un recuadro dorado. Zoom lento de cámara. Abajo, chico: la cita.
11–14 s    GIRO: "Jesús NO dijo:" (el NO en rojo), con un acercamiento brusco y la música que se corta.
           La mentira cae como un sello y se tacha con una X roja, con sonido de tachado.
14–14,5 s  CORTE A NEGRO con silencio total (reinicia la atención).
14,5–22 s  JESÚS HABLA (el centro íntimo): destello y cambio a un paisaje de noche con una estrella grande.
           Jesús abre los brazos y dice sus frases en primera persona, LENTO, con una pausa entre cada una.
           Poco texto en pantalla: solo la frase que está diciendo.
22–25 s    SILENCIO DE 2 a 3 s: solo música. Las etiquetas vuelan una por una hacia la estrella y después
           sube la mochila. El personaje se endereza, cierra los ojos y sonríe.
25–30 s    LLAMADO: en su cuarto, rezando. "¿Se la entregaste? Escribe AMÉN 👇" (AMÉN en recuadro, rebotando),
           "envíaselo a alguien que lo necesite" y "Guárdalo para el día que pese más".
(Versión de 45 s: sumá "Repite conmigo:" con un acercamiento a la cara y la oración en karaoke antes del silencio,
 y un "Amén." grande con un segundo de silencio y un acorde.)

=== ESTILO VISUAL ===
- Personajes de caricatura con sombreado suave y trazo oscuro grueso, cabeza grande y ojos expresivos.
  El protagonista es un hombre con barba y camisa de jean. Jesús lleva túnica blanca, faja dorada, pelo largo y un aura suave.
- Fondos dibujados por escena: ciudad de noche con ventanas encendidas y farolas (problema),
  lago de noche con una estrella que se refleja en el agua (encuentro con Jesús), cuarto acogedor
  con ventana y luna (cierre). Pasá de uno a otro con fundido.
- Paleta de azul noche a dorado; la luz crece hacia el final.
- Tipografía sans serif bold, grande, centrada, con sombra suave. Las palabras clave en un recuadro dorado inclinado -2°.
- Nada de personajes, música ni clips con derechos de autor.

=== SONIDO ===
- Voz en off en español, masculina, cálida y pausada (si hay ElevenLabs disponible, usá
  eleven_multilingual_v2 y aceleralo 1,1x en la parte rápida, pero NO en las frases de Jesús).
  Recortá los silencios del principio y el final de cada toma y medí cuánto dura cada clip
  antes de fijar los tiempos.
- Música y efectos generados con código, libres de derechos: un golpe para la mochila, un pop por etiqueta,
  un boom para el "NO", un sello, un tachado, un brillo al llegar al lago, una subida de sonido y campanitas
  cuando las cargas vuelan, y un pop para AMÉN.
- La música baja cuando habla la voz, se corta en el "NO dijo" y en el negro, y vuelve completa en el lago.

=== CONTROL DE CALIDAD ===
1. Antes de renderizar, mostrame una hoja de cuadros de cada momento clave (incluido el cuadro 0) y revisá
   que el texto se lea, que nada tape la cara y que no queden destellos prendidos.
2. Pedile a un agente revisor de retención que puntúe el guion de 1 a 10 y diga dónde se iría la gente.
   Corregí todo lo que esté por debajo de 8.
3. Renderizá las dos versiones, verificalas con ffprobe (duración, 1080x1920, h264 y aac) y medí el
   volumen cada medio segundo: no puede haber baches de silencio fuera de los que son a propósito.
4. Guardá los MP4 en Renders/ y mostrámelos en el chat. Decime qué no pudiste verificar (por ejemplo, escuchar el audio).

=== TEXTO PARA LA PUBLICACIÓN ===
Al final dame: el texto de la publicación (con la frase gancho al principio), 5 hashtags
(#reflexionescristianas #animacionescristianas #diosteama #jesus #parati) y el texto de portada.
```

---

## 3. Ejemplo completo: episodio "Miedo"

```
Tema: Miedo
Frase gancho: "¿Tienes miedo de lo que viene?"
4 cargas: FUTURO, SALUD, DINERO, SOLEDAD
Versículo (RV1960): "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo;
  siempre te ayudaré." — Isaías 41:10
Mentira para tachar: "Tienes que ser fuerte tú solo."
Jesús en primera persona:
  "Hijo, mírame."
  "No sabes lo que viene. Yo sí."
  "Y ya estoy ahí."
Oración para repetir: "Señor, hoy pongo mi futuro en tus manos."
```

Otros temas listos para la serie:
- **Ansiedad:** Filipenses 4:6-7
- **Soledad:** Deuteronomio 31:8
- **Culpa:** 1 Juan 1:9
- **Dinero:** Mateo 6:33
- **Cansancio:** Mateo 11:28 (ya hecho)
