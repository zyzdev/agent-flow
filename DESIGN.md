---
name: Agent Flow
description: 把 Claude Code session 的派工與回報畫成一張直式 git 分支圖，三套外觀共用一套結構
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
rounded:
  stamp: "2.5px"
  chip: "2px"
  stop-mark: "1.5px"
spacing:
  canvas-pad: "30px"
  canvas-pad-standard: "20px"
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
---

# Design System: Agent Flow

## Overview

**Creative North Star: "一張會簽單上的分支圖"**

Agent Flow 是常駐在 Claude Code 對話旁的一張純向量 SVG 面板，次要觀看者是會議投影前的同事與主管。整個系統只有一種結構：直式的 git 分支圖。主 session 是貼在最左邊的主幹，派出代理就從派它的人往右分出一條 45° 斜線分支，回報就斜回去合併；失敗、停止的分支斷在原地，不合回。最新的事件在最上面（跟 `git log --graph` 和回報欄的「最新在前」一致），最上面一列「現在」把執行中的分支全部拉到同一條水平線上；起點「主 session」在最下面，主幹從它往上長。

結構之上是三套可切換的外觀（`/agent-flow-theme`，存在 `theme` atom 裡，`/agent-flow-reset` 不清掉）：**公文會簽**（預設）、**藍晒圖**、**標準 Git 分支圖**。三套外觀共用同一張版面，只換色票、記號、區塊用語與招牌，不各寫一份版面。每套都有深淺兩種模式，依 `prefers-color-scheme` 切換；畫布預設是深色值，淺色值在 media query 裡覆蓋。

密度是報表式的：區塊之間只用細線與小標籤分界，沒有卡片底、陰影、漸層或光暈。只有真實事件會動，閒置時整張靜止。

**Key Characteristics:**
- 主幹貼左、分支只往右長、最新在最上面，所有版面都是直式。
- 分出與合回一律 45° 斜線；跨多條分支時先水平走，最後一段才斜。
- 標籤欄對齊在所有分支右邊，用時對齊同一條右邊線。
- 三套外觀，一個顏色只負責一件事。
- 一次性事件動畫 1.6 秒內演完；循環動畫只給「正在處理」。

## Colors

三套外觀各自一組深淺色票（frontmatter 依 `外觀-模式-職責` 命名），職責名稱在三套之間相同：`bg` 底、`ink` 主要線與字、`ink2` 次要字、`mute` 待辦點與引線、`rule` 框線與分隔線、`fail` 失敗、`stop` 停止，另外各有自己的專屬職責。

### Primary
- **朱紅印泥**（公文會簽 `official-*-mark`）：只用在「已回報」的朱印、結果欄的「回報」小印與全部完成的「結案」大印。印上的字用 `onmark`（紙色）。
- **製圖白線／晒圖藍線**（藍晒圖 `blueprint-*-ink`，執行中加亮為 `run`）：主幹、任務點與執行中的文字；深色是普魯士藍底上的白線，淺色是白紙上的藍線。分支不用這兩色，改用分支色盤。
- **分支色盤**（三套外觀都有 `*-*-l1` 到 `l4`；標準另有 `l0` 給主幹、任務點與起點）：`l1`–`l4` 四色依分支輪流（`1 + (lane − 1) % 4`），顏色跟著分支所在的欄：相鄰兩欄一定不同色，同時開著的分支在 4 條以內時一定不同色，讓並行的代理一眼分得開（超過 4 條時第 5 條起會和前面重複）（使用者於 2026-12-01 決定，取代公文與藍晒圖原本的單色分支）。公文用傳統顏料色（靛青、松綠、赭石、紫棠），避開朱紅；藍晒圖用製圖色鉛筆（青、紫、綠、天藍），避開主幹與執行中字色、修訂紅與琥珀；標準不變。

### Secondary
- **已合回的淡線**（藍晒圖）：已回報的分支保留自己的分支色，退成 2px 細線、不透明度 0.75（`DONE_OPACITY`），讓執行中的 3.5px 粗線最顯眼；0.75 讓淺色模式疊色後對底色仍有 3:1 以上。
- **格線**（藍晒圖 `blueprint-*-grid`、`grid2`）：20px 細格與 100px 粗格，只是底，對比只有約 1.3–1.5:1，刻意不搶分支線。

### Tertiary
- **修訂紅**（藍晒圖 `fail`、標準 `fail`）：只給失敗：失敗分支的線、尾端 ✗ 記號、失敗原因文字、標題欄的「失敗」數。
- **琥珀**（藍晒圖 `stop`、標準 `stop`）：只給已停止。

