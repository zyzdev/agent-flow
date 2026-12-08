# Agent Flow 面板多國語言化與多語截圖：規格

狀態：已定稿（2026-12-08）。第 9 節四個問題使用者都選建議選項：語言用指令 + 跟 Claude Code 的 `language`、歐洲語言用橫式橡皮章、截圖每語言一個資料夾、執行方式照第 0 節。

前情與已確認的決定見交接檔 `docs/superpowers/plans/2026-12-08-panel-i18n-handoff.md`，本規格不重複，也不重新討論那裡已定的事。

## 0. 執行方式

評估時的額度：5 小時 23%、每週（全部模型）27%；本 session context 38%。

| 階段 | 地點 | 模型與強度 | 協作方式 | 審查方式 |
|---|---|---|---|---|
| 規格（本文件） | 目前 session：交接檔已指定，查到的程式細節都還在 context | Opus high：要定字典介面、字寬與截圖流程 | 主 session；寫完派一個子代理用實作者角度讀一遍（Sonnet medium） | 使用者讀過、決定待定問題 |
| 計畫 | 目前 session：規格剛寫完，context 還夠 | Opus high | 主 session | 不另審：使用者讀過 |
| 實作 | 開新 session：計畫檔帶著所有決定，本 session 已用不少 context | Opus high | 主 session 做字典介面、繪圖改動與截圖腳本；6 個語言檔（es、fr、de、pt-BR、ja、ko）互不相依，平行派子代理翻譯（Opus medium，明確指定） | 最後一次 Opus high 獨立審查整條分支，再請使用者看截圖 |

建議：照上表。實作若改在本 session 做，context 可能在截圖階段觸發壓縮，計畫檔要寫得能自己接手。

## 1. 目的

翻譯版文件目前配的是中文截圖，並用「中文 + 翻譯」引用畫面文字。使用者要截圖和讀者實際看到的面板一致，所以讓面板本身支援 8 種語言，再用面板自己的繪圖函式產生各語言截圖。

## 2. 目標、非目標、反目標

| 類別 | 內容 |
|---|---|
| 目標 | 面板（SVG 畫布、終端機文字版、縮小的 widget、暫停畫面、指令回覆、指令說明）可切換 `zh-TW`、`en`、`es`、`fr`、`de`、`pt-BR`、`ja`、`ko` |
| 目標 | 截圖腳本放進 repo、可重跑，產生 8 種語言 × 9 張截圖 |
| 目標 | 各語言文件引用同語言截圖，畫面文字寫成該語言面板上的實際文字 |
| 非目標 | 翻譯使用者自己的資料：任務名稱、代理描述、回報摘要照原樣顯示 |
| 非目標 | 簡體中文、其他語言；右到左文字 |
| 非目標 | 改變版面斷點、外觀配色或動畫 |
| 反目標 | 某語言的字串比中文長，擠爆窄版（< 620px）或被切到看不懂 |
| 反目標 | 日文用到繁中字形（同一個漢字用中文字型畫出來），或韓文、歐洲語言畫面上殘留中文 |
| 反目標 | 截圖只能在作者這台電腦、靠手動步驟才產生得出來 |

## 3. 限制

- 沒有任何語言設定時是 `en`（2026-12-08 使用者改定，見 5.1）；`words()` 與繪圖函式的預設參數仍是 `zh-TW`。現有 50 個測試不改也要通過（`claude plugin test .`、`claude plugin validate .`）。
- `themes-compare.png` 維持 3×2 格、每格 1200×960，總尺寸 3600×1920（`demo/intro*.html` 的放大檢視依此裁切）；其他截圖維持交接檔列的尺寸。
- 截圖腳本不加 npm 依賴：repo 沒有 `package.json`，外掛本身也沒有。
- 公開 repo：腳本與文件不放任何公司或個人資訊、本機絕對路徑。
- 指令參數的英文別名（`official`、`s`/`m`/`l`/`xl`、`off`…）在所有語言都要能用。

## 4. 做法比較

