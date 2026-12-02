# 新增三套外觀（字元圖、要徑圖、電路板）實作計畫

> **執行方式（使用者 2026-12-02 選定）：** 開新 session，主 session 自己逐項做（Opus，effort high），不派子代理逐任務實作；全部做完後跑一次整體審查：Impeccable finish reviewer 對照設計簡報與草圖，加一次 code review。
>
> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax for tracking. 改任何 UI 前先跑 Impeccable：`~/.claude/plugins/cache/impeccable/impeccable/4.11.1/skills/impeccable/scripts/impeccable context --target hooks/svg.ts`，並讀它的 `reference/craft-floor.md`。

**Goal:** `/agent-flow-theme` 多出三套外觀：字元圖（`gitlog`）、要徑圖（`pert`）、電路板（`pcb`），每套都有深淺色、各版面與收尾。

**Architecture:** 沿用 `hooks/svg.ts` 現有「共用結構＋各函式裡依外觀分支」的寫法，三套各補分支。兩段新的純邏輯各自獨立成檔：`hooks/pert.ts`（要徑與浮時）、`hooks/gitlog.ts`（把分支圖排成 git 字元列）。字元圖的分支圖區塊另寫一個 `gitBlock`，取代 `graphBlock` 的幾何線。

**Tech Stack:** TypeScript、Claude Code mod API（`claude-code`、`claude-code/testing`），SVG 字串。

**Spec:** `.impeccable/shape/2026-12-02__agent-flow-three-more-themes.md`（色票、記號、用詞都以它為準）。草圖：`.impeccable/mocks/themes/index.html`（只在原 worktree，不進 git；做為視覺參考，不是規格）。

## Global Constraints

- 測試：`claude plugin test .`；型別與清單：`claude plugin validate .`（目前 32 pass、validate 通過但有 warnings，不得新增 fail）。
- 介面文字一律繁體中文；英文只留給專有名詞與指令參數（`gitlog`、`pert`、`pcb`、`git log --graph`、代理類型名）。
- 字不小於 12px；SVG 不得出現 `<image`、`foreignObject`、`url(`、`@font-face`。
- 文字對比 ≥ 4.5:1，線與記號 ≥ 3:1；每套外觀裡一個顏色只負責一件事。
- 不加卡片底、漸層、陰影、光暈；沒有東西在跑時整張靜止；循環動畫只給「執行中」。一次性動畫 1.6 秒內演完，沿用 `once()`／`ageOf()`。
- 預設外觀仍是 `official`；既有參數 `git` 仍指 `standard`。
- 不畫「主 session 在等」的虛線（簡報 §2）。

## Review Focus

1. **代理多到併欄（`cap < visMax`）**：三套新外觀都要沿用「另外 n 條」併欄，字元圖的併欄車道用 `mute` 色，不得畫出超出畫布的字元。→ Task 5 測試 `gitLines 併欄`、Task 2/4 沿用既有併欄測試。
2. **面板很矮、各區塊只畫最新一段（crops）**：字元圖的列距固定 20px、連接列不是事件列，`stops` 只能落在事件列頂端，切窗時不能把連接列切成半張圖。→ Task 6 把 `THEME_LIST` 擴成六套跑既有的 crops 測試。
3. **只有主 session、沒有代理、空狀態**：要徑圖沒有批次時不得出現「拖住這一批」；字元圖空狀態仍要有起點 `*` 和說明。→ Task 4、Task 6 各一個測試。
4. **孫代理比父代理晚結束（`into` 往上找祖先）**：字元圖合併的連接列要接到 `b.into`；要徑圖仍依 `parentId` 分批，不得丟例外。→ Task 5 測試 `late`、Task 3 測試最後一行。
5. **新色票對比不足**：表內色值未經量測。→ Task 1 加對比測試，三套新外觀的文字鍵 ≥ 4.5、線鍵 ≥ 3。

---

### Task 1: 外觀登記、指令、色票與終端機用詞

