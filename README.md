# Agent Flow

Claude Code 的 mod：在對話旁開一個面板，即時畫出主 session 的任務、派出的代理（子代理、孫代理）和它們的回報。畫面怎麼讀、有哪些指令，見 [demo/intro.md](demo/intro.md)。

目前版本：**0.2.0**（六套外觀：公文、藍晒圖、標準、字元圖、要徑圖、電路板）。

## 安裝

把收到的 `agent-flow.zip` 解壓到固定的位置（之後不要搬動，Claude Code 從這個資料夾讀外掛），例如 `~/claude-mods/agent-flow`，再執行：

```sh
claude plugin marketplace add ~/claude-mods/agent-flow
claude plugin install agent-flow@agent-flow
```

重開 Claude Code 後生效，輸入 `/agent-flow` 打開面板。

## 更新

收到新版時，把新的 zip 解壓、覆蓋原本的資料夾，再執行：

```sh
claude plugin marketplace update agent-flow
claude plugin update agent-flow@agent-flow
```

重開 Claude Code 後生效。Claude Code 依 `.claude-plugin/plugin.json` 的版本號判斷有沒有新版，所以每次發新版都要升版本號。

## 終端機需求

在 Claude 桌面 app 裡，面板固定開在對話旁邊。在終端機裡，面板要同時符合兩個條件，才會停靠在對話旁邊：

1. **Claude Code 使用全螢幕版面**（fullscreen layout）
2. **終端機寬度 ≥ 110 欄**

| 終端機狀況 | 面板的位置 |
|---|---|
| 全螢幕版面，寬度 ≥ 110 欄 | 停靠在對話旁邊（設計上的樣子） |
| 全螢幕版面，寬度 < 110 欄 | 夾在歷史訊息和輸入框之間，預設高度只有三分之一，畫面會很矮 |
| 一般畫面（沒開全螢幕版面） | 不論多寬，都夾在歷史訊息和輸入框之間 |

另外，session 一開始時面板是 agent-flow 自動打開的，這時終端機要 **≥ 144 欄**才會放上去；不到 144 欄時面板不會出現，輸入一次 `/agent-flow` 之後，門檻就降到 110 欄。

### 全螢幕版面不一定預設開著

有些環境裡 Claude Code 預設不是全螢幕版面：終端機 261 欄、沒在 tmux 裡，面板還是夾在訊息和輸入框之間，加上 `CLAUDE_CODE_NO_FLICKER=1` 才停靠到旁邊。在 tmux 裡跑，或設了 `CLAUDE_CODE_NO_FLICKER=0`，也會是一般畫面。

把終端機視窗切成 macOS 的全螢幕（綠色按鈕、隱藏標題列）只會讓視窗變大，不是 Claude Code 的全螢幕版面，不會改變面板的位置。

### 建議設定

把下面這行加進 `~/.zshrc`，重開終端機後再啟動 `claude`：

```sh
export CLAUDE_CODE_NO_FLICKER=1
```

只想先試一次，可以直接用 `CLAUDE_CODE_NO_FLICKER=1 claude` 啟動。全螢幕版面在 session 開始時就決定，啟動後改環境變數不會生效。

終端機寬度至少 110 欄，建議 **144 欄以上**，讓 session 一開始就能自動打開面板。

### macOS 終端機預設只有 80 欄

macOS 內建的終端機（Terminal.app）新視窗預設是 80 欄 × 24 列，比 110 欄窄。改法擇一：

| 做法 | 步驟 |
|---|---|
| 改預設大小（建議） | 終端機 → 設定 → 描述檔 → 選目前用的描述檔 → 「視窗」分頁 → 視窗大小的「欄」改成 160 以上、「列」改成 45 以上，之後開的新視窗都會套用 |
| 只改這一次 | 把視窗拉寬，再輸入 `/agent-flow` |

iTerm2 的預設寬度也差不多是 80 欄，在 Profiles → Window 調整。

### 確認

```sh
tput cols                                          # 終端機寬度，應該 ≥ 110（建議 ≥ 144）
echo "TMUX=$TMUX NO_FLICKER=$CLAUDE_CODE_NO_FLICKER"  # TMUX 應該是空的，NO_FLICKER 應該是 1
```
