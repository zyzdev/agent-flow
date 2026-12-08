# Requisitos del terminal

En la app de escritorio de Claude, el panel siempre se abre junto a la conversación. En un terminal, el panel solo se acopla junto a la conversación si se cumplen estas dos condiciones a la vez:

1. **Claude Code usa el diseño de pantalla completa** (fullscreen layout)
2. **El terminal tiene al menos 110 columnas de ancho**

| Estado del terminal | Dónde queda el panel |
|---|---|
| Diseño de pantalla completa, ancho ≥ 110 columnas | Acoplado junto a la conversación (como está pensado) |
| Diseño de pantalla completa, ancho < 110 columnas | Encajado entre el historial de mensajes y el cuadro de entrada, con solo un tercio de la altura por defecto, así que se ve muy bajo |
| Vista normal (sin diseño de pantalla completa) | Encajado entre el historial de mensajes y el cuadro de entrada, sea cual sea el ancho del terminal |

Además, al empezar una sesión es agent-flow quien abre el panel automáticamente, y en ese momento el terminal debe tener **≥ 144 columnas** para que el panel se coloque. Con menos de 144 columnas el panel no aparece; después de escribir `/agent-flow` una vez, el umbral baja a 110 columnas.

## El diseño de pantalla completa no siempre está activado por defecto

En algunos entornos Claude Code no usa por defecto el diseño de pantalla completa: con un terminal de 261 columnas y sin tmux, el panel seguía encajado entre los mensajes y el cuadro de entrada, y solo se acopló junto a la conversación al añadir `CLAUDE_CODE_NO_FLICKER=1`. Ejecutarlo dentro de tmux, o definir `CLAUDE_CODE_NO_FLICKER=0`, también da la vista normal.

Poner la ventana del terminal en pantalla completa de macOS (el botón verde, con la barra de título oculta) solo agranda la ventana; no es el diseño de pantalla completa de Claude Code y no cambia dónde queda el panel.

## Configuración recomendada

Añade esta línea a `~/.zshrc`, vuelve a abrir el terminal y luego inicia `claude`:

```sh
export CLAUDE_CODE_NO_FLICKER=1
```

Para probarlo una sola vez, inícialo directamente con `CLAUDE_CODE_NO_FLICKER=1 claude`. El diseño de pantalla completa se decide al iniciar la sesión; cambiar la variable de entorno después no tiene efecto.

Haz que el terminal tenga al menos 110 columnas de ancho; se recomiendan **144 o más**, para que el panel se pueda abrir automáticamente al iniciar una sesión.

## El Terminal de macOS abre con solo 80 columnas por defecto

Las ventanas nuevas del Terminal integrado de macOS (Terminal.app) tienen por defecto 80 columnas × 24 filas, menos de 110 columnas. Elige una de estas soluciones:

| Opción | Pasos |
|---|---|
| Cambiar el tamaño predeterminado (recomendado) | Terminal → Ajustes → Perfiles → selecciona el perfil que usas → pestaña "Ventana" → pon el tamaño de ventana en al menos 160 columnas y 45 filas; todas las ventanas nuevas lo usarán |
| Solo esta vez | Ensancha la ventana arrastrándola y luego escribe `/agent-flow` |

En iTerm2 el ancho predeterminado también ronda las 80 columnas; ajústalo en Profiles → Window.

## Comprobación

```sh
tput cols                                          # ancho del terminal; debería ser ≥ 110 (se recomienda ≥ 144)
echo "TMUX=$TMUX NO_FLICKER=$CLAUDE_CODE_NO_FLICKER"  # TMUX debería estar vacío y NO_FLICKER debería ser 1
```
