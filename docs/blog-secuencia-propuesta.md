# Blog swaraya.ai · secuencia propuesta (borrador para aprobar)

Publicados el 7 de diciembre de 2026 (fechas 1–7 dic). Son 7 posts que van del problema al diagnóstico:
cada uno abre la pregunta que responde el siguiente y termina en lo que vendemos
(diagnóstico de 2 semanas → codificación → calibración → operación, con agentes y panel).

Reglas que seguí: primera persona del plural, frases cortas, sin jerga, español de México.
Sin cifras inventadas: donde haría falta un dato real, lo dejo marcado como [DATO].

| # | Título | Etapa del lector | Lleva a |
|---|---|---|---|
| 1 | El modelo sabe razonar. Tu operación, no. | Reconoce el problema | #2 |
| 2 | Dónde vive el criterio de tu empresa | Entiende qué falta | #3 |
| 3 | Tres niveles para convertir oficio en sistema | Ve el método | #4 |
| 4 | Un agente no se aprueba con una demo | Confía en la medición | #5 |
| 5 | Caso tipo: calificar prospectos por WhatsApp | Lo imagina en su negocio | #6 |
| 6 | Documentos, alertas y el manual de la casa | Encuentra su caso | #7 |
| 7 | Por qué empezamos con dos semanas de diagnóstico | Decide dar el paso | Contacto |

---

## 1 · El modelo sabe razonar. Tu operación, no.

- **Slug:** `el-modelo-sabe-razonar-tu-operacion-no`
- **Categoría:** Criterio
- **Extracto:** Los modelos de IA ya razonan mejor que muchos sistemas que usas. Lo que no saben es cómo decide tu negocio, y eso no lo van a aprender solos.

Cada pocos meses llega un modelo nuevo. Escribe mejor, resume mejor, programa mejor. Y cada vez que llega, llega igual de ignorante sobre tu empresa.

No sabe que un prospecto que pregunta por crédito Infonavit preaprobado vale más que uno que solo pide precio. No sabe qué descuento puede ofrecer tu vendedor sin pedir permiso. No sabe que en tu obra el acero manda más que el calendario. Eso no está en internet. Está en la cabeza de tu gente.

Ahí está la brecha. La mayoría de los proyectos de IA que vemos no fallan por la tecnología. Fallan porque le piden al modelo que adivine el criterio de la empresa. Y un modelo que adivina se equivoca con mucha seguridad.

**Lo que sí funciona**

Nosotros invertimos el orden. Primero entendemos cómo decide hoy tu operación: qué datos mira tu gente, qué reglas aplica, qué excepciones conoce de memoria. Después lo escribimos de forma que el sistema lo pueda usar, y tu equipo lo pueda leer y corregir.

El modelo pone la capacidad de razonar. Tu empresa pone el criterio. Sin las dos cosas no hay sistema, hay demo.

**Una prueba rápida**

Piensa en una decisión que se toma decenas de veces por semana en tu empresa. Pregúntate:

- ¿Quién la toma hoy y cómo aprendió a tomarla?
- ¿Está escrita en algún lado?
- Si esa persona se va de vacaciones, ¿la decisión se detiene o se toma peor?

Si las respuestas te incomodan, no necesitas un modelo más grande. Necesitas destilar ese criterio.

En el siguiente post vemos dónde vive ese criterio y por qué casi nunca está donde creemos.

---

## 2 · Dónde vive el criterio de tu empresa

- **Slug:** `donde-vive-el-criterio-de-tu-empresa`
- **Categoría:** Criterio
- **Extracto:** El criterio no está en el manual. Está en las conversaciones, en los casos resueltos y en las excepciones que tu mejor gente conoce de memoria.

Cuando preguntamos «¿cómo deciden esto?», casi siempre nos dan un documento. Un manual, una política, un tabulador. Es un buen inicio, pero no es el criterio.

El criterio real vive en tres lugares:

1. **En los casos resueltos.** Cada correo, cada conversación de WhatsApp, cada expediente cerrado es una decisión tomada. Juntos dicen más que cualquier política.
2. **En las excepciones.** «Normalmente es así, salvo que…». Esa frase es oro. Ahí está el juicio que distingue a tu mejor persona de una nueva.
3. **En la cabeza de quien decide.** Lo que nunca se escribió porque «todo mundo lo sabe». Hasta que esa persona se va.

**Cómo lo sacamos a la luz**

En el levantamiento hacemos sesiones grabadas con quien decide hoy. No le pedimos que nos explique su trabajo en abstracto: le ponemos casos reales enfrente y le pedimos que decida en voz alta. Así aparece lo que nadie había escrito.

Luego revisamos los casos que ya resolvió el equipo. Buscamos patrones: qué se repite, qué se escala, qué se rechaza y por qué.

El resultado es un mapa: cómo decide hoy tu operación y qué procesos conviene automatizar primero, ordenados por retorno.

**Por qué importa el orden**

Si automatizas sin este mapa, automatizas lo que crees que pasa, no lo que pasa. Y el sistema hereda los huecos.

En el siguiente post explicamos cómo convertimos ese mapa en algo que un sistema puede usar sin volverse una caja cerrada.

---

## 3 · Tres niveles para convertir oficio en sistema

- **Slug:** `tres-niveles-para-convertir-oficio-en-sistema`
- **Categoría:** Método
- **Extracto:** Lo que tu empresa sabe, cómo decide y cómo habla. Separar estos tres niveles es lo que permite que tu gente lea y cambie sus propias reglas.

Un error común es meter todo en una sola instrucción larga para el modelo. Funciona en la demo. Se vuelve imposible de mantener en el primer cambio de precios.

Nosotros separamos el criterio en tres niveles:

**Nivel 01 · Lo que tu empresa sabe**
Catálogos, precios, políticas, contratos y el historial de casos resueltos. Consultable al instante y actualizable por tu equipo. Si cambia un precio, se cambia el catálogo, no el sistema.

**Nivel 02 · Cómo tu empresa decide**
Umbrales, prioridades, excepciones y rutas de escalamiento, escritos en lenguaje llano. «Si el prospecto tiene crédito preaprobado, prioridad alta y a ventas». Tu gente lo puede leer y editar sin tocar código.

**Nivel 03 · Cómo tu empresa habla**
El tono, el formato y el estándar de calidad que aceptas, calibrados con ejemplos que tu propia gente aprobó.

**Por qué separarlos**

- Cada nivel cambia a un ritmo distinto. Los precios cambian cada mes; el tono, casi nunca.
- Cada nivel tiene un dueño distinto. Comercial cuida el catálogo; dirección, las reglas.
- Cuando algo sale mal, sabes en qué nivel buscar.

Y lo más importante: lo que destilamos contigo no caduca con el siguiente modelo. Cuando llega uno mejor, lo conectamos y tu criterio sigue ahí.

Codificar es solo la mitad. ¿Cómo sabes que el sistema decide como tu gente? De eso trata el siguiente post.

---

## 4 · Un agente no se aprueba con una demo

- **Slug:** `un-agente-no-se-aprueba-con-una-demo`
- **Categoría:** Método
- **Extracto:** Las demos convencen; los casos reales deciden. Así medimos un agente antes de que toque tu operación: banco de casos, umbral pactado y aprobación humana.

Una demo siempre sale bien. Por eso no sirve para decidir.

Antes de que un agente atienda a un solo cliente real, lo ponemos a prueba con un banco de casos: cien decisiones reales de tu operación, cada una con la respuesta correcta según tu gente.

**Cómo funciona la calibración**

1. Juntamos los casos con tu equipo. Incluimos los fáciles y, sobre todo, los difíciles.
2. El agente decide cada caso sin ver la respuesta.
3. Comparamos. Cada error se revisa: ¿faltaba información, una regla o un ejemplo?
4. Ajustamos y repetimos hasta pasar el umbral que pactamos contigo al inicio.

El entregable es un reporte de precisión con aciertos y errores, uno por uno. No un promedio que esconde los problemas.