| 做法 | 內容 | 好處與代價 | 建議 |
|---|---|---|---|
| A. 每語言一個字典檔，語言跟著 `View` 傳 | `hooks/i18n/zh-TW.ts` 定出 `Words` 型別，其他 7 個檔 `satisfies Words`；`View` 加 `lang`，繪圖函式從 `words(v.lang)` 取字 | 缺字在型別檢查就擋下；帶參數的句子寫成函式，各語言自己決定語序；繪圖函式仍是純函式，截圖腳本可以直接呼叫。代價：`svg.ts`、`graph.ts`、`term.ts` 每個用到中文的地方都要改 | ✓ |
| B. 平面鍵值表 `t('status.running')` | 一張 `Record<string, string>` 表，參數用 `{n}` 置換 | 改動較機械；但鍵打錯、缺字只在執行時才發現，語序、複數這類差異要靠置換字串硬湊 | |
| C. 繪圖後對輸出做字串替換 | 中文照畫，輸出時換成目標語言 | 版面寬度是照中文算的，換字後一定擠或空；已否決 | |

## 5. 決定

### 5.1 語言怎麼選（已定：a）

查到的事實（來源：這一版 Claude Code 的外掛 API 型別檔；引擎載入外掛後會產生在 `.claude-plugin/types/claude-code/index.d.ts`，該資料夾不進 git）：外掛 runtime 有 `$.settings.read({ key })` 可讀 Claude Code 合併後的設定（含 `language`，那是自由文字，例如 `japanese`、`日本語`）；`$.command.register` 回傳 `{ command, dispose }`；`$.env.get('LANG')` 在桌面 app 啟動的 session 裡是空的；外掛的 `userConfig` 會出現在 `/config` 選單，但桌面 app 的 `/config` 打開的是 app 自己的設定頁，改值還會重新載入模組。

| 選項 | 內容 | 好處與代價 | 建議 |
|---|---|---|---|
| a. 指令 + 跟 Claude Code 的 `language` + 系統語言 | 新指令 `/agent-flow-lang <code>` 存外掛儲存區（跨 session，同 `paused`）；沒設定時讀 `settings.language` 對應到 8 種之一；再沒有就看系統語言；都沒有就 `en` | 設了 Claude Code 回覆語言或系統語言的人打開就是自己的語言；都讀不到的人看英文。代價：要維護一張「自由文字 → 語言代碼」對照表 | ✓ |
| b. 只有指令 | 同上，但不讀 `settings.language` | 最單純；但每個非中文使用者都要先找到這個指令才看得懂面板 | |
| c. `userConfig` 選項 | 在 `/config` 選單選語言 | 桌面 app 拿不到這個選單；改值會重新載入模組 | |
| d. 系統語系 | 讀 `LANG` | 桌面 app 的 session 讀不到，不可靠 | |

選 a 時的細節（實作照做）：

- 優先序（2026-12-08 使用者改定：「照新說法，預設英文」）：`/agent-flow-lang` 設定的語言 > `settings.language` 對應到的語言 > 系統語言 > `en`。任何一步讀取出錯都當作沒設定，往下一步。
- 系統語言怎麼讀（實測）：`Intl.DateTimeFormat().resolvedOptions().locale` 不能用——外掛測試環境與 shell 裡的 Node 在系統語言為 `zh-Hant-TW` 的 Mac 上都回 `en-US`，等於固定值。改成只在 macOS（`$.session.info()` 的 `platform` 為 `macos`）用 `$.process.run(['defaults', 'read', '-g', 'AppleLanguages'])`，取清單第一個；逾時 3 秒，結束碼非 0、讀不到或對應不到都當沒設定。其他平台不讀系統語言。`$.process.run` 是外掛自己的 API，不經過 Bash 工具的權限詢問（API 文件沒有提到詢問）；但面板實際載入時是否有提示尚未在 app 裡實測，`claude plugin validate` 會在 calls 列出 `$.process.run (via systemLang)`。
- 系統語言對照（取 BCP 47 第一段）：`zh`（`zh-Hant`、`zh-TW`、`zh-HK`、`zh-Hans`、`zh-CN` 都算）→ `zh-TW`；`ja` → `ja`；`ko` → `ko`；`es`、`fr`、`de` → 同名；`pt` → `pt-BR`；`en` → `en`；其他 → 沒設定。
- `/agent-flow-lang`（不帶參數）：回覆目前語言、它是怎麼來的（指令設定／跟隨 Claude Code 設定／跟隨系統語言／預設），並列出可用代碼。`/agent-flow-lang auto`：清掉指令設定，回到跟隨。認不得的參數：回覆可用代碼，不改設定。
- 參數接受語言代碼（大小寫不拘，`pt-br`、`zh-tw` 也算）和該語言自己的名稱（`English`、`Español`、`Français`、`Deutsch`、`Português`、`日本語`、`한국어`、`繁體中文`）。
- `settings.language` 對照：去頭尾空白、轉小寫後比對代碼、英文名、該語言自稱（如 `japanese`、`ja-jp`、`日本語`；`portuguese`、`português`、`pt` → `pt-BR`）。中文的任何寫法（含 `chinese`、`简体中文`、`zh-cn`）都對應 `zh-TW`（8 種裡最接近的）；其他對應不到的值當作沒設定。
- 語言存在 atom `lang`（session 副本，畫面讀它）與外掛儲存區 `lang`（只存指令設定的值）；`session.start` 時決定。`/agent-flow-reset` 不清它。

