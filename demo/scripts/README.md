# Screenshot scripts

`screenshots.ts` renders the panel with simulated data and saves the screenshots used by the docs: 9 images for each of the 8 panel languages, in `demo/screenshots/<lang>/`.

## Requirements

- macOS with Google Chrome installed (set `CHROME_PATH` to the executable's path if it is not in `/Applications`)
- Node.js 22.18 or later (runs the TypeScript files directly; no build step, no dependencies)

## Usage

Run from the plugin folder (`agent-flow/`):

```bash
node demo/scripts/screenshots.ts
```

Only some languages or images:

```bash
node demo/scripts/screenshots.ts --lang ja,ko --only running,blocks
```

The script starts headless Chrome, renders each page at device scale factor 2 in dark mode, and checks every PNG's width and height. It exits with a non-zero code if any size is wrong.

## Files

| File | What it holds |
|---|---|
| `scenes.ts` | The simulated session (task and agent names from each language's `demo/showcase.<lang>.md` prompt, fixed times), the output sizes, and the caption text for `blocks.png` and `layouts-compare.png` |
| `screenshots.ts` | Page layout for each image, the yellow annotations (positions are measured from the rendered SVG, not hard-coded), and the Chrome DevTools Protocol client |

| Image | Content |
|---|---|
| `theme-official.png`, `theme-blueprint.png`, `theme-standard.png` | The finished session in each theme, wide layout |
| `blocks.png` | The five areas of the panel, framed and labelled |
| `running.png` | The session mid-run, with four numbered callouts |
| `how-to-read.png` | The branch graph of the finished session, with seven numbered callouts |
| `layouts-compare.png` | Wide, medium and narrow layouts side by side |
| `legends-compare.png` | The legend of all six themes |
| `themes-compare.png` | All six themes in a 3 × 2 grid |

## Fonts

The panel uses system fonts, so screenshots look as intended on macOS, which has all of them: Songti TC and PingFang TC (Traditional Chinese), Hiragino Mincho and Hiragino Sans (Japanese), AppleMyungjo and Apple SD Gothic Neo (Korean), Iowan Old Style and the system UI font (European languages), Menlo (Git log theme). On other systems Chrome falls back to other fonts and text widths may differ.