**Lo que pasa con lo dudoso**

Ningún sistema acierta siempre. Por eso lo ambiguo no se adivina: llega a una bandeja de decisiones donde tu equipo aprueba, corrige o rechaza en un clic. Cada corrección entra al banco de casos y el sistema mejora con el uso.

**Por qué firmamos el umbral**

Porque así los dos sabemos qué significa «funciona». Ningún agente sale a producción sin banco de casos y umbral firmado.

En el siguiente post lo vemos aplicado a un caso concreto: un agente que califica prospectos inmobiliarios por WhatsApp.

---

## 5 · Caso tipo: calificar prospectos por WhatsApp

- **Slug:** `caso-tipo-calificar-prospectos-por-whatsapp`
- **Categoría:** Agentes
- **Extracto:** Entran solicitudes por todos lados y nadie alcanza a contestarlas a tiempo. Así trabaja un agente que responde en segundos y entrega al vendedor solo lo que vale su tiempo.

En un desarrollo residencial, los prospectos llegan a cualquier hora: anuncios, redes, portales. Muchos solo preguntan precio. Algunos están listos para comprar. El problema es que todos esperan lo mismo y los buenos se enfrían.

**Qué hace el agente**

- Responde en segundos, con los precios y la disponibilidad reales del catálogo (nivel 01).
- Hace las preguntas que haría tu mejor vendedor: ¿para vivir o invertir?, ¿qué forma de pago?, ¿para cuándo?
- Califica con tus reglas (nivel 02): por ejemplo, crédito preaprobado y mudanza cercana es prioridad alta.
- Entrega al vendedor el prospecto calificado, con la conversación y el motivo.

**Lo que no hace**

- No promete descuentos que no estén en la política.
- No inventa unidades disponibles.
- No decide lo ambiguo: lo manda a la bandeja de tu equipo.

**Cómo se mide**

Con el banco de casos y el umbral firmado del post anterior. En el panel ves cuántos prospectos atendió, cuántos calificó y cuáles requieren atención hoy.

**Resultado esperado**

[DATO: resultados reales del desarrollo donde está en producción, cuando el cliente autorice publicarlos.] Mientras no los tengamos autorizados, no publicamos cifras.

No todos los negocios venden departamentos. En el siguiente post vemos otras tres formas de empezar.

---

## 6 · Documentos, alertas y el manual de la casa

- **Slug:** `documentos-alertas-y-el-manual-de-la-casa`
- **Categoría:** Agentes
- **Extracto:** Además de calificar prospectos, hay tres tareas que se repiten en casi cualquier empresa. Te contamos cómo las abordamos y en qué estado está cada una.

El agente de prospectos es una de cuatro formas de empezar. Las otras tres resuelven problemas que vemos una y otra vez.

**Procesar documentos y detectar riesgos** · *en desarrollo*
Revisar facturas, contratos y expedientes a mano es lento y se escapan cosas. El agente extrae, valida y marca por prioridad de riesgo. La excepción siempre va a revisión humana.

**Responder con el manual de la casa** · *plantilla lista para implementar*
Todo depende de la persona que se sabe las políticas y los precedentes. El agente contesta sobre políticas, precios y casos anteriores usando los documentos de tu empresa, y cita la fuente.

**Vigilar y avisar antes del problema** · *plantilla lista para implementar*
Las desviaciones se descubren cuando ya costaron dinero. El agente compara la operación contra lo planeado y alerta al responsable con el dato en la mano.

**Cómo elegir por dónde empezar**

Busca una tarea que cumpla tres condiciones:

1. Se repite muchas veces por semana.
2. Requiere criterio, no solo copiar y pegar.
3. Los datos ya llegan en flujo: correos, mensajes, reportes.

Si reconoces una así, probablemente ahí vive tu primer agente. Implementamos un proceso a la vez: es la razón por la que terminamos lo que empezamos.

¿Cómo sabemos cuál conviene primero? Para eso existe el diagnóstico. Lo explicamos en el último post de la serie.

