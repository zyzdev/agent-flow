# Agent Flow: multi-agent work, drawn live

![The Agent Flow panel (default Official theme, at the end of a demo run)](screenshots/theme-official.png)

---

## 1. What is Agent Flow?

- A Claude Code mod: a panel that opens beside the conversation
- Shows, live, how the main session dispatches work to subagents, how the agents run, and what they report
- An animated view of which agents were dispatched, which are still running, and what each one reported

> The panel's labels are in Traditional Chinese, so the screenshots below show Chinese text. Where this guide quotes on-screen text, it gives the Chinese followed by a translation.

---

## 2. The five areas and the layout

### The five areas

![The five areas of the panel (Official theme, wide layout)](screenshots/blocks.png)

Think of the whole panel as git branches: the main session is main, each dispatched agent opens a branch, and an agent's report merges it back.

The default Official theme titles its areas in the language of official paperwork, so the table has an extra column matching the names in the screenshot.

| No. | Area | Name in the Official theme | What it shows |
|---|---|---|---|
| ① | Status bar | — | Like `git status`: which task is in progress and how many agents are running; when everything is done, it shows 全部完成 (All done) and totals (tasks, agents, time) |
| ② | Tasks | 辦理事項 (Action items) | The steps the main session split the work into; each time a step starts, a new node appears on the trunk |
| ③ | Branch graph | 會簽流程 (Routing) | Like `git log --graph`: opening a branch (dispatch), several at once (parallel), a branch off a branch (a grandchild agent, i.e. a nested subagent), merging (report), ending without a merge (stopped or failed); see chapter 3 for how to read it |
| ④ | Results | 會簽意見 (Routing comments) | A summary of each agent's report, like a merge commit message; newest first |
| ⑤ | Legend | — | What each line and mark means, plus the agent types (`subagent_type`), e.g. 探索 = Explore |

### The layout adapts to the panel width

![The three layouts (left to right: wide, medium, narrow)](screenshots/layouts-compare.png)

| Panel width | Arrangement | Good for |
|---|---|---|
| Wide (about 1000px and up) | Tasks \| Branch graph \| Results, three columns | Projecting, full-screen demos |
| Medium (about 620–1000px) | Tasks on top; branch graph \| results below | A somewhat wider panel |
| Narrow (below about 620px) | Branch graph on top, tasks below; report summaries written next to each branch | Everyday use as a narrow sidebar beside the conversation |
| Collapsed into a mini window | A single summary line | When you don't want to be distracted |

- **Font size moves the breakpoints**: the widths above are the breakpoints at the default font size. A larger font size raises them; at Extra large, for example, the panel needs about 1400px to show three columns.
- **No scrolling when space runs out**: and no shrinking text either; each area shows only its most recent part.
- **When the panel is too short, the legend goes first**: freeing space for the other areas.

---

## 3. How to read the branch graph

The branch graph is the `git log --graph` from chapter 2: the straight line on the far left is the trunk (main, i.e. the main session), and the lines that branch off to the right are the agents' branches. The whole process looks like a git branching workflow: branch a feature off main, do the work, then merge it back.

### Reading it

![How to read the branch graph (Official theme; numbers match the table below)](screenshots/how-to-read.png)

| No. | What you see | What it means |
|---|---|---|
| ① | The dot at the bottom and the trunk growing upward | The main session, i.e. main; every branch starts here |
| ② | A branch splitting off the trunk | A subagent is dispatched (盤點專案結構, "Survey project structure"), like opening a feature branch off main |
| ③ | The branch merging back into the trunk with a red 回報 (Reported) seal | The agent hands its result back to the main session, like merging a finished feature branch into main |
| ④ | Several branches open side by side, growing upward together | 3 agents running at the same time (in parallel), like several feature branches in development at once |
| ⑤ | A branch splitting off another branch | The subagent 協調測試盤點 ("Coordinate test inventory") dispatched a grandchild agent of its own, like opening a branch off a feature branch |
| ⑥ | The grandchild merging back into its parent branch | The grandchild hands its result to its parent agent, i.e. merges back into the branch it came from, not into main |
| ⑦ | A branch cut off midway with a 撤回 (Withdrawn) stamp | The agent was stopped midway and handed nothing back, like an abandoned branch that was never merged |

