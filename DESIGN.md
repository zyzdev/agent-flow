---
name: Agent Flow
description: 把 Claude Code session 的派工與回報畫成一張直式 git 分支圖，六套外觀共用一套結構
colors:
  # 公文會簽（預設外觀）
  official-dark-bg: "#1d1b18"
  official-dark-ink: "#ede6d6"
  official-dark-ink2: "#b5ac9b"
  official-dark-mute: "#7b7366"
  official-dark-rule: "#d98a78"
  official-dark-mark: "#ec5a40"
  official-dark-onmark: "#1d1b18"
  official-dark-fail: "#ede6d6"
  official-dark-stop: "#a69d8d"
  official-dark-run: "#ede6d6"
  official-dark-l1: "#8fb0e6"
  official-dark-l2: "#7fc4a3"
  official-dark-l3: "#d9a86a"
  official-dark-l4: "#c3a0dc"
  official-light-bg: "#f7f3ea"
  official-light-ink: "#22201c"
  official-light-ink2: "#5f594f"
  official-light-mute: "#93897a"
  official-light-rule: "#c0604d"
  official-light-mark: "#c8321e"
  official-light-onmark: "#f7f3ea"
  official-light-fail: "#22201c"
  official-light-stop: "#6c665c"
  official-light-run: "#22201c"
  official-light-l1: "#2c4f8a"
  official-light-l2: "#2f6f55"
  official-light-l3: "#8a5a24"
  official-light-l4: "#6a4483"
  # 藍晒圖
  blueprint-dark-bg: "#123a6b"
  blueprint-dark-ink: "#eef4fb"
  blueprint-dark-ink2: "#bcd0e8"
  blueprint-dark-mute: "#7f9fc9"
  blueprint-dark-rule: "#a9c3e3"
  blueprint-dark-fail: "#ff8f80"
  blueprint-dark-stop: "#f5c25b"
  blueprint-dark-run: "#ffffff"
  blueprint-dark-done: "#8fb0d9"
  blueprint-dark-grid: "#19457a"
  blueprint-dark-grid2: "#24538c"
  blueprint-dark-l1: "#7fe3f0"
  blueprint-dark-l2: "#d6c2ff"
  blueprint-dark-l3: "#a6f0b8"
  blueprint-dark-l4: "#9cc8ff"
  blueprint-light-bg: "#f8fbfe"
  blueprint-light-ink: "#15457e"
  blueprint-light-ink2: "#3a6293"
  blueprint-light-mute: "#6a8cb8"
  blueprint-light-rule: "#6a8cb8"
  blueprint-light-fail: "#c42f2a"
  blueprint-light-stop: "#965f00"
  blueprint-light-run: "#0b3466"
  blueprint-light-done: "#6a8cb8"
  blueprint-light-grid: "#e4edf7"
  blueprint-light-grid2: "#cfdcee"
  blueprint-light-l1: "#0b7285"
  blueprint-light-l2: "#5b3fa3"
  blueprint-light-l3: "#2b7a3d"
  blueprint-light-l4: "#3b5bdb"
  # 標準 Git 分支圖
  standard-dark-bg: "#1e1f24"
  standard-dark-ink: "#e8e9ed"
  standard-dark-ink2: "#a7aab3"
  standard-dark-mute: "#6c6f79"
  standard-dark-rule: "#383a42"
  standard-dark-fail: "#ff6b6b"
  standard-dark-stop: "#f0b44c"
  standard-dark-l0: "#4aa3ff"
  standard-dark-l1: "#b67cff"
  standard-dark-l2: "#3fd0d8"
  standard-dark-l3: "#f07ac0"
  standard-dark-l4: "#6fd36f"
  standard-light-bg: "#ffffff"
  standard-light-ink: "#1d1f24"
  standard-light-ink2: "#565a64"
  standard-light-mute: "#858994"
  standard-light-rule: "#e3e4e8"
  standard-light-fail: "#d1312f"
  standard-light-stop: "#a35f00"
  standard-light-l0: "#1f6fd1"
  standard-light-l1: "#8240d6"
  standard-light-l2: "#00808c"
  standard-light-l3: "#c0267a"
  standard-light-l4: "#2e7d32"
  # 字元圖
  gitlog-dark-bg: "#120c04"
  gitlog-dark-ink: "#ffb347"
  gitlog-dark-ink2: "#c08a3a"
  gitlog-dark-mute: "#7a5a2a"
  gitlog-dark-rule: "#3a2a12"
  gitlog-dark-fail: "#ffb347"
  gitlog-dark-stop: "#c08a3a"
  gitlog-dark-failbg: "#ffb347"
  gitlog-dark-failtx: "#120c04"
  gitlog-dark-grid2: "#3a2a12"
  gitlog-dark-l1: "#6fd3e8"
  gitlog-dark-l2: "#d59cff"
  gitlog-dark-l3: "#8fdc7a"
  gitlog-dark-l4: "#8fb4ff"
  gitlog-light-bg: "#fbfbf6"
  gitlog-light-ink: "#141414"
  gitlog-light-ink2: "#4f4f4a"
  gitlog-light-mute: "#7a7a70"
  gitlog-light-rule: "#b4b4a8"
  gitlog-light-fail: "#b81d16"
  gitlog-light-stop: "#4f4f4a"
  gitlog-light-failbg: "#fbfbf6"
  gitlog-light-failtx: "#b81d16"
  gitlog-light-grid: "#e3eedd"
  gitlog-light-grid2: "#b4b4a8"
  gitlog-light-l1: "#00708a"
  gitlog-light-l2: "#7a3fb8"
  gitlog-light-l3: "#2e7a32"
  gitlog-light-l4: "#2556c4"
  # 要徑圖
  pert-dark-bg: "#15181c"
  pert-dark-ink: "#ebe8e1"
  pert-dark-ink2: "#aaa79f"
  pert-dark-mute: "#7b7e85"
  pert-dark-rule: "#33373d"
  pert-dark-mark: "#ff6b4d"
  pert-dark-fail: "#ebe8e1"
  pert-dark-stop: "#aaa79f"
  pert-dark-run: "#ebe8e1"
  pert-light-bg: "#f7f6f1"
  pert-light-ink: "#1d1d1b"
  pert-light-ink2: "#57554e"
  pert-light-mute: "#8d8a80"
  pert-light-rule: "#c9c6bc"
  pert-light-mark: "#c4122f"
  pert-light-fail: "#1d1d1b"
  pert-light-stop: "#57554e"
  pert-light-run: "#1d1d1b"
  # 電路板
  pcb-dark-bg: "#0f3b2b"
  pcb-dark-ink: "#f3f1e7"
  pcb-dark-ink2: "#b8cabd"
  pcb-dark-mute: "#57a67a"
  pcb-dark-rule: "#2f6e4c"
  pcb-dark-mark: "#e2b24e"
  pcb-dark-fail: "#ff7461"
  pcb-dark-stop: "#b8cabd"
  pcb-dark-run: "#f3f1e7"
  pcb-dark-led: "#6fe0ff"
  pcb-dark-l0: "#57a67a"
  pcb-dark-grid: "#448f65"
  pcb-dark-grid2: "#08130e"
  pcb-light-bg: "#f3f2ec"
  pcb-light-ink: "#1b1b18"
  pcb-light-ink2: "#4c4b43"
  pcb-light-mute: "#8a8775"
  pcb-light-rule: "#b9b6a5"
  pcb-light-mark: "#a8760c"
  pcb-light-fail: "#c4321f"
  pcb-light-stop: "#4c4b43"
  pcb-light-run: "#1b1b18"
  pcb-light-led: "#0a7fb0"
  pcb-light-l0: "#8a8775"
  pcb-light-grid: "#8f8c7c"
  pcb-light-grid2: "#dcdad2"
