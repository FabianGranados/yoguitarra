# Yo Guitarra

Afinador de precisión, acordes que suenan, metrónomo y tu repertorio. Para quien está empezando y para quien vive de esto.

Todo ocurre en el navegador: no hay servidor, no se sube audio a ningún lado, no hay cuenta ni anuncios, y funciona sin conexión.

---

## Las cuatro herramientas

### Afinador

Motor **YIN** (autocorrelación con media acumulada normalizada e interpolación parabólica), ventana adaptativa según el registro del instrumento — 2048 muestras para guitarra, hasta 8192 para bajo de cinco cuerdas. Filtros paso alto y paso bajo alrededor del rango útil, compuerta de ruido y mediana móvil.

El micrófono se abre con `echoCancellation`, `noiseSuppression` y `autoGainControl` **desactivados**: los tres están pensados para voz y destruyen la señal de una cuerda pulsada.

**Lee el sostenido, no el ataque.** Al golpear, la cuerda sube varios cents durante los primeros milisegundos y luego cae. El sistema detecta el transitorio, lo descarta, y solo da veredicto en firme cuando la lectura se estabiliza por debajo de 2,5 ¢ de dispersión. Mientras tanto la pantalla se atenúa y dice *Leyendo*.

**Estroboscopio de doble banda.** Las bandas se desplazan a la derecha si la nota está sostenida y a la izquierda si está bemol, a velocidad proporcional al error; cuando se congelan, está en tono. La banda inferior corre cinco veces más rápido: es la que resuelve los últimos cents, donde una aguja ya no distingue nada.

**Afinaciones endulzadas.** El temperamento igual es un compromiso: clavar las seis cuerdas en 0,0 ¢ deja ásperas las terceras de los acordes abiertos. Hay desviaciones por cuerda, con esquemas de partida editables uno a uno.

**Pasadas.** Tensar una cuerda curva el mástil y mueve a las demás — con puente flotante es brutal. El afinador lleva la cuenta y no da el instrumento por listo hasta completar una pasada entera sin correcciones.

**Además:** modo automático, cuerda fija y cromático · referencia A4 de 415 a 466 Hz · cejilla hasta el traste 12 · modo armónico (traste 12) · modo zurdo · nombres en letras o en solfeo · tono de referencia · selección de entrada de audio · pantalla que no se apaga mientras afinas.

**Instrumentos.** Guitarra de 6, 7 y 12 cuerdas · bajo de 4, 5 y 6 · ukelele soprano, sol grave y barítono · tiple colombiano · cuatro venezolano · mandolina · banjo de 5 · violín · viola · violonchelo.

### Acordes

Cuarenta formas de guitarra con digitación numerada, diagrama en SVG y **sonido real**: síntesis de cuerda pulsada por Karplus-Strong, generada en el navegador — ni un solo archivo de audio que descargar.

Cada acorde trae el truco concreto que lo hace salir, qué cuerdas no suenan y en qué progresiones aparece. Filtros por familia y por dificultad, búsqueda, y modo zurdo que voltea todos los diagramas.

**Progresiones para acompañar:** nueve ruedas reales — los cuatro acordes del pop, la cadencia andaluza, doce compases de blues, el giro de bambuco, color de bossa — con reproductor que rasguea, marca el compás y te va diciendo qué acorde viene.

**Entrenador de cambios:** eliges dos acordes y un tempo, y la app cuenta cuántos cambios por minuto haces. Lo que cuesta no es el acorde, es el cambio.

### Metrónomo

Programado contra el reloj de audio con ventana de anticipación de 150 ms: `setInterval` se retrasa en cuanto el navegador tiene otra cosa que hacer, y un metrónomo que cojea no sirve.

Compases de 2/4, 3/4, 4/4, 6/8, 5/4 y 7/8 con sus acentos · subdivisiones hasta semicorcheas · tempo por golpeo con descarte de golpes despistados · tres timbres · **entrenador progresivo** que sube el tempo solo cada tantos compases hasta un techo · **compases mudos**, que callan el clic cada N compases para que sigas tú.

### Biblioteca

Tu repertorio, guardado **en tu dispositivo**. Acepta PDF, imágenes, tablatura en texto, MusicXML, archivos de Guitar Pro y MIDI.

Cada pieza guarda su ficha: instrumento, afinación, cejilla, referencia A4, tempo objetivo, tempo actual, etiquetas y notas de estudio. Desde ahí, **Afinar para esta pieza** abre el afinador ya configurado, y **Estudiar con metrónomo** lo abre al tempo apuntado.

---

## Dos modos, no cinco

Un afinador estroboscópico con afinaciones endulzadas y una persona que ayer compró su primera guitarra no caben en la misma pantalla. La app tiene un interruptor arriba a la derecha:

- **Aprendiz** — solo lo esencial, más una guía que va diciendo qué cuerda toca ahora y hacia dónde girar la clavija. Desaparecen el estroboscopio fino, las pasadas, la referencia A4, los endulzados y la sensibilidad.
- **Taller** — todo a la vista.

No es un tutorial que se ve una vez: es divulgación progresiva real, y se cambia en cualquier momento sin perder nada.

---

## Accesibilidad

