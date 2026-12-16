<!--
  PLANTILLA — CLAUDE.md del repositorio del SITIO.
  Se copia a la raíz del repo sembrado, como CLAUDE.md, y se versiona.

  Es lo que hace que el repo del sitio sea autónomo: con este archivo, un agente
  que entre sin contexto se comporta bien. Sin él, depende del agente que lo creó.

  Se mantiene VIVO. Cada decisión que costó descubrir se anota aquí el mismo día;
  al cerrar el proyecto, lo generalizable sube a
  `metodologia/lecciones-de-implementacion.md` del agente — sin el dato del cliente.

  Al terminar de rellenarlo, `grep «` no debe devolver nada.
-->

# CLAUDE.md

Guía para Claude Code (claude.ai/code) al trabajar en este repositorio.

## Contexto

Sitio web para **Pink Club Studio** («dominio»), «giro» en Veracruz, Veracruz, MX. Desarrollado por **Root & Run**.

«El sitio actual está en «plataforma» y será reemplazado.» El repositorio pasó por
una fase de auditoría —expediente en «ruta o referencia»— y está en «fase».

**Idioma:** todo el contenido, la documentación y los commits van en «español». El
código —nombres de variables, funciones y tipos— también. Mantener la convención.

---

## Regla crítica: qué no se versiona

```gitignore
/docs             # documentación interna y material del cliente
.env
.env.*
!.env.example
/node_modules
/.claude/projects # transcripciones de sesión
/.claude/memory
```

<!--
  Ajustar a lo que exista. Lo que NUNCA cambia:
  - Material del cliente y metodología interna fuera del repo del sitio.
  - Todas las variantes de .env, no solo `.env`: el framework lee `.env.local`
    por convención y ahí es donde acaban las credenciales.
-->

- **Nunca** copiar hallazgos, capturas o datos del cliente a archivos versionados,
  incluidos este archivo, el README y los comentarios del código.
- Para justificar una decisión, referenciar la ubicación sin reproducir el contenido.
- Antes de cualquier commit: `git status --short`.

---

## Stack

**Astro (salida `static`) · TypeScript estricto · React solo en islas que lo justifiquen · «Tailwind» · «MDX».**
Todo el sitio se prerenderiza como HTML estático.

| Decisión | Elección | Motivo |
|---|---|---|
| Contenido | «MDX en colecciones de `src/content/`» | «El contenido cambia poco. `src/lib/contenido.ts` es el único punto a cambiar si luego se migra a un CMS» |
| Hospedaje | «Vercel + entorno de prueba previo» | El dominio se apunta solo tras la aprobación. **Nunca se tocan los registros MX** |
| Animación | **CSS primero** | 0 KB de JS. Una librería de motion se carga solo en la ruta que la justifique, **nunca en el layout** |
| Formularios | «…» | El envío queda aislado en una función: cambiar de proveedor es cambiar esa función y nada más |

## Comandos

```bash
pnpm run dev          # desarrollo
pnpm run build        # verifica datos + compila (falla si hay errores de contenido)
pnpm run verificar    # datos pendientes del cliente y contenido sin describir
pnpm run prepublicar  # lo mismo, pero cualquier aviso bloquea. Antes de lanzar
pnpm run tipos        # astro check
```

Y desde el repositorio del agente, con `pnpm run build && pnpm run preview` corriendo aquí:

```bash
pnpm run medir       --proyecto pinkclub-studio   # presupuestos por ruta
pnpm run contraste   --proyecto pinkclub-studio   # contraste del encabezado
pnpm run motores     --proyecto pinkclub-studio   # Chromium, Firefox y WebKit
pnpm run hidratacion --proyecto pinkclub-studio   # solo si hay islas; contra `dev`
```

### Variables de entorno

| Variable | Uso |
|---|---|
| «…» | «…» |

`.env.example` es la plantilla versionada. `.env` nunca se commitea.

---

## Arquitectura

```
src/lib/empresa.ts     FUENTE ÚNICA de datos de la empresa. Leer antes de tocar contacto
src/lib/schema.ts      JSON-LD derivado de empresa.ts. Omite lo no confirmado
src/lib/contenido.ts   lectura del contenido. Única frontera con el almacén
src/content/           un archivo por pieza, con frontmatter obligatorio
src/pages/             rutas. HTML estático; JS solo en islas «…»
src/components/        «…»
scripts/               verificación previa a publicación
```