Two more things to know:

- **Read from bottom to top**: the bottom is the start; the higher up, the newer; the top is the most recent.
- **Nodes on the trunk are tasks**: each time a task starts, a node appears on the trunk (a square box in the Official theme), labeled with the task name and its duration.

If a mark is unclear, check the **legend** at the bottom of the panel.

### While work is in progress

The screenshots above show the finished state. While work is still running, a few more things appear:

![The panel in progress (3 agents and 1 grandchild agent running at once; numbers match the table below)](screenshots/running.png)

| No. | What you see | What it means |
|---|---|---|
| ① | The status bar reads 現在：平行分析三個模組 ("Now: analyze three modules in parallel") | The task in progress; the next line shows progress (which task, how many agents running) |
| ② | The top row of the branch graph reads 現在 · 4 個代理同時在跑 ("Now · 4 agents running at once") | Every branch that is still running extends up to this row, so you can see at a glance how many are running at once |
| ③ | A dashed circle at the end of a branch | This agent is still running; the end of its branch keeps playing the "working" animation |
| ④ | Next to the start of the trunk: 主 session · 正在派出代理 ("main session · dispatching agents") | What the main session itself is doing; meanwhile, a dot of light flows up the trunk |

---

## 4. Themes and legends

`/agent-flow-theme` switches between six themes. The content is the same; only the drawing style changes.

![The six themes compared (top row, left to right: Official, Blueprint, Standard; bottom row: Git log, Critical path, Circuit board)](screenshots/themes-compare.png)

| Theme | Style | Area names | Highlights | When everything is done |
|---|---|---|---|---|
| Official (`official`, default) | Official paperwork with sign-offs: boxes and seals | 辦理事項／會簽流程／會簽意見 (Action items / Routing / Routing comments) | When an agent reports, a red 回報 (Reported) seal is stamped where it merges | A large 結案 (Case closed) seal is stamped in the top-right corner |
| Blueprint (`blueprint`) | Engineering drawing: thin frames and a grid | 任務／分支圖／結果 (Tasks / Branch graph / Results) | A duration dimension line beside each branch; a title block at the bottom of the Results column | The whole panel flashes into negative once |
| Standard (`standard`) | A plain git branch graph | 任務／分支／結果 (Tasks / Branches / Results) | Dots: task points and merge points are filled circles, stops are amber squares; no extra decoration | The 全部完成 (All done) title grows in |
| Git log (`gitlog`) | `git log --graph --color` characters printed on continuous-form paper | # 任務／# 分支／# 回報 (# Tasks / # Branches / # Reports) | Branches are drawn with characters such as `*`, `/`, `\`, `_`, one color per lane; the Reports column marks `ok` / `ERR` / `^C` | One more prompt line is printed, followed by a non-blinking cursor |
| Critical path (`pert`) | A project-management arrow diagram (PERT) | 任務／網路圖／回報 (Tasks / Network diagram / Reports) | Marks the chain of agents that decides when the batch ends, i.e. the critical path; the other agents show their float, i.e. how much later they could finish | The critical path is retraced once |
| Circuit board (`pcb`) | Circuit board traces and solder joints | 任務／線路／回報 (Tasks / Traces / Reports) | Branches are 45° traces, reports are gold solder joints, running agents light an LED; agents are numbered A1, A2… in dispatch order | All traces "power up" together once |

### Legends compared

![The six legends compared (top to bottom: Official, Blueprint, Standard, Git log, Critical path, Circuit board)](screenshots/legends-compare.png)

The two tables below describe the dark mode shown in the screenshots. In light mode, the Official trunk and seal frames turn ink-colored, and Git log switches to green-bar paper.

| Meaning | Official | Blueprint | Standard |
|---|---|---|---|
| Main session | Thick off-white line (trunk) | Thick white line (trunk) | Blue line (trunk) |
| Dispatched agent | A branch, one color each | A branch, one color each | A branch, one color each |
| Running | Dashed circle at the end of the branch | Thick line ending in a circle with a cross | Hollow circle at the end |
| Reported | Red 回報 (Reported) seal | The line turns thin and faint, ending in a small filled circle | Filled merge point |
| Failed | 退件 (Rejected) stamp | Red line with ✗ | White ✗ on red |
| Stopped | Gray-framed 撤回 (Withdrawn) stamp | Amber line with a crossbar | Amber square |
| Task | Square box (thick frame while in progress, filled when done) | Circle (filled dot inside when done) | Filled dot |
| Unique to this theme | — | Duration dimension lines | — |

