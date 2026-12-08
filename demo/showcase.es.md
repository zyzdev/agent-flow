# Guion de la demostración en vivo de Agent Flow

Una ejecución completa tarda unos 3–5 minutos. El panel muestra, en orden: la lista de tareas, un lanzamiento único, un lanzamiento en paralelo, un agente nieto (una rama que sale de otra rama), la fusión de los informes, una detención a mitad de camino, el estado de la sesión principal, el cambio de tema y de tamaño de letra, y la contracción a una sola línea de resumen.

El trabajo es "una revisión de salud de solo lectura del proyecto agent-flow": los agentes solo leen archivos y no cambian nada, así que puedes hacer la demostración en cualquier momento sin riesgo.

> Las etiquetas del panel están en chino tradicional. Los nombres de las tareas y de los agentes salen del prompt de abajo, así que aparecen en español.

---

## 1. Antes de empezar (lo hace el presentador, unos 30 segundos)

1. Abre una sesión nueva de Claude Code en la carpeta del proyecto agent-flow (la pestaña Code de la app de escritorio es la que mejor se ve; un terminal también sirve y dibuja una versión en texto).
2. Escribe, en este orden:

```text
/agent-flow-reset
```

```text
/agent-flow
```

```text
/agent-flow-zoom l
```

3. Ensancha el panel hasta ver tres columnas (Tareas / Grafo de ramas / Resultados); con el tamaño de letra Grande, el panel necesita unos 1200px para pasar a tres columnas. Mientras está vacío, el panel muestra el inicio del tronco y una línea de explicación, que puedes señalar primero: "La sesión principal es el tronco; cada agente lanzado abre una rama".

> Para que el público siga bien la causa y el efecto, fija antes de empezar el tema Oficio, el predeterminado: `/agent-flow-theme official`.

---

## 2. Pega este prompt (cópialo entero)

```text
Esta es una demostración en vivo del panel de Agent Flow. Sigue exactamente los pasos de abajo. Cada paso existe para que el panel dibuje un efecto concreto, así que no juntes pasos, no te saltes ninguno y no modifiques ningún archivo (solo lectura).

[Herramienta de lista de tareas] Usa mcp__ccd_turn__update_plan si está disponible; si no, TaskCreate / TaskUpdate; si tampoco, TodoWrite.
[Modelo de los agentes] Salvo que se indique otra cosa, todos los agentes que lances usan haiku, para que los informes lleguen rápido.

Paso 0: Crea una lista de 5 tareas, con la 1 en curso y el resto pendientes:
  1. Inventariar la estructura del proyecto
  2. Analizar tres módulos en paralelo
  3. Revisar docs de diseño (tiempo limitado)
  4. Elaborar el informe de revisión de salud
  5. Cierre

Paso 1 (lanzamiento único → fusión): Lanza 1 agente Explore con la descripción "Inventariar la estructura del proyecto". Pídele que liste los archivos de agent-flow con una línea sobre el propósito de cada uno, en un informe de 5 líneas como máximo. Cuando informe, marca la tarea 1 como completada y la 2 como en curso.

Paso 2 (lanzamiento en paralelo + agente nieto): En "un único mensaje", lanza a la vez los 3 agentes siguientes para que se ejecuten al mismo tiempo:
  a. Un agente Explore, descripción "Analizar graph.ts": que lea hooks/graph.ts y explique en 3 líneas cómo dispone los agentes como ramas de git.
  b. Un agente Explore, descripción "Analizar svg.ts": que lea hooks/svg.ts y explique en 3 líneas qué animaciones hay y a qué evento corresponde cada una.
  c. Un agente general-purpose (modelo: sonnet), descripción "Coordinar el inventario de tests": no debe leer archivos por sí mismo; en su lugar, lanza 1 agente nieto Explore (descripción "Listar los nombres de los tests", modelo haiku) que lea hooks/register.test.tsx y liste los nombres de todos los tests. Cuando el nieto informe, resume el resultado en 3 líneas y te informa a ti.
Cuando los 3 hayan informado, marca la tarea 2 como completada y la 3 como en curso.

Paso 3 (detener a mitad de camino): Lanza 1 agente Explore con la descripción "Análisis a fondo de DESIGN.md". Pídele que compruebe, regla por regla, si cada regla de DESIGN.md está implementada en hooks/svg.ts (es lento a propósito). Después de lanzarlo, lee tú mismo las 20 primeras líneas de PRODUCT.md y, a continuación, detén de inmediato este agente con TaskStop (si TaskStop es una herramienta diferida, cárgala antes con ToolSearch). No esperes a que informe. Después de detenerlo, marca la tarea 3 como completada y la 4 como en curso.

Paso 4 (lo hace la propia sesión principal): No lances ningún agente. A partir de los informes anteriores, escribe tú mismo en la conversación un resumen de la revisión de salud de 8 líneas como máximo. Incluye solo lo que dijeron realmente los informes; para el agente que se detuvo, escribe exactamente "Detenido, sin terminar". Al acabar, marca la tarea 4 como completada y la 5 como en curso.

Paso 5: Marca la tarea 5 como completada y termina con una sola frase: "Demostración terminada".
```