**Files:**
- Modify: `types/index.d.ts`（`Theme`）
- Modify: `hooks/svg.ts:10-48`（`THEMES`、`THEME_WORD`、`PALETTES` 改 export、`HEAD_FONT`、`WORDS`），`hooks/svg.ts:840-850`（`shell` 的 `font-family` 依外觀）
- Modify: `hooks/register.tsx:51-67`（`THEME_NAMES`、錯誤訊息列出六套）
- Modify: `hooks/graph.ts:398-402`（`END_WORD`）
- Modify: `hooks/term.ts:9-16, 76-80`（`TERM`、`LEGEND`）
- Test: `hooks/register.test.tsx`

**Interfaces:**
- Produces: `type Theme = 'official' | 'blueprint' | 'standard' | 'gitlog' | 'pert' | 'pcb'`；`export const THEMES`（順序即切換順序）；`export const PALETTES`；`const MONO_FONT = "Menlo, 'SF Mono', ui-monospace, 'PingFang TC', monospace"`；`const FONT: Record<Theme, string>`（`gitlog` 用 `MONO_FONT`，其他 `BODY_FONT`），`shell` 改用 `FONT[t]`。

- [ ] **Step 1: 寫失敗的測試**

改既有「外觀：/agent-flow-theme 依序切換」測試，把 `標準 → 公文` 那一行換成依序經過三套新外觀，並補三個名稱：

```ts
expect(await run('agent-flow-theme')).toBe('Agent Flow 外觀：標準 Git 分支圖')
expect(await run('agent-flow-theme')).toBe('Agent Flow 外觀：字元圖')
expect(await run('agent-flow-theme')).toBe('Agent Flow 外觀：要徑圖')
expect(await run('agent-flow-theme')).toBe('Agent Flow 外觀：電路板')
expect(await run('agent-flow-theme')).toBe('Agent Flow 外觀：公文會簽')
expect(await run('agent-flow-theme', 'gitlog')).toBe('Agent Flow 外觀：字元圖')
expect(await run('agent-flow-theme', '要徑圖')).toBe('Agent Flow 外觀：要徑圖')
expect(await run('agent-flow-theme', 'pcb')).toBe('Agent Flow 外觀：電路板')
expect(await run('agent-flow-theme', 'git')).toBe('Agent Flow 外觀：標準 Git 分支圖')
expect(await run('agent-flow-theme', '彩虹')).toMatch(/字元圖、要徑圖、電路板/)
```

把「三套外觀都有深淺兩組色票」測試的 `for (const look of [...])` 改成六套（`'公文', '藍晒圖', '標準', '字元圖', '要徑圖', '電路板'`），測試名改「六套外觀…」。

新增測試 `新外觀的色票對比：文字 ≥ 4.5、線與記號 ≥ 3`：對 `['gitlog','pert','pcb']` × `['light','dark']`，用 WCAG 相對亮度公式（寫在測試檔的小函式 `contrast(a, b)`）檢查 `ink`、`ink2`、`run`、`fail`對 `bg` ≥ 4.5；`gitlog` 另檢查 `failtx` 對 `failbg` ≥ 4.5；`mute`、`mark`、`l0`–`l4`、`led`（有才檢查）對 `bg` ≥ 3。

- [ ] **Step 2: 跑測試確認失敗**

Run: `claude plugin test . 2>&1 | grep -E "fail|pass$" | tail -5`
Expected: 上面三個測試 FAIL（`字元圖` 不存在、`PALETTES` 沒有 export）。

- [ ] **Step 3: 實作**