### Neutral
- **米白紙／墨色底**（公文 `bg`）、**炭灰／白底**（標準 `bg`）：畫布底，也是空心記號的填色與合併點的描邊（把線「切開」）。
- **墨**（各外觀 `ink`）：主幹、進行中的任務名、標題。公文會簽的分支用分支色盤；失敗的分支整條是墨（`fail` = `ink`），停止的分支整條是灰（`stop`）。
- **次要墨**（各外觀 `ink2`）：中繼資訊、用時、已完成的任務名、摘要、圖例文字。
- **淡墨**（各外觀 `mute`）：待辦任務點、任務點到標籤的虛線引線、空狀態的虛線主幹。不用在文字。
- **框線紅**（公文 `rule`）：紙面的雙線外框、橫向與直向分隔線、區塊標題底線。藍晒圖與標準的 `rule` 是淡藍與淡灰。

`PALETTES` 裡另有幾個在該外觀不會被畫到的鍵（藍晒圖與標準的 `mark`／`onmark`、公文與標準的 `grid`／`grid2`、三套的 `done`（藍晒圖已改用分支色加不透明度）、標準的 `run`、所有外觀的 `l5`／`l6`，以及公文與藍晒圖的 `l0`），完整原值記在 `.impeccable/design.json` 的 `themes`，這裡不列為職責。

### Named Rules
**The One Colour One Job Rule.** 每套外觀裡一個顏色只負責一件事。公文會簽的朱紅只給「已回報」，失敗用黑框「退件」、停止用灰框「撤回」；藍晒圖的修訂紅只給失敗；三套的分支色盤都不用該外觀保留給狀態的顏色：公文不用朱紅系，藍晒圖與標準不用紅與琥珀系，免得和回報、失敗、停止混淆。失敗與停止的分支線改用狀態色，蓋過分支色。

**The Cinnabar Means Done Rule.** 公文會簽的朱紅和一般「紅＝錯誤」的直覺相反，所以畫出圖例時一定列出「朱印＝已回報」「退件＝失敗」「撤回＝已停止」。唯一的例外是面板矮到三塊放不下時拿掉整個圖例（見「放不下時」）；這時印本身仍寫著「回報」「退件」「撤回」，意思不靠圖例也讀得出來。

**The Ink Running Text Rule.** 標準外觀的「執行中」文字（主 session 狀態、執行中用時、現在列）用 `ink`，不用分支色；公文與藍晒圖用 `run`。分支色只畫線與記號。

**The Grid Is Ground Rule.** 藍晒圖的格線與工期尺寸線以「旁觀者還看得出誰在跑」為上限：格線 1px、尺寸線 1.2px，分支線 2–4px。

## Typography

**Display Font:** 公文會簽用 'Songti TC'（退回 'Noto Serif TC'、'PMingLiU'，再退回內文字型）
**Body Font:** 'PingFang TC'（退回 'Noto Sans TC'、'Microsoft JhengHei'、system-ui）
**Label/Mono Font:** 同內文字型，數字一律 `tabular-nums`

**Character:** 公文會簽的標題、任務名、區塊標題與印文用明體，像簽呈；其餘文字與另外兩套外觀全部用 PingFang TC。

### Hierarchy
- **Finale**（700, 30px, 行高 1.35）：全部完成時現況的結算標題，最多兩行。
- **Headline**（700, 20px, 行高 1.35）：現況標題（「現在：任務名」），最多兩行。
- **Task row**（700, 15px, 行距 21px）：分支圖裡主幹上的任務名，比代理名大一級，最多兩行平衡斷行；公文會簽用明體。區塊標題在公文會簽也是 15px 700 明體加框線紅底線。
- **Task list**（400／進行中 700, 14px, 行距 20px）：任務清單；公文會簽的編號寫成「一、二、三、」。
- **Body**（400／角色名 700, 13px）：代理標籤（角色 · 描述）、現況中繼資訊（行距 20px）、現在列、結束列（「角色 回報」13px 700）。標準外觀的區塊標題是 13px 700 `ink2`。
- **Label**（400, 12px, 行距 17px, tabular-nums）：用時（右對齊，執行中 700）、回報摘要、圖例、「最新在前」、併分支說明。藍晒圖的區塊標題是 12px 700 加細框。

### Named Rules
**The 12px Floor Rule.** 任何文字都不小於 12px，包括印文（`max(12, 印寬 × 0.42)`）與小印（12px）。