typography:
  finale:
    fontFamily: "'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.35
  headline:
    fontFamily: "'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.35
  task-row:
    fontFamily: "'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: "21px"
  task-list:
    fontFamily: "'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  body:
    fontFamily: "'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "20px"
  label:
    fontFamily: "'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "17px"
    fontFeature: "tnum"
  official-head:
    fontFamily: "'Songti TC', 'Noto Serif TC', 'PMingLiU', 'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', system-ui, sans-serif"
    fontWeight: 700
  gitlog-glyph:
    fontFamily: "Menlo, 'SF Mono', ui-monospace, 'PingFang TC', monospace"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "20px"
  gitlog-label:
    fontFamily: "Menlo, 'SF Mono', ui-monospace, 'PingFang TC', monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  designator:
    fontFamily: "Menlo, 'SF Mono', ui-monospace, 'PingFang TC', monospace"
    fontSize: "12px"
    fontWeight: 700
rounded:
  stamp: "2.5px"
  chip: "2px"
  stop-mark: "1.5px"
spacing:
  canvas-pad: "30px"
  canvas-pad-standard: "20px"
  canvas-pad-gitlog: "40px"
  row-gitlog: "20px"
  lane-gitlog: "18.06px"
  chamfer-pcb: "9px"
  trunk-x: "18px"
  lane-gap-max: "40px"
  lane-gap-min: "16px"
  diagonal-max: "20px"
  label-offset: "24px"
  dim-step: "6px"
  indent: "14px"
  row-task: "36px"
  row-agent: "30px"
  row-agent-official: "34px"
  row-end: "28px"
  row-fold: "30px"
  section-gap: "20px"
  column-gap-wide: "36px"
  column-gap-mid: "40px"
components:
  stamp-reported:
    backgroundColor: "{colors.official-dark-mark}"
    textColor: "{colors.official-dark-onmark}"
    typography: "{typography.official-head}"
    rounded: "{rounded.stamp}"
    size: "28px"
  stamp-rejected:
    backgroundColor: "{colors.official-dark-bg}"
    textColor: "{colors.official-dark-fail}"
    typography: "{typography.official-head}"
    rounded: "{rounded.stamp}"
    size: "28px"
  stamp-withdrawn:
    backgroundColor: "{colors.official-dark-bg}"
    textColor: "{colors.official-dark-stop}"
    typography: "{typography.official-head}"
    rounded: "{rounded.stamp}"
    size: "28px"
  stamp-closed:
    backgroundColor: "{colors.official-dark-mark}"
    textColor: "{colors.official-dark-onmark}"
    typography: "{typography.official-head}"
    rounded: "{rounded.stamp}"
    size: "64px"
  chip-reported:
    backgroundColor: "{colors.official-dark-mark}"
    textColor: "{colors.official-dark-onmark}"
    typography: "{typography.official-head}"
    rounded: "{rounded.chip}"
    width: "32px"
    height: "19px"
  blueprint-title-block:
    backgroundColor: "{colors.blueprint-dark-bg}"
    textColor: "{colors.blueprint-dark-ink}"
    typography: "{typography.body}"
    width: "340px"
    height: "90px"
  standard-stop-mark:
    backgroundColor: "{colors.standard-dark-stop}"
    rounded: "{rounded.stop-mark}"
    size: "12px"
  gitlog-fail-block:
    backgroundColor: "{colors.gitlog-dark-failbg}"
    textColor: "{colors.gitlog-dark-failtx}"
    typography: "{typography.gitlog-label}"
    height: "18px"
  gitlog-fail-block-light:
    backgroundColor: "{colors.gitlog-light-failbg}"
    textColor: "{colors.gitlog-light-failtx}"
    typography: "{typography.gitlog-label}"
    height: "18px"
  gitlog-cursor:
    backgroundColor: "{colors.gitlog-dark-ink}"
    width: "9px"
    height: "17px"
  pert-event-node:
    backgroundColor: "{colors.pert-dark-bg}"
    textColor: "{colors.pert-dark-mark}"
    typography: "{typography.label}"
    size: "21px"
  pcb-solder-pad:
    backgroundColor: "{colors.pcb-dark-mark}"
    size: "12px"
  pcb-led:
    backgroundColor: "{colors.pcb-dark-led}"
    width: "9px"
    height: "13px"
  pcb-designator:
    textColor: "{colors.pcb-dark-ink2}"
    typography: "{typography.designator}"
---

# Design System: Agent Flow

## Overview

**Creative North Star: "一張會簽單上的分支圖"**

Agent Flow 是常駐在 Claude Code 對話旁的一張純向量 SVG 面板，次要觀看者是會議投影前的同事與主管。整個系統只有一種結構：直式的 git 分支圖。主 session 是貼在最左邊的主幹，派出代理就從派它的人往右分出一條 45° 斜線分支，回報就斜回去合併；失敗、停止的分支斷在原地，不合回。最新的事件在最上面（跟 `git log --graph` 和回報欄的「最新在前」一致），最上面一列「現在」把執行中的分支全部拉到同一條水平線上；起點「主 session」在最下面，主幹從它往上長。

結構之上是六套可切換的外觀（`/agent-flow-theme`，存在 `theme` atom 裡，`/agent-flow-reset` 不清掉；不帶參數依序輪：公文→藍晒圖→標準→字元圖→要徑圖→電路板）：**公文會簽**（預設）、**藍晒圖**、**標準 Git 分支圖**、**字元圖**（`gitlog`，畫面就是 `git log --graph --color`）、**要徑圖**（`pert`，標出哪條代理鏈決定這批何時結束、其他條還能晚多久）、**電路板**（`pcb`，分支是 45° 走線、回報是金色焊點）。六套外觀共用同一張版面，只換色票、記號、區塊用語與招牌，不各寫一份版面；唯一換掉繪圖方式的是字元圖，它把同一份欄位分配排成一格一格的字元（`hooks/gitlog.ts`），不畫幾何線。每套都有深淺兩種模式，依 `prefers-color-scheme` 切換；畫布預設是深色值，淺色值在 media query 裡覆蓋。

密度是報表式的：區塊之間只用細線與小標籤分界，沒有卡片底、陰影、漸層或光暈。只有真實事件會動，閒置時整張靜止。

