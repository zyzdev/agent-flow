# Agent Flow live demo script

One run takes about 3–5 minutes. The panel plays out, in order: the task list, a single dispatch, parallel dispatch, a grandchild agent (a branch off a branch), merging reports, stopping midway, main-session status, switching themes and font size, and collapsing into a single summary line.

The work is "a read-only health check of the agent-flow project": the agents only read files and change nothing, so you can safely run the demo at any time.

> The panel's labels are in Traditional Chinese. The task and agent names come from the prompt below, so they appear in English.

---

## 1. Before you start (done by the presenter, about 30 seconds)

1. Open a new Claude Code session in the agent-flow project folder (the Code tab of the desktop app looks best; a terminal also works and draws a text version).
2. Enter, in order:

```text
/agent-flow-reset
```

```text
/agent-flow
```

```text
/agent-flow-zoom l
```

3. Widen the panel until you see three columns (Tasks / Branch graph / Results); at the Large font size the panel needs about 1200px to switch to three columns. While the panel is empty it shows the start of the trunk and one line of explanation, which you can point out first: "The main session is the trunk; each dispatched agent splits off a branch."

> To make cause and effect easy to follow, lock the theme to the default Official before you start: `/agent-flow-theme official`.

---

## 2. Paste this prompt (copy all of it)

```text
This is a live demo of the Agent Flow panel. Follow the steps below exactly. Each step exists to make the panel draw one particular effect, so don't merge steps, don't skip any, and don't modify any files (read only).

[Task list tool] Use mcp__ccd_turn__update_plan if available; otherwise TaskCreate / TaskUpdate; otherwise TodoWrite.
[Agent model] Unless stated otherwise, every agent you dispatch uses haiku, so the reports come back quickly.

Step 0: Create a 5-step task list, with step 1 in progress and the rest pending:
  1. Survey project structure
  2. Analyze three modules in parallel
  3. Time-boxed deep scan of design docs
  4. Compile health-check report
  5. Wrap up

Step 1 (single dispatch → merge): Dispatch 1 Explore agent with the description "Survey project structure". Ask it to list agent-flow's files with a one-line purpose for each, in a report of no more than 5 lines. Once it reports, mark step 1 completed and step 2 in progress.

Step 2 (parallel dispatch + grandchild agent): In "one single message", dispatch the 3 agents below at once so they run at the same time:
  a. An Explore agent, description "Analyze graph.ts": read hooks/graph.ts and explain in 3 lines how it lays out agents as git branches.
  b. An Explore agent, description "Analyze svg.ts": read hooks/svg.ts and explain in 3 lines which animations exist and which event each one corresponds to.
  c. A general-purpose agent (model: sonnet), description "Coordinate test inventory": it must not read files itself; instead it dispatches 1 Explore grandchild agent (description "List test names", model haiku) to read hooks/register.test.tsx and list the names of all tests. After the grandchild reports, it condenses the result into 3 lines and reports to you.
Once all 3 have reported, mark step 2 completed and step 3 in progress.

Step 3 (stop midway): Dispatch 1 Explore agent with the description "Deep scan DESIGN.md". Ask it to check, rule by rule, whether every rule in DESIGN.md is implemented in hooks/svg.ts (this is deliberately slow). After dispatching it, read the first 20 lines of PRODUCT.md yourself, then immediately stop this agent with TaskStop (if TaskStop is a deferred tool, load it with ToolSearch first). Don't wait for it to report. After stopping it, mark step 3 completed and step 4 in progress.

Step 4 (done by the main session itself): Dispatch no agents. Based on the earlier reports, write a health-check summary of no more than 8 lines in the conversation yourself. Include only what the reports actually said; for the agent that was stopped, write exactly "Stopped, not finished". When done, mark step 4 completed and step 5 in progress.

Step 5: Mark step 5 completed, and finish with a single sentence: "Demo complete".
```

---

## 3. Narration cues: what to point out at each step

| Step | What happens on the panel | What you can say |
|---|---|---|
| 0 Build the list | 5 tasks appear in the left column and the first one lights up; a task point appears on the trunk | "The main session first splits the work into 5 steps." |
| Main session thinking | Light flows along the trunk; the status reads that the main session is thinking / searching… | "When no agent is dispatched, it's the main session itself at work." |
| 1 Single dispatch | A branch is drawn diagonally off the trunk, with a pulsing "working" animation at its end; when it reports, the branch merges back into the trunk, a red seal is stamped, and the report summary appears in the right column | "Dispatch = open a branch; report = merge back." |
| 2 Parallel dispatch | 3 branches open side by side at the same moment; the top "now" row says 3 agents are running at once | "These 3 are working at the same time, not queuing." |
| 2c Grandchild agent | Another branch splits off the "Coordinate test inventory" branch; when the grandchild reports, it merges back into the coordinator's branch, not the trunk | "A subagent can dispatch its own agents; the result goes to whoever dispatched it." |
| 2 Report order | The 3 branches each merge in the order they actually finish; first done, first merged | "Whoever finishes first hands in first, and the panel shows exactly that." |
| 3 Stop midway | The branch is cut off midway and ends in ■ (labeled 撤回, "Withdrawn", in the Official theme), with no merge line; the status bar shows a warning | "An agent that hands nothing back isn't drawn as a merge." |
| 4 Main session wraps up | No new branches; only the trunk is active; task 4 completes | "At the end, the main session integrates everything itself." |
| 5 Finish | All 5 tasks complete, the totals appear in the right column, and the animation stops | "The whole process, told in one picture." |

---

## 4. Encore after the demo (typed by the presenter)

Switch through the six themes so the audience sees six ways to draw the same data (Git log for an engineering audience, Critical path for a retrospective, Circuit board for show):

```text
/agent-flow-theme blueprint
```

```text
/agent-flow-theme standard
```

```text
/agent-flow-theme gitlog
```

```text
/agent-flow-theme pert
```

```text
/agent-flow-theme pcb
```

```text
/agent-flow-theme official
```

Adjust the font size (common when projecting):

```text
/agent-flow-zoom xl
```

```text
/agent-flow-zoom -
```

Finally, collapse the panel into a mini window to show the single summary line. You can also turn on "Reduce motion" in the system settings, so the demo animations jump straight to their end state.

---

## 5. Notes

- **This script can't produce the "failed" state**: the engine reports a failure only when an agent actually errors, which a prompt can't reliably cause. To show what a failure looks like (✗ at the end of the branch, red warning), see the 「失敗與停止」 ("failure and stop") test in the unit tests, `hooks/register.test.tsx`.
- Actual agent run times vary with model and load. If the 3 parallel agents report too quickly to look "simultaneous", change the model for 2a and 2b to sonnet so they run a few seconds longer.
- To run it again, first clear everything with `/agent-flow-reset`, then open a new session and paste the prompt.
- To keep the panel quiet when you're not demoing, type `/agent-flow off` to pause it (new sessions won't pop it open either); type `/agent-flow` to resume before the demo.
- Each run of this script uses about 5 agents (4 haiku, 1 sonnet) plus the main session's usage.