**The Songti Fallback Rule.** 明體只出現在公文會簽，而且一定帶完整退路；系統沒有 'Songti TC' 時會一路退回 PingFang TC，版面不依賴明體的字寬。

## Layout

**共用結構。** 分支圖的每個事件佔一列，最新的在最上面、越往下越早（任務開始、派出、結束），最下面是起點「主 session」。使用者於 2026-12-02 決定：分支圖與回報都是在看「目前最新狀況」，最新的放最上面；任務清單是計畫的順序，維持第 1 步在上，列高固定，不按真實時間比例：任務列 36px（每多一行加 21px）、派出列 30px（公文會簽 34px，印比記號大）、結束列 28px（公文會簽 34px）、收合列 30px、現在列 30px。主幹在 x = 18px；派出代理時在派它的人右邊找第一個空的欄，分支結束後那一欄可以給下一條分支用，分配只依 `startedAt` 排序，每次重畫結果相同。孫代理合回父代理；父代理已結束就往上一層找還開著的祖先。

**分支間距。** 從 40px 開始縮，最小 16px；45° 斜段的長度是 `min(間距, 20px)`。16px 還放不下時，只畫到最右能放的那條，最右一條代表所有更右的分支，並在主 session 下一行寫「最右一條分支併了 n 條：角色、角色…」。藍晒圖的每條分支另佔 6px 給工期尺寸線。

**標籤欄。** 所有標籤從最右分支再往右 24px 起對齊成一欄；孫代理每深一層縮 14px（最多 3 層）。任務點用虛線（3 4）引到任務名。用時全部對齊畫布右邊線，排成一欄。

**放不下時：各區塊只顯示最新的一段。** 畫布高度固定等於面板，上面的現況與最下面的圖例不動，任務、分支圖、回報三塊各用巢狀 `<svg>`（viewBox 位移）只畫放得下的一段；不用 `clipPath`、不用 `url()`。不捲動：太舊的資料就不顯示。使用者於 2026-12-01 決定採用這個做法：先前試過讓三塊各自用滾輪捲動，但畫布剛好等於面板高時引擎不送 `ui.scroll`，實測捲不動，於是改成只顯示定量的最新內容，取代原本的收合、縮小與捲動。
- 分支圖：從最上面的「現在」往下畫到放得下的最後一整列，不切半列；下面較早的列（含起點）不畫，標題右邊寫「較早的未顯示」。
- 任務清單：以進行中的那一項為中心，從某一列的頂端開始，往下放得下幾列就畫幾列，不切到半列（兩行的任務也一樣）；標題右邊寫「前 n 項、後 m 項未顯示」。可用範圍至少放得下最高的一列。整份清單不超過可用高度的一半時就整份畫出；否則窄版最多約 5 列單行任務高、也不超過 38%，中版約佔三成，分支圖分到其餘高度。
- 回報：只列放得下的筆數（最新在前），其餘寫「另有 n 筆較早的回報」，不切掉任何一筆。
- 字級不再為了塞進面板而縮小，也不再自動收合舊任務。面板越矮讓步越多：先照常（圖例在，分支圖與回報至少 90px）；再拿掉圖例；最後讓它們縮到 40px。藍晒圖的標題欄在任何一步放不下時都先拿掉（回報欄不會被擠成負的高度）。三步都放不下，才整張往下長，仍不收合。
- 色票寫在最外層（`:root`），巢狀的 `<svg>` 繼承它；寫成 `svg { … }` 會讓每個區塊重設一次色票，藍晒圖收尾的整張反相就傳不進去。
- **收合**只剩一個用途：畫布字數接近 `Svg` 的上限（131072 字）時，從最舊的「已完成、段內代理都已結束、沒有分支跨進跨出、不是最後一段」的任務段開始收成一列：「n 任務名 · 說明」，以點線（1 4）引出。

**現在列。** 有代理在跑或主 session 正在處理時，最上面加一列「現在 · n 個代理同時在跑」（或「主 session 正在…」），執行中的分支都延伸到這一列。

**版面。** 依設計寬度挑：
- **寬**（≥ 1000px）：三欄，任務清單 20%｜分支圖｜結果 28%，欄距 36px；結果最多 8 筆。
- **中**（≥ 620px）：任務清單在現況下方（內寬 ≥ 700 且多於 3 個任務時分兩欄），其下分支圖 60%｜結果，欄距 40px；結果最多 6 筆。
- **窄**（< 620px）：單欄，現況 → 分支圖 → 任務清單（藍晒圖再接標題欄）；沒有結果欄，回報摘要寫在結束列下面最多兩行。