The three newer themes differ more: Git log draws no lines at all, only monospaced characters; in Critical path and Circuit board, branches are not color-coded, and parallel agents are told apart by position.

| Meaning | Git log | Critical path | Circuit board |
|---|---|---|---|
| Main session | `\|` characters (trunk) | Thick critical-path-colored line (the trunk is always on the critical path) | The thickest trace, starting from a "U1" box |
| Dispatched agent | Branches off with `/`, one color per lane | Thin ink line; on the critical path it becomes a thick critical-path-colored line | A trace, all in one color |
| Running | `█` cursor | Filled dot at the end; on the critical path it is drawn dashed (tentative critical path) | An LED lights at the end |
| Reported | `*` merge | Arrow pointing into an event circle, labeled 交回 (Handed back) | Gold solder joint |
| Failed | `!` on a colored block | ✕, labeled 中斷 (Interrupted) | Red ✕, labeled 斷路 (Open circuit) |
| Stopped | `x`, with `^C` before the label | Flat-ended bar, labeled 停止 (Stopped) | Hollow pad, labeled 空焊 (Cold joint) |
| Task | `*` on the trunk; the list uses `[x]` / `[>]` / `[ ]` | Event circles; the list shows Chinese numerals in circles | Square pads, numbered TP1, TP2… |
| Unique to this theme | Tractor-feed holes and tear lines of the paper | Float: how much later an agent could finish without delaying the batch | Bottom-layer traces: where a trace crosses another branch it becomes dashed, with a via at each end |

---

## 5. Demo

Run the [showcase.md](showcase.md) script live; it takes about 3–5 minutes. The work is a read-only health check of this project.

| Step | What appears on the panel | What to point out to the audience |
|---|---|---|
| 0 Build the list | 5 steps appear in the Tasks area; step 1 lights up | The main session first splits the work into 5 steps |
| 1 Single dispatch | A branch splits off the trunk and merges back when it reports | Dispatch = open a branch, report = merge |
| 2 Parallel dispatch | 3 branches open side by side; the top row says they are running at once | These 3 run at the same time, no waiting for one another |
| 2c Grandchild agent | Another branch splits off the "Coordinate test inventory" branch and merges back into it, not into the trunk | The result goes to the parent agent |
| 3 Stop midway | The branch is cut off midway, with no merge line | No result handed back, so no merge is drawn |
| 4 Main session wraps up | No new branches; only the trunk is active | The main session integrates the results itself |
| 5 Finish | The status bar shows 全部完成 (All done); the Official theme stamps 結案 (Case closed) | From dispatch to report, everything stays on one screen |

> The "failed" state can't be reproduced reliably with a script. If someone asks, point to the failure mark in the legend.

After the demo, you can switch through the six themes, increase the font size, and finally collapse the panel into a mini window to show the single summary line.

---

## Appendix

### Commands

| Command | What it does |
|---|---|
| `/agent-flow` | Opens the panel; if it is paused, also resumes it |
| `/agent-flow off` | Pauses: hides the panel and stops recording; new sessions stay paused too |
| `/agent-flow-theme [official\|blueprint\|standard\|gitlog\|pert\|pcb]` | Switches the theme; with no argument, cycles to the next one |
| `/agent-flow-zoom [s\|m\|l\|xl\|+\|-]` | Changes the font size (`l` or `xl` are common when projecting) |
| `/agent-flow-reset` | Clears the recorded tasks and agents |

### Speaker notes

- All screenshots in this guide were drawn by the panel's own rendering functions from simulated demo data (dark mode); the yellow boxes and numbers were added afterwards. The report summaries and progress text are simulated, not real agent reports.
- Don't present them as "real demo screens"; if needed, replace them with screenshots from your own live run.
- If asked where the data comes from: straight from Claude Code's own events (agent dispatches and reports, task tools such as TaskCreate / TodoWrite); it does not parse terminal output.
