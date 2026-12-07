# Swaraya · Sitio web · Identidad v10

Especificación para aplicar la identidad final al sitio de Swaraya (Next.js, `nextjs-swaraya.preview.emergentagent.com`). Es la misma identidad que la consola (`SWARAYA-CONSOLA-v10.md`), pero con un registro distinto: **la consola es el cuaderno de trabajo; el sitio es la portada.** Aquí el display es más grande, el carbón y el marfil se alternan, y los recursos humanos se usan con más libertad.

> **Regla principal:** el texto del sitio actual se queda casi intacto (es bueno). Lo que cambia es la forma. Las imágenes de `pantallas/` son la fuente de verdad visual. `referencia/sitio.html` es la maqueta con la que se hicieron.

---

## 1. Qué cambia

| Hoy | v10 |
|---|---|
| Fondo marfil con un patrón de píxeles lima tipo «halftone» | **Sin patrón.** Secciones lisas que alternan carbón y marfil. Los bits aparecen solo donde significan algo |
| Logo «swaraya» con un punto lima | Wordmark nuevo: «s» construida con bit de entrada y bit de salida |
| Tipografías delgadas, sin jerarquía | **Termina** (sustituto: Archivo al 125% de ancho) para titulares grandes, Manrope y Plex Mono |
| Vista previa del panel armada con HTML falso | Captura real de la consola v10 con una **cota** encima |
| Secciones con el mismo ritmo | Cada sección tiene folio («04 / 11»), un recurso humano y una asimetría |

---

## 2. Contenido del paquete

```
SWARAYA-SITIO-v10.md       ← este documento
PROMPTS-EMERGENT.md         ← 9 prompts en orden, listos para pegar
pantallas/
  00-pagina-completa.png    toda la página de corrido
  01-hero … 12-footer.png   una imagen por sección, 1440 px de ancho
  13-movil.png              hero en 390 px
logo/                       wordmark, monograma, favicons (los mismos de la consola)
referencia/
  sitio.html, base.css      maqueta
  consola-resumen.png       captura de la consola para el hero (noche)
  consola-resumen-dia.png   captura de la consola para la sección Panel (día)
  fonts/                    woff2 de respaldo
```

---

## 3. Tokens

Los mismos de la consola. Cada `<section>` declara su tema con `data-theme="noche"` o `data-theme="dia"`. El sitio **no tiene selector de tema**: la alternancia es editorial.

```css
:root{
  --f-display:"Termina","Archivo",sans-serif;  /* Archivo: font-stretch:125%, peso 500 */
  --f-ui:"Manrope",sans-serif;
  --f-mono:"IBM Plex Mono",monospace;
  --grain:url("data:image/svg+xml,…");          /* copiar de referencia/base.css */
}
[data-theme=noche]{--bg:#101010;--surface:#161616;--surface-2:#272727;--line:rgba(242,241,235,.10);--line-2:rgba(242,241,235,.20);--text:#F2F1EB;--text-2:rgba(242,241,235,.64);--text-3:rgba(242,241,235,.42);--bit:#C8E824;--bit-line:#F2F1EB;--signal:#C8E824;--on-signal:#101010;--error:#C2410C;--mark:#C8E824;--grain-o:.05}
[data-theme=dia]{--bg:#F2F1EB;--surface:#FBFAF6;--surface-2:#E4E3DC;--line:rgba(16,16,16,.10);--line-2:rgba(16,16,16,.22);--text:#101010;--text-2:rgba(16,16,16,.64);--text-3:rgba(16,16,16,.46);--bit:#101010;--bit-line:#101010;--signal:#C8E824;--on-signal:#101010;--error:#C2410C;--mark:#C2410C;--grain-o:.07}
```

**Lima brote #C8E824.** En marfil, las marcas pequeñas son carbón; los bloques lima se quedan en los dos temas. En el sitio hay **tres momentos lima grandes**: el botón primario, la tarjeta «El siguiente podría ser el tuyo» y la sección completa de Contacto.

