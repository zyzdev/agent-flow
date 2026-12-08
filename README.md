# Agent Flow

**English** · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt-BR.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

**Watch Claude Code's multi-agent work unfold as a live git branch graph.**

![The Agent Flow panel while running, Official theme: the status bar reads "Now: Analyze three modules in parallel", Action items on the left, the Routing branch graph with 4 agents running at once in the middle, Routing comments on the right](demo/screenshots/en/running.png)

① Current task and progress ② Number of agents running at once ③ Dashed circle = this agent is still running ④ What the main session itself is doing

The main session is the trunk: dispatching an agent opens a branch, and the agent's report merges it back. Parallel dispatches, subagents that dispatch their own agents, and agents stopped midway are all drawn in the same panel beside the conversation.

- **See who is doing what**: tasks, branch graph and reports sit side by side, newest always on top.
- **Live animation**: a branch is drawn when an agent is dispatched and stamped as it merges back on report; stopped or failed branches don't merge back.
- **Six themes**: Official (`official`, default), Blueprint (`blueprint`), Standard Git graph (`standard`), Git log (`gitlog`), Critical path (`pert`), Circuit board (`pcb`). Switch with `/agent-flow-theme`, e.g. `/agent-flow-theme blueprint`; with no argument it cycles to the next one.

![The same finished run ("All done": 5 tasks, 6 agents dispatched, took 2m03s) in all six themes](demo/screenshots/en/themes-compare.png)

## Demos and guides

New here? Start with [demo/intro.md](demo/intro.md).

| Document | Contents | How to view |
|---|---|---|
| [demo/intro.md](demo/intro.md) | Full introduction: the five areas, how to read the branch graph, the six themes and their legends, a demo walkthrough | Opens directly on GitHub, images included |
| [demo/intro.html](demo/intro.html) | Web version of the same introduction with a sidebar table of contents, for presenting or talks | GitHub shows only the source. Clone the repo (or download the whole `demo/` folder) and open `demo/intro.html` in a browser |
| [demo/showcase.md](demo/showcase.md) | Live demo script: paste one prompt and the panel plays out dispatching, parallel agents, grandchild agents and stopping | Opens directly on GitHub |

## Install

```sh
claude plugin marketplace add zyzdev/agent-flow
claude plugin install agent-flow@agent-flow
```

Restart Claude Code, then type `/agent-flow` to open the panel.

### Install in the desktop app

Click + next to the message box → Plugins → Add marketplace, paste `zyzdev/agent-flow`, then add agent-flow from the list.

### Terminal requirements

In a terminal, the panel sits beside the conversation only when the points below are met. Otherwise it is squeezed between the message history and the input box, and ends up very short:

- Claude Code uses the fullscreen layout: add `export CLAUDE_CODE_NO_FLICKER=1` to `~/.zshrc`, and don't run it inside tmux
- The terminal is at least 110 columns wide; 144 or more is recommended
- macOS Terminal opens at only 80 columns by default, so widen it first

Details and how to check: [docs/terminal.md](docs/terminal.md).

### Panel language

To choose the panel language yourself, use `/agent-flow-lang <code>` (codes: `zh-TW`, `en`, `es`, `fr`, `de`, `pt-BR`, `ja`, `ko`), e.g. `/agent-flow-lang en`. Without it, the panel follows Claude Code's `language` setting, otherwise the system language (macOS only); if none of these can be read, it is in English. `/agent-flow-lang auto` goes back to automatic (Claude Code's setting, then the system language (macOS only)).

## Update

Current version: **0.3.0**

```sh
claude plugin marketplace update agent-flow
claude plugin update agent-flow@agent-flow
```

Restart Claude Code for the update to take effect. Claude Code uses the version number in `.claude-plugin/plugin.json` to tell whether there is a new version, so bump it with every release.