---

## 3. Guía de narración: qué señalar en cada paso

| Paso | Qué pasa en el panel | Qué puedes decir |
|---|---|---|
| 0 Crear la lista | Aparecen 5 tareas en la columna izquierda y se ilumina la primera; aparece un punto de tarea en el tronco | "La sesión principal divide primero el trabajo en 5 pasos". |
| La sesión principal piensa | Un destello recorre el tronco; el estado indica que la sesión principal está pensando / buscando… | "Cuando no hay ningún agente lanzado, quien trabaja es la propia sesión principal". |
| 1 Lanzamiento único | Una rama sale en diagonal del tronco, con una animación pulsante de "en proceso" en su extremo; cuando informa, la rama se fusiona con el tronco, se estampa un sello rojo y el resumen del informe aparece en la columna derecha | "Lanzar = abrir una rama; informar = fusionarla de vuelta". |
| 2 Lanzamiento en paralelo | Se abren 3 ramas una junto a otra en el mismo instante; la fila superior "ahora" dice que hay 3 agentes ejecutándose a la vez | "Estos 3 trabajan al mismo tiempo, no hacen cola". |
| 2c Agente nieto | Otra rama sale de la rama "Coordinar el inventario de tests"; cuando el nieto informa, se fusiona con la rama del coordinador, no con el tronco | "Un subagente puede lanzar sus propios agentes; el resultado va a quien lo lanzó". |
| 2 Orden de los informes | Las 3 ramas se fusionan en el orden en que terminan realmente; la primera en acabar es la primera en fusionarse | "Quien termina primero entrega primero, y el panel lo muestra tal cual". |
| 3 Detener a mitad de camino | La rama queda cortada a mitad de camino y termina en ■ (con la etiqueta 撤回, "Retirado", en el tema Oficio), sin línea de fusión; la barra de estado muestra un aviso | "Un agente que no devuelve nada no se dibuja como fusión". |
| 4 La sesión principal recapitula | No hay ramas nuevas; solo se mueve el tronco; la tarea 4 se completa | "Al final, la sesión principal lo integra todo ella misma". |
| 5 Cierre | Las 5 tareas se completan, los totales aparecen en la columna derecha y la animación se detiene | "Todo el proceso, contado en una imagen". |

---

## 4. Bis después de la demostración (lo escribe el presentador)

Recorre los seis temas para que el público vea seis maneras de dibujar los mismos datos (Git log para un público de ingeniería, Ruta crítica para una retrospectiva, Placa de circuito para lucirse):

```text
/agent-flow-theme blueprint
```

```text
/agent-flow-theme standard
```

```text
/agent-flow-theme gitlog
```

```text
/agent-flow-theme pert
```

```text
/agent-flow-theme pcb
```

```text
/agent-flow-theme official
```

Ajusta el tamaño de letra (habitual al proyectar):

```text
/agent-flow-zoom xl
```

```text
/agent-flow-zoom -
```

Por último, contrae el panel en una miniventana para mostrar la única línea de resumen. También puedes activar "Reducir movimiento" en los ajustes del sistema, para que las animaciones de la demostración salten directamente a su estado final.

---

## 5. Notas

- **Este guion no puede producir el estado "fallido"**: el motor solo informa de un fallo cuando un agente da un error de verdad, y eso no se puede provocar de forma fiable con un prompt. Para mostrar cómo se ve un fallo (✗ al final de la rama, aviso en rojo), consulta el test 「失敗與停止」 ("fallo y detención") en los tests unitarios, `hooks/register.test.tsx`.
- La duración real de los agentes varía según el modelo y la carga. Si los 3 agentes en paralelo informan demasiado rápido para que se note que son "simultáneos", cambia el modelo de 2a y 2b a sonnet para que tarden unos segundos más.
- Para repetirla, borra primero todo con `/agent-flow-reset`, luego abre una sesión nueva y pega el prompt.
- Para que el panel no moleste cuando no estás haciendo la demostración, escribe `/agent-flow off` para pausarlo (las sesiones nuevas tampoco lo abrirán); antes de la demostración, escribe `/agent-flow` para reanudarlo.
- Cada ejecución de este guion usa unos 5 agentes (4 haiku, 1 sonnet), más el consumo de la sesión principal.