### Fuentes en Next.js

```ts
import { Archivo, Manrope, IBM_Plex_Mono } from "next/font/google";
const archivo = Archivo({ subsets:["latin"], axes:["wdth"], variable:"--f-archivo" });
const manrope = Manrope({ subsets:["latin"], weight:["400","500","600","700"], variable:"--f-manrope" });
const plex = IBM_Plex_Mono({ subsets:["latin"], weight:["400","500"], variable:"--f-plex" });
```

Cuando se compre Termina, se carga con `next/font/local` y la pila `--f-display` la toma sola.

### Escala tipográfica

| Uso | Desktop | Móvil |
|---|---|---|
| H1 hero | 104 px, `line-height:1.02`, `letter-spacing:-.025em` | 44 px |
| H2 de sección | 56 px (40–50 en secciones de texto) | 34 px |
| Contacto | 80 px | 40 px |
| Wordmark del footer | 1280 px de ancho | 100% |
| Lead | 19 px / 1.6, `--text-2` | 16 px |
| Cuerpo | 15–16 px | 15 px |
| Etiqueta mono | 11 px, mayúsculas, `letter-spacing:.07em` | igual |
| Nota de taller | 10–11 px mono, **minúsculas** | igual |

---

## 4. Ritmo de la página

| # | Sección | Tema | Recurso humano principal |
|---|---|---|---|
| 01 | Hero + vista de la consola | Noche + grano | Subrayado a mano bajo «criterio», nota «bit de criterio», cota sobre la consola |
| — | Logos de clientes | Noche | Bits vacíos como separadores |
| 02 | Arquitectura | Día | Cada principio con su estado de bit |
| 03 | El problema | Día | Nota «el criterio de la derecha casi nunca está escrito» |
| 04 | Destilación | Noche + grano | Ficha de catálogo en mono + nota |
| 05 | Agentes | Día | Trazo de pluma alrededor de «Calificado» |
| 06 | Método | Noche | Cotas que miden las semanas + sellos «VB firmado» |
| 07 | Compromisos | Día | Corrección visible: la palabra vencida va tachada |
| 08 | Panel | Noche | Captura de la consola con 4 notas y líneas guía |
| 09 | Iniciativas | Día | Estado con bits (lleno = operativa, vacío = en desarrollo) |
| 10 | Insights | Día | Tarjetas de artículo (sin pantalla; ver 5.10) |
| 11 | Contacto | **Lima** completo | «Una persona, no un bot» |
| — | Footer | Noche + grano | Wordmark gigante con cota, colofón |

Cada sección lleva folio arriba a la derecha («04 / 11 · Destilación», mono, `--text-3`) y un kicker con bit arriba a la izquierda.

---

## 5. Secciones

Medidas en desktop de 1440 px. Contenedor: 1280 px con 80 px de margen. Separación vertical: 110 px arriba en cada sección.

### 5.1 Hero (`01-hero.png`)
- **Nav** de 84 px: wordmark de 26 px · links (Criterio, Agentes, Método, Panel, Blog) a 15 px en `--text-2` · botón lima «Agendar diagnóstico». Al bajar, la nav queda fija con fondo `--bg` y una línea inferior.
- Kicker: bit lima + «Agencia de inteligencia aplicada» · «México · LatAm».
- H1 en tres líneas: «Tu mejor criterio, / aplicado todos / los días.» con **subrayado a mano** lima bajo «criterio,» (SVG ondulado, se dibuja al cargar).
- Debajo, en dos columnas: el lead (560 px) y los botones (50 px de alto) + la línea «3 agentes en producción · 97.8% de precisión» con bit lima.
- Arriba a la derecha: **campo de bits** de 8×6 (12 px) con un solo bit lima y la nota «bit de criterio · cada cuadro es una decisión que tu gente ya sabe tomar».
- Al pie: folio «01 / 11 · Inicio», «↓ Continúa», una **cota** «swaraya console · lo que ve tu equipo» y la **captura real de la consola** (`consola-resumen.png`), que se asoma y se corta con el borde de la sección.
- Sustituye: la vista previa con pestañas armada en HTML. Las pestañas pasan a la sección Panel.

