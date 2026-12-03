# Agent Flow 介紹報告：投影用 HTML 簡報頁

執行方式：新 session，主 session 自己做，Opus high effort。impeccable 流程要求的子代理（finish reviewer、documenter）照流程派，派的時候明確指定模型與 effort。最後由 finish reviewer 做一次整體審查。

## 目標

以 `demo/intro.md` 為底，做一份會議上投影講解用的 HTML 簡報頁，檔案放在 repo，並發布成 Claude Artifact（預設私人）。

## 已確認的決定（不要再重新討論）

| 項目 | 決定 | 理由 |
|---|---|---|
| 形式 | 自製 HTML 簡報頁，走 impeccable 流程；不用 claude.ai 的 Slides 類型 | 使用者要沿用面板自己的視覺，Slides 類型的版型由類型決定 |
| 用途 | 會議上投影講解，一頁一個重點、字要夠大，講者翻頁 | 使用者選的使用情境 |
| 觀眾 | 工程師團隊與主管，看得懂 git、subagent 這類技術詞 | 已寫進 PRODUCT.md 的 Users |
| 交付 | repo 裡的檔案（建議 `demo/intro.html`，圖片引用 `demo/screenshots/`），再發布成 Claude Artifact | 使用者選「發布成 Claude Artifact」；檔案跟著 git 走 |
| 內容 | 以 `demo/intro.md` 為準：章節順序、事實、截圖都不改，不加成效、數據或願景 | intro.md 是使用者逐句確認過的講稿 |
| 視覺世界 | 沿用面板既有的世界（DESIGN.md：公文會簽為預設、六套外觀），這是「既有世界裡的新頁面」，不是新世界 | DESIGN.md 已經有完整的視覺系統 |

## intro.md 的用語規則（做頁面時沿用）

- 整個面板叫「畫面」，不叫「圖」；「分支圖」是區塊名稱，可以用。
- 只介紹功能：不說 Agent Flow「解決了什麼問題」，不談願景或限制。
- git 比喻只用在貼切的地方。描述畫面時用「主幹」「合併」，打比喻時用「main」「merge」；第三章用「git 的分支流程」，不寫成 git flow 或 Gitflow。
- 第一次提到代理時寫「子代理（subagent）」。
- 截圖都是用面板自己的繪圖函式、以模擬資料畫的。講者備註裡的這段說明要保留，不能稱為「實際演示畫面」。
- 一律繁體中文、台灣用語。

## 目前狀態

- 分支 `claude/mods-intro-structure-ab7795` 已經合併 `claude/impeccable-panel-ideas-3322d6`（merge commit `d58ad38`），程式、PRODUCT.md、DESIGN.md 都是六套外觀的版本。
- impeccable：`context` 跑過；`init` 完成，PRODUCT.md 補上了觀眾（工程師）與介紹文件的來源說明。
- Artifact：quickstart（slides）跑過，使用者選擇不用 Slides 類型，改成一般 HTML Artifact。寫頁面前照 Artifact 工具的規定載入 artifact-design skill；截圖用 `files` 一起發布。
- 截圖來源：
  - `themes-compare.png`、`legends-compare.png`：用 `ed5a97b` 的繪圖程式畫的六套外觀。
  - 其他截圖（`theme-official.png`、`blocks.png`、`layouts-compare.png`、`how-to-read.png`、`running.png`）：用合併前三套外觀時期的程式畫的，加上黃色標註。
  - 合併後多了 `689a5c9`（修正審查留下的六個小問題），畫面可能有細微差異。要不要重畫由你判斷；重畫的話一樣用模擬資料，並看過結果。

## impeccable 接下來的步驟

1. `new-work.md` 第 2 步：上面已經回答了大部分問題，只需要簡短確認（例如頁數、翻頁方式、現場演示是否仍照 `demo/showcase.md` 另外跑）。
2. 第 3 步「在既有世界裡做一整個新頁面」：跑 `concept-seed --scope surface`，模式自己判斷（投影講解偏 Read），在決定頁上給使用者選結構。
3. 把方向寫成 surface brief 的 Direction contract（目標是 HTML 檔），再開始做。
4. 照第 7 步檢查：`first-viewport` 截圖、`detect`、派 finish reviewer，依結果修正。這是既有世界的延伸，不用改寫 DESIGN.md。
5. 發布成 Artifact，把連結給使用者。

## 收尾

- commit 前先問使用者；commit 訊息用繁體中文，結尾加 `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`。
- 列選項或決定時用表格，每列附理由，標出建議的那一個；主動提出意見。