### 5.2 指令說明、參數與回覆 ✓

- 指令的 `description`、`argumentHint` 用目前語言。`session.start` 時就照語言註冊；換語言時用 `register` 回傳的 `dispose` 重新註冊，若 runtime 不允許，改成下次 session 生效並在回覆裡說明（實作者查證後擇一，寫進計畫）。
  - 實作查證（2026-12-08）：hook 之間只傳純資料，`$.command.register` 實際回傳 `{ command }`，沒有可呼叫的 `dispose`（測試工具裡回傳函式會被拒：「not plain data」）。所以換語言後指令說明下次 session 生效，回覆加一句說明；程式保留「有 `dispose` 就拆掉重註冊」的路徑，日後 runtime 提供時自動生效。
- 參數解析接受所有語言的名稱的聯集，加上英文別名與原本的中文名（舊用法不壞）。例如 `/agent-flow-theme blueprint`、`/agent-flow-theme 藍晒圖`、`/agent-flow-theme ブループリント` 都換到藍晒圖。同一個詞在不同語言指到同一個目標沒問題（日文、中文的「大」都是 L）；指到不同目標就是衝突，由測試擋下，翻譯時換一個詞。英文別名（`s`/`m`/`l`/`xl`、`+`/`-`、`on`/`off`、外觀英文名）固定不變，其他語言的詞不能占用它們。各語言的外觀、字級、開關用詞由翻譯時決定，列進字典。
- 指令回覆（「Agent Flow 字級：中」這類）用目前語言。
- 外觀名稱（`THEME_WORD`）、字級名稱（`ZOOM_WORD`）跟著語言。

### 5.3 字串集中 ✓

- 新增 `hooks/i18n/`：`index.ts`（`Lang` 型別、`LANGS` 清單、`words(lang)`、`parseLang`、`langOfSetting`），以及 `zh-TW.ts`、`en.ts`、`es.ts`、`fr.ts`、`de.ts`、`pt-BR.ts`、`ja.ts`、`ko.ts`。
- `zh-TW.ts` 是來源：它的物件型別就是 `Words`；其他語言 `export default { … } satisfies Words`。帶參數的句子寫成函式（例如 `tasksDone: (done: number, all: number) => string`）。
- 要搬進字典的：`graph.ts` 的 `TOOL_WORDS`、`mainLabel`、`ROLES`、`roleLegend`、`STATUS_WORD`、`TASK_WORD`、`EMPTY_NOTE`、`END_WORD`、`headline`／`foldNote`／`elapsed` 裡的文字；`svg.ts` 的 `THEME_WORD`、`WORDS`、`NUMERALS`、印章與小印的字、圖例、標題欄、「簽於」、「最新在前」、`altText`；`term.ts` 的 `LEGEND`；`register.tsx` 的指令說明、回覆、暫停畫面、widget、終端機文字版的字。原則：程式碼裡不留任何面向使用者的中文（註解除外），由測試掃描檢查（5.9）。
- 語言從 `View.lang`（選填，預設 `zh-TW`）傳進繪圖函式；不用模組層級的可變狀態，讓 `fitDashboard`、`dashboardSvg`、`textGraph` 保持純函式。原本匯出的常數（`STATUS_WORD` 等）若被測試直接匯入，保留同名匯出指向 `zh-TW` 的值，讓現有測試不用改。
- SVG 根元素加 `lang` 屬性（`zh-Hant-TW`、`en`、`ja`…），讓瀏覽器選對字形。