### 5.2 Logos
Franja de 150 px: etiqueta «Equipos que ya deciden con su propio criterio» y nombres en display a 17 px, separados por bits vacíos. Si hoy es un carrusel animado, se mantiene la animación a velocidad baja (60 s por vuelta).

### 5.3 Arquitectura (`03-principios.png`)
H2 de 44 px a lo ancho. Cuatro columnas con línea superior: número en mono, bit de estado a la derecha (vacío → lleno → lleno → lima: la progresión cuenta la historia), título de 19/700 y texto.

### 5.4 El problema (`04-problema.png`)
Dos columnas: título de 50 px + lead a la izquierda; a la derecha la tabla «El modelo» (texto `--text-3`) contra «Tu operación» (negritas, cada fila con un bit lima). Al final, la nota de taller.

### 5.5 Destilación (`05-destilacion.png`)
Lista de los tres niveles con números display de 30 px; el 02 («Cómo tu empresa decide») va en lima. A la derecha, la ficha «Nivel 01 · lo que sabe» en mono (catálogo Torre B con bits de estado) y la nota «un modelo nuevo llega cada pocos meses…».

### 5.6 Agentes (`06-agentes.png`)
Título + lead alineado a la derecha. Pestañas de texto con número mono; la activa va subrayada con 2 px. Tres columnas:
1. Ficha del agente: problema, qué hace y estado, en una grilla de etiqueta mono + texto.
2. Chat de WhatsApp: burbujas del prospecto en `--surface-2` y del agente en `--text` invertido. El chip lima «Calificado · prioridad alta · a ventas» va rodeado por el **trazo de pluma** en cinabrio.
3. Tarjeta lima «El siguiente podría ser el tuyo» con botón carbón «¡Hablemos!».

### 5.7 Método (`07-metodo.png`)
Cuatro columnas **de ancho proporcional a su duración** (2 · 3 · 2 · 2.4). Cada una lleva una cota arriba («2 semanas», «3 semanas», «2 semanas», «permanente»; la última sin remate derecho porque no termina). Encima de cada fase va un bit: carbón en las fases 1–3 y lima en Operación. Debajo, el entregable y, en las fases 1–3, un sello «VB · firmado». Al final, la nota «implementamos un proceso a la vez…».

### 5.8 Compromisos (`08-compromisos.png`)
Columna izquierda: título «Disciplina antes que escala.» Columna derecha: cinco filas con número, el compromiso en display de 32 px, debajo «antes que» y **la palabra vencida tachada**, y la explicación a la derecha.

### 5.9 Panel (`09-panel.png`)
Título + lead. Captura de la consola en **tema día** (`consola-resumen-dia.png`, 880 px) centrada sobre carbón. Cuatro **notas de taller** con líneas guía horizontales: dos a la izquierda (Estado de procesos, Bandeja de decisiones) y dos a la derecha (Desempeño en el tiempo, Tus reglas visibles). En hover, cada nota resalta su zona en la captura.

### 5.10 Iniciativas (`10-iniciativas.png`) e Insights
Iniciativas como lista editorial: nombre en display de 34 px · dominio en mono · descripción · estado con bit · flecha ↗. Insights (sin pantalla): rejilla de 3 tarjetas `--surface` con la fecha en mono, el título en 20/700, la lectura en minutos y una portada **sin fotos de stock**, solo con una composición de bits distinta por artículo (semilla = slug).

### 5.11 Contacto (`11-contacto.png`)
**Sección completa en lima.** Título de 80 px, texto, tres datos (Duración, Entregable, Compromiso) y el correo en display. A la derecha, el formulario en una tarjeta carbón con inputs de 46 px, botón lima y la línea «Te respondemos en 24 h hábiles. Una persona, no un bot.»

