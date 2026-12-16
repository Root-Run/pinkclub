<!--
  PLANTILLA — Sistema de diseño del proyecto.
  Se copia a la RAÍZ del repositorio del sitio, como DESIGN.md, y SE VERSIONA.

  Se escribe para dos lectores a la vez:
  - Un generador de pantallas, al que se le adjunta ENTERO en cada generación.
  - Quien programe el sitio, incluido un agente en una sesión sin contexto.

  Por eso: reglas verificables, no adjetivos. «Atmósfera industrial» no le dice
  nada a nadie; «fondo #282626, acento solo sobre oscuro, sin un segundo acento» sí.

  El orden de las secciones ES el orden en que se deciden. Cambiarlo produce
  sistemas que se contradicen a sí mismos — metodologia/sistema-de-diseno.md §2.

  Al terminar, `grep «` no debe devolver nada.
-->

# Sistema de diseño — Pink Club Studio

**Sitio:** «dominio» · **Sector:** «giro» · **Actualizado:** 2026-12-16

> Fuente única del criterio visual de este proyecto. Toda pantalla se genera y se
> revisa contra este documento.

---

## 1. Atmósfera

<!--
  Tres o cuatro frases. Qué debe sentir alguien que llega, en términos del
  negocio y no de estilo. Si la frase serviría igual para otro cliente, no dice
  nada: reescribirla hasta que solo valga para éste.
-->

«…»

**No se parece a:** «lo que el sector hace por inercia y aquí se rechaza».

---

## 2. Paleta y funciones

<!--
  Sale MEDIDA, no elegida: `pnpm run paleta --proyecto <slug>` pesa cada color
  por el área que ocupa en pantalla. Después se le asigna función, y ahí es donde
  se rompe.
-->

```css
--«marca»-acento:      «#______»;   /* color de marca */
--«marca»-oscuro:      «#______»;   /* fondo de secciones oscuras */
--«marca»-claro:       «#______»;   /* fondo de secciones claras */
--«marca»-negro:       «#000000»;
--«marca»-blanco:      «#FFFFFF»;
--«marca»-gris-sobre-oscuro: «#______»;   /* texto secundario sobre oscuro */
--«marca»-gris-sobre-claro:  «#______»;   /* texto secundario sobre claro */
```

| Color | Ratio sobre claro | Ratio sobre oscuro | Función |
|---|---|---|---|
| `«acento»` | «1.45» | «14.46» | «Solo sobre fondo oscuro, o como fondo con texto oscuro encima» |
| `«gris»` | «4.45» | — | «Texto secundario, solo a ≥ 18 px» |

### Regla de contraste que no se puede romper

<!--
  Esta sección es la que evita la discusión en cada pantalla. Se escribe como
  prohibición, con el número medido al lado. Sin el número es una opinión.
-->

**«El acento nunca se usa como color de texto sobre fondo claro»:** «#______»
sobre blanco da «1.45:1» — ilegible. Sobre «#______» da «14.46:1».

**«El gris secundario»** da «4.45:1» sobre el fondo claro: **falla AA en texto
normal y solo es válido a ≥ 18 px.**

<!-- Umbrales: ≥7 cualquier texto · ≥4.5 cuerpo · ≥3 texto grande y bordes · <3 solo fondo. -->

---

## 3. Tipografía

<!-- DOS familias. Un sitio heredado suele traer cinco. -->

| Uso | Familia | Pesos | Alternativa libre |
|---|---|---|---|
| Títulos | «familia condensada» | «600» | «…» |
| Cuerpo | «familia neutra» | «400, 600» | «…» |

**Escala:** «…»

**Cuerpo nunca por debajo de 16 px.**

<!--
  El cuerpo necesita buen soporte de acentos y cifras tabulares en el idioma del
  sitio. El carácter lo carga el titular, no el cuerpo.
-->

---

## 4. Componentes

<!-- El inventario MÍNIMO que exige el mapa de pantallas de §8. Nada más. -->

| Componente | Dónde aparece | Regla |
|---|---|---|
| Encabezado | Todas | «…» |
| Cartel / hero | «…» | «…» |
| Tarjeta de «…» | «…» | «…» |
| Tabla de especificación | Páginas de servicio | Obligatoria, ver §7 |
| Pie de página | Todas | Datos de contacto completos, ver §7 |

---

## 5. Composición

**Rejilla:** «…» · **Ancho máximo:** «…» · **Relleno lateral:** «…»

**Ritmo vertical:** «…»

**Alternancia de tonos:** «el tono de fondo se asigna por POSICIÓN, no por bloque.
Escrito por bloque, una página que omita una sección opcional deja dos tonos
iguales seguidos y rompe la alternancia en una plantilla y no en las demás.»

### Responsivo

| Punto de quiebre | Cambio |
|---|---|
| «< 768» | «…» |
| «≥ 1024» | «…» |

---

## 6. Movimiento

**Presupuesto:** «…»

- **En el layout: ninguna librería.** Lo pagan todas las rutas, y una animación
  CSS dirigida por scroll puede correr fuera del hilo principal mientras que una
  librería basada en `requestAnimationFrame` corre dentro de él.
- **En una ruta concreta**, cargada de forma diferida y sin render en servidor,
  solo para lo que CSS no da: scroll *scrubbed* con suavizado, pinning, timelines
  encadenadas, FLIP o partición de texto.
- **Volver a medir después de añadirla.**

**Reserva:** «qué pasa donde `animation-timeline` no existe». El estado por
defecto debe ser el **seguro**, no el bonito.

**`prefers-reduced-motion`:** «…»

---

## 7. SEO, AEO y GEO como restricciones de diseño