### 5.4 各語言的面板用語 ✓（翻譯時可微調，但文件要跟字典一致）

一般用語：

| 概念 | zh-TW | en | es | fr | de | pt-BR | ja | ko |
|---|---|---|---|---|---|---|---|---|
| 主 session | 主 session | main session | sesión principal | session principale | Haupt-Session | sessão principal | メインセッション | 메인 세션 |
| 代理 | 代理 | agent | agente | agent | Agent | agente | エージェント | 에이전트 |
| 現在 | 現在 | Now | Ahora | En cours | Jetzt | Agora | 現在 | 지금 |
| 全部完成 | 全部完成 | All done | Todo listo | Tout est terminé | Alles erledigt | Tudo concluído | すべて完了 | 모두 완료 |

其餘字串（狀態、工具動詞、圖例、角色名、各外觀的區塊名稱與結束用語）照術語表與已翻好的文件翻；文件裡已用過的譯法優先，避免文件和面板說法不同。

### 5.5 公文外觀的比喻（印章形狀已定：a 橫式橡皮章）

公文外觀的區塊名稱與印章字，沿用已翻好文件裡的譯法：

| 語言 | 辦理事項／會簽流程／會簽意見 | 回報／退件／撤回／結案 |
|---|---|---|
| en | Action items / Routing / Routing comments | REPORTED / REJECTED / WITHDRAWN / CASE CLOSED |
| es | Asuntos a tramitar / Circuito de firmas / Observaciones de firma | INFORMADO / RECHAZADO / RETIRADO / EXPEDIENTE CERRADO |
| fr | Points à traiter / Circuit de visa / Avis de visa | RAPPORTÉ / REJETÉ / RETIRÉ / DOSSIER CLOS |
| de | Vorgänge / Umlauf / Umlaufvermerke | BERICHTET / ABGELEHNT / ZURÜCKGEZOGEN / AKTE GESCHLOSSEN |
| pt-BR | Itens a tratar / Tramitação / Pareceres da tramitação | RELATADO / INDEFERIDO / RETIRADO / CASO ENCERRADO |
| ja | 処理事項 / 回覧の流れ / 回覧の意見 | 報告 / 差戻 / 取下 / 決裁 |
| ko | 처리 사항 / 결재 흐름 / 결재 의견 | 보고 / 반려 / 철회 / 종결 |

日文、韓文維持兩字直排的方印（兩國都有蓋章的公文文化，兩字剛好放進現有的印）。日文印用兩字略寫（差戻、取下、決裁），文件引用時照印上的字寫。

歐洲語言的印章要決定形狀：

| 選項 | 內容 | 好處與代價 | 建議 |
|---|---|---|---|
| a. 橫式橡皮章 | 大寫單字橫排在長方框裡，同樣斜 7°；框寬依字寬算，雙線外框模仿辦公室收文章 | 西方公文常見的樣子，一眼看懂；代價：印比方印寬（`ZURÜCKGEZOGEN` 約 13 字），分支圖上的印要改成以中心點放、限制最大寬度並縮字，`stamp()` 與 `chip()` 都要依字寬算框 | ✓ |
| b. 方印放縮寫 | 方印裡放兩三個字母（`RPT`、`REJ`） | 版面不用動；但縮寫看不懂，失去印章的意思 | |
| c. 歐洲語言不用印，改成圖示 | 用勾、叉、橫線 | 最省事；但公文外觀的特色就沒了，跟其他外觀分不出來 | |

公文的編號：

- 任務清單的「一、二、三、」：ja 照用漢數字（一、二、三、）；ko 用韓國公文的「1.」第一層編號；歐洲語言用羅馬數字（I.、II.、III.）。
- 要徑圖事件圈裡的國字：ja 照用漢數字；ko 與歐洲語言用阿拉伯數字（事件圈只放得下一兩個字元）。

### 5.6 字寬與斷行 ✓

查到的事實：`charEm` 已把假名（U+3040–30FF）與韓文音節、字母（U+AC00–D7A3、U+1100–115F）算成 1em；拉丁字母（含重音字母）算 0.56em。

要改的：

