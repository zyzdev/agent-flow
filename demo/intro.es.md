# Agent Flow: el trabajo multiagente, dibujado en tiempo real

![El panel de Agent Flow (tema Oficio, el predeterminado, al terminar una demostración)](screenshots/theme-official.png)

---

## 1. ¿Qué es Agent Flow?

- Un mod de Claude Code: un panel que se abre junto a la conversación
- Muestra en tiempo real cómo la sesión principal lanza trabajo a subagentes, cómo se ejecutan los agentes y qué informan
- Una vista animada de qué agentes se lanzaron, cuáles siguen en ejecución y qué informó cada uno

> Las etiquetas del panel están en chino tradicional, así que las capturas muestran texto en chino. Cuando esta guía cita texto que aparece en pantalla, da el chino seguido de una traducción.

---

## 2. Las cinco áreas y el diseño

### Las cinco áreas

![Las cinco áreas del panel (tema Oficio, diseño ancho)](screenshots/blocks.png)

Todo el panel se entiende como ramas de git: la sesión principal es main, cada agente lanzado abre una rama y, cuando el agente informa, la rama se fusiona de vuelta.

El tema Oficio, el predeterminado, titula sus áreas con lenguaje de trámite administrativo, por eso la tabla tiene una columna más con los nombres que aparecen en la captura.

| N.º | Área | Nombre en el tema Oficio | Qué muestra |
|---|---|---|---|
| ① | Barra de estado | — | Como `git status`: qué tarea está en curso y cuántos agentes se están ejecutando; cuando todo termina, muestra 全部完成 (Todo terminado) y los totales (tareas, agentes, tiempo) |
| ② | Tareas | 辦理事項 (Asuntos a tramitar) | Los pasos en que la sesión principal dividió el trabajo; cada vez que empieza un paso, aparece un nodo nuevo en el tronco |
| ③ | Grafo de ramas | 會簽流程 (Circuito de firmas) | Como `git log --graph`: abrir una rama (lanzar), varias a la vez (en paralelo), una rama sobre otra rama (un agente nieto, es decir, un subagente anidado), fusionar (informar), terminar sin fusionar (detenido o fallido); el capítulo 3 explica cómo leerlo |
| ④ | Resultados | 會簽意見 (Observaciones de firma) | Un resumen del informe de cada agente, como el mensaje de un merge commit; lo más reciente primero |
| ⑤ | Leyenda | — | Qué significa cada línea y cada marca, además de los tipos de agente (`subagent_type`), por ejemplo 探索 = Explore |

### El diseño se adapta al ancho del panel

![Los tres diseños (de izquierda a derecha: ancho, medio, estrecho)](screenshots/layouts-compare.png)

| Ancho del panel | Disposición | Ideal para |
|---|---|---|
| Ancho (unos 1000px o más) | Tareas \| Grafo de ramas \| Resultados, en tres columnas | Proyectar, demostraciones a pantalla completa |
| Medio (unos 620–1000px) | Tareas arriba; grafo de ramas \| resultados debajo | Un panel algo más ancho |
| Estrecho (menos de unos 620px) | Grafo de ramas arriba, tareas debajo; los resúmenes de los informes aparecen junto a cada rama | El uso diario, como barra lateral estrecha junto a la conversación |
| Contraído en una miniventana | Una sola línea de resumen | Cuando no quieres distracciones |

- **El tamaño de letra desplaza los puntos de corte**: los anchos de arriba son los puntos de corte con el tamaño de letra predeterminado. Con una letra más grande suben; en Extragrande, por ejemplo, el panel necesita unos 1400px para mostrar tres columnas.
- **Sin desplazamiento cuando falta espacio**: tampoco se reduce el texto; cada área muestra solo su parte más reciente.
- **Si el panel es demasiado bajo, la leyenda se quita primero**: así deja espacio a las demás áreas.

---

## 3. Cómo leer el grafo de ramas

El grafo de ramas es el `git log --graph` del capítulo 2: la línea recta de la izquierda es el tronco (main, es decir, la sesión principal) y las líneas que salen hacia la derecha son las ramas de los agentes. Todo el proceso se parece a un flujo de ramas de git: sacas una rama de feature desde main, haces el trabajo y la fusionas de vuelta.