欄與欄之間的直線一路畫到圖例上方的橫線，整張讀成一份畫好格線的表。圖例常駐最底，面板有多的高度時貼底。畫布內距 30px（標準 20px）。

**縮放。** `/agent-flow-zoom` 的偏好倍率是 S 0.85、M 1、L 1.2、XL 1.4，版面以「面板寬 ÷ 倍率」挑。放得下而且還有空間時先把字放大，最多 1.6 倍，放大後的設計寬度不低於 980／600／380px（寬／中／窄）；放不下時字級不變，各區塊只顯示最新的一段（見上面的「放不下時」）。

## Elevation & Depth

完全扁平：沒有陰影、沒有色調分層、沒有漸層。層次只靠線寬與顏色：主幹 3–4px、分支 2–3.5px、引線與格線 1px。記號用 `bg` 色描邊把底下的線切開，看起來壓在線上面。

### Named Rules
**The Paper Not Cards Rule.** 區塊之間只有細線與小標籤，不用卡片底；公文會簽用紅色雙線外框（2.5px 在內縮 8px、1px 在內縮 13px），藍晒圖用 1.2px 細框加格線，標準沒有外框。

## Shapes

線條一律圓端圓角（`stroke-linecap/linejoin: round`），轉折只有水平、垂直與 45°，不用曲線。

- **公文會簽**：方形語言。任務點是方框（待辦 淡墨細框、進行中 3px 粗框、完成 框內實心小方塊）；印是兩字直排的方印，微傾 −7°，圓角 2.5px；小印 32×19、圓角 2px。執行中的尾端是分支色的虛線圈（4 3）。
- **藍晒圖**：製圖語言。任務點是圓（待辦 虛線圈、進行中 加十字中心線、完成 圈內實心點）；執行中尾端是圈加十字中心記號（分支色）；合併點是小實心圓；失敗是 ✗ 兩筆，停止是一橫；工期尺寸線是一條直線、兩端斜短線。
- **標準**：圓點語言。任務點與合併點是實心圓，執行中尾端是空心圈（分支色），失敗是紅底圓內白 ✗，停止是琥珀圓角方塊（1.5px）。

## Components

### 分支（共用）
分出：`M 父 x, y+d H 分支 x−d L 分支 x, y`（從下面較舊那一側斜斜往上分出；跨距小於 d 時直接斜過去），接著分支往上畫到結束列或現在列。合回：從分支 `y+d` 斜回派它的人的 x，再打合併記號。主幹從最下面的起點往上畫到現在列，主 session 的流光也朝「現在」流。失敗、停止只畫尾端記號，不畫合回。線寬與顏色由外觀與狀態決定。分支太多、最右幾欄併成一欄時（「最右一條分支併了 n 條」），併進那一欄的分支一律用淡墨 `mute`，不再各自上色，免得同一條線上混好幾種顏色：

| | 主幹 | 執行中 | 已回報 | 失敗 | 停止 |
|---|---|---|---|---|---|
| 公文會簽 | 墨 3.5px | 分支色 2.5px | 分支色 2.5px | 墨 2.5px | 灰 2.5px |
| 藍晒圖 | 墨 4px | 分支色 3.5px | 分支色 2px、不透明度 0.75 | 修訂紅 2px | 琥珀 2px |
| 標準 | `l0` 3px | 分支色 3px | 分支色 3px | 分支色 3px | 分支色 3px |

### 公文會簽：朱印（招牌）
合併處蓋 28px 朱紅實心「回報」方印；失敗蓋 28px 黑框「退件」、停止蓋灰框「撤回」（外框 2px、紙色底）。結果欄用一行兩字的小印。全部完成時在現況右上角蓋一枚 64px「結案」朱印，標題讓出 92px。區塊用語：辦理事項／會簽流程／會簽意見；現況中繼資訊第一行右側寫「簽於 專案名」（結案時不寫）。

### 藍晒圖：工期尺寸線＋標題欄（招牌）
每條分支旁一條工期尺寸線，從派出列量到結束列（或現在列），顏色跟著狀態（執行中用該分支的分支色、失敗、停止，其餘 `mute`）。同時在跑的代理，尺寸線並排出現。標題欄 340×90（窄時取欄寬）在結果欄底部（窄版在最後）：第一列「專案」，下面兩列四格寫任務、派出、用時、失敗（失敗數大於 0 時用修訂紅）。全部完成時整張反相一次。區塊用語：任務／分支圖／結果。

