# Agent Flow

[English](README.md) · [繁體中文](README.zh-TW.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt-BR.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

**Mira el trabajo multiagente de Claude Code en tiempo real, dibujado como un grafo de ramas de git.**

> Las etiquetas del panel y las guías de `demo/` y `docs/` están en chino tradicional.

![El panel de Agent Flow en ejecución: lista de tareas a la izquierda, grafo de ramas con 4 agentes trabajando a la vez en el centro y resúmenes de los informes a la derecha](demo/screenshots/running.png)

① Tarea actual y progreso ② Número de agentes en ejecución a la vez ③ Círculo discontinuo = este agente sigue en ejecución ④ Lo que está haciendo la sesión principal

La sesión principal es el tronco: al lanzar un agente se abre una rama y, cuando el agente informa, la rama se fusiona de vuelta. Los lanzamientos en paralelo, los subagentes que lanzan sus propios agentes y los agentes detenidos a mitad de camino se dibujan en el mismo panel, junto a la conversación.

- **Quién hace qué, de un vistazo**: tareas, grafo de ramas e informes, uno al lado del otro; lo más reciente siempre arriba.
- **Animación en tiempo real**: la rama se dibuja al lanzar el agente y se sella al fusionarse cuando informa; las ramas detenidas o fallidas no se fusionan.
- **Seis temas**: Oficio (`official`, predeterminado), Plano (`blueprint`), Estándar (`standard`), Git log (`gitlog`), Ruta crítica (`pert`) y Placa de circuito (`pcb`). Cámbialo con `/agent-flow-theme`, por ejemplo `/agent-flow-theme blueprint`; sin argumento pasa al siguiente.

![La misma ejecución (5 tareas, 6 agentes lanzados) en los seis temas](demo/screenshots/themes-compare.png)

## Demos y guías

Si es tu primera vez, empieza por [demo/intro.md](demo/intro.md).

| Documento | Contenido | Cómo verlo |
|---|---|---|
| [demo/intro.md](demo/intro.md) | Introducción completa: las cinco áreas, cómo leer el grafo de ramas, los seis temas y sus leyendas, y el guion de la demostración | Se abre directamente en GitHub, con imágenes |
| [demo/intro.html](demo/intro.html) | Versión web de la misma introducción, con índice lateral; ideal para proyectar o dar una charla | GitHub solo muestra el código fuente. Clona el repositorio (o descarga la carpeta `demo/` completa) y abre `demo/intro.html` en el navegador |
| [demo/showcase.md](demo/showcase.md) | Guion para una demostración en vivo: pega un prompt y el panel muestra en orden el lanzamiento de agentes, el trabajo en paralelo, los subagentes de segundo nivel y la detención | Se abre directamente en GitHub |

## Instalación

```sh
claude plugin marketplace add zyzdev/agent-flow
claude plugin install agent-flow@agent-flow
```

Reinicia Claude Code y escribe `/agent-flow` para abrir el panel.

### Instalación en la app de escritorio

Haz clic en + junto al cuadro de mensaje → Plugins → Add marketplace, pega `zyzdev/agent-flow` y luego añade agent-flow desde la lista.

### Requisitos del terminal

En el terminal, el panel solo se coloca junto a la conversación si se cumplen los puntos siguientes. Si no, queda encajado entre el historial de mensajes y el cuadro de entrada, y se ve muy bajo:

- Claude Code usa el diseño de pantalla completa: añade `export CLAUDE_CODE_NO_FLICKER=1` a `~/.zshrc` y no lo ejecutes dentro de tmux
- El terminal tiene al menos 110 columnas de ancho; se recomiendan 144 o más
- El Terminal de macOS abre con solo 80 columnas por defecto, así que primero hazlo más ancho

Detalles y cómo comprobarlo: [docs/terminal.md](docs/terminal.md).

## Actualización

Versión actual: **0.2.0**

```sh
claude plugin marketplace update agent-flow
claude plugin update agent-flow@agent-flow
```

Reinicia Claude Code para aplicar la actualización. Claude Code usa el número de versión de `.claude-plugin/plugin.json` para saber si hay una versión nueva, así que súbelo en cada publicación.