### Cómo leerlo

![Cómo leer el grafo de ramas (tema Oficio; los números corresponden a la tabla de abajo)](screenshots/how-to-read.png)

| N.º | Qué ves | Qué significa |
|---|---|---|
| ① | El punto de abajo y el tronco que crece hacia arriba | La sesión principal, es decir, main; todas las ramas salen de aquí |
| ② | Una rama que sale del tronco | Se lanza un subagente (盤點專案結構, "Inventariar la estructura del proyecto"), como abrir una rama de feature desde main |
| ③ | La rama que se fusiona con el tronco con un sello rojo 回報 (Informado) | El agente devuelve su resultado a la sesión principal, como fusionar en main una rama de feature terminada |
| ④ | Varias ramas abiertas una junto a otra, creciendo juntas hacia arriba | 3 agentes ejecutándose a la vez (en paralelo), como varias ramas de feature en desarrollo al mismo tiempo |
| ⑤ | Una rama que sale de otra rama | El subagente 協調測試盤點 ("Coordinar el inventario de tests") lanzó a su vez un agente nieto, como abrir una rama desde una rama de feature |
| ⑥ | El nieto que se fusiona con su rama padre | El nieto entrega su resultado a su agente padre, es decir, se fusiona con la rama de la que salió, no con main |
| ⑦ | Una rama cortada a mitad de camino con un sello 撤回 (Retirado) | El agente se detuvo a mitad de camino y no devolvió nada, como una rama abandonada que nunca se fusionó |

Dos cosas más:

- **Se lee de abajo arriba**: abajo está el inicio; cuanto más arriba, más reciente; lo de arriba del todo es lo último.
- **Los nodos del tronco son tareas**: cada vez que empieza una tarea aparece un nodo en el tronco (un recuadro en el tema Oficio), con el nombre de la tarea y su duración.

Si no entiendes una marca, mira la **leyenda** al pie del panel.

### Mientras el trabajo está en curso

Las capturas anteriores muestran el estado final. Mientras el trabajo sigue en marcha aparecen algunas cosas más:

![El panel en curso (3 agentes y 1 agente nieto ejecutándose a la vez; los números corresponden a la tabla de abajo)](screenshots/running.png)

| N.º | Qué ves | Qué significa |
|---|---|---|
| ① | La barra de estado dice 現在：平行分析三個模組 ("Ahora: analizar tres módulos en paralelo") | La tarea en curso; la línea siguiente muestra el progreso (qué tarea, cuántos agentes en ejecución) |
| ② | La fila superior del grafo de ramas dice 現在 · 4 個代理同時在跑 ("Ahora · 4 agentes ejecutándose a la vez") | Todas las ramas que siguen en ejecución se prolongan hasta esta fila, así ves de un vistazo cuántas hay a la vez |
| ③ | Un círculo discontinuo al final de una rama | Este agente sigue en ejecución; el extremo de su rama reproduce sin parar la animación de "en proceso" |
| ④ | Junto al inicio del tronco: 主 session · 正在派出代理 ("sesión principal · lanzando agentes") | Lo que está haciendo la propia sesión principal; mientras tanto, un punto de luz sube por el tronco |

---

## 4. Temas y leyendas

`/agent-flow-theme` alterna entre seis temas. El contenido es el mismo; solo cambia el estilo de dibujo.

![Los seis temas comparados (fila superior, de izquierda a derecha: Oficio, Plano, Estándar; fila inferior: Git log, Ruta crítica, Placa de circuito)](screenshots/themes-compare.png)