**Key Characteristics:**
- 主幹貼左、分支只往右長、最新在最上面，所有版面都是直式。
- 分出與合回一律 45° 斜線；跨多條分支時先水平走，最後一段才斜。
- 標籤欄對齊在所有分支右邊，用時對齊同一條右邊線。
- 六套外觀，一個顏色只負責一件事。
- 一次性事件動畫 1.6 秒內演完；循環動畫只給「正在處理」。

## Colors

六套外觀各自一組深淺色票（frontmatter 依 `外觀-模式-職責` 命名），職責名稱在各套之間相同：`bg` 底、`ink` 主要線與字、`ink2` 次要字、`mute` 待辦點與引線、`rule` 框線與分隔線、`fail` 失敗、`stop` 停止，另外各有自己的專屬職責（字元圖的 `failbg`／`failtx`、電路板的 `led`；`mark`、`grid`、`grid2` 在不同外觀負責不同的事，見下）。

### Primary
- **朱紅印泥**（公文會簽 `official-*-mark`）：只用在「已回報」的朱印、結果欄的「回報」小印與全部完成的「結案」大印。印上的字用 `onmark`（紙色）。
- **製圖白線／晒圖藍線**（藍晒圖 `blueprint-*-ink`，執行中加亮為 `run`）：主幹、任務點與執行中的文字；深色是普魯士藍底上的白線，淺色是白紙上的藍線。分支不用這兩色，改用分支色盤。
- **分支色盤**（公文、藍晒圖、標準、字元圖都有 `*-*-l1` 到 `l4`；標準另有 `l0` 給主幹、任務點與起點）：`l1`–`l4` 四色依分支輪流（`1 + (lane − 1) % 4`），顏色跟著分支所在的欄：相鄰兩欄一定不同色，同時開著的分支在 4 條以內時一定不同色，讓並行的代理一眼分得開（超過 4 條時第 5 條起會和前面重複）（使用者於 2026-12-01 決定，取代公文與藍晒圖原本的單色分支）。公文用傳統顏料色（靛青、松綠、赭石、紫棠），避開朱紅；藍晒圖用製圖色鉛筆（青、紫、綠、天藍），避開主幹與執行中字色、修訂紅與琥珀；標準不變。字元圖的車道色（`gitlog-*-l1`–`l4`：青、紫、綠、藍）像 `git log --graph --color`，畫在每條車道的 `|`、`/`、`\`、`_`、`*` 字元上，避開紅與琥珀（深色的墨本身就是琥珀）；主幹那一欄的字元用墨色。要徑圖與電路板**不**分色，見 The Position Not Colour Rule。
- **要徑色**（要徑圖 `pert-*-mark`，淺 洋紅紅、深 珊瑚橘）：只給要徑：主幹、確定的要徑分支（3.4px 實線）、暫定要徑（3.4px 虛線）、要徑上事件圈的外框與編號、要徑分支的用時與註記、現況右側「拖住這一批的是」。失敗不用它，失敗是墨色 ✕。
- **焊點金**（電路板 `pcb-*-mark`）：只給已回報的實心焊點（合併處與回報欄）。
- **LED 色**（電路板 `pcb-*-led`）：只給執行中尾端的 LED。
- **走線色**（電路板 `pcb-*-l0`，`l1`–`l4` 同值）：主幹與所有分支、過孔外框；深色是防焊綠上的亮綠，淺色是白色防焊上的灰綠。

### Secondary
- **已合回的淡線**（藍晒圖）：已回報的分支保留自己的分支色，退成 2px 細線、不透明度 0.75（`DONE_OPACITY`），讓執行中的 3.5px 粗線最顯眼；0.75 讓淺色模式疊色後對底色仍有 3:1 以上。
- **格線**（藍晒圖 `blueprint-*-grid`、`grid2`）：20px 細格與 100px 粗格，只是底，對比只有約 1.3–1.5:1，刻意不搶分支線。
- **綠條紋與送紙孔**（字元圖淺色 `gitlog-light-grid` 綠條、`grid2` 送紙孔與撕線）：連續報表紙的材質，只是底；深色的 `grid` 等於底色（終端機沒有綠條），`grid2` 畫成暗褐色的孔與撕線。
- **底層走線**（電路板 `pcb-*-grid`）：派出或合併的橫段跨過別條還開著的分支時，那段改走底層，虛線（7 4）加兩端過孔。它也是線，所以對底色守 3:1（實測淺 3.01、深 3.19），靠虛線而不是淡色分出底層。
- **安裝孔**（電路板 `pcb-*-grid2`）：四角安裝孔的孔心。

### Tertiary
- **修訂紅**（藍晒圖 `fail`、標準 `fail`）：只給失敗：失敗分支的線、尾端 ✗ 記號、失敗原因文字、標題欄的「失敗」數。
- **琥珀**（藍晒圖 `stop`、標準 `stop`）：只給已停止。
- **斷路紅**（電路板 `pcb-*-fail`）：只給失敗的 ✕、「斷路（失敗）」字樣與失敗摘要。
- **失敗色塊**（字元圖 `gitlog-*-failbg` 墊底、`failtx` 字）：失敗的 `!`、失敗標籤、回報欄的 `ERR` 與現況的失敗警示都墊一塊 `failbg`、字用 `failtx`。深色是琥珀底暗字（反白），深色失敗不靠另一種顏色；淺色不墊（`failbg` 在淺色透明），失敗只靠紅字，綠條照樣印在字下，不在報表紙上挖白塊。字元圖的 `fail`（失敗摘要字色）淺色是紅、深色等於墨。

### Neutral
- **米白紙／墨色底**（公文 `bg`）、**炭灰／白底**（標準 `bg`）、**報表紙／暖黑終端機**（字元圖 `bg`）、**製圖白紙／石板**（要徑圖 `bg`）、**白色／綠色防焊**（電路板 `bg`）：畫布底，也是空心記號的填色與合併點的描邊（把線「切開」）。
- **墨**（各外觀 `ink`）：主幹、進行中的任務名、標題。公文會簽的分支用分支色盤；失敗的分支整條是墨（`fail` = `ink`），停止的分支整條是灰（`stop`）。要徑圖的一般活動（非要徑的分支）是 1.6px 墨線，失敗 ✕ 與停止橫槓也是墨（`fail` = `ink`、`stop` = `ink2`）。字元圖深色的墨是琥珀。
- **次要墨**（各外觀 `ink2`）：中繼資訊、用時、已完成的任務名、摘要、圖例文字。
- **淡墨**（各外觀 `mute`）：待辦任務點、任務點到標籤的虛線引線、空狀態的虛線主幹。不用在文字。
- **框線紅**（公文 `rule`）：紙面的雙線外框、橫向與直向分隔線、區塊標題底線。藍晒圖與標準的 `rule` 是淡藍與淡灰。

`PALETTES` 裡另有幾個在該外觀不會被畫到的鍵（藍晒圖與標準的 `mark`／`onmark`、公文與標準的 `grid`／`grid2`、所有外觀的 `done`（藍晒圖已改用分支色加不透明度）、標準與字元圖的 `run`、所有外觀的 `l5`／`l6`，公文與藍晒圖的 `l0`；字元圖的 `mark`／`onmark`／`l0`、要徑圖的 `onmark`／`grid`／`grid2`／`l0`–`l6`、電路板的 `onmark`），完整原值記在 `.impeccable/design.json` 的 `themes`，這裡不列為職責。字元圖的 `mute` 只在車道太多、最右幾條併成一欄時畫那一欄的字元。

### Named Rules
**The One Colour One Job Rule.** 每套外觀裡一個顏色只負責一件事。公文會簽的朱紅只給「已回報」，失敗用黑框「退件」、停止用灰框「撤回」；藍晒圖的修訂紅只給失敗；要徑圖的要徑色只給要徑；電路板的金只給焊點、LED 色只給執行中、紅只給失敗；字元圖的失敗色塊只給失敗。有分支色盤的外觀都不用該外觀保留給狀態的顏色：公文不用朱紅系，藍晒圖、標準與字元圖不用紅與琥珀系，免得和回報、失敗、停止混淆。公文、藍晒圖的失敗與停止分支線改用狀態色，蓋過分支色。

**The Position Not Colour Rule.** 要徑圖與電路板的分支不分色：要徑圖只分「要徑／一般活動」兩種線，電路板所有走線同一色，平行的代理靠欄位分開。在這兩套加分支色盤，就會讓要徑色、焊點金、LED 色失去唯一的意思。

**The Cinnabar Means Done Rule.** 公文會簽的朱紅和一般「紅＝錯誤」的直覺相反，所以畫出圖例時一定列出「朱印＝已回報」「退件＝失敗」「撤回＝已停止」。唯一的例外是面板矮到三塊放不下時拿掉整個圖例（見「放不下時」）；這時印本身仍寫著「回報」「退件」「撤回」，意思不靠圖例也讀得出來。

**The Ink Running Text Rule.** 標準與字元圖的「執行中」文字（主 session 狀態、執行中用時、現在列）用 `ink`，不用分支色；公文、藍晒圖、要徑圖、電路板用 `run`（後兩套 `run` = `ink`）。分支色只畫線、記號與字元圖的車道字元。要徑圖的例外是要徑分支的用時與註記，用要徑色 700。

**The Grid Is Ground Rule.** 藍晒圖的格線與工期尺寸線以「旁觀者還看得出誰在跑」為上限：格線 1px、尺寸線 1.2px，分支線 2–4px。

## Typography

**Display Font:** 公文會簽用 'Songti TC'（退回 'Noto Serif TC'、'PMingLiU'，再退回內文字型）
**Body Font:** 'PingFang TC'（退回 'Noto Sans TC'、'Microsoft JhengHei'、system-ui）
**Label/Mono Font:** 同內文字型，數字一律 `tabular-nums`；等寬字 Menlo（退回 'SF Mono'、ui-monospace、'PingFang TC'、monospace，系統字，不內嵌）只給字元圖的整張畫布與電路板的絲印編號

**Character:** 公文會簽的標題、任務名、區塊標題與印文用明體，像簽呈；字元圖整張用等寬字，像終端機與連續報表紙；電路板只有絲印編號（U1、A1、TP1）與右上角專案名用等寬字；其餘文字與藍晒圖、標準、要徑圖全部用 PingFang TC。

### 各語言的字型堆疊

上面寫的是繁體中文。面板換語言時（`hooks/svg.ts` 的 `fontsOf`），字級與層級不變，只換字型堆疊；該語言自己的字型放第一位，不借別的語言的字形（日文不用繁中字型畫漢字）。

| 語言 | 內文（Body） | 公文會簽標題（Display） | 等寬（字元圖） |
|---|---|---|---|
| zh-TW | 'PingFang TC'、'Noto Sans TC'、'Microsoft JhengHei'、system-ui | 'Songti TC'、'Noto Serif TC'、'PMingLiU'、再退回內文 | Menlo、'SF Mono'、ui-monospace、'PingFang TC' |
| ja | 'Hiragino Sans'、'Hiragino Kaku Gothic ProN'、'Noto Sans JP'、'Yu Gothic'、system-ui | 'Hiragino Mincho ProN'、'Noto Serif JP'、'Yu Mincho'、再退回內文 | Menlo、'SF Mono'、ui-monospace、'Hiragino Sans' |
| ko | 'Apple SD Gothic Neo'、'Noto Sans KR'、'Malgun Gothic'、system-ui | 'AppleMyungjo'、'Noto Serif KR'、'Batang'、再退回內文 | Menlo、'SF Mono'、ui-monospace、'Apple SD Gothic Neo' |
| en、es、fr、de、pt-BR | system-ui、-apple-system、'Segoe UI'、'Helvetica Neue'、Arial | 'Iowan Old Style'、'Palatino'、Georgia、'Times New Roman' | Menlo、'SF Mono'、ui-monospace |

字寬：版面用估計的字寬決定截短與換行。中文、日文、韓文的拉丁字一律 0.56 em；歐洲語言在分支圖的代理列、任務清單與回報欄改用逐字寬表（`hooks/graph.ts` 的 `SANS_EM`、`SANS_BOLD_EM`、`SERIF_EM`，在 macOS 的 Chrome 以 12–19px、等寬數字實測，取各字級的最大值），因為一律 0.56 em 會把空格、i、l 估得太寬，說明被截得太短。

介紹網頁（`demo/intro*.html`，不是面板）各語言自己的 `--serif`／`--sans`：zh-TW 同上表；ja 用 'Hiragino Mincho ProN'、'Noto Serif JP'、'Yu Mincho' 與 'Hiragino Sans'、'Noto Sans JP'、'Yu Gothic'；ko 用 'Noto Serif KR'、'AppleMyungjo' 與 'Apple SD Gothic Neo'、'Noto Sans KR'、'Malgun Gothic'；英文與歐洲語言的標題用網頁字型 'Noto Serif'（Google Fonts，700），退回 Georgia、'Songti TC'，內文 system-ui、-apple-system、'Segoe UI'、'PingFang TC'。等寬都是 Menlo、'SF Mono'、ui-monospace。

### Hierarchy
- **Finale**（700, 30px, 行高 1.35）：全部完成時現況的結算標題，最多兩行。
- **Headline**（700, 20px, 行高 1.35）：現況標題（「現在：任務名」），最多兩行。
- **Task row**（700, 15px, 行距 21px）：分支圖裡主幹上的任務名，比代理名大一級，最多兩行平衡斷行；公文會簽用明體。區塊標題在公文會簽也是 15px 700 明體加框線紅底線。
- **Task list**（400／進行中 700, 14px, 行距 20px）：任務清單；公文會簽的編號寫成「一、二、三、」。
- **Body**（400／角色名 700, 13px）：代理標籤（角色 · 描述）、現況中繼資訊（行距 20px）、現在列、結束列（「角色 回報」13px 700）。標準外觀的區塊標題是 13px 700 `ink2`。
- **Label**（400, 12px, 行距 17px, tabular-nums）：用時（右對齊，執行中 700）、回報摘要、圖例、「最新在前」、併分支說明。藍晒圖的區塊標題是 12px 700 加細框。要徑圖事件圈裡的編號是 12px 700。
- **字元圖**（等寬，列距 20px）：分支字元 15px（`*` 700）、標籤 14px（任務列與「合併 …」700）、合併摘要 13px 寫在下面的連接列、用時 12px 右對齊；區塊標題 14px 700 `ink`；任務清單 14px；回報欄標記 `ok`／`ERR`／`^C` 13px 700。現況標題 20px 前面接同字級的 `ink2` 提示符。
- **絲印編號**（電路板，等寬 12px 700 `ink2`）：派出列與結束列的 `A1`、`A2`…（依派出先後），回報欄同；任務的 `TP1`… 在分支圖寫在任務名前（12px 400），在任務清單寫在點後。區塊標題 13px 700 `ink` 加 1.2px `ink`（絲印色）細框。

### Named Rules
**The 12px Floor Rule.** 任何文字都不小於 12px，包括印文（`max(12, 印寬 × 0.42)`）與小印（12px）。

**The Songti Fallback Rule.** 明體只出現在公文會簽，而且一定帶完整退路；系統沒有 'Songti TC' 時會一路退回 PingFang TC，版面不依賴明體的字寬。

**The Mono Is Material Rule.** 等寬字只用在字元圖（整張）與電路板的絲印；字寬以拉丁字 0.602 em、中文 1 em 估計，字元圖的車道寬就從這個字寬算；字元圖其他地方的截斷與換行（標籤、現況、任務清單、回報欄、圖例）也用這個字寬，其他外觀的比例字用 0.56 em。別的外觀不借等寬字裝飾。

## Layout

**共用結構。** 分支圖的每個事件佔一列，最新的在最上面、越往下越早（任務開始、派出、結束），最下面是起點「主 session」。使用者於 2026-12-02 決定：分支圖與回報都是在看「目前最新狀況」，最新的放最上面；任務清單是計畫的順序，維持第 1 步在上，列高固定，不按真實時間比例：任務列 36px（每多一行加 21px）、派出列 30px（公文會簽 34px，印比記號大）、結束列 28px（公文會簽 34px）、收合列 30px、現在列 30px。主幹在 x = 18px；派出代理時在派它的人右邊找第一個空的欄，分支結束後那一欄可以給下一條分支用，分配只依 `startedAt` 排序，每次重畫結果相同。孫代理合回父代理；父代理已結束就往上一層找還開著的祖先。

**分支間距。** 從 40px 開始縮，最小 16px；45° 斜段的長度是 `min(間距, 20px)`（電路板固定 9px 切角）。16px 還放不下時，只畫到最右能放的那條，最右一條代表所有更右的分支，並在主 session 下一行寫「最右一條分支併了 n 條：角色、角色…」。藍晒圖的每條分支另佔 6px 給工期尺寸線。

**字元圖的格子。** 字元圖不縮間距：列距固定 20px，每條車道固定 2 格（2 × 0.602 × 15 ≈ 18.06px），車道 k 在第 2k 格；放不下就把最右幾條併成一欄（字元用 `mute`），一樣寫「最右一條分支併了 n 條」；兩條都併進最右一欄的合併沒有斜線可畫，仍在下面留一列直線放合併摘要。事件列放 `*`（任務、派出、合併、起點）、`!`（失敗）、`x`（停止）、`█`（現在列的執行中游標）；事件下面（較舊那一側）的連接列放 `/`（派出）、`\`（合併），相鄰車道一列、隔著別的車道時先一列 `_` 橫線（穿過開著的車道那格保留 `|`）再一列斜線。標籤欄從字元區右邊 16px 起。任務、分支、回報三區都排在報表紙的 20px 列上：區塊標題佔一列（20px），任務清單每項 2 列（40px），回報每筆 3 列，區塊起點一律進位到 20 的倍數（窄版由分支圖讓出零頭），每列字都落在綠條或白條裡，不跨條。

**標籤欄。** 所有標籤從最右分支再往右 24px 起對齊成一欄；孫代理每深一層縮 14px（最多 3 層）。任務點用虛線（3 4）引到任務名。用時全部對齊畫布右邊線，排成一欄。

**放不下時：各區塊只顯示最新的一段。** 畫布高度固定等於面板，上面的現況與最下面的圖例不動，任務、分支圖、回報三塊各用巢狀 `<svg>`（viewBox 位移）只畫放得下的一段；不用 `clipPath`、不用 `url()`。不捲動：太舊的資料就不顯示。使用者於 2026-12-01 決定採用這個做法：先前試過讓三塊各自用滾輪捲動，但畫布剛好等於面板高時引擎不送 `ui.scroll`，實測捲不動，於是改成只顯示定量的最新內容，取代原本的收合、縮小與捲動。
- 分支圖：從最上面的「現在」往下畫到放得下的最後一整列，不切半列；下面較早的列（含起點）不畫，標題右邊寫「較早的未顯示」。
- 任務清單：以進行中的那一項為中心，從某一列的頂端開始，往下放得下幾列就畫幾列，不切到半列（兩行的任務也一樣）；標題右邊寫「前 n 項、後 m 項未顯示」。可用範圍至少放得下最高的一列。整份清單不超過可用高度的一半時就整份畫出；否則窄版最多約 5 列單行任務高、也不超過 38%，中版約佔三成，分支圖分到其餘高度。
- 回報：只列放得下的筆數（最新在前），其餘寫「另有 n 筆較早的回報」，不切掉任何一筆。
- 字級不再為了塞進面板而縮小，也不再自動收合舊任務。面板越矮讓步越多：先照常（圖例在，分支圖與回報至少 90px）；再拿掉圖例；最後讓它們縮到 40px。藍晒圖的標題欄在任何一步放不下時都先拿掉（回報欄不會被擠成負的高度）。三步都放不下，才整張往下長，仍不收合。
- 色票寫在最外層（`:root`），巢狀的 `<svg>` 繼承它；寫成 `svg { … }` 會讓每個區塊重設一次色票，藍晒圖收尾的整張反相就傳不進去。
- **收合**只剩一個用途：畫布字數接近 `Svg` 的上限（131072 字）時，從最舊的「已完成、段內代理都已結束、沒有分支跨進跨出、不是最後一段」的任務段開始收成一列：「n 任務名 · 說明」，以點線（1 4）引出。

**現在列。** 有代理在跑或主 session 正在處理時，最上面加一列「現在 · n 個代理同時在跑」（或「主 session 正在…」），執行中的分支都延伸到這一列。字元圖沒有主幹的流動亮光，兩件事同時發生時兩個都寫：「現在 · 1 個代理在跑 · 主 session 正在思考」（跟終端機文字版相同）。

**版面。** 依設計寬度挑：
- **寬**（≥ 1000px）：三欄，任務清單 20%｜分支圖｜結果 28%，欄距 36px；結果最多 8 筆。
- **中**（≥ 620px）：任務清單在現況下方（內寬 ≥ 700 且多於 3 個任務時分兩欄），其下分支圖 60%｜結果，欄距 40px；結果最多 6 筆。
- **窄**（< 620px）：單欄，現況 → 分支圖 → 任務清單（藍晒圖再接標題欄）；沒有結果欄，回報摘要寫在結束列下面最多兩行。

欄與欄之間的直線一路畫到圖例上方的橫線，整張讀成一份畫好格線的表。圖例常駐最底，面板有多的高度時貼底。畫布內距 30px（標準 20px、字元圖 40px，讓出送紙孔與撕線）。

**各外觀的現況變化。** 字元圖的標題前接提示符 `~/專案名 $ `，窄版只留 `$ `，不讓路徑把標題擠成兩行。要徑圖只在寬版於現況右側（最多佔 42% 寬）寫兩行：要徑色 700「拖住這一批的是：A → B」（主 session 最近一批有 ≥ 2 個子代理時才有，沿要徑由外而內；鏈上有還在跑的暫定要徑時寫成「目前拖住這一批的是：A → B（暫定）」），`ink2`「要徑 總用時 · 一般活動最多還能晚 x」；中、窄版拿掉。電路板在右上角寫專案名（等寬 13px 700），標題讓出位置。要徑圖派出列的註記（要徑、暫定要徑、浮時…）在加上它會讓描述放不完整時拿掉，先保住描述，要徑仍靠顏色分出。

**縮放。** `/agent-flow-zoom` 的偏好倍率是 S 0.85、M 1、L 1.2、XL 1.4，版面以「面板寬 ÷ 倍率」挑。放得下而且還有空間時先把字放大，最多 1.6 倍，放大後的設計寬度不低於 980／600／380px（寬／中／窄）；放不下時字級不變，各區塊只顯示最新的一段（見上面的「放不下時」）。

## Elevation & Depth

完全扁平：沒有陰影、沒有色調分層、沒有漸層。層次只靠線寬與顏色：主幹 3–4px（電路板 7px）、分支 1.6–3.5px、引線與格線 1px。記號用 `bg` 色描邊或填色把底下的線切開，看起來壓在線上面（要徑圖的事件圈、電路板的過孔都是 `bg` 填色）。字元圖淺色的綠條是報表紙本身的印刷，不是分層；電路板的「底層」是走線換層的記號（虛線＋過孔），不是陰影。

### Named Rules
**The Paper Not Cards Rule.** 區塊之間只有細線與小標籤，不用卡片底；公文會簽用紅色雙線外框（2.5px 在內縮 8px、1px 在內縮 13px），藍晒圖用 1.2px 細框加格線，標準與要徑圖沒有外框；字元圖是連續報表紙（`grid` 綠條高 60px、每 120px 一條，從 y = 60 起、左右內縮 30px；左右兩排 r 4.5 送紙孔，每 24px 一個，在 x = 12 與 W − 12；x = 26 與 W − 26 兩條 2 4 點線撕線）；電路板是四角安裝孔（內縮 15px，r 8 的 1.4px `ink2` 圈加 r 5 `grid2` 孔心）。字元圖失敗那一塊 `failbg` 只墊在字下，不是卡片。

## Shapes

線條一律圓端圓角（`stroke-linecap/linejoin: round`），轉折只有水平、垂直與 45°，不用曲線。平頭只出現在要徑圖的停止橫槓與圖例的線段樣本。

- **公文會簽**：方形語言。任務點是方框（待辦 淡墨細框、進行中 3px 粗框、完成 框內實心小方塊）；印是兩字直排的方印，微傾 −7°，圓角 2.5px；小印 32×19、圓角 2px。執行中的尾端是分支色的虛線圈（4 3）。
- **藍晒圖**：製圖語言。任務點是圓（待辦 虛線圈、進行中 加十字中心線、完成 圈內實心點）；執行中尾端是圈加十字中心記號（分支色）；合併點是小實心圓；失敗是 ✗ 兩筆，停止是一橫；工期尺寸線是一條直線、兩端斜短線。
- **標準**：圓點語言。任務點與合併點是實心圓，執行中尾端是空心圈（分支色），失敗是紅底圓內白 ✗，停止是琥珀圓角方塊（1.5px）。
- **字元圖**：字元語言，沒有幾何線。記號全是 15px 等寬字（`*` `!` `x`），只有兩個方塊：執行中游標 9×17（車道色）、失敗字下的 `failbg` 墊塊（字寬 + 6、高 18）。任務清單用 `[x]`／`[>]`／`[ ]`。
- **要徑圖**：箭線圖語言。每一列在主幹或分支上的那一點是 r 10.5 的事件圈（`bg` 填色，要徑上 2.2px 要徑色、其他 1.4px 墨），合併的最後一段停在圈外，畫一個實心三角箭頭指向圈（尖端距圈心 11、底距 21、半寬 5）；執行中尾端是 r 6 實心圓點；失敗是 2.2px 墨色 ✕；停止是 16px 平頭橫槓（`stroke-linecap: butt`）。任務清單是 r 9.5 的圈裡寫國字編號（完成實心、進行中粗框、待辦淡框）。
- **電路板**：焊墊語言。轉角是 9px 45° 切角；任務點是方形焊墊（完成實心、進行中 3px 粗框、待辦 1.4px 細框）；回報是 r 6 金色實心焊點；執行中是 LED（14×18 的 1.2px `ink` 絲印框，內填 9×13 LED 色）；失敗是 2.6px 紅 ✕；停止是 r 6 空心焊墊（2px `ink2`）；過孔是 r 5.5 `bg` 填色加 3px 走線色圈；起點是 24×14 的 1.2px 方框寫「U1」。

## Components

### 分支（共用）
分出：`M 父 x, y+d H 分支 x−d L 分支 x, y`（從下面較舊那一側斜斜往上分出；跨距小於 d 時直接斜過去），接著分支往上畫到結束列或現在列。合回：從分支 `y+d` 斜回派它的人的 x，再打合併記號。主幹從最下面的起點往上畫到現在列，主 session 的流光也朝「現在」流。失敗、停止只畫尾端記號，不畫合回。線寬與顏色由外觀與狀態決定。分支太多、最右幾欄併成一欄時（「最右一條分支併了 n 條」），併進那一欄的分支一律用淡墨 `mute`，不再各自上色，免得同一條線上混好幾種顏色：

| | 主幹 | 執行中 | 已回報 | 失敗 | 停止 |
|---|---|---|---|---|---|
| 公文會簽 | 墨 3.5px | 分支色 2.5px | 分支色 2.5px | 墨 2.5px | 灰 2.5px |
| 藍晒圖 | 墨 4px | 分支色 3.5px | 分支色 2px、不透明度 0.75 | 修訂紅 2px | 琥珀 2px |
| 標準 | `l0` 3px | 分支色 3px | 分支色 3px | 分支色 3px | 分支色 3px |
| 字元圖 | 墨色字元 | 車道色字元＋`█` 游標 | 車道色字元，合回處 `*` | 車道色字元，尾端 `!` 墊 `failbg` | 車道色字元，尾端 `x`（`ink2`） |
| 要徑圖 | 要徑色 3.4px | 暫定要徑：要徑色 3.4px 虛線（6 4）；其他：墨 1.6px | 要徑：要徑色 3.4px；其他：墨 1.6px | 墨 1.6px | 墨 1.6px |
| 電路板 | 走線色 7px | 走線色 3.4px | 走線色 3.4px | 走線色 3.4px | 走線色 3.4px |

### 公文會簽：朱印（招牌）
合併處蓋 28px 朱紅實心「回報」方印；失敗蓋 28px 黑框「退件」、停止蓋灰框「撤回」（外框 2px、紙色底）。結果欄用一行兩字的小印。全部完成時在現況右上角蓋一枚 64px「結案」朱印，標題讓出 92px。區塊用語：辦理事項／會簽流程／會簽意見；現況中繼資訊第一行右側寫「簽於 專案名」（結案時不寫）。

### 藍晒圖：工期尺寸線＋標題欄（招牌）
每條分支旁一條工期尺寸線，從派出列量到結束列（或現在列），顏色跟著狀態（執行中用該分支的分支色、失敗、停止，其餘 `mute`）。同時在跑的代理，尺寸線並排出現。標題欄 340×90（窄時取欄寬）在結果欄底部（窄版在最後）：第一列「專案」，下面兩列四格寫任務、派出、用時、失敗（失敗數大於 0 時用修訂紅）。全部完成時整張反相一次。區塊用語：任務／分支圖／結果。

### 標準 Git 分支圖：分支色（招牌）
每條分支一種顏色，沒有額外招牌。合併點是 6px 墨色實心圓，執行中尾端是分支色空心圈。全部完成時結算標題長出（`grow`）。區塊用語：任務／分支／結果。

### 字元圖：`git log --graph` 字元（招牌）
分支圖是一格一格的字元（見 Layout「字元圖的格子」），每條車道一色，主幹那欄墨色。標籤：派出「角色 · 描述」＋右側用時（執行中寫「執行中 40s」700）；合回「合併 角色 · 描述」700，摘要寫在下面的連接列（往右縮 24px、13px `ink2`）；失敗「角色 · 描述 失敗：原因」墊 `failbg`；停止「^C 角色 · 描述（已停止）」`ink2`；任務「n、任務名」700。任務清單 `[x]`／`[>]`／`[ ]` 接編號；回報欄每筆開頭 `ok`（`ink`）、`ERR`（墊 `failbg`）、`^C`（`ink2`）。圖例只有一行註解「# * 回報／合併　█ 執行中　! 失敗　x 停止（^C）　| 主幹＝主 session　/ \ _ 派出與合併，每條分支一色」（12px `ink2`，窄時只在兩項之間換行、續行開頭再寫 `# `，最多 3 行），沒有記號列。全部完成時現況下面多印一行「專案名 $ 」接一個**不閃**的 9×17 墨色游標，只淡入一次。區塊用語：# 任務／# 分支／# 回報。