- `THEMES = ['official','blueprint','standard','gitlog','pert','pcb']`；`THEME_WORD` 補 `gitlog: '字元圖', pert: '要徑圖', pcb: '電路板'`。
- `PALETTES` 依簡報 §4 填入三套（`pcb` 多一個 `led` 鍵；`gitlog` 多 `failbg`（淺 `#fbfbf6`、深 `#ffb347`）與 `failtx`（淺 `#b81d16`、深 `#120c04`）兩個鍵，給失敗的反白用；l5、l6 照 `lanes()` 重複 l1、l2）。量到不達標的值，調整同色相後**同時改簡報 §4 的表**。
- `HEAD_FONT`：三套新外觀用 `FONT[t]`。`WORDS`：`gitlog: { tasks: '# 任務', graph: '# 分支', results: '# 回報' }`、`pert: { tasks: '任務', graph: '網路圖', results: '回報' }`、`pcb: { tasks: '任務', graph: '線路', results: '回報' }`。
- `THEME_NAMES` 補 `字元圖`、`gitlog`、`要徑圖`、`pert`、`電路板`、`pcb`；不認得時的訊息改為「可以用：公文、藍晒圖、標準、字元圖、要徑圖、電路板（或 official、blueprint、standard、gitlog、pert、pcb）。」
- `END_WORD`：`gitlog`、`pcb` 同 `standard`；`pert: { completed: '交回', failed: '中斷', stopped: '停止' }`。
- `TERM`：`gitlog` 照 `standard`；`pert: { frame: 'subtle', lanes: ['#d9534f', '', '', '', ''] }`（主幹要徑色、分支不上色）；`pcb: { frame: 'subtle', lanes: ['#4caf50','#4caf50','#4caf50','#4caf50','#4caf50'] }`。`LEGEND` 三套各一行，沿用 `standard` 的句型，失敗／停止用該套用詞。
- 各繪圖函式在三套新外觀尚未實作前，落到 `standard` 的分支即可（現有寫法的最後一個 `return` 就是 standard）。

- [ ] **Step 4: 跑測試確認全過**

Run: `claude plugin test . 2>&1 | tail -4 && claude plugin validate . 2>&1 | tail -2`
Expected: 全部 pass、Validation passed。

- [ ] **Step 5: Commit**

```bash
git add types/index.d.ts hooks/svg.ts hooks/register.tsx hooks/graph.ts hooks/term.ts hooks/register.test.tsx .impeccable/shape/2026-12-02__agent-flow-three-more-themes.md
git commit -m "外觀：登記字元圖、要徑圖、電路板三套與色票"
```

---

### Task 2: 電路板（`pcb`）畫布

**Files:**
- Modify: `hooks/svg.ts`：`taskDot`、`lineOf`、`runTail`、`mergeMark`、`endMark`、`sectionTitle`、`graphBlock`（切角、底層、過孔、起點 U1、標籤編號）、`band`（右上專案名）、`tasksBlock`（TP 編號）、`resultsBlock`（A 編號）、`legend`、`frame`（安裝孔）、`style`（`power` keyframes）、`shell`（收尾通電）
- Test: `hooks/register.test.tsx`

**Interfaces:**
- Produces: `function designators(agents: FlowAgent[]): Map<string, string>`（依 `startedAt` 由舊到新 `A1`、`A2`…，同時間依陣列順序）；`function pcbCrossing(g: Graph, from: number, lane: number, row: number): boolean`（`from` 與 `lane` 之間有任何其他分支在 `row` 還開著）。

- [ ] **Step 1: 寫失敗的測試** `電路板：焊點只給回報、LED 只給執行中、跨線走底層打過孔`

資料：`view([agent('b', 1_000), agent('c', 2_000, 6_000), agent('d', 3_000, 7_000, 'failed')])`，`theme: 'pcb'`，`fitDashboard(v, 1200, 900, 1).source` 取 `data-part="graph"` 那段。斷言：

```ts
expect(graph).toContain('class="f-led')                       // 執行中的 LED
expect(graph.match(/<circle[^>]*class="f-mark"/g)).toHaveLength(1) // 只有 c 回報 → 一個金焊點
expect(graph).toContain('stroke-dasharray="7 4"')             // c 或 d 的橫段跨過 b → 底層
expect(graph).toMatch(/>A1<\/text>/)                           // 絲印編號
expect(graph).toMatch(/>U1<\/text>/)
```

再加一個收尾斷言到既有「全部完成」測試末尾：

```ts
await $.command.run({ command: 'agent-flow-theme', args: '電路板' } as never)
expect((await source()).s).toContain('animation: power')
```

- [ ] **Step 2: 跑測試確認失敗**

Run: `claude plugin test . 2>&1 | grep -B2 -A6 "電路板" | head -30`
Expected: FAIL（沒有 `f-led`）。

- [ ] **Step 3: 實作（數值照簡報 §3.3）**