---

## 7 · Por qué empezamos con dos semanas de diagnóstico

- **Slug:** `por-que-empezamos-con-dos-semanas-de-diagnostico`
- **Categoría:** Método
- **Extracto:** Antes de automatizar, entendemos qué se debe automatizar. Dos semanas, un mapa de criterio y ningún compromiso de continuar.

Podríamos empezar por construir. Sería más rápido de vender y peor para ti.

Empezamos con un diagnóstico de dos semanas porque es la forma más barata de evitar el error más caro: automatizar lo que no era.

**Qué pasa en esas dos semanas**

- Sesiones con quien decide hoy, con casos reales enfrente.
- Revisión de los casos que tu equipo ya resolvió.
- Un mapa de cómo decide tu operación y qué procesos conviene automatizar primero, ordenados por retorno.

**Qué te llevas**

El mapa de criterio. Es un entregable tuyo, lo contrates o no con nosotros después. Ningún compromiso de continuar.

**Qué sigue si decides continuar**

Cada fase se contrata por separado y termina en un documento que puedes leer y aprobar:

1. Levantamiento · 2 semanas · mapa de criterio.
2. Codificación · 3 semanas · documento de reglas en lenguaje de negocio.
3. Calibración · 2 semanas · reporte de precisión con aciertos y errores.
4. Operación · permanente · reporte mensual de desempeño.

Y en todo momento, un panel donde tu equipo ve qué pasó, aprueba lo dudoso y cambia las reglas cuando cambia el negocio.

**El siguiente paso**

Si llegaste hasta aquí, ya sabes más de cómo trabajamos que la mayoría de nuestros clientes en su primera llamada. Escríbenos a hola@swaraya.ai o agenda el diagnóstico. Te respondemos en 24 h hábiles. Una persona, no un bot.

---

## Posts actuales: cuáles se quedan y cuáles se borran

Solo cuento los posts de **swaraya.ai**. En el mismo gestor hay posts de arturosanchez.io (4) y atika.studio (6 + 1 borrador) que **no toco**.

**Se quedan (8)**, porque hablan de lo que vendemos:

| Post | Encaja con |
|---|---|
| Diseñar sistemas de inteligencia: notas sobre método y disciplina | Compromisos / método |
| Agentes autónomos: del hype al modelo operativo | Agentes |
| Cómo medir el desempeño real de la IA antes de aprobar producción | Calibración (#4) |
| Automatización inteligente: del recorte de costos al rediseño de procesos | Levantamiento (#2) |
| Por qué la IA falla en empresas grandes (y cómo evitarlo) | Problema (#1) |
| Gobernanza de IA: el marco mínimo para operar con confianza | Aprobación humana / reglas visibles |
| Modelos de lenguaje en la operación: casos reales por sector | Documentos (#6) |
| Las métricas que el comité necesita ver en proyectos de IA | Panel / reporte mensual |

**Se borran (14)**, porque están escritos para consultoría corporativa general (board, CIO, CHRO, holdings, sectores ajenos) y no llevan a la oferta:

1. Diagnóstico 2026: las cinco señales de mercado que el board debe leer
2. Construir capacidades propias de IA: cuándo tiene sentido
3. El nuevo mandato del CIO ante la IA agéntica
4. Del piloto al portafolio: cómo escalar IA con disciplina financiera
5. El ROI de la IA: marco financiero para el comité ejecutivo
6. Gobernanza de IA en instituciones: estructura antes que tecnología
7. Rediseñar puestos con IA generativa: una conversación del CHRO
8. Datos descentralizados: el modelo operativo para grupos empresariales
9. Predicción de demanda: ventaja competitiva en retail y consumo
10. Visión artificial en operaciones: logística, manufactura y energía
11. Lenguaje natural en banca, seguros y servicios profesionales
12. Estructurar un equipo de IA que sobreviva al cambio de CEO
13. Construir, comprar o asociarse: la decisión estratégica de IA
14. La cultura operativa que sostiene la IA: disciplina, no heroísmo