### 要徑圖：要徑與浮時（招牌）
要徑由 `hooks/pert.ts` 的 `criticalOf` 算，每次重畫都重算：
- 同一個派它的人底下，依開始時間排，時間區間有重疊（遞移）的子代理算一批。
- 每批在「已回報或還在跑」的代理中，整條分支（自己加上所有子孫代理）做完最晚的那條是要徑：父代理先回報、它派出的子代理還在跑時，那條分支還沒做完；它若還在跑，就是**暫定要徑**（虛線 6 4，派出時不跑 `draw`，直接出現）。失敗、停止的不參加。再往那條要徑代理自己的子代理遞迴。主幹永遠是要徑。
- **浮時**只給整批（含子孫代理）都已結束的批次裡，非要徑而已回報的代理：浮時 = 要徑那條分支做完的時間 − 它那條分支做完的時間。
- 事件圈依由舊到新編號（最下面的起點主 session 是 1），任務列、派出列、已回報的合併列各一個；失敗、停止的結束列沒有圈。要徑上的圈用要徑色：主幹上的圈（任務、起點、合回主 session）永遠是，分支上的圈看那條分支是不是（確定或暫定）要徑。

派出列右側用時後加註：要徑「1m19s · 要徑」與暫定「執行中 40s · 暫定要徑」用要徑色 700；一般「35s · 浮時 45s」、失敗「45s · 中斷」、停止「15s · 停止」用 `ink2`。結束列用語：交回／中斷（失敗）／停止。任務列用國字編號接全形空白，跟事件圈的數字分開。回報欄沒有記號，要徑代理的用時用要徑色 700，失敗、停止的摘要前寫「中斷：」「停止：」。全部完成時要徑整條重描一次（`draw` 1.2s，虛線除外），寬版現況右側改寫「總用時 x · 要徑 n 段」。區塊用語：任務／網路圖／回報。