- Contraste AA verificado en los dos temas, claro y oscuro.
- **El color nunca es el único indicador**: cada estado del afinador lleva icono, palabra y posición en la escala. «Tensa · sube» se entiende sin distinguir verde de ámbar.
- Región `aria-live` que anuncia la nota y la orden solo cuando cambian, para no interrumpir a cada cuadro.
- Objetivos táctiles de 44 px o más, con 8 px de separación.
- Anillo de foco visible en todo lo interactivo y orden de tabulación coherente. Enlace de salto al contenido en cada página.
- `prefers-reduced-motion` respetado: se congelan las animaciones y el estroboscopio baja a un 40 % de velocidad.
- Diagramas de acorde con descripción textual cuerda por cuerda.

---

## Dónde viven los datos

En el navegador. `localStorage` para los ajustes y el diario de práctica; **IndexedDB** para los archivos de la biblioteca. No hay servidor, no hay subida, no hay cuenta. Los archivos nunca salen del dispositivo — es la carpeta del usuario, no un repositorio compartido. Esa decisión es deliberada: mantiene el proyecto sin costes de infraestructura y evita por completo alojar material de terceros.

### El almacenamiento del navegador se puede vaciar

Es la única letra pequeña, y conviene decirla claro:

- Borrar los datos de navegación borra la biblioteca.
- En iOS, Safari descarta los datos de un sitio que lleva días sin usarse **si la app no está instalada en la pantalla de inicio**. Instalarla evita el problema.
- La app pide `navigator.storage.persist()` al arrancar, que en Chrome protege los datos de la limpieza automática.

Por eso existe **Exportar respaldo**: descarga un único `.json` con las fichas y los archivos incrustados, que se puede volver a importar en cualquier dispositivo. Es la red de seguridad y también la forma de mudar la biblioteca de un teléfono a otro. Los respaldos del antiguo *Afinador Pro* se importan sin tocar nada.

---

## Requisito importante

El navegador **solo entrega el micrófono en un origen seguro**: `https://` o `localhost`. Abrir el archivo con doble clic (`file://`) no funciona, y dentro de un `iframe` ajeno tampoco. La app lo detecta al arrancar y te dice cuál es el caso, con los pasos concretos para salir de él.

---

## Desarrollo local

No hay dependencias ni compilación. Cualquier servidor estático sirve:

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

---

## Publicar

El repositorio se despliega tal cual en cualquier hosting estático. En [Vercel](https://vercel.com): **Add New ▸ Project ▸ Import**, framework *Other*, y los tres campos de compilación vacíos.

`vercel.json` ya trae la cabecera `Permissions-Policy: microphone=(self)` y evita que el service worker quede cacheado de más.

---

## Instalar en el móvil

Abre la URL en Chrome (Android) o Safari (iOS) y usa **Instalar** / **Añadir a la pantalla de inicio**. Queda con ícono propio, a pantalla completa y funcionando sin señal — que es exactamente el escenario del backstage.

---

## Atajos de teclado

| Tecla | Acción | Dónde |
|---|---|---|
| `Espacio` | Activar o detener el micrófono | Afinador |
| `R` | Tono de referencia | Afinador |
| `1`–`9` | Fijar cuerda | Afinador |
| `Espacio` | Arrancar o parar | Metrónomo |
| `T` | Marcar el tempo con el dedo | Metrónomo |
| `↑` `↓` | Un pulso arriba o abajo (con `⇧`, diez) | Metrónomo |
| `Esc` | Cerrar la hoja abierta | Toda la app |

---

## Estructura

```
index.html            portada, ruta guiada y diario de práctica
afinador.html         afinador estroboscópico
acordes.html          acordes, progresiones y entrenador de cambios
metronomo.html        metrónomo y entrenador de tempo
biblioteca.html       repertorio personal
assets/css/app.css    tokens y primitivas del sistema de diseño
assets/js/app.js      tema, nivel, navegación, audio y diario
assets/js/data.js     instrumentos, afinaciones y conversiones
assets/js/chords.js   acordes, progresiones y dibujo de diagramas
sw.js                 service worker — funcionamiento sin conexión
manifest.webmanifest  instalación como app
vercel.json           cabeceras de despliegue
icons/                iconos de la PWA
```

Sin dependencias, sin compilación, sin `node_modules`.

---

## Hoja de ruta

**Banco de taller**
- Verificador de octavación: armónico del traste 12 contra la nota pisada, con la dirección de giro de la selleta
- Diagnóstico de cejuela: desviación del traste 1 respecto de la cuerda al aire
- Prueba de estabilidad: gráfica de deriva a treinta segundos, para localizar clavijeros que patinan
- Calculadora de tensión por calibre y escala

**Estudio de piezas**
- Parser de tablatura ASCII: de texto plano a una rejilla navegable compás a compás
- Renderizado de MusicXML y Guitar Pro, que sí traen información rítmica
- Bucles por compás, tempo progresivo y cuenta de entrada
- Seguimiento en vivo por micrófono, reutilizando el motor de detección del afinador
- Reconocimiento de acordes en tiempo real: decir si lo que suena es el Am que se pretendía

---

## Nota sobre precisión

El micrófono de un teléfono es el eslabón débil. Para guitarra acústica en una habitación tranquila el resultado es excelente. Para eléctrica, o con ruido alrededor, la precisión real se consigue enchufando: una interfaz USB o un micrófono de contacto piezoeléctrico. La entrada se elige desde *Ajustes de taller*.

---

## Licencia

MIT.
