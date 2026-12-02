---
version: 1
slug: "hooks-svg-ts"
primary_target: "hooks/svg.ts"
related_targets: ["hooks/register.tsx"]
---

# Agent Flow 面板畫布（hooks/svg.ts）

範圍：常駐在 Claude Code 對話旁的單張 SVG 面板。模式：Operate，首要成功標準是展示說明（同事、主管看投影就懂）。
來源簡報：`.impeccable/shape/2026-11-30__agent-flow-branch-graph.md`（已核准；所有結構與外觀決定以它為準）。

## Direction contract

THESIS：代理協作就是 git 分支。主 session 是最左邊的主幹，派出代理就從派它的人分出一條 45° 斜線車道，回報就斜回去合併；同時在跑的代理是並排開著的車道。拒絕把代理排成任務底下依序的點（舊的車站圖），也拒絕卡片牆與 KPI 卡。

OWN-WORLD：三套外觀共用同一張直式分支圖，只換色票、記號與招牌。公文會簽（預設）：米白紙、紅框雙線、黑墨線，合併處蓋微傾的朱紅「回報」方印，失敗蓋黑框「退件」、停止蓋灰框「撤回」，標題用明體。藍晒圖：普魯士藍底白線與淡格線（淺色為白紙藍線），每條分支旁一條斜短線端點的工期尺寸線，右下角製圖標題欄。標準 Git 分支圖：每條車道一色（不用紅與琥珀系）、實心合併點、空心執行中尾端。

STORY：旁觀者看一眼就說得出主 session 派了誰、哪幾條同時開著、誰合回來了、誰斷在那裡沒合回、誰又派了孫代理、現在做到第幾個任務。作者靠它在會議上邊跑邊講。

FIRST VIEWPORT：最上方一條現況（現在的任務、同時幾個代理在跑）；其下主幹貼左、分支只往右長、最新在最下面，任務點在主幹上以虛線引到右側標籤欄，用時對齊同一條右邊線。寬版三欄（任務｜分支圖｜結果），中版分支圖＋結果、任務清單併在現況下，窄版單欄。圖例在底部，依外觀列出自己的記號。

FORM：git 分支圖 × 機關公文會簽單（IMPECCABLE'S PICK，決定頁第 1 名；另外保留第 2 名藍晒圖、第 3 名標準 Git 分支圖），seed:198b45c07ea7449d。使用者保留三套外觀，預設公文會簽，以 `/agent-flow-theme` 切換。

FINISH：unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## 尚待實測

- 公文會簽深色色值、'Songti TC' 在面板裡是否可用（不能用就退回 PingFang TC）。
- 「另外 n 條」合併車道的門檻，依各版面實測。