### 電路板：走線與焊點（招牌）
整張是一塊板，所有走線一色（The Position Not Colour Rule）。派出、合併沿用「橫走再 45° 轉角」的路線，轉角是 9px 切角；橫段跨過別條還開著的分支時（`pcbCrossing`），那段改走底層（`grid` 色 3.4px 虛線 7 4），兩端各打一個過孔，斜段仍在頂層。絲印編號：主 session 是 U1（起點方框）、代理依派出先後 A1、A2…（派出列、結束列、回報欄）、任務 TP1、TP2…。結束列用語：回報／斷路（失敗）／空焊（已停止）。全部完成時所有走線一起「通電」一次：描邊色在 35% 時亮到 `ink` 再退回（`power` 1.6s），之後靜止；主幹上主 session 的流動亮光不是走線，不通電。區塊用語：任務／線路／回報。

### 現況
最上方：標題（20px，全部完成時 30px）、中繼資訊最多兩行、失敗或停止的警示一行（窄版兩行）配該外觀的失敗／停止記號（公文用小印；字元圖的失敗警示字墊 `failbg`）。各外觀的右側欄位見 Layout「各外觀的現況變化」。

### 結果欄
「最新在前」；每筆一個記號＋「角色 · 描述」＋右對齊用時，下面是摘要（完成最多 3 行、失敗停止 2 行，用 `fail`／`stop` 色）。超過上限時寫「另有 n 筆較早的回報」；放不下整張時改為只列放得下的筆數。

