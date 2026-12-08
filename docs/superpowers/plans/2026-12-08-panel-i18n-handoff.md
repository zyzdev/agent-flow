# Agent Flow 面板多國語言化與多語截圖：交接

執行：新 session，主 session 自己做（Opus，effort high）。先寫規格給使用者讀過，再寫計畫、再實作。介面多語化與截圖腳本由主 session 做；6 個語言檔（es、fr、de、pt-BR、ja、ko）可平行派子代理翻譯，派的時候明確指定模型與 effort（建議 Opus medium）。最後派一個獨立審查者（Opus high）審整條分支，再請使用者看截圖。

## 目標

讓面板本身支援 8 種語言，再用面板自己的繪圖函式產生 8 種語言的截圖，讓各語言文件改用同語言的截圖。使用者選了這個做法（A），因為截圖必須和使用者實際看到的畫面一致；只翻截圖、面板不改（C）已被否決。

## 已確認的決定（不要再重新討論）

| 項目 | 決定 | 理由 |
|---|---|---|
| 語言 | 繁中（原版）、英、西、法、德、葡（巴西）、日、韓，代碼 `zh-TW`、`en`、`es`、`fr`、`de`、`pt-BR`、`ja`、`ko` | 依 Anthropic Economic Index 2026 年 5 月各國 Claude 使用占比，合計 3% 以上的語言 |
| 範圍 | 面板介面多語化 + 8 套截圖 + 文件改用同語言截圖 | 使用者選 A |
| 文件檔名 | 英文放原檔名，繁中 `.zh-TW`，其他加語言代碼（`README.ja.md`、`demo/intro.ja.md`、`demo/intro.ja.html`…） | 已在 `readme-i18n` 分支完成 |
| 分支 | 在 `readme-i18n` 上繼續做；不要動 `main`，合併前要問使用者 | 使用者要先看呈現 |
| 指令參數 | 翻譯版文件一律用英文參數（`official`、`blueprint`、`standard`、`gitlog`、`pert`、`pcb`；`s`/`m`/`l`/`xl`；`off`） | 程式已接受這些英文別名 |

## 現況（2026-12-08 查到的）

### 面板文字

- 中文字串直接寫在程式裡，沒有集中：`hooks/svg.ts` 約 160 段、`hooks/graph.ts` 約 84 段、`hooks/register.tsx` 約 38 段、`hooks/term.ts` 6 段（不含註解）。
- 集中一點的表：`svg.ts` 的 `THEME_WORD`、`WORDS`（各外觀三個區塊名稱）、`NUMERALS`（國字編號：公文的任務清單「一、」、要徑圖的事件圈）；`graph.ts` 的 `STATUS_WORD`、`TASK_WORD`、`END_WORD`、`EMPTY_NOTE`、`roleName`／`roleLegend`（代理類型對照，如「探索＝Explore」）。
- `register.tsx` 註冊指令時的 `description`、`argumentHint` 是中文；`nextTheme`、`nextZoom`、`switchOf` 已同時接受中文和英文參數。
- 版面依文字寬度排：`graph.ts` 的 `textW`／`clip`／`charEm`、`wrapLines`。目前只區分中文全形和拉丁字母，日文假名、韓文要確認寬度估算正確；歐洲語言的字串通常比中文長很多，要確認不會擠爆窄版。
- 字型：`svg.ts` 的 `HEAD_FONT.official` 用 `'Songti TC', 'Noto Serif TC', 'PMingLiU'`，內文 `BODY_FONT`；日、韓文要有對應的字型退路。
- 公文外觀的印章（回報、退件、撤回、結案）和區塊名稱（辦理事項、會簽流程、會簽意見）是「公文會簽」的比喻，各語言要找對應的說法；已翻好的文件裡的對照見術語表。
- 測試：`hooks/register.test.tsx` 有約 343 行含中文，很多是比對輸出字串。語言預設維持 `zh-TW` 可讓現有 50 個測試不用改；新語言要另加測試。
- 驗證指令：`claude plugin validate .`、`claude plugin test .`（目前 50 個全過）。

### 待規格決定的問題

- 語言怎麼選：跟 Claude Code 的設定（例如 settings 的 `language`，要查外掛 runtime 讀不讀得到）、系統語系，或新增 `/agent-flow-lang <code>` 存進外掛儲存區；預設值是什麼。
- 外觀名稱、指令說明（`description`）要不要跟著語言變。
- 主 session、子代理這類詞在各語言的面板用語。

### 截圖

- 截圖是用面板自己的繪圖函式（`svg.ts`）配模擬資料畫成 SVG 再轉 PNG，深色模式；產生截圖的程式**沒有留在 repo**，要重寫一支腳本並放進 repo（例如 `demo/scripts/`），讓之後可以重跑。
- 標註：`blocks.png`、`how-to-read.png`、`running.png`、`layouts-compare.png`（左到右標註版面）有黃色（`#ffd84d`）框和圓形編號，是事後加上的；新腳本要能依各語言版面重新定位標註。
- 尺寸：

| 檔案 | 寬×高 | 內容 |
|---|---|---|
| `theme-official.png` | 2400×1840 | 公文外觀，全部完成 |
| `theme-blueprint.png`、`theme-standard.png` | 2400×1840 | 藍晒圖、標準，全部完成 |
| `blocks.png` | 2400×1840 | 五個區塊，標註 ①～⑤ |
| `running.png` | 2400×1840 | 進行中，標註 ①～④ |
| `how-to-read.png` | 1114×1404 | 分支圖讀法，標註 ①～⑦ |
| `layouts-compare.png` | 2676×1560 | 寬、中、窄三種版面並排 |
| `legends-compare.png` | 2400×1356 | 六套圖例由上到下 |
| `themes-compare.png` | 3600×1920 | 六套外觀 3×2 格，每格 1200×960；**`demo/intro*.html` 的放大檢視依這個格子裁切**，尺寸要維持 |

- 一套 9 張約 4.4 MB，8 種語言約 35 MB。建議路徑：`demo/screenshots/<lang>/…`（或在檔名加語言代碼），再把各語言文件的圖片路徑換掉。
- 截圖裡的模擬資料（任務名稱、代理描述、回報摘要）也要依語言換成該語言，和 `demo/showcase.<lang>.md` 提示詞裡的任務名稱一致。

### 文件要跟著改的地方

- 翻譯版文件目前寫「面板介面是繁體中文」，並把畫面上的中文標籤寫成「中文 + 翻譯」（例如「回報 (Reported) 印」）。面板多語化之後，這些註記要拿掉，改寫成該語言面板上的實際文字。
- 各語言文件的圖片路徑改成同語言截圖；`README*.md` 開頭的兩張圖也一樣。
- 術語表：`docs/superpowers/plans/2026-12-08-i18n-glossary.md`（當初翻譯文件用的對照與規則，介面字串翻譯可沿用）。

## 環境與限制

- 遠端是 `git@github.com:zyzdev/agent-flow.git`（Public）。git 身分已設在 repo 的 local config，不要改全域設定。
- 用 SSH 推送；推不上去時請使用者自己把金鑰載入 ssh-agent，不要代輸密碼。
- commit 訊息用中文，結尾加 `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`。
- 只推 `readme-i18n`；合併進 `main` 或推 `main` 之前一定要問使用者。
- 公開 repo：不要放任何公司或個人相關資訊（公司名稱、內部網址、email、金鑰路徑等）。
