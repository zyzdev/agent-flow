# Terminal requirements

In the Claude desktop app, the panel always opens beside the conversation. In a terminal, the panel docks beside the conversation only when both of these conditions hold:

1. **Claude Code is using the fullscreen layout**
2. **The terminal is at least 110 columns wide**

| Terminal state | Where the panel goes |
|---|---|
| Fullscreen layout, width ≥ 110 columns | Docked beside the conversation (as designed) |
| Fullscreen layout, width < 110 columns | Squeezed between the message history and the input box, at only a third of the height by default, so it ends up very short |
| Normal view (fullscreen layout off) | Squeezed between the message history and the input box, however wide the terminal is |

Also, at the start of a session agent-flow opens the panel automatically, and at that moment the terminal must be **≥ 144 columns** for the panel to be placed. Below 144 columns the panel doesn't appear; after you type `/agent-flow` once, the threshold drops to 110 columns.

## The fullscreen layout isn't always on by default

In some environments Claude Code doesn't default to the fullscreen layout: with a 261-column terminal and no tmux, the panel was still squeezed between the messages and the input box, and only docked beside the conversation after adding `CLAUDE_CODE_NO_FLICKER=1`. Running inside tmux, or setting `CLAUDE_CODE_NO_FLICKER=0`, also gives you the normal view.

Switching the terminal window to macOS full screen (the green button, title bar hidden) only makes the window bigger; it isn't Claude Code's fullscreen layout and doesn't change where the panel goes.

## Recommended settings

Add this line to `~/.zshrc`, reopen the terminal, then start `claude`:

```sh
export CLAUDE_CODE_NO_FLICKER=1
```

To try it just once, start it directly with `CLAUDE_CODE_NO_FLICKER=1 claude`. The fullscreen layout is decided when the session starts; changing the environment variable afterwards has no effect.

Make the terminal at least 110 columns wide; **144 or more** is recommended, so the panel can open automatically when a session starts.

## macOS Terminal defaults to only 80 columns

New windows in the built-in macOS Terminal (Terminal.app) default to 80 columns × 24 rows, narrower than 110 columns. Pick one of these fixes:

| Approach | Steps |
|---|---|
| Change the default size (recommended) | Terminal → Settings → Profiles → select the profile you use → "Window" tab → set the window size to at least 160 columns and 45 rows; every new window will use it |
| Just this once | Drag the window wider, then type `/agent-flow` |

iTerm2's default width is also about 80 columns; adjust it under Profiles → Window.

## Check

```sh
tput cols                                          # terminal width; should be ≥ 110 (≥ 144 recommended)
echo "TMUX=$TMUX NO_FLICKER=$CLAUDE_CODE_NO_FLICKER"  # TMUX should be empty, NO_FLICKER should be 1
```