### `src/lib/empresa.ts` — la pieza central

**Ningún componente escribe un correo, un teléfono o una dirección de forma
literal.** El texto visible y el `href` del enlace derivan del mismo valor, por
construcción. Usar `telHref()`; **nunca construir un `tel:` a mano.**

Es la corrección al hallazgo más común de una auditoría: un sitio que muestra un
correo y enlaza a otro, en todas sus páginas. Con este módulo ese defecto es
imposible de reproducir.

Los campos con `POR_CONFIRMAR` **bloquean la publicación**: `pnpm run verificar`
los lista y `src/lib/schema.ts` los omite del JSON-LD en lugar de aproximarlos.

---

## Entorno

«Windows 11 · Git Bash y PowerShell 5.1 (sin `&&`, sin ternarios, sin `??`).»

`node` «v22» · **`pnpm`** — el gestor. No usar `npm install`: generaría un
`package-lock.json` que competiría con `pnpm-lock.yaml`. **Un solo lock.**

`pnpm-workspace.yaml` lleva `minimumReleaseAgeExclude`: al subir una dependencia,
agregar ahí la versión nueva.

pnpm aísla `node_modules`. Si un script falla con `Cannot find module`, la
dependencia falta en `package.json`, no en el disco.

---

## Diseño

**`DESIGN.md`, en la raíz y versionado, es la fuente única del criterio visual.**
Leerlo antes de proponer cualquier cosa de diseño. Su §7 lleva los requisitos de
SEO, AEO y GEO tratados como **restricciones de diseño**, no como capa posterior;
su §8, el mapa de plantillas; su §9, las prohibiciones.

---

## Presupuestos y medición

| Métrica | Objetivo | Última medición |
|---|---|---|
| LCP primera visita, móvil | < 2,500 ms | «…» |
| JS por ruta | < 300 KB | «…» |
| Peticiones | < 50 | «…» |
| CLS | < 0.1 | «…» |
| `<h1>` por página | 1 | «…» |

**Anotar la fecha y qué versión del contenido se midió.** Una tabla medida con
marcadores de posición deja de valer en cuanto entran la fotografía y el video
reales: el peso sube como estaba previsto, y lo que hay que corregir es la tabla.

**El JS debe ser idéntico en todas las rutas**: es el layout y nada más. Que una
ruta se salga de esa cifra es la señal de que alguien importó una librería desde
el layout en vez de desde la ruta que la necesita.

⚠️ **Nunca tener `dev` y `start` corriendo a la vez.** Comparten el directorio de
compilación: el de desarrollo lo regenera y deja al de producción sirviendo un
HTML que apunta a fragmentos de CSS que ya no existen. La página carga sin
estilos y la medición reporta una regresión que no existe. Síntoma:
`position: static` donde debería haber `fixed` y peticiones de `.css` fallidas.

⚠️ **`browserslist` en `package.json` es obligatorio, no decorativo.** Sin él el
compilador de CSS asume objetivos antiguos y puede emitir *solo* la variante con
prefijo de una propiedad, descartando la estándar. **Nunca escribir prefijos
`-webkit-` a mano.**

⚠️ **Medir en los tres motores.** Firefox suele ser el único que necesita reserva.

---

## Estado del desarrollo

| Pieza | Estado |
|---|---|
| «componente / ruta» | «…» |

## Pendientes que bloquean o condicionan

- «Logotipo vectorial»
- «Fotografía original de cámara»
- «Campos POR_CONFIRMAR de src/lib/empresa.ts»

---

## Riesgo de la migración

<!-- Borrar solo si se comprobó que NO hay correo en este DNS. -->

«El correo corporativo @«dominio» vive en el mismo DNS que el sitio»:

```bash
nslookup -type=MX «dominio» 8.8.8.8
```

**Al publicar no se tocan los registros MX** o se cae el correo de toda la
empresa. Documentar el estado del DNS antes de cualquier cambio y modificar los
registros A/CNAME de forma aislada.

---

## Al cerrar el proyecto

Lo aprendido midiendo sube a `metodologia/lecciones-de-implementacion.md` del
repositorio del agente — **el patrón, nunca el dato del cliente**. Si el proyecto
no aportó ninguna línea, o no se midió lo bastante o no se anotó.