| Tema | Estilo | Nombres de las áreas | Lo destacado | Cuando todo termina |
|---|---|---|---|---|
| Oficio (`official`, predeterminado) | Trámite administrativo con firmas: recuadros y sellos | 辦理事項／會簽流程／會簽意見 (Asuntos a tramitar / Circuito de firmas / Observaciones de firma) | Cuando un agente informa, se estampa un sello rojo 回報 (Informado) donde se fusiona | Se estampa un gran sello 結案 (Expediente cerrado) en la esquina superior derecha |
| Plano (`blueprint`) | Dibujo técnico: marcos finos y cuadrícula | 任務／分支圖／結果 (Tareas / Grafo de ramas / Resultados) | Una línea de cota de duración junto a cada rama; un cajetín al pie de la columna Resultados | Todo el panel se invierte en negativo una vez |
| Estándar (`standard`) | Un grafo de ramas de git sencillo | 任務／分支／結果 (Tareas / Ramas / Resultados) | Puntos: los de tarea y los de fusión son círculos rellenos, las detenciones son cuadrados ámbar; sin decoración extra | Aparece creciendo el título 全部完成 (Todo terminado) |
| Git log (`gitlog`) | Caracteres de `git log --graph --color` impresos en papel continuo | # 任務／# 分支／# 回報 (# Tareas / # Ramas / # Informes) | Las ramas se dibujan con caracteres como `*`, `/`, `\`, `_`, un color por carril; la columna Informes marca `ok` / `ERR` / `^C` | Se imprime una línea más de prompt, seguida de un cursor que no parpadea |
| Ruta crítica (`pert`) | Un diagrama de flechas de gestión de proyectos (PERT) | 任務／網路圖／回報 (Tareas / Diagrama de red / Informes) | Marca la cadena de agentes que decide cuándo termina el lote, es decir, la ruta crítica; los demás agentes muestran su holgura, es decir, cuánto más tarde podrían terminar | La ruta crítica se vuelve a trazar una vez |
| Placa de circuito (`pcb`) | Pistas y soldaduras de una placa de circuito | 任務／線路／回報 (Tareas / Pistas / Informes) | Las ramas son pistas a 45°, los informes son soldaduras doradas, los agentes en ejecución encienden un LED; los agentes se numeran A1, A2… por orden de lanzamiento | Todas las pistas "reciben corriente" a la vez una vez |

### Leyendas comparadas

![Las seis leyendas comparadas (de arriba abajo: Oficio, Plano, Estándar, Git log, Ruta crítica, Placa de circuito)](screenshots/legends-compare.png)

Las dos tablas siguientes describen el modo oscuro de las capturas. En modo claro, el tronco y los marcos de sello de Oficio pasan a color tinta, y Git log cambia a papel pijama de bandas verdes.

| Significado | Oficio | Plano | Estándar |
|---|---|---|---|
| Sesión principal | Línea gruesa blanco roto (tronco) | Línea gruesa blanca (tronco) | Línea azul (tronco) |
| Agente lanzado | Una rama, cada una de un color | Una rama, cada una de un color | Una rama, cada una de un color |
| En ejecución | Círculo discontinuo al final de la rama | Línea gruesa que termina en un círculo con una cruz | Círculo hueco al final |
| Informado | Sello rojo 回報 (Informado) | La línea se vuelve fina y tenue y termina en un pequeño círculo relleno | Punto de fusión relleno |
| Fallido | Sello 退件 (Rechazado) | Línea roja con ✗ | ✗ blanca sobre rojo |
| Detenido | Sello 撤回 (Retirado) con marco gris | Línea ámbar con una barra transversal | Cuadrado ámbar |
| Tarea | Recuadro (marco grueso en curso, relleno al terminar) | Círculo (punto relleno dentro al terminar) | Punto relleno |
| Exclusivo de este tema | — | Líneas de cota de duración | — |

Los tres temas más nuevos difieren más: Git log no dibuja líneas, solo caracteres monoespaciados; en Ruta crítica y Placa de circuito las ramas no se distinguen por color, y los agentes en paralelo se diferencian por su posición.