- `lineOf('pcb')`：主幹 `{ cls: 's-l0', w: 7 }`；分支不論狀態 `{ cls: own, w: 3.4 }`。
- `graphBlock`：`t === 'pcb'` 時切角 `d = 9`（取代 `Math.min(G, 20)`）；派出與合併的橫段，若 `pcbCrossing` 為真，橫段改成 `s-grid` 3.4px `stroke-dasharray="7 4"`，兩端各畫過孔 `<circle r="5.5" class="f-bg s-l0" stroke-width="3"/>`，斜段仍畫頂層。起點畫 24×14 絲印框加 `U1`（等寬 12px 粗；簡報寫 10.5 的地方以 12px 為準，守字級下限）。派出列標籤前加編號。
- 記號：`mergeMark` 金焊點 `<circle r="6" class="f-mark"/>`；`runTail` LED（外框 `s-ink` 1.2、內 `f-led`）；`endMark` 失敗紅 ✕（`s-fail` 2.6），停止空心焊墊（`f-bg s-ink2` 2）。
- `taskDot` 方形焊墊；`tasksBlock` 編號寫 `TP{n}`（等寬 12px、`f-ink2`）。
- `frame`：四角安裝孔（外圈 `s-ink2` 1.4、內 `f-grid2` r=5）；`compose`／`composeFramed` 的 `pad` 對 pcb 用 30。
- 收尾：`style` 加 `@keyframes power { 35% { stroke: var(--ink); } }`；`f.allDone` 且 `doneAge` 在時效內時，分支圖所有走線加 `once('power', 1.6, doneAge)`。

- [ ] **Step 4: 跑測試確認全過**

Run: `claude plugin test . 2>&1 | tail -4`
Expected: 全部 pass。

- [ ] **Step 5: 目視檢查並 commit**

用 `impeccable shot` 拍寬版（1200×900）與窄版（480×900）的淺、深色各一張（做法：照 `scratchpad` 參考腳本，用 `fitDashboard` 輸出 SVG 包成 HTML 再拍），對照草圖「電路板」段落；修掉重疊再 commit。

```bash
git add hooks/svg.ts hooks/register.test.tsx
git commit -m "外觀：電路板（走線、金焊點、LED、底層過孔）"
```

---

### Task 3: 要徑與浮時的純邏輯（`hooks/pert.ts`）

**Files:**
- Create: `hooks/pert.ts`
- Test: `hooks/register.test.tsx`

**Interfaces:**
- Produces:
  ```ts
  export type Critical = {
    crit: Set<string>        // 已確定的要徑代理 id
    tentative: Set<string>   // 還在跑、暫定的要徑代理 id
    slack: Map<string, number> // 非要徑、已回報、且整批已結束的代理：浮時（毫秒）
    latest: string[]         // 主 session 最近一批（≥2 個子代理）要徑上的描述，由外而內；沒有就空陣列
  }
  export function criticalOf(agents: FlowAgent[], now: number): Critical
  ```

規則（簡報 §3.2）：父＝`parentId` 指到存在的代理，否則主 session。同一個父底下，依 `startedAt` 排，區間 `[startedAt, endedAt ?? now]` 有重疊（遞移）就是同一批。每批候選＝`completed` 或 `running`；候選中結束最晚者（`running` 視為 `now`）為要徑，若它在跑則進 `tentative`，否則進 `crit`。只有主 session 與 `crit`／`tentative` 代理底下的批次往下算。批內沒有 `running` 時，其他 `completed` 代理的浮時＝該批最晚結束 − 自己的 `endedAt`。

- [ ] **Step 1: 寫失敗的測試** `要徑：每批最晚交回的那條是要徑，孫代理跟著父代理，其他標浮時；還在跑的那批暫定`

```ts
const list = [
  agent('x', 0, 10_000), agent('y', 500, 4_000), agent('z', 1_000, 6_000, 'failed'),
  agent('w', 2_000, 9_000, 'completed', 'x'),
  agent('p', 20_000), agent('q', 21_000, 25_000),
]
list.forEach(a => (a.description = a.id))
const c = criticalOf(list, 30_000)
expect([...c.crit].sort()).toEqual(['w', 'x'])
expect([...c.tentative]).toEqual(['p'])
expect(c.slack.get('y')).toBe(6_000)
expect(c.slack.has('z')).toBe(false)   // 失敗不算浮時
expect(c.slack.has('q')).toBe(false)   // 同批還有人在跑
expect(c.latest).toEqual(['p'])        // 最近一批是 p、q
expect(criticalOf([], 0)).toEqual({ crit: new Set(), tentative: new Set(), slack: new Map(), latest: [] })
// 孫代理比父代理晚結束：照樣算得出來
expect(() => criticalOf([agent('m', 0, 3_000), agent('g', 1_000, 5_000, 'completed', 'm')], 9_000)).not.toThrow()
```