<!--
  NO es opcional ni posterior, y no se delega al desarrollo. Cada punto
  condiciona la composición. Es lo que distingue este sistema de cualquier otro.
  Ajustar los ejemplos al giro del cliente, pero no quitar puntos.
-->

- **Un solo `<h1>` por pantalla**, visible, con el término de negocio dentro.
  Jerarquía sin saltos: h1 → h2 → h3.
- **Bloque de respuesta directa en los primeros 200 px de cada página.** Una o
  dos frases: qué es, dónde opera y para quién, antes de cualquier narrativa. Es
  el fragmento que se extrae textualmente. Se compone como texto de cuerpo
  destacado, no como titular.
- **Todo dato que dé confianza va como texto seleccionable**, jamás dentro de una
  imagen: «certificaciones, años de operación, capacidades, nombres de clientes,
  teléfonos, dirección».
- **Nada crítico detrás de una interacción.** Alcance, especificaciones y
  cobertura van desplegados. Un acordeón solo para preguntas secundarias.
- **Al menos una tabla de especificación por página de servicio.** Los modelos
  citan tablas con mucha más precisión que prosa.
- **Tres a cinco preguntas frecuentes reales** al pie de cada página de servicio,
  con la pregunta como `h3` y la respuesta en un párrafo autónomo. Redactadas
  como las escribiría un cliente, no como las escribiría la empresa.
- **Ubicación explícita en texto en todas las páginas.** El mapa incrustado no es
  rastreable.
- **El nombre legal completo —«razón social»— al menos una vez por página.**
- **Datos de contacto visibles y completos**, no detrás de un botón. El texto
  visible y el destino del enlace derivan del mismo valor, por construcción.
- **Texto alternativo descriptivo** del contenido de la imagen, no del nombre del
  archivo.

---

## 8. Mapa de pantallas

<!--
  Se cuentan PLANTILLAS, no rutas: veintiuna rutas suelen ser diez u once
  plantillas. Diseñar por ruta produce inconsistencias que después hay que
  unificar a mano.
-->

| # | Plantilla | Rutas que cubre | Estado |
|---|---|---|---|
| 1 | Portada | `/` | «…» |
| 2 | «Hub de servicios» | `/servicios/` | «…» |
| 3 | «Ficha de servicio» | «6 rutas» | «…» |

### Estructura de «plantilla»

1. «Sección»
2. «Sección»

**Reglas de robustez:** «qué pasa cuando un bloque opcional no viene, con el
texto más largo posible, y sin fotografía.»

<!--
  Una plantilla que solo funciona con el contenido de ejemplo no es una
  plantilla. Y los ordinales de un índice se numeran sobre los bloques que SE
  PINTAN: escritos a mano, la primera ficha que omita un bloque salta del 03 al 05.
-->

---

## 9. Prohibiciones

<!--
  Las universales están en metodologia/anti-patrones.md §2 y se dan por
  incluidas. Aquí van SOLO las propias de este proyecto, cada una apuntando al
  defecto medido que la origina. Una prohibición sin causa es una opinión, y se
  discute en cada pantalla.
-->

**De contraste y color**
- «Texto en el color de acento sobre cualquier fondo claro» — «mide 1.45:1».
- Un segundo color de acento.

**De composición**
- Hero centrado.
- Fila de tres tarjetas iguales, y rejilla de tres columnas con un número de
  elementos que no sea múltiplo de tres.
- Ventanas emergentes al cargar — «en el sitio anterior era el elemento más
  pesado de la carga y definía el LCP».
- Carruseles como contenedor de información importante.
- Video con reproducción automática en la primera pantalla.

**De contenido**
- Emojis.
- Nombres inventados de clientes o marcadores tipo «Empresa S.A.».
- Cifras redondas falsas. **Si el dato no está confirmado, se omite el bloque
  completo.** Las cifras que se muestran se **cuentan del contenido**, no se
  escriben a mano.
- Reseñas o testimonios inventados.
- Vocabulario vacío: «soluciones integrales», «impulsamos», «de vanguardia»,
  «líderes en el sector», «excelencia».

  **Excepción: el texto institucional que se cita.** «Política de calidad, misión,
  visión» se publican **textuales**, aunque contengan ese vocabulario:
  reescribirlos los convierte en una paráfrasis que ya no coincide con lo que
  audita el organismo certificador. Se componen tipográficamente **como cita**.
  La prohibición sigue en pie para todo lo que redacta el despacho.
- Fotografía de banco genérica.

**De accesibilidad**
- Cuerpo por debajo de 16 px.
- Superficies táctiles menores a 44 px.
- Foco de teclado invisible.
- «El gris secundario» en texto corrido por debajo de «18» px.

---

## 10. Decisiones abiertas

<!--
  Cada una con QUIÉN la desbloquea y QUÉ SE HACE MIENTRAS TANTO. Una decisión
  abierta sin plan provisional detiene el diseño; con plan provisional, no.
-->

| Decisión | Bloquea | Quién la desbloquea | Mientras tanto |
|---|---|---|---|
| «Logotipo vectorial» | «El encabezado» | «cliente» | «nombre compuesto en mayúsculas» |
| «Fotografía original de cámara» | «Heros y galerías» | «cliente» | «marcadores al tamaño exacto del archivo, que sirven de hoja de pedido» |

<!--
  Un marcador que describe el encuadre que hace falta convierte la página en hoja
  de pedido. Un marcador que aparece solo para cuadrar una fila de rejilla es
  decoración, y esconde el problema.

  Si el material entregado tiene un techo de resolución —lo habitual cuando son
  los derivados que servía la plataforma anterior, no las tomas de cámara—, ese
  techo es una restricción de DISEÑO y va en esta sección con sus consecuencias:
  sin hero a sangre, sin ampliación, columnas de fotografía estrechas.
-->