### 圖例
常駐最底，依目前外觀列出它自己的記號；有已知角色時加一行「角色」對照。面板矮到三塊放不下時才拿掉（見「放不下時」）。

### 終端機文字版
沒有 SVG 的介面畫成 `git log --graph` 風格的文字線，跟畫布一樣最新的在最上面：最上面是現在列，最下面 `╰●` 是起點主 session、`├●` 完成的任務、`├◉` 進行中的任務（主幹那一格永遠是線，點畫在右邊一格；點只佔格子中間，放在主幹上會讓上下兩列的線斷開）、`├─╯` 派出（分支往上延伸）、`├─╮` 合回（分支從下面接上來）、`┼` 穿過、`✗` 失敗、`■` 停止，規則和分支圖相同。顏色跟著 `/agent-flow-theme` 切換（`hooks/term.ts`）；終端機不知道底色深淺，每個顏色都挑在黑底、白底都讀得到的中間調：

| 外觀 | 線 | 回報 | 失敗 | 停止 | 框線 |
|---|---|---|---|---|---|
| 公文會簽 | 主幹用終端機字色；分支依序 #5b7fc7、#3f9a78、#b08040、#9a6cc0；失敗的分支整條是字色、停止的整條淡 | `╮` 與「回報」朱紅 #e0482f 粗體 | `✗`「退件」粗體，不用紅 | `■`「撤回」淡 | #d9806f |
| 藍晒圖 | 主幹藍 #4a86d8；分支依序 #2fb3bd、#a371f7、#4caf50、#8c9b30（不用主幹藍）；還在跑的粗、已結束的淡；失敗的分支整條紅、停止的整條黃 | 同線色 | 紅（error） | 黃（warning） | #4a86d8 |
| 標準 | 每條分支一色：主幹 #4a90e2，其餘依序 #a371f7、#2fb3bd、#8c9b30、#4caf50；標籤跟著分支色 | 同分支色 | 紅（error） | 黃（warning） | subtle |
| 字元圖 | 同標準 | 同分支色 | 紅（error） | 黃（warning） | subtle |
| 要徑圖 | 主幹要徑紅 #d9534f；分支不上色（終端機字色）；失敗的分支整條字色、停止的整條淡 | 「交回」 | `✗`「中斷」字色粗體（紅只給要徑） | `■`「停止」淡 | subtle |
| 電路板 | 主幹與分支一律綠 #4caf50，失敗、停止的分支走線也不變色 | 同線色 | 只有 `✗` 紅（error） | `■` 黃（warning） | subtle |