- [ ] **Step 2: 跑測試確認失敗**（`criticalOf` 不存在）

Run: `claude plugin test . 2>&1 | grep -A4 "要徑："`

- [ ] **Step 3: 實作 `criticalOf`**（純函式，不碰 SVG）

- [ ] **Step 4: 跑測試確認通過**，Run: `claude plugin test . 2>&1 | tail -4`

- [ ] **Step 5: Commit**

```bash
git add hooks/pert.ts hooks/register.test.tsx
git commit -m "要徑圖：算出每批的要徑、暫定要徑與浮時"
```

---

### Task 4: 要徑圖（`pert`）畫布

**Files:**
- Modify: `hooks/svg.ts`：`taskDot`、`lineOf`、`runTail`、`endMark`、`graphBlock`（節點、箭頭、要徑線、右側標籤）、`band`（瓶頸兩行）、`tasksBlock`（圈內國字）、`resultsBlock`（要徑用時上色）、`legend`
- Test: `hooks/register.test.tsx`

**Interfaces:**
- Consumes: `criticalOf(agents, now): Critical`（Task 3）
- Produces: `graphBlock` 在 `pert` 時於函式開頭算一次 `const cr = criticalOf(v.agents, v.now)`，往下傳給標籤與線樣式；`band` 另外自己呼叫一次。

- [ ] **Step 1: 寫失敗的測試** `要徑圖：主幹與要徑用要徑色、事件圈有編號、浮時寫在標籤，暫定要徑是虛線`

用 Task 3 的 `list`（`theme: 'pert'`、`now: 30_000`）出寬版 `fitDashboard(v, 1200, 900, 1)`：

```ts
expect(graph).toMatch(/class="s-mark" stroke-width="3\.4"/)      // 要徑線
expect(graph).toMatch(/stroke-dasharray="6 4"[^>]*class="s-mark"|class="s-mark"[^>]*stroke-dasharray="6 4"/) // 暫定
expect(graph).toMatch(/>1<\/text>/)                                // 事件編號從 1 起
expect(graph).toContain('浮時 6s')
expect(graph).toContain('· 要徑')
expect(source).toContain('拖住這一批的是：p')
// 窄版拿掉瓶頸句
expect(fitDashboard(v, 480, 900, 1).source).not.toContain('拖住這一批')
// 只有主 session、沒有代理：不出現瓶頸句
expect(fitDashboard({ ...v, agents: [] }, 1200, 900, 1).source).not.toContain('拖住這一批')
```

並把「全部完成」測試末尾補：切到 `要徑圖` 後 `source` 含 `總用時`，且要徑線帶 `animation: draw`。

- [ ] **Step 2: 跑測試確認失敗**，Run: `claude plugin test . 2>&1 | grep -A6 "要徑圖："`

- [ ] **Step 3: 實作（數值照簡報 §3.2）**

- `lineOf('pert')`：主幹 `{ cls: 's-mark', w: 3.4 }`；`crit` 代理 `{ cls: 's-mark', w: 3.4 }`；`tentative` 代理 `{ cls: 's-mark', w: 3.4 }` 加 `stroke-dasharray="6 4"`；其他 `{ cls: 's-ink', w: 1.6 }`。`lineOf` 的簽名需要知道代理是否在要徑上：改成 `lineOf(t, paint, st, role?: 'crit' | 'tentative')`，其他外觀忽略 `role`。
- 節點：每個可見列在它的點（任務列在主幹；派出列在 `from` 欄；合併列在 `into` 欄）畫 `<circle r="10.5" class="f-bg s-…"/>` 加編號；要徑上的點用 `s-mark` 2.2，其他 `s-ink` 1.4。編號由最舊的可見列往上 1、2、3…。失敗／停止列不畫節點，只畫 `endMark`（✕ 墨色 2.2、停止 16px 橫槓 `s-ink` 3）。
- 合併最後一段的端點畫指向節點的實心三角（長 10、寬 10，填線色），停在節點圓外 11px。
- 派出列右側文字照簡報 §3.2 五種寫法；`crit`／`tentative` 用 `f-mark` 粗體。
- `band`：寬版（`!narrow` 且 `layout === 'wide'` 由呼叫端傳入，必要時給 `band` 加一個 `wide: boolean` 參數）右側兩行；`latest` 為空時不畫第一行。
- 收尾：`f.allDone` 時現況第二行改「總用時 x · 要徑 n 段」，要徑線加 `once('draw', 1.2, doneAge)`。