- `wrapLines` 的「英文字不從中間斷」只認 `[A-Za-z0-9_.\-/]`，帶重音的字（`módulos`、`Übersicht`）會從中間斷。改成 Unicode 字母數字（`\p{L}\p{N}`，排除 CJK 與韓文），並把「不從中間斷」的上限從 16 字放寬到 24 字，超過才硬斷。
- 韓文以空白分詞：行尾那個韓文詞也整個帶到下一行（同上限）。
- 日文行首不放的標點加上 `ー`、`ぁぃぅぇぉっゃゅょァィゥェォッャュョ`、`」』）。、`（已有的保留）；韓文、歐洲語言沿用現有句讀規則加上 `»`、`”`。
- 大寫字母比 0.56em 寬：橫式印章的寬度用 0.68em 估。
- 補記（截圖檢查後）：歐洲語言一律 0.56em 會把說明截得太短（四個並行代理只剩「Explorer · Analyz…」）。分支圖的代理列、任務清單與回報欄改用實測的逐字寬表（sans 一般、sans 粗體、公文標題的 serif）；說明仍放不下時，整張分支圖執行中的用時只寫時間、不寫「執行中」。
- 窄版檢查：每種語言、每套外觀在寬、中、窄三種版面各產生一張 SVG，測試檢查沒有文字超出所屬區塊（以 `textW` 估算的寬度不超過區塊寬）；截圖再人工看一次。

### 5.7 字型 ✓

各語言的內文、公文標題（明體）、等寬字型（字元圖）字型堆疊，語言自己的字型放第一位，避免借到別的語言的字形：

| 語言 | 內文 | 公文標題（明體／襯線） | 等寬（字元圖） |
|---|---|---|---|
| zh-TW | 照舊 | 照舊 | 照舊 |
| ja | 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', 'Yu Gothic', system-ui, sans-serif | 'Hiragino Mincho ProN', 'Noto Serif JP', 'Yu Mincho', 內文堆疊 | Menlo, 'SF Mono', ui-monospace, 'Hiragino Sans', monospace |
| ko | 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', system-ui, sans-serif | 'AppleMyungjo', 'Noto Serif KR', 'Batang', 內文堆疊 | Menlo, 'SF Mono', ui-monospace, 'Apple SD Gothic Neo', monospace |
| 歐洲語言 | system-ui, -apple-system, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif | 'Iowan Old Style', 'Palatino', Georgia, 'Times New Roman', serif | Menlo, 'SF Mono', ui-monospace, monospace |

字型堆疊放在 `svg.ts` 依語言取，不放進字典（字典只放文字）。

### 5.8 截圖腳本 ✓

- 位置：`demo/scripts/screenshots.ts`（主程式）、`demo/scripts/scenes.ts`（模擬資料與 9 張圖的場景）、`demo/scripts/README.md`（怎麼跑、要什麼環境）。
- 執行：`node demo/scripts/screenshots.ts`（全部語言），`--lang ja,ko`、`--only running` 可縮小範圍。Node 22.18 以上直接執行 TypeScript（型別擦除），不需要編譯或 npm 套件。腳本直接匯入 `hooks/svg.ts`、`hooks/graph.ts` 的繪圖函式。`hooks/` 裡的相對匯入沒寫副檔名，Node 的 ESM 找不到；腳本開頭用 `node:module` 的 `registerHooks` 加一個解析掛鉤，沒副檔名的相對匯入補 `.ts`（已在 Node 26 試過，能畫出面板），`hooks/` 不用改。
- 現有 9 張截圖的模擬資料沒有留下來：照現有截圖上的文字與狀態重建 zh-TW 的場景，求內容與版面看起來一致，不要求逐像素相同。zh-TW 截圖也用新腳本重新產生（不是只搬檔案），讓 8 種語言出自同一支程式。
- 轉 PNG：用本機 Chrome 的無頭模式，透過 Node 內建的 `WebSocket` 走 DevTools 協定（載入含 SVG 的頁面、以 2 倍像素比截圖）。Chrome 路徑預設 macOS 的標準位置，可用環境變數 `CHROME_PATH` 指定。深色模式照現有截圖。
- 模擬資料：時間用固定值（不讀現在時間），同一份輸入每次產生同一張圖；任務名稱、代理描述、回報摘要依語言從 `scenes.ts` 取，和 `demo/showcase.<lang>.md` 提示詞裡的名稱一致（zh-TW 用現有截圖上的文字）。
- 標註：黃色（`#ffd84d`）框與圓形編號在頁面上疊一層 SVG。位置不寫死座標：在頁面裡用 DOM 找目標（區塊標題、現在列、主幹起點、主 session 列等，用該語言字典裡的字或結構位置找），取 `getBBox` 後放編號，所以每種語言的版面不同也對得上。各張圖要標的東西照現有截圖：`blocks` ①～⑤、`running` ①～④、`how-to-read` ①～⑦、`layouts-compare` 三欄標題。
- `layouts-compare` 上方的三欄標題（「寬（≥ 1000px）：三欄並排」等）放在 `scenes.ts`，8 種語言各一份。
- 尺寸：照交接檔的表，輸出前檢查尺寸，不符就報錯。`how-to-read.png`（1114×1404）是分支圖區塊的裁切，裁切範圍由實作者對齊現有圖。
- 輸出：`demo/screenshots/<lang>/<name>.png`。