標準與字元圖的終端機色盤不用紅、粉紅與琥珀系，免得和失敗、停止撞色（畫布的粉紅分支在終端機換成橄欖綠）。每套外觀的終端機圖例是 `hooks/term.ts` 的 `LEGEND` 一行，用該外觀的結束用語（電路板寫「走線」「焊點」「斷路」「空焊」，要徑圖寫「主幹是要徑」）。

### 動畫
每個動畫對應一個真實事件，統一曲線 `cubic-bezier(.22,1,.36,1)`、不回彈，用負的 `animation-delay`（`延遲 − 事件年紀`）接上每 2 秒的整張重畫；事件超過 1.6 秒就畫最終狀態。同時發生的事件依先後錯開 0.15 秒（最多 3 階）。

| 事件 | 動畫 |
|---|---|
| 派出代理 | 斜段 `draw` 0.35s → 分支 `draw` 0.5s（延遲 0.3s）→ 尺寸線 `fade` 0.4s（延遲 0.5s，藍晒圖）→ 執行中尾端 `fade` 0.3s（延遲 0.75s）；標籤 `fade` 0.4s（延遲 0.15s） |
| 代理回報 | 合回 `draw` 0.45s → 合併記號（延遲 0.4s）：公文 `stamp` 0.5s，其他 `pop` 0.35s（要徑圖是箭頭 `fade` 0.3s 與事件圈 `pop` 0.35s）；摘要 `grow` 0.4s（延遲 0.6s）。字元圖整列（字元與標籤）只 `fade` 0.4s |
| 失敗／停止 | 尾端記號：公文 `stamp` 0.4s，其他 `pop` 0.4s；沒有合回 |
| 開始新任務 | 任務點 `pop` 0.4s，任務名 `fade` 0.4s |
| 全部完成 | 公文：「結案」大印 `stamp` 0.6s（延遲 0.1s）；藍晒圖：整張 `negative` 1.6s linear，4%–72% 換成另一模式的色票；標準：結算標題 `grow` 0.6s；字元圖：提示符與不閃的游標 `fade` 0.6s（延遲 0.3s）；要徑圖：要徑實線 `draw` 1.2s；電路板：所有走線 `power` 1.6s（35% 描邊換成 `ink`） |