- [ ] **Step 4: 跑測試確認全過**，Run: `claude plugin test . 2>&1 | tail -4`

- [ ] **Step 5: 目視檢查並 commit**（同 Task 2 Step 5，對照草圖「PERT 要徑圖」，注意節點在列距 28 以下是否重疊，重疊就把半徑降到 9）

```bash
git add hooks/svg.ts hooks/register.test.tsx
git commit -m "外觀：要徑圖（要徑、暫定要徑、浮時、事件節點）"
```

---

### Task 5: 字元圖的列（`hooks/gitlog.ts`）

**Files:**
- Create: `hooks/gitlog.ts`
- Test: `hooks/register.test.tsx`

**Interfaces:**
- Consumes: `Graph`、`Segment`、`Branch`（`hooks/graph.ts`）
- Produces:
  ```ts
  export type GitCell = { ch: string; lane: number; mark?: 'task' | 'commit' | 'run' | 'fail' | 'stop' }
  export type GitLine = {
    kind: 'now' | 'event' | 'link' | 'fold' | 'origin'
    cells: GitCell[]
    row?: number      // event／fold：對應 g.rows 的索引（fold 是該段的 from）
    seg?: Segment     // fold 才有
  }
  /** 最新的在最上面；cap 以上的車道併進 cap；folded 的段各收成一列 */
  export function gitLines(g: Graph, opts: { cap: number; folded: Segment[] }): GitLine[]
  export const gitText = (l: GitLine) => l.cells.map(c => c.ch).join('').trimEnd()
  ```

排法（車道 k 在第 2k 格，固定欄位；先由舊到新排，最後整個倒過來）：
- 每一行先把「這一行還開著的車道」填 `|`（同 `textGraph` 的 `through`／`older` 判斷）。
- 任務列：第 0 格 `*`（mark `task`）。起點：最底一行第 0 格 `*`（kind `origin`）。現在列（`g.live`）：每條執行中分支在 2L 放 `█`（mark `run`）。
- 派出（`from=F`、`lane=L`）：事件行 2L 放 `*`（mark `commit`）。事件**下方**的連接行：`L−F=1` 時一行，2F+1 放 `/`；否則兩行，緊接事件的那行 2L−1 放 `/`、2F+2..2L−2 中不是開著車道的格放 `_`，下一行 2F+1 放 `/`。
- 合併（完成，`lane=L`、`into=I`）：事件行 2I 放 `*`（mark `commit`）。下方連接行：`L−I=1` 時一行 2I+1 放 `\`；否則兩行，緊接事件那行 2I+1 放 `\`、2I+2..2L−2 中非開著車道的格放 `_`，下一行 2L−1 放 `\`。
- 失敗／停止：事件行 2L 放 `!`／`x`（mark `fail`／`stop`），沒有連接行。
- `/`、`\`、`_` 的 `lane` 記成移動中那條分支的車道（上色用）；車道 `> cap` 一律當 `cap`。
- 收起的段：一行 kind `fold`，第 0 格 `*`。

- [ ] **Step 1: 寫失敗的測試** `字元圖：相鄰車道一列連接、隔車道兩列連接走底線、失敗停止不接回、孫代理合回父分支`

```ts
const lines = (v: View) => gitLines(buildGraph(v), { cap: 9, folded: [] }).map(gitText)
// 相鄰：派出一列 |/，合併一列 |\
expect(lines(view([agent('a', 1_000, 5_000)]))).toEqual(['*', '|\\', '| *', '|/', '*'])
// 隔一條還開著的車道：連接兩列，中間那格保留 |
expect(lines(view([agent('b', 1_000), agent('c', 2_000, 3_000)]))).toEqual(
  ['| █', '* |', '|\\|', '| |\\', '| | *', '| |/', '|/|', '| *', '|/', '*'])