### 5.9 測試 ✓

現有 50 個測試不改。新增：

| 測試 | 檢查什麼 |
|---|---|
| 語言選擇 | `/agent-flow-lang ja` 存進儲存區、面板改成日文；`auto` 清掉；認不得的參數不改設定；新 session 讀回儲存區的值 |
| 跟隨設定 | `settings.language` 為 `japanese`、`日本語`、`Korean`、`简体中文`、`klingon` 時分別得到 `ja`、`ja`、`ko`、`zh-TW`、`zh-TW`（若測試工具無法模擬 settings，改測對照函式 `langOfSetting`） |
| 字典完整 | 每個語言檔的鍵與 `zh-TW` 相同（型別已擋，執行時再確認一次，防 `as` 繞過） |
| 不殘留中文 | 以英文等 6 種非中日語言、6 套外觀各畫一張滿資料的面板，SVG 與終端機文字版裡不能有漢字（資料本身用該語言） |
| 日文不借字形 | 日文面板的 SVG 根元素 `lang="ja"`，字型堆疊第一個是日文字型 |
| 參數聯集 | 各語言的外觀、字級、開關名稱都解析到同一個目標；聯集裡沒有一詞多指 |
| 不擠爆 | 8 種語言 × 6 套外觀 × 3 種版面，估算寬度不超出區塊 |
| 印章 | 歐洲語言的橫式印框寬依字寬；日、韓維持方印 |

驗證指令：`claude plugin test .`、`claude plugin validate .`。`satisfies Words` 的型別檢查要靠 `tsc -p .`，它需要引擎產生的 `.claude-plugin/types/`（載入過外掛才有）；沒有時，字典完整由上表的執行時測試把關。

### 5.10 截圖路徑與 repo 大小（已定：a）

| 選項 | 內容 | 好處與代價 | 建議 |
|---|---|---|---|
| a. 每語言一個資料夾 | `demo/screenshots/<lang>/<name>.png`，現有中文圖移到 `zh-TW/`（重新產生） | 路徑規律，換語言只換資料夾名；文件改圖片路徑一次到位 | ✓ |
| b. 檔名加語言代碼 | `demo/screenshots/running.ja.png`，中文維持原檔名 | 跟文件檔名規則一致；但 72 張放同一個資料夾不好找，英文也要另加代碼 | |

repo 大小：一套 9 張約 4.4 MB，8 套約 35 MB（舊的中文圖留在 git 歷史裡）。Node 與 macOS 內建工具沒有無損壓縮 PNG 的方法；不加依賴的前提下先照原樣。若要壓，可之後另開一次用 `oxipng`（使用者自行安裝）壓過再提交。

### 5.11 文件要改的地方 ✓

- 拿掉翻譯版的「面板介面是繁體中文」註記（`README*.md`、`demo/intro.*.md`、`demo/intro.*.html`、`demo/showcase.*.md`；英文版也有）。
- 「中文 + 翻譯」的引用（例如「回報 (Reported) 印」）改成該語言面板上的實際文字（例如「REPORTED stamp」、「報告の印」）。文字從該語言的字典取，不能自己另翻。
- 圖片路徑改成 `demo/screenshots/<lang>/…`（`README*.md` 在 repo 根目錄，路徑是 `demo/screenshots/<lang>/…`；`demo/` 底下的檔案是 `screenshots/<lang>/…`），`demo/intro*.html` 的 CSS `url(...)` 一樣。
- 圖片的 `alt` 文字改成描述該語言截圖上的內容。
- 文件加一段說明怎麼換語言（`/agent-flow-lang`；沒設定時跟 Claude Code 的 `language` 設定或系統語言，兩者都讀不到就是英文），放在設定或指令那一節。
- 術語表：規則 1 改成「畫面文字已在地化，引用時照該語言面板上的字」；「On-screen Chinese labels」那張表改成 8 種語言對照（從字典產生或手抄，二擇一由實作者決定）。