### 標準 Git 分支圖：分支色（招牌）
每條分支一種顏色，沒有額外招牌。合併點是 6px 墨色實心圓，執行中尾端是分支色空心圈。全部完成時結算標題長出（`grow`）。區塊用語：任務／分支／結果。

### 現況
最上方：標題（20px，全部完成時 30px）、中繼資訊最多兩行、失敗或停止的警示一行（窄版兩行）配該外觀的失敗／停止記號（公文用小印）。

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

標準的終端機色盤不用紅、粉紅與琥珀系，免得和失敗、停止撞色（畫布的粉紅分支在終端機換成橄欖綠）。

### 動畫
每個動畫對應一個真實事件，統一曲線 `cubic-bezier(.22,1,.36,1)`、不回彈，用負的 `animation-delay`（`延遲 − 事件年紀`）接上每 2 秒的整張重畫；事件超過 1.6 秒就畫最終狀態。同時發生的事件依先後錯開 0.15 秒（最多 3 階）。

| 事件 | 動畫 |
|---|---|
| 派出代理 | 斜段 `draw` 0.35s → 分支 `draw` 0.5s（延遲 0.3s）→ 尺寸線 `fade` 0.4s（延遲 0.5s，藍晒圖）→ 執行中尾端 `fade` 0.3s（延遲 0.75s）；標籤 `fade` 0.4s（延遲 0.15s） |
| 代理回報 | 合回 `draw` 0.45s → 合併記號（延遲 0.4s）：公文 `stamp` 0.5s，其他 `pop` 0.35s；摘要 `grow` 0.4s（延遲 0.6s） |
| 失敗／停止 | 尾端記號：公文 `stamp` 0.4s，其他 `pop` 0.4s；沒有合回 |
| 開始新任務 | 任務點 `pop` 0.4s，任務名 `fade` 0.4s |
| 全部完成 | 公文：「結案」大印 `stamp` 0.6s（延遲 0.1s）；藍晒圖：整張 `negative` 1.6s linear，4%–72% 換成另一模式的色票；標準：結算標題 `grow` 0.6s |

`stamp` 是 1.9 倍落下、60% 時 0.94 倍、再回原大；`pop` 從 0.4 倍放大淡入；`grow` 從上方 5px 淡入。

循環動畫只給「正在處理」：執行中分支的尾端 `breathe`（不透明度 1↔0.3，2s ease-in-out），主 session 處理中時主幹上一條 `bg` 色的流動亮光 `flow`（線寬為主幹 40%、不透明度 0.55、2s linear）。週期 2 秒，相位以牆上時鐘 `−(now % 4)` 秒定。`prefers-reduced-motion: reduce` 時全部關閉。

## Do's and Don'ts

### Do:
- **Do** 讓三套外觀共用同一份版面，新功能只在外觀表（色票、記號、用語、招牌）裡加差異。
- **Do** 每個新顏色同時給深淺兩值，放進那套外觀的色票，並遵守 The One Colour One Job Rule。
- **Do** 分出與合回只用水平、垂直與 45° 斜線；跨多條分支時先水平走，最後一段才斜。
- **Do** 每個動畫對應一個真實事件，1.6 秒內演完，用負的 `animation-delay` 接上每 2 秒的重畫。
- **Do** 保持純向量 SVG，明確給 CSS px 寬高，數字用 `tabular-nums`。
- **Do** 介面文字用繁體中文，英文只留給 session、代理類型名等專有名詞。
- **Do** 公文會簽的明體一律帶完整退路；'Songti TC' 在桌面 app 面板裡是否真的可用（簡報的待實測項目）目前只在瀏覽器截圖裡驗證過，面板內尚未確認。

### Don't:
- **Don't** 用 `<image>`、`foreignObject`、內嵌字型或外部 `url()`。
- **Don't** 依賴滑鼠移上效果或提示框；面板是圖片模式，沒有 hover。
- **Don't** 加卡片底、漸層、陰影、光暈、KPI 卡或進度環。
- **Don't** 讓文字小於 12px。
- **Don't** 在公文會簽用朱紅表示失敗或當分支色，或在藍晒圖、標準的分支色盤加入紅、琥珀系。
- **Don't** 讓失敗、停止的分支畫合回線。
- **Don't** 做循環動畫，唯一例外是「正在處理」（執行中尾端的 `breathe`、主幹的 `flow`）；沒有東西在跑時整張畫面必須靜止。
- **Don't** 讓藍晒圖的格線比分支線搶眼。
