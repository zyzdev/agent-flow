// English. Keys and shapes follow zh-TW.ts (Words); see the translation glossary for the terms.
import type { AgentStatus, TaskStatus, Theme, Zoom } from '../../types'

import type { Words } from './zh-TW'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX']
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

export default {
  htmlLang: 'en',
  stamp: 'bar',

  themes: { official: 'Official', blueprint: 'Blueprint', standard: 'Standard Git graph', gitlog: 'Git log', pert: 'Critical path', pcb: 'Circuit board' } as Record<Theme, string>,
  zooms: { S: 'small', M: 'medium', L: 'large', XL: 'extra large' } as Record<Zoom, string>,

  status: { running: 'running', completed: 'reported', failed: 'failed', stopped: 'stopped' } as Record<AgentStatus, string>,
  taskStatus: { pending: 'to do', in_progress: 'in progress', completed: 'done' } as Record<TaskStatus, string>,
  end: {
    official: { completed: 'REPORTED', failed: 'REJECTED', stopped: 'WITHDRAWN' },
    blueprint: { completed: 'reported', failed: 'failed', stopped: 'stopped' },
    standard: { completed: 'reported', failed: 'failed', stopped: 'stopped' },
    gitlog: { completed: 'reported', failed: 'failed', stopped: 'stopped' },
    pert: { completed: 'handed back', failed: 'interrupted', stopped: 'stopped' },
    pcb: { completed: 'reported', failed: 'failed', stopped: 'stopped' },
  },
  closed: 'CASE CLOSED',

  blocks: {
    official: { tasks: 'Action items', graph: 'Routing', results: 'Routing comments' },
    blueprint: { tasks: 'Tasks', graph: 'Branch graph', results: 'Results' },
    standard: { tasks: 'Tasks', graph: 'Branches', results: 'Results' },
    gitlog: { tasks: '# Tasks', graph: '# Branches', results: '# Reports' },
    pert: { tasks: 'Tasks', graph: 'Network diagram', results: 'Reports' },
    pcb: { tasks: 'Tasks', graph: 'Traces', results: 'Reports' },
  },

  tools: {
    Read: 'reading files',
    Edit: 'editing files',
    MultiEdit: 'editing files',
    Write: 'editing files',
    NotebookEdit: 'editing files',
    Bash: 'running commands',
    Agent: 'dispatching agents',
    Task: 'dispatching agents',
    Grep: 'searching',
    Glob: 'searching',
    WebFetch: 'browsing the web',
    WebSearch: 'browsing the web',
    TaskCreate: 'updating tasks',
    TaskUpdate: 'updating tasks',
    TodoWrite: 'updating tasks',
    mcp__ccd_turn__update_plan: 'updating tasks',
  } as Record<string, string>,
  toolOther: 'using tools',
  mainLabel: (tool: string) => tool || 'thinking',

  roles: {
    Explore: { name: 'Explorer', note: 'looks things up' },
    'general-purpose': { name: 'General', note: 'does anything' },
    Plan: { name: 'Planner', note: 'drafts plans' },
  } as Record<string, { name: string; note: string }>,
  roleEntry: (name: string, type: string, note: string) => `${name} = ${type} (${note})`,

  listNumber: (i: number) => (ROMAN[i] ? `${ROMAN[i]}.` : `${i + 1}.`),
  eventNumber: (i: number) => `${i + 1}`,
  list: (items: string[]) => items.join(', '),

  mainName: 'main session',
  now: 'Now',
  emptyNote: 'The main session is the trunk; each dispatched agent branches off and merges back when it reports.',

  headline: {
    parallel: (n: number) => `${n} agents running at once`,
    oneRunning: (role: string, since: string) => `${role} running · ${since}`,
    failedAlert: (n: number, why: string) => `${plural(n, 'agent', 'agents')} failed: ${why}`,
    stoppedAlert: (n: number, why: string) => `${plural(n, 'agent', 'agents')} stopped: ${why}`,
    report: (role: string, status: string, why: string) => `${role}${status ? ` (${status})` : ''}: ${why}`,
    allDone: 'All done',
    doneMeta: (tasks: number, agents: number, dur: string, failed: number) =>
      `${plural(tasks, 'task', 'tasks')}${agents ? ` · ${plural(agents, 'agent', 'agents')} dispatched` : ''}${dur ? ` · took ${dur}` : ''}${failed ? ` (${failed} failed)` : ''}`,
    mainBusy: (since: string) => `Main session working${since ? ` · ${since}` : ''}`,
    parallelTasks: (n: number, total: number) => `${n} tasks in parallel (of ${total})`,
    taskOf: (num: number, total: number) => `Task ${num}/${total}`,
    doneOf: (done: number, total: number) => `${done}/${total} tasks done`,
    mainSolo: 'Main session working alone, no agents yet',
    allEnded: (n: number) => (n === 1 ? 'The dispatched agent has ended' : `All ${n} dispatched agents have ended`),
    nothing: 'No tasks or agents yet',
    idle: 'Idle',
  },

  fold: {
    none: 'no agents dispatched',
    allReported: (n: number) => (n === 1 ? '1 agent reported' : `all ${n} agents reported`),
    failed: (n: number) => `${n} failed`,
    stopped: (n: number) => `${n} stopped`,
    short: (n: number, bad: string) => `${plural(n, 'agent', 'agents')} · ${bad}`,
    long: (n: number, bad: string) => `${plural(n, 'agent', 'agents')} dispatched (${bad})`,
  },

  graph: {
    mergedLanes: (n: number, roles: string) => `Rightmost branch holds ${n}: ${roles}`,
    oneRunning: '1 agent running',
    numbered: (num: number, subject: string) => `${num}. ${subject}`,
    pertTitle: (num: string, subject: string) => `${num} ${subject}`,
    taskDoing: (time: string) => `in progress ${time}`,
    agentRunning: (time: string) => `running ${time}`,
    nowMark: '  ← now',
    merge: (who: string) => `merge ${who}`,
    failed: (who: string, why: string) => `${who} failed: ${why}`,
    noReason: 'no reason given',
    stopped: (who: string) => `^C ${who} (stopped)`,
    crit: 'critical',
    tentative: 'tentative critical',
    float: (t: string) => `float ${t}`,
    ends: {
      official: { completed: 'reported', failed: 'failed', stopped: 'stopped' },
      blueprint: { completed: 'reported', failed: 'failed', stopped: 'stopped' },
      standard: { completed: 'reported', failed: 'failed', stopped: 'stopped' },
      gitlog: { completed: 'reported', failed: 'failed', stopped: 'stopped' },
      pert: { completed: 'handed back', failed: 'interrupted (failed)', stopped: 'stopped' },
      pcb: { completed: 'reported', failed: 'open circuit (failed)', stopped: 'cold joint (stopped)' },
    },
    olderHidden: 'Older not shown',
    tasksHidden: (before: number, after: number) => `${[before ? `${before} above` : '', after ? `${after} below` : ''].filter(Boolean).join(', ')} not shown`,
  },

  band: {
    now: (title: string) => `Now: ${title}`,
    signedAt: (place: string) => `Filed in ${place}`,
    bottleneck: (names: string, live: boolean) => `${live ? 'Currently holding up' : 'Held up'} this batch: ${names}${live ? ' (tentative)' : ''}`,
    totalTime: (total: string, segs: number) => `Total ${total}${segs ? ` · critical path ${plural(segs, 'segment', 'segments')}` : ''}`,
    critTime: (total: string, most: string) => `Critical path ${total}${most ? ` · other work can slip up to ${most}` : ''}`,
  },

  tasks: { empty: 'No task list yet.' },

  results: {
    newestFirst: 'Newest first',
    empty: 'When agents report, their summaries and failure reasons appear here.',
    more: (n: number) => `${plural(n, 'earlier report', 'earlier reports')}`,
    pertFailed: 'Interrupted: ',
    pertStopped: 'Stopped: ',
  },

  titleBlock: { project: 'Project', local: 'local', tasks: 'Tasks', sent: 'Agents', time: 'Time', failed: 'Failed' },

  legend: {
    official: { trunk: 'Trunk = main session', branch: 'Branch = dispatched agent, one color each', doing: 'Task in progress', done: 'Task done', running: 'Running', seal: 'Red stamp = reported', reject: 'Rejected = failed', withdraw: 'Withdrawn = stopped' },
    pert: { crit: 'Critical path (sets when the batch ends; trunk = main session)', normal: 'Other work', tentative: 'Tentative critical path (still running)', event: 'Event', failed: 'Interrupted = failed', stopped: 'Stopped', float: 'Float = how late it can run without delaying the batch' },
    pcb: { trunk: 'U1 trunk = main session', trace: 'Trace = dispatched agent', joint: 'Solder joint = reported', led: 'LED = running', open: 'Open circuit = failed', cold: 'Cold joint = stopped', bottom: 'Bottom layer (dashed)' },
    blueprint: { trunk: 'Trunk = main session', colors: 'One color per branch', running: 'Running (thick)', done: 'Reported (thin, faded)', failed: 'Revision red = failed', stopped: 'Amber = stopped', dim: 'Duration dimension line', dot: 'Task point' },
    standard: { trunk: 'Trunk = main session', colors: 'One color per branch', merge: 'Merge dot = reported', running: 'Running (hollow ring)', failed: 'Failed', stopped: 'Stopped', dot: 'Task point' },
    gitlog: ['# * reported / merged', '█ running', '! failed', 'x stopped (^C)', '| trunk = main session', '/ \\ _ dispatch and merge, one color per branch'],
    gap: '\u2002\u2002',
    roles: 'Roles:',
  },

  alt: {
    who: (role: string, desc: string) => `${role} "${desc}"`,
    fromParent: (who: string) => `branched from ${who}`,
    fromTrunk: 'branched from the trunk',
    merged: (into: string) => `merged back into ${into}`,
    trunk: 'the trunk',
    upper: 'an ancestor branch',
    notMerged: (status: string) => `${status}, not merged`,
    branch: (who: string, src: string, end: string) => `${who} ${src}, ${end}`,
    branchSep: '; ',
    task: (num: number, subject: string, status: string) => `${num} ${subject} (${status})`,
    whole: (p: { main: string; live: boolean; title: string; meta: string; tasks: string; branches: string; alert: string }) =>
      `Agent Flow: ${p.main ? `main session: ${p.main}. ` : ''}${p.live ? `Now "${p.title}"` : p.title} (${p.meta})${p.tasks ? `. Tasks: ${p.tasks}` : ''}${p.branches ? `. Branches: ${p.branches}` : ''}${p.alert ? `. ${p.alert}` : ''}`,
  },

  termLegend: {
    official: 'Newest at the top  ╰● main session (start)  ├● task done  ├◉ task in progress  ├─╯ agent dispatched (one color per branch)  ├─╮ red = reported (merged)  ✗ rejected = failed  ■ withdrawn = stopped (neither merges)',
    blueprint: 'Newest at the top  ╰● main session (start)  ├● task done  ├◉ task in progress  ├─╯ agent dispatched  ├─╮ reported (merged)  one color per branch: bright = still running, faded = ended  ✗ failed  ■ stopped (not merged)',
    standard: 'Newest at the top  ╰● main session (start)  ├● task done  ├◉ task in progress  ├─╯ agent dispatched  ├─╮ reported (merged)  one color per branch  ✗ failed  ■ stopped (not merged)',
    gitlog: 'Newest at the top  ╰● main session (start)  ├● task done  ├◉ task in progress  ├─╯ agent dispatched  ├─╮ reported (merged)  one color per branch  ✗ failed  ■ stopped (not merged)',
    pert: 'Newest at the top  ╰● main session (start; the trunk is the critical path)  ├● task done  ├◉ task in progress  ├─╯ agent dispatched  ├─╮ handed back (merged)  ✗ interrupted = failed  ■ stopped (not merged)',
    pcb: 'Newest at the top  ╰● main session (U1)  ├● task done  ├◉ task in progress  ├─╯ agent dispatched (trace)  ├─╮ reported (solder joint)  ✗ failed (open circuit)  ■ stopped (cold joint)',
  } as Record<Theme, string>,

  term: {
    now: (title: string) => `Now  ${title}`,
    latest: 'Latest report  ',
    roles: (list: string[]) => `Roles  ${list.join('  ')}`,
  },

  pane: {
    pausedTitle: 'Agent Flow paused',
    pausedNote: 'Not recording tasks or agents. Type /agent-flow to resume.',
    busy: 'working',
    idle: 'idle',
    main: (label: string) => `Main session: ${label}`,
  },

  commands: {
    agentFlow: { description: 'Open the Agent Flow panel (tasks, agent workflow, progress); "off" pauses recording and closes the panel, run it again to resume', argumentHint: '[on|off]' },
    zoom: { description: 'Change the Agent Flow font size: s, m, l, xl, or + / -', argumentHint: '[+|-|s|m|l|xl]' },
    reset: { description: 'Clear the tasks and agents recorded by the Agent Flow panel' },
    theme: { description: 'Switch the Agent Flow theme: official, blueprint, standard, gitlog, pert, pcb; with no argument, cycle through them', argumentHint: '[official|blueprint|standard|gitlog|pert|pcb]' },
    lang: { description: 'Change the Agent Flow panel language; auto follows Claude Code’s language setting, then the system language', argumentHint: '[zh-TW|en|es|fr|de|pt-BR|ja|ko|auto]' },
  },

  replies: {
    switchUnknown: (arg: string) => `Unknown "${arg}". Use on or off; with no argument the panel opens.`,
    alreadyPaused: 'Agent Flow is already paused. Type /agent-flow to resume.',
    paused: 'Agent Flow paused: panel closed, no longer recording tasks or agents (new sessions stay paused too). Type /agent-flow to resume.',
    resumed: 'Agent Flow resumed recording; panel opened.',
    opened: 'Agent Flow panel opened.',
    zoom: (word: string, edge: 'max' | 'min' | '') => `Agent Flow font size: ${word}${edge === 'max' ? ' (largest)' : edge === 'min' ? ' (smallest)' : ''}`,
    reset: 'Agent Flow cleared.',
    themeUnknown: (arg: string) => `Unknown "${arg}". Use official, blueprint, standard, gitlog, pert or pcb.`,
    theme: (word: string) => `Agent Flow theme: ${word}`,
    langFrom: { command: 'set with /agent-flow-lang', setting: 'following Claude Code’s language setting', system: 'following the system language', default: 'default' },
    langNow: (name: string, from: string, codes: string) => `Agent Flow language: ${name} (${from}). Available: ${codes}, auto (follow Claude Code’s language setting, then the system language).`,
    langSet: (name: string) => `Agent Flow language: ${name}.`,
    langAuto: (name: string, from: string) => `Agent Flow language back to automatic: ${name} (${from}).`,
    langUnknown: (arg: string, codes: string) => `Unknown "${arg}". Use ${codes} or auto.`,
    langNextSession: 'Command descriptions change in the next session.',
  },

  args: {
    themes: { official: ['official'], blueprint: ['blueprint'], standard: ['standard'], gitlog: ['gitlog', 'git log'], pert: ['pert', 'critical path'], pcb: ['pcb', 'circuit board'] },
    zooms: { S: ['small'], M: ['medium'], L: ['large'], XL: ['extra large', 'xlarge'] },
    bigger: ['bigger'],
    smaller: ['smaller'],
    on: ['on', 'open', 'resume'],
    off: ['off', 'pause'],
  },
} satisfies Words