## 6. 留給實作者的部分

- 每個字串的實際譯文（照術語表與 5.4、5.5 的表）；6 個語言檔可平行派子代理翻，翻完由主 session 對過 `Words` 型別與文件用語。
- `stamp()`、`chip()` 改成依字寬算框的細節，以及分支圖上橫式印的最大寬度與縮字規則。
- 標註在 DOM 裡怎麼找目標（可以加 `data-*` 屬性輔助，但不能改變現有測試比對的輸出；加屬性前先確認測試沒有比對整段 SVG）。
- 換語言後指令說明是否能立即重新註冊（5.2）。
- 語言檔名用 `pt-BR.ts` 還是 `pt_BR.ts`（TypeScript 匯入兩者都行，跟文件檔名一致用 `pt-BR.ts`）。

## 7. 實作順序（給計畫參考）

1. 字典介面與 `zh-TW.ts`：把所有中文搬進字典，現有 50 個測試照過（純重構，畫面不變）。
2. 語言選擇（指令、儲存區、跟隨設定）與參數聯集，加測試。
3. 字寬、斷行、字型、印章形狀的改動，加測試。
4. 7 個語言檔（en 由主 session 寫，作為子代理翻其他 6 個的參照）。
5. 截圖腳本與 8 套截圖。
6. 文件與術語表。
7. 獨立審查、推送、請使用者看截圖。

每完成一段就提交並推到 `readme-i18n`。

## 8. 風險

| 風險 | 影響 | 對策 |
|---|---|---|
| 測試工具不能模擬 `settings.language` | 跟隨設定只能測對照函式 | 5.9 已留退路 |
| 德文等長字擠爆窄版 | 截圖難看、使用者看不懂 | 5.6 的寬度測試；截圖逐張人工看 |
| 截圖依本機字型 | 在沒有 Hiragino、Apple SD Gothic Neo 的電腦上產生的圖不同 | `demo/scripts/README.md` 寫明在 macOS 上產生 |
| repo 多 35 MB | clone 變慢 | 5.10 |

## 9. 使用者的決定（2026-12-08：全部照建議）

| # | 問題 | 選項 | 建議 |
|---|---|---|---|
| 1 | 語言怎麼選（5.1） | a 指令 + 跟 Claude Code 的 `language`；b 只有指令 | a（2026-12-08 改定：加上系統語言，最後預設 `en`） |
| 2 | 歐洲語言公文外觀的印章形狀（5.5） | a 橫式橡皮章；b 方印放縮寫；c 不用印 | a |
| 3 | 截圖路徑（5.10） | a 每語言一個資料夾；b 檔名加語言代碼 | a |
| 4 | 執行方式（第 0 節） | 照表：計畫在本 session，實作開新 session、Opus high、語言檔派子代理、最後一次審查 | 照表 |

讀的時候請一併核對這些我自己定的事（不同意就說）：

| 決定 | 理由 |
|---|---|
| 任何寫法的中文（含簡體）`language` 設定都對應繁中 | 8 種裡最接近；簡中使用者看繁中比看英文容易 |
| 日、韓維持兩字方印，日文印用略寫（差戻、取下、決裁） | 兩國都有蓋章公文，兩字剛好放進現有的印 |
| 公文編號：歐洲語言羅馬數字、韓文「1.」、日文漢數字；要徑圖事件圈只有日文用漢數字 | 各語言公文的習慣；事件圈只放得下一兩個字元 |
| 截圖腳本用本機 Chrome + Node 內建功能，不加 npm 依賴 | repo 沒有 `package.json`，外掛本身也不需要 |
| zh-TW 截圖也重新產生，求看起來一致，不求逐像素相同 | 原本的產生程式沒留下；8 種語言要出自同一支程式 |
| 英文參數別名固定，其他語言的詞不能占用 | 翻譯版文件一律用英文參數 |
