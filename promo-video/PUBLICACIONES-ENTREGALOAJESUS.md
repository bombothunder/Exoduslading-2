# @entregaloajesus: semana 1

Un video por día, a la misma hora, en TikTok e Instagram Reels.
Subí el **MP4 original** a cada red (nunca un video descargado de TikTok a Instagram).

Los videos están en `promo-video/Renders/entregaloajesus/`.

Hashtags base (los mismos en todos): `#reflexionescristianas #animacionescristianas #diosteama #jesus #parati`

---

## Día 1: Cansancio · `Ep1-cansancio.mp4`
**Portada:** ¿Cansado de cargarlo todo solo?

**Texto:**
> ¿Cansado de cargarlo todo solo? 😮‍💨
> Jesús no te pidió que lo arreglaras primero. Te dijo: ven así como estás. 🙏
> Si se la entregaste, escribe AMÉN 👇 y envíaselo a alguien cansado.
>
> #reflexionescristianas #animacionescristianas #diosteama #jesus #parati #descanso

## Día 2: Miedo · `Ep2-miedo.mp4`
**Portada:** ¿Tienes miedo de lo que viene?

**Texto:**
> ¿Tienes miedo de lo que viene? 😟
> Tú no sabes lo que viene. Él sí, y ya está ahí. (Isaías 41:10) 🙏
> Si se lo entregaste, escribe AMÉN 👇 y envíaselo a alguien con miedo.
>
> #reflexionescristianas #animacionescristianas #diosteama #jesus #parati #notemas

## Día 3: Ansiedad · `Ep3-ansiedad.mp4`
**Portada:** ¿Tu mente no se apaga ni de noche?

**Texto:**
> ¿Tu mente no se apaga ni de noche? 🌙
> Él no duerme, para que tú sí puedas descansar. (Filipenses 4:6) 🙏
> Si se lo entregaste, escribe AMÉN 👇 y envíaselo a alguien que no para de pensar.
>
> #reflexionescristianas #animacionescristianas #diosteama #jesus #parati #ansiedad

## Día 4: Soledad · `Ep4-soledad.mp4`
**Portada:** ¿Te sientes solo aunque estés rodeado?

**Texto:**
> ¿Te sientes solo aunque estés rodeado? 💔
> Nunca estuviste solo. Él va delante de ti. (Deuteronomio 31:8) 🙏
> Escribe AMÉN 👇 y envíaselo a alguien que se siente solo.
>
> #reflexionescristianas #animacionescristianas #diosteama #jesus #parati #soledad

## Día 5: Culpa · `Ep5-culpa.mp4`
**Portada:** ¿Sigues cargando lo que hiciste?

**Texto:**
> ¿Sigues cargando lo que hiciste? 😔
> No tienes que merecerlo. Él ya pagó por eso. (1 Juan 1:9) 🙏
> Si lo soltaste, escribe AMÉN 👇 y envíaselo a alguien que no se perdona.
>
> #reflexionescristianas #animacionescristianas #diosteama #jesus #parati #perdon

## Día 6: Dinero · `Ep6-dinero.mp4`
**Portada:** ¿Las cuentas no te dejan dormir?

**Texto:**
> ¿Las cuentas no te dejan dormir? 💸
> No todo depende de ti. Él sabe lo que necesitas antes de que se lo pidas. (Mateo 6:33) 🙏
> Escribe AMÉN 👇 y envíaselo a alguien con deudas.
>
> #reflexionescristianas #animacionescristianas #diosteama #jesus #parati #provision

## Día 7: Tristeza · `Ep7-tristeza.mp4`
**Portada:** ¿Tienes el corazón roto?

**Texto:**
> ¿Tienes el corazón roto? 💔
> No tienes que estar bien siempre. Él está cerca de los quebrantados. (Salmos 34:18) 🙏
> Escribe AMÉN 👇 y envíaselo a alguien que está sufriendo.
>
> #reflexionescristianas #animacionescristianas #diosteama #jesus #parati #tristeza

---

## Bio sugerida (TikTok e Instagram)
> Lo que sea que estés cargando, entrégaselo a Él 🙏
> Un video nuevo cada día · Escribe AMÉN si lo necesitabas

## Cómo hacer más episodios
1. Agregá un episodio en `src/cansado/episodios/episodios.json` (gancho, 4 cargas, versículo, mentira, 3 frases de Jesús, oración) y sus textos de voz en `voces.porEpisodio`.
2. Generá las 11 tomas de voz en `public/eps/<id>/01.mp3 … 11.mp3`.
3. `node scripts/linea-episodios.mjs && node scripts/make-audio-final.mjs <id>`
4. `npx remotion render Ep8-<id> Renders/entregaloajesus/Ep8-<id>.mp4 --codec=h264`