// 隔一條已結束的車道：中間那格是 _
expect(lines(view([agent('b', 1_000, 2_000), agent('c', 1_500, 3_000)]))).toContain('|\\_')
// 失敗、停止不畫連接合回
expect(lines(view([agent('f', 1_000, 2_000, 'failed')]))).toEqual(['| !', '| *', '|/', '*'])
// 孫代理合回父分支（不是主幹）：p 的合併、孫代理 k 合回 p 那一欄
const nest = lines(view([agent('p', 1_000, 9_000), agent('k', 2_000, 5_000, 'completed', 'p')]))
expect(nest.slice(0, 5)).toEqual(['*', '|\\', '| *', '| |\\', '| | *'])
// 孫代理比父代理晚結束：合回往上找到的主幹，不丟例外
const late = lines(view([agent('p', 1_000, 3_000), agent('k', 2_000, 5_000, 'completed', 'p')]))
expect(late[0]).toBe('*')
// 併欄：車道 > cap 併進 cap
const many = view(['a', 'b', 'c', 'd'].map((id, i) => agent(id, 1_000 + i)))
expect(Math.max(...gitLines(buildGraph(many), { cap: 2, folded: [] }).flatMap(l => l.cells.map((c, i) => (c.ch === ' ' ? 0 : i))))).toBeLessThanOrEqual(4)
```

（第 2、3、5 個斷言的完整字串，實作前先手推一次；若 `buildGraph` 的列序讓手推結果和上面不同，以 `buildGraph` 的列序為準修正**測試**，並在 commit 訊息註明。）

- [ ] **Step 2: 跑測試確認失敗**（`gitLines` 不存在）

- [ ] **Step 3: 實作 `gitLines`、`gitText`**

- [ ] **Step 4: 跑測試確認通過**，Run: `claude plugin test . 2>&1 | tail -4`

- [ ] **Step 5: Commit**

```bash
git add hooks/gitlog.ts hooks/register.test.tsx
git commit -m "字元圖：把分支圖排成 git log --graph 的字元列"
```

---

### Task 6: 字元圖（`gitlog`）畫布

**Files:**
- Modify: `hooks/svg.ts`：新增 `gitBlock`；`compose`／`composeFramed` 在 `gitlog` 時呼叫 `gitBlock` 取代 `graphBlock`；`taskDot`／`tasksBlock`（`[x]`／`[>]`／`[ ]`）、`resultsBlock`（`ok`／`ERR`／`^C`）、`band`（`~/專案名 $ ` 前綴、收尾提示符行）、`legend`（一行註解）、`frame`（報表紙）
- Test: `hooks/register.test.tsx`

**Interfaces:**
- Consumes: `gitLines`、`GitLine`、`gitText`（Task 5）
- Produces: `function gitBlock(g: Graph, f: Flow, v: View, w: number, o: GraphOpts): Part`（回傳格式同 `graphBlock`：`<g data-part="graph">…</g><g data-part="graph-end"/>`、`stops` 只含 event／fold／now／origin 行的頂端）。

版面數值：行距 20；分支字元 15px、標籤 14px、等寬字寬估 `0.602 × 字級`（中文 1 × 字級）；欄距 2 格＝18.1px；`cap` 沿用 `graphBlock` 的「間距放不下就併欄」算法，但每條車道寬固定 18.1px；標籤起點＝`TX + (2*cap + 2) * 9.03 + 16`；右側用時靠 `w` 右對齊。每個字元一個 `<text>`，`f-l{n}`（`laneCls`）上色，主幹與 `task` 用 `f-ink`；`█` 畫成 `<rect>`（寬 9、高 17，`f-l{n}`），加 `class="run-tail"` 與既有 `working('breathe', now)` 的相位（不另寫閃爍）；失敗淺色 `f-fail`，深色反白（`<rect class="f-ink">` 墊在標籤下、標籤 `f-bg`）：`gitlog` 的失敗標籤一律墊一塊 `<rect class="f-failbg">`、字用 `f-failtx`（色票鍵在 Task 1 已加：淺色時底與紙同色、字是紅色色帶；深色時底是琥珀、字是底色，成為反白）。

- [ ] **Step 1: 寫失敗的測試** `字元圖：分支是一格一格的字元、每條車道一色、失敗反白或紅字、空狀態仍有起點`

```ts
const v = { ...view([agent('b', 1_000), agent('c', 2_000, 3_000), agent('d', 2_500, 4_000, 'failed')]), theme: 'gitlog' as const }
const s = fitDashboard(v, 1200, 900, 1).source
const graph = s.slice(s.indexOf('data-part="graph"'), s.indexOf('data-part="graph-end"'))
expect(graph).toMatch(/class="f-l1"[^>]*>\|<\/text>/)
expect(graph).toMatch(/>\\<\/text>/)
expect(graph).toContain('class="run-tail"')
expect(graph).toContain('f-failbg')
expect(s).toContain(`font-family="Menlo`)
expect(s).toContain('# 分支')
const withTask = { ...v, tasks: [{ id: '1', subject: '讀', status: 'in_progress', source: 'plan', startedAt: 0 } as Task] }
expect(fitDashboard(withTask, 1200, 900, 1).source).toContain('[&gt;]')
const empty = fitDashboard({ ...view([]), theme: 'gitlog' }, 1200, 900, 1).source
expect(empty).toMatch(/>\*<\/text>/)
```

把既有 `THEME_LIST`（register.test.tsx:394）與「三套外觀都替分支上色」「終端機跟著外觀上色」測試的外觀清單擴成六套；「全部完成」測試末尾補：切到 `字元圖` 後 `source` 含 `$ ` 提示符行，且沒有 `infinite`。

- [ ] **Step 2: 跑測試確認失敗**

- [ ] **Step 3: 實作 `gitBlock` 與其他字元圖分支**（數值照上方與簡報 §3.1）

- [ ] **Step 4: 跑測試確認全過**，Run: `claude plugin test . 2>&1 | tail -4 && claude plugin validate . 2>&1 | tail -2`

- [ ] **Step 5: 目視檢查並 commit**（同 Task 2 Step 5，對照草圖；特別看窄版併欄、矮面板切窗不會切出半個連接列）

```bash
git add hooks/svg.ts hooks/register.test.tsx
git commit -m "外觀：字元圖（git log --graph 字元、每條車道一色、報表紙）"
```

---

### Task 7: 文件與最後審查

**Files:**
- Modify: `PRODUCT.md`（「指令」那條的外觀清單）、`demo/showcase.md`（外觀切換那段補三套）
- Modify: `DESIGN.md`、`.impeccable/design.json`（由 `impeccable:impeccable-documenter` 依成品重寫，多外觀擴成六套）
- Modify: `.impeccable/surfaces/hooks-svg-ts.md`（OWN-WORLD 補三套一句話）

- [ ] **Step 1:** 更新 `PRODUCT.md`、`demo/showcase.md`、surface brief 的外觀清單（只改清單與一句說明）。
- [ ] **Step 2:** 派 `impeccable:impeccable-documenter`（model opus）依成品重寫 DESIGN.md 與 sidecar，提示它讀 `.impeccable/shape/2026-12-02__agent-flow-three-more-themes.md`。
- [ ] **Step 3:** 派 `impeccable:impeccable-finish-reviewer`（model opus）審整條分支：對照簡報、草圖與 DESIGN.md，回傳要修的清單；修完再跑一次測試。
- [ ] **Step 4:** 跑 code review（`/code-review high` 或 `superpowers:requesting-code-review`），處理確認的問題。
- [ ] **Step 5:** `claude plugin test .` 全過、`claude plugin validate .` 通過後 commit：

```bash
git add PRODUCT.md demo/showcase.md DESIGN.md .impeccable/design.json .impeccable/surfaces/hooks-svg-ts.md hooks
git commit -m "文件：外觀擴成六套；依審查修正"
```
