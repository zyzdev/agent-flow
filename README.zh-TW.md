# Agent Flow

[English](README.md) · **繁體中文** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt-BR.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

**把 Claude Code 的多代理協作，即時畫成一張 git 分支圖。**

![執行中的 Agent Flow 面板：左邊任務清單，中間 4 個代理同時在跑的分支圖，右邊回報摘要](demo/screenshots/zh-TW/running.png)

① 現在正在做的任務與進度　② 同時在跑的代理數　③ 虛線圈＝這個代理還在執行　④ 主 session 自己正在做的事

主 session 是主幹，派出代理就開一條分支，代理回報就合併回來。平行派工、子代理再派孫代理、中途停止，全部畫在對話旁邊的同一個面板上。

- **看得懂誰在做什麼**：任務、分支圖、回報三塊並排，最新的永遠在最上面。
- **事件即時動畫**：派出時畫出分支，回報時蓋章合併，停止或失敗的分支不合回。
- **六套外觀**：公文（預設）、藍晒圖、標準、字元圖、要徑圖、電路板，用 `/agent-flow-theme` 切換。

![同一次工作（5 個任務、派出 6 個代理）換成六套外觀的對照](demo/screenshots/zh-TW/themes-compare.png)

## 展示與介紹

第一次看，請先點 [demo/intro.zh-TW.md](demo/intro.zh-TW.md)。

| 文件 | 內容 | 怎麼看 |
|---|---|---|
| [demo/intro.zh-TW.md](demo/intro.zh-TW.md) | 完整介紹：五個區塊、分支圖讀法、六套外觀與圖例、演示流程 | 在 GitHub 上直接點開，圖文都看得到 |
| [demo/intro.zh-TW.html](demo/intro.zh-TW.html) | 同一份介紹的網頁版，有側邊目錄，適合投影或分享會 | GitHub 只顯示原始碼。請 clone repo（或下載整個 `demo/` 資料夾）後，用瀏覽器打開 `demo/intro.zh-TW.html` |
| [demo/showcase.zh-TW.md](demo/showcase.zh-TW.md) | 現場展示劇本：貼一段提示詞，讓面板依序演出派工、平行、孫代理、停止 | 在 GitHub 上直接點開 |

## 安裝

```sh
claude plugin marketplace add zyzdev/agent-flow
claude plugin install agent-flow@agent-flow
```

重開 Claude Code 後生效，輸入 `/agent-flow` 打開面板。

### 桌面 app 安裝

點輸入框旁的 + → Plugins → Add marketplace，貼上 `zyzdev/agent-flow`，然後從清單裡加入 agent-flow。

### 終端機需求

在終端機裡，要符合下面三點，面板才會放在對話旁邊；不符合時面板會夾在歷史訊息和輸入框之間，畫面很矮：

- Claude Code 用全螢幕版面：建議在 `~/.zshrc` 加上 `export CLAUDE_CODE_NO_FLICKER=1`，而且不要在 tmux 裡跑
- 終端機寬度至少 110 欄，建議 144 欄以上
- macOS 內建終端機預設只有 80 欄，要先調寬

細節與確認方式見 [docs/terminal.zh-TW.md](docs/terminal.zh-TW.md)。

### 面板語言

面板跟著 Claude Code 的 `language` 設定換語言；沒設定時跟系統語言（僅 macOS），兩者都讀不到就是英文。要自己指定，用 `/agent-flow-lang` 加語言代碼（`zh-TW`、`en`、`es`、`fr`、`de`、`pt-BR`、`ja`、`ko`），例如 `/agent-flow-lang zh-TW`；`/agent-flow-lang auto` 改回自動。

## 更新

目前版本：**0.3.0**

```sh
claude plugin marketplace update agent-flow
claude plugin update agent-flow@agent-flow
```

重開 Claude Code 後生效。Claude Code 依 `.claude-plugin/plugin.json` 的版本號判斷有沒有新版，所以每次發新版都要升版本號。