| Significado | Git log | Ruta crítica | Placa de circuito |
|---|---|---|---|
| Sesión principal | Caracteres `\|` (tronco) | Línea gruesa del color de la ruta crítica (el tronco siempre está en la ruta crítica) | La pista más gruesa, que sale de un recuadro "U1" |
| Agente lanzado | Sale con `/`, un color por carril | Línea fina de tinta; en la ruta crítica pasa a ser una línea gruesa del color de la ruta crítica | Una pista, todas del mismo color |
| En ejecución | Cursor `█` | Punto relleno al final; en la ruta crítica se dibuja discontinuo (ruta crítica provisional) | Se enciende un LED al final |
| Informado | Fusión `*` | Flecha que apunta a un círculo de evento, con la etiqueta 交回 (Devuelto) | Soldadura dorada |
| Fallido | `!` sobre un bloque de color | ✕, con la etiqueta 中斷 (Interrumpido) | ✕ roja, con la etiqueta 斷路 (Circuito abierto) |
| Detenido | `x`, con `^C` antes de la etiqueta | Barra de extremo plano, con la etiqueta 停止 (Detenido) | Pad hueco, con la etiqueta 空焊 (Soldadura fría) |
| Tarea | `*` en el tronco; la lista usa `[x]` / `[>]` / `[ ]` | Círculos de evento; la lista muestra numerales chinos dentro de círculos | Pads cuadrados, numerados TP1, TP2… |
| Exclusivo de este tema | Las perforaciones de arrastre y las líneas de corte del papel | Holgura: cuánto más tarde podría terminar un agente sin retrasar el lote | Pistas de la capa inferior: donde una pista cruza otra rama se vuelve discontinua, con una vía en cada extremo |

---

## 5. Demostración

Ejecuta en vivo el guion de [showcase.es.md](showcase.es.md); tarda unos 3–5 minutos. El trabajo es una revisión de salud de solo lectura de este proyecto.

| Paso | Qué aparece en el panel | Qué señalar al público |
|---|---|---|
| 0 Crear la lista | Aparecen 5 pasos en el área Tareas; el paso 1 se ilumina | La sesión principal divide primero el trabajo en 5 pasos |
| 1 Lanzamiento único | Una rama sale del tronco y se fusiona de vuelta al informar | Lanzar = abrir una rama, informar = fusionar |
| 2 Lanzamiento en paralelo | Se abren 3 ramas una junto a otra; la fila superior indica que se ejecutan a la vez | Estos 3 se ejecutan al mismo tiempo, sin esperarse entre sí |
| 2c Agente nieto | Otra rama sale de la rama "Coordinar el inventario de tests" y se fusiona con ella, no con el tronco | El resultado va al agente padre |
| 3 Detener a mitad de camino | La rama queda cortada a mitad de camino, sin línea de fusión | No se devuelve ningún resultado, así que no se dibuja fusión |
| 4 La sesión principal recapitula | No hay ramas nuevas; solo se mueve el tronco | La sesión principal integra ella misma los resultados |
| 5 Cierre | La barra de estado muestra 全部完成 (Todo terminado); el tema Oficio estampa 結案 (Expediente cerrado) | Del lanzamiento al informe, todo queda en una sola pantalla |

> El estado "fallido" no se puede reproducir de forma fiable con un guion. Si alguien pregunta, señala la marca de fallo en la leyenda.

Después de la demostración puedes recorrer los seis temas, aumentar el tamaño de letra y, por último, contraer el panel en una miniventana para mostrar la única línea de resumen.

---

## Apéndice

### Comandos

| Comando | Qué hace |
|---|---|
| `/agent-flow` | Abre el panel; si está en pausa, también lo reanuda |
| `/agent-flow off` | Pausa: oculta el panel y deja de registrar; las sesiones nuevas también quedan en pausa |
| `/agent-flow-theme [official\|blueprint\|standard\|gitlog\|pert\|pcb]` | Cambia el tema; sin argumento, pasa al siguiente |
| `/agent-flow-zoom [s\|m\|l\|xl\|+\|-]` | Cambia el tamaño de letra (al proyectar se suele usar `l` o `xl`) |
| `/agent-flow-reset` | Borra las tareas y los agentes registrados |

### Notas para el presentador

- Todas las capturas de esta guía las dibujaron las propias funciones de renderizado del panel a partir de datos de demostración simulados (modo oscuro); los recuadros amarillos y los números se añadieron después. Los resúmenes de informes y los textos de progreso son simulados, no informes reales de agentes.
- No las presentes como "pantallas reales de una demostración"; si hace falta, sustitúyelas por capturas de tu propia ejecución en vivo.
- Si te preguntan de dónde salen los datos: directamente de los eventos de Claude Code (lanzamientos e informes de agentes, herramientas de tareas como TaskCreate / TodoWrite); no analiza la salida del terminal.