`stamp` 是 1.9 倍落下、60% 時 0.94 倍、再回原大；`pop` 從 0.4 倍放大淡入；`grow` 從上方 5px 淡入。

循環動畫只給「正在處理」：執行中分支的尾端 `breathe`（不透明度 1↔0.3，2s ease-in-out；字元圖的 `█` 游標、要徑圖的實心點、電路板的 LED 都是這個尾端），主 session 處理中時主幹上一條 `bg` 色的流動亮光 `flow`（線寬為主幹 40%、不透明度 0.55、2s linear）。週期 2 秒，相位以牆上時鐘 `−(now % 4)` 秒定。`prefers-reduced-motion: reduce` 時全部關閉。

## Do's and Don'ts

### Do:
- **Do** 讓六套外觀共用同一份版面與同一份欄位分配（`buildGraph`），新功能只在外觀表（色票、記號、用語、招牌）裡加差異；字元圖只換繪圖方式，不換欄位。
- **Do** 新增或調整色票時逐組量對比：文字 ≥ 4.5:1、線與記號（含電路板底層走線、字元圖併欄字元）≥ 3:1，不到就調同色相的明暗，不用淡色區分層次。
- **Do** 要徑、暫定要徑與浮時一律由 `criticalOf` 依真實時間算出，只標實際發生的事；主幹一律是要徑實線，不把主 session 畫成「在等」。
- **Do** 每個新顏色同時給深淺兩值，放進那套外觀的色票，並遵守 The One Colour One Job Rule。
- **Do** 分出與合回只用水平、垂直與 45° 斜線；跨多條分支時先水平走，最後一段才斜。
- **Do** 每個動畫對應一個真實事件，1.6 秒內演完，用負的 `animation-delay` 接上每 2 秒的重畫。
- **Do** 保持純向量 SVG，明確給 CSS px 寬高，數字用 `tabular-nums`。
- **Do** 介面文字一律從 `hooks/i18n/<lang>.ts` 字典取（8 種語言）；新增文字時 8 份字典一起加。代理類型名（Explore、general-purpose）等專有名詞不翻。
- **Do** 公文會簽的明體一律帶完整退路；'Songti TC' 在桌面 app 面板裡是否真的可用（簡報的待實測項目）目前只在瀏覽器截圖裡驗證過，面板內尚未確認。

### Don't:
- **Don't** 用 `<image>`、`foreignObject`、內嵌字型或外部 `url()`。
- **Don't** 依賴滑鼠移上效果或提示框；面板是圖片模式，沒有 hover。
- **Don't** 加卡片底、漸層、陰影、光暈、KPI 卡或進度環。
- **Don't** 讓文字小於 12px。
- **Don't** 在公文會簽用朱紅表示失敗或當分支色，或在藍晒圖、標準、字元圖的分支色盤加入紅、琥珀系。
- **Don't** 給要徑圖或電路板的分支加分支色；要徑色、焊點金、LED 色各自只有一個意思。
- **Don't** 讓字元圖的游標在沒有代理執行時閃；全部完成那一個游標是靜止的。
- **Don't** 讓失敗、停止的分支畫合回線。
- **Don't** 做循環動畫，唯一例外是「正在處理」（執行中尾端的 `breathe`、主幹的 `flow`）；沒有東西在跑時整張畫面必須靜止。
- **Don't** 讓藍晒圖的格線比分支線搶眼。