### 5.12 Footer (`12-footer.png`)
Carbón con grano. Cinco columnas (Manifiesto + horario, Trabajo, Recursos, Iniciativas, Legal). Abajo, el **wordmark gigante** de 1280 px con una cota «1280» encima. Línea final en mono: «© 2026 swaraya, S. de R. L. de C. V.» · «entra un dato, sale una decisión» · «Hecho en México».

### 5.13 Móvil (`13-movil.png`)
- Nav de 64 px: logo de 20 px y un menú de dos líneas.
- H1 de 44 px con subrayado, botones a todo el ancho, campo de bits de 8×3.
- Todas las grillas pasan a una columna.
- En Método, las cotas pasan a verticales a la izquierda de cada fase.
- Las notas de taller del Panel se convierten en una lista numerada debajo de la captura.

---

## 6. Recursos humanos en el sitio

Son los mismos 15 de la consola (sección 7 de `SWARAYA-CONSOLA-v10.md`), con estas dosis:

- **Subrayado a mano:** solo en el H1 del hero.
- **Trazo de pluma:** solo en Agentes. En marfil va en cinabrio; en carbón, en lima.
- **Nota de taller:** máximo una por sección, salvo Panel, que lleva cuatro porque es una lámina explicativa.
- **Cota:** hero, Método y footer.
- **Grano:** solo en las secciones de carbón de marca (hero, Destilación, footer).
- **Tachado:** solo en Compromisos.
- **Sello:** solo en Método.
- **Folio:** todas las secciones.
- **Voz:** el texto actual ya está en voz humana. No se cambia salvo lo marcado en las pantallas.

Implementación del trazo de pluma y del subrayado: funciones `pen()` y `under()` en `referencia/sitio.html`. Deben ser componentes de React con **semilla fija** (no cambian entre renders ni entre servidor y cliente, para evitar errores de hidratación).

---

## 7. Movimiento

Principio: **construir y retirar.** Todo se dispara una sola vez al entrar en pantalla (IntersectionObserver, `threshold:.3`).

| Elemento | Animación |
|---|---|
| Títulos | Línea por línea: opacidad 0→1 y 12 px hacia arriba, 60 ms entre líneas, 500 ms, `cubic-bezier(.2,.7,.2,1)` |
| Subrayado y trazo de pluma | Se dibujan con `stroke-dashoffset`, 700 ms, `cubic-bezier(.65,0,.35,1)`, 300 ms después del título |
| Cotas | Remates → línea que crece del centro → lectura, 600 ms |
| Campo de bits del hero | Se encienden en orden aleatorio con semilla fija, 15 ms por bit; el lima al final |
| Captura de la consola | Sube 40 px con una ligera parallax (máx. 8%) |
| Método | Las cotas se dibujan de izquierda a derecha en cadena |
| Botón primario | En hover, un bit carbón de 6 px aparece a la izquierda del texto |

Con `prefers-reduced-motion` todo aparece en su estado final.

---

## 8. Qué no hacer

- El patrón de píxeles lima de fondo (el actual) o cualquier retícula.
- Cualquier lima distinto de #C8E824.
- Más de un trazo de pluma en la página.
- Ilustraciones 3D, gradientes, glassmorphism, fotos de stock o íconos genéricos de IA (cerebros, chispas, robots).
- Mayúsculas en el logo o recrearlo con una fuente.
- Pesos delgados (100–300) en titulares.
- Animaciones en bucle, salvo la franja de logos.

---

## 9. Pendientes que debes confirmar

1. **Sede.** El footer actual dice «Ciudad de México». La maqueta dice «Hecho en México». Si prefieres «Hecho en Hidalgo», como en la consola, se cambia en un solo lugar.
2. **Logos de clientes.** Hoy son nombres de ejemplo. Antes de publicar deben ser reales o quitarse la franja.
3. **Cifras del hero** («3 agentes en producción · 97.8%»). Hay que conectarlas a datos reales o mantenerlas genéricas.
4. **Termina.** Al comprarla, licencia web para los titulares.
