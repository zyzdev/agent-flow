// German. Keys and shapes follow zh-TW.ts (Words); see the translation glossary for the terms.
import type { AgentStatus, TaskStatus, Theme, Zoom } from '../../types'

import type { Words } from './zh-TW'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX']
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

export default {
  htmlLang: 'de',
  stamp: 'bar',

  themes: { official: 'Amtlich', blueprint: 'Blaupause', standard: 'Standard-Git-Graph', gitlog: 'Git-Log', pert: 'Kritischer Pfad', pcb: 'Platine' } as Record<Theme, string>,
  zooms: { S: 'klein', M: 'mittel', L: 'groß', XL: 'extra groß' } as Record<Zoom, string>,

  status: { running: 'läuft', completed: 'berichtet', failed: 'fehlgeschlagen', stopped: 'gestoppt' } as Record<AgentStatus, string>,
  taskStatus: { pending: 'offen', in_progress: 'in Arbeit', completed: 'erledigt' } as Record<TaskStatus, string>,
  end: {
    official: { completed: 'BERICHTET', failed: 'ABGELEHNT', stopped: 'ZURÜCKGEZOGEN' },
    blueprint: { completed: 'berichtet', failed: 'fehlgeschlagen', stopped: 'gestoppt' },
    standard: { completed: 'berichtet', failed: 'fehlgeschlagen', stopped: 'gestoppt' },
    gitlog: { completed: 'berichtet', failed: 'fehlgeschlagen', stopped: 'gestoppt' },
    pert: { completed: 'zurückgegeben', failed: 'abgebrochen', stopped: 'gestoppt' },
    pcb: { completed: 'berichtet', failed: 'fehlgeschlagen', stopped: 'gestoppt' },
  },
  closed: 'AKTE GESCHLOSSEN',

  blocks: {
    official: { tasks: 'Vorgänge', graph: 'Umlauf', results: 'Umlaufvermerke' },
    blueprint: { tasks: 'Aufgaben', graph: 'Branch-Graph', results: 'Ergebnisse' },
    standard: { tasks: 'Aufgaben', graph: 'Branches', results: 'Ergebnisse' },
    gitlog: { tasks: '# Aufgaben', graph: '# Branches', results: '# Berichte' },
    pert: { tasks: 'Aufgaben', graph: 'Netzplan', results: 'Berichte' },
    pcb: { tasks: 'Aufgaben', graph: 'Leiterbahnen', results: 'Berichte' },
  },

  tools: {
    Read: 'liest Dateien',
    Edit: 'bearbeitet Dateien',
    MultiEdit: 'bearbeitet Dateien',
    Write: 'bearbeitet Dateien',
    NotebookEdit: 'bearbeitet Dateien',
    Bash: 'führt Befehle aus',
    Agent: 'startet Agenten',
    Task: 'startet Agenten',
    Grep: 'sucht',
    Glob: 'sucht',
    WebFetch: 'sucht im Web',
    WebSearch: 'sucht im Web',
    TaskCreate: 'aktualisiert Aufgaben',
    TaskUpdate: 'aktualisiert Aufgaben',
    TodoWrite: 'aktualisiert Aufgaben',
    mcp__ccd_turn__update_plan: 'aktualisiert Aufgaben',
  } as Record<string, string>,
  toolOther: 'nutzt Tools',
  mainLabel: (tool: string) => tool || 'denkt nach',

  roles: {
    Explore: { name: 'Erkunder', note: 'sucht Infos' },
    'general-purpose': { name: 'Allrounder', note: 'kann alles' },
    Plan: { name: 'Planer', note: 'entwirft Pläne' },
  } as Record<string, { name: string; note: string }>,
  roleEntry: (name: string, type: string, note: string) => `${name} = ${type} (${note})`,

  listNumber: (i: number) => (ROMAN[i] ? `${ROMAN[i]}.` : `${i + 1}.`),
  eventNumber: (i: number) => `${i + 1}`,
  list: (items: string[]) => items.join(', '),

  mainName: 'Haupt-Session',
  now: 'Jetzt',
  emptyNote: 'Die Haupt-Session ist der Stamm; jeder gestartete Agent zweigt als Branch ab und wird beim Bericht zurückgemergt.',

  headline: {
    parallel: (n: number) => `${n} Agenten laufen gleichzeitig`,
    oneRunning: (role: string, since: string) => `${role} läuft · ${since}`,
    failedAlert: (n: number, why: string) => `${plural(n, 'Agent', 'Agenten')} fehlgeschlagen: ${why}`,
    stoppedAlert: (n: number, why: string) => `${plural(n, 'Agent', 'Agenten')} gestoppt: ${why}`,
    report: (role: string, status: string, why: string) => `${role}${status ? ` (${status})` : ''}: ${why}`,
    allDone: 'Alles erledigt',
    doneMeta: (tasks: number, agents: number, dur: string, failed: number) =>
      `${plural(tasks, 'Aufgabe', 'Aufgaben')}${agents ? ` · ${plural(agents, 'Agent', 'Agenten')} gestartet` : ''}${dur ? ` · Dauer ${dur}` : ''}${failed ? ` (${failed} fehlgeschlagen)` : ''}`,
    mainBusy: (since: string) => `Haupt-Session arbeitet${since ? ` · ${since}` : ''}`,
    parallelTasks: (n: number, total: number) => `${n} Aufgaben parallel (von ${total})`,
    taskOf: (num: number, total: number) => `Aufgabe ${num}/${total}`,
    doneOf: (done: number, total: number) => `${done}/${total} ${total === 1 ? 'Aufgabe' : 'Aufgaben'} erledigt`,
    mainSolo: 'Haupt-Session arbeitet allein, noch keine Agenten',
    allEnded: (n: number) => (n === 1 ? 'Der gestartete Agent ist beendet' : `Alle ${n} gestarteten Agenten sind beendet`),
    nothing: 'Noch keine Aufgaben oder Agenten',
    idle: 'Bereit',
  },

  fold: {
    none: 'keine Agenten gestartet',
    allReported: (n: number) => (n === 1 ? '1 Agent hat berichtet' : `alle ${n} Agenten haben berichtet`),
    failed: (n: number) => `${n} fehlgeschlagen`,
    stopped: (n: number) => `${n} gestoppt`,
    short: (n: number, bad: string) => `${plural(n, 'Agent', 'Agenten')} · ${bad}`,
    long: (n: number, bad: string) => `${plural(n, 'Agent', 'Agenten')} gestartet (${bad})`,
  },

  graph: {
    mergedLanes: (n: number, roles: string) => `Rechter Branch bündelt ${n}: ${roles}`,
    oneRunning: '1 Agent läuft',
    numbered: (num: number, subject: string) => `${num}. ${subject}`,
    pertTitle: (num: string, subject: string) => `${num} ${subject}`,
    taskDoing: (time: string) => `in Arbeit ${time}`,
    agentRunning: (time: string) => `läuft ${time}`,
    nowMark: '  ← jetzt',
    merge: (who: string) => `Merge ${who}`,
    failed: (who: string, why: string) => `${who} fehlgeschlagen: ${why}`,
    noReason: 'kein Grund angegeben',
    stopped: (who: string) => `^C ${who} (gestoppt)`,
    crit: 'kritisch',
    tentative: 'vorläufig kritisch',
    float: (t: string) => `Puffer ${t}`,
    ends: {
      official: { completed: 'berichtet', failed: 'fehlgeschlagen', stopped: 'gestoppt' },
      blueprint: { completed: 'berichtet', failed: 'fehlgeschlagen', stopped: 'gestoppt' },
      standard: { completed: 'berichtet', failed: 'fehlgeschlagen', stopped: 'gestoppt' },
      gitlog: { completed: 'berichtet', failed: 'fehlgeschlagen', stopped: 'gestoppt' },
      pert: { completed: 'zurückgegeben', failed: 'abgebrochen (Fehler)', stopped: 'gestoppt' },
      pcb: { completed: 'berichtet', failed: 'Unterbrechung (Fehler)', stopped: 'kalte Lötstelle (gestoppt)' },
    },
    olderHidden: 'Ältere ausgeblendet',
    tasksHidden: (before: number, after: number) => `${[before ? `${before} oben` : '', after ? `${after} unten` : ''].filter(Boolean).join(', ')} ausgeblendet`,
  },

  band: {
    now: (title: string) => `Jetzt: ${title}`,
    signedAt: (place: string) => `Abgezeichnet in ${place}`,
    bottleneck: (names: string, live: boolean) => `${live ? 'Hält diesen Durchlauf gerade auf' : 'Hielt diesen Durchlauf auf'}: ${names}${live ? ' (vorläufig)' : ''}`,
    totalTime: (total: string, segs: number) => `Gesamt ${total}${segs ? ` · kritischer Pfad ${plural(segs, 'Abschnitt', 'Abschnitte')}` : ''}`,
    critTime: (total: string, most: string) => `Kritischer Pfad ${total}${most ? ` · übrige Arbeit hat bis ${most} Puffer` : ''}`,
  },

  tasks: { empty: 'Noch keine Aufgabenliste.' },

  results: {
    newestFirst: 'Neueste zuerst',
    empty: 'Sobald Agenten berichten, stehen hier ihre Zusammenfassungen und Fehlergründe.',
    more: (n: number) => `${plural(n, 'früherer Bericht', 'frühere Berichte')}`,
    pertFailed: 'Abgebrochen: ',
    pertStopped: 'Gestoppt: ',
  },

  titleBlock: { project: 'Projekt', local: 'lokal', tasks: 'Aufgaben', sent: 'Agenten', time: 'Zeit', failed: 'Fehler' },

  legend: {
    official: { trunk: 'Stamm = Haupt-Session', branch: 'Branch = gestarteter Agent, je eine Farbe', doing: 'Aufgabe in Arbeit', done: 'Aufgabe erledigt', running: 'Läuft', seal: 'Rotes Siegel = berichtet', reject: 'Abgelehnt = fehlgeschlagen', withdraw: 'Zurückgezogen = gestoppt' },
    pert: { crit: 'Kritischer Pfad (bestimmt das Ende; Stamm = Haupt-Session)', normal: 'Übrige Arbeit', tentative: 'Vorläufig kritischer Pfad (läuft noch)', event: 'Ereignis', failed: 'Abgebrochen = fehlgeschlagen', stopped: 'Gestoppt', float: 'Puffer = wie viel später, ohne den Durchlauf zu verzögern' },
    pcb: { trunk: 'U1-Stamm = Haupt-Session', trace: 'Leiterbahn = gestarteter Agent', joint: 'Lötstelle = berichtet', led: 'LED = läuft', open: 'Unterbrechung = fehlgeschlagen', cold: 'Kalte Lötstelle = gestoppt', bottom: 'Unterseite (gestrichelt)' },
    blueprint: { trunk: 'Stamm = Haupt-Session', colors: 'Eine Farbe pro Branch', running: 'Läuft (dick)', done: 'Berichtet (dünn, blass)', failed: 'Korrekturrot = fehlgeschlagen', stopped: 'Bernstein = gestoppt', dim: 'Maßlinie der Dauer', dot: 'Aufgabenpunkt' },
    standard: { trunk: 'Stamm = Haupt-Session', colors: 'Eine Farbe pro Branch', merge: 'Merge-Punkt = berichtet', running: 'Läuft (hohler Kreis)', failed: 'Fehlgeschlagen', stopped: 'Gestoppt', dot: 'Aufgabenpunkt' },
    gitlog: ['# * berichtet / gemergt', '█ läuft', '! fehlgeschlagen', 'x gestoppt (^C)', '| Stamm = Haupt-Session', '/ \\ _ Start und Merge, eine Farbe pro Branch'],
    gap: '\u2002\u2002',
    roles: 'Rollen:',
  },

  alt: {
    who: (role: string, desc: string) => `${role} „${desc}“`,
    fromParent: (who: string) => `zweigt von ${who} ab`,
    fromTrunk: 'zweigt vom Stamm ab',
    merged: (into: string) => `in ${into} zurückgemergt`,
    trunk: 'den Stamm',
    upper: 'einen übergeordneten Branch',
    notMerged: (status: string) => `${status}, nicht gemergt`,
    branch: (who: string, src: string, end: string) => `${who} ${src}, ${end}`,
    branchSep: '; ',
    task: (num: number, subject: string, status: string) => `${num} ${subject} (${status})`,
    whole: (p: { main: string; live: boolean; title: string; meta: string; tasks: string; branches: string; alert: string }) =>
      `Agent Flow: ${p.main ? `Haupt-Session: ${p.main}. ` : ''}${p.live ? `Jetzt „${p.title}“` : p.title} (${p.meta})${p.tasks ? `. Aufgaben: ${p.tasks}` : ''}${p.branches ? `. Branches: ${p.branches}` : ''}${p.alert ? `. ${p.alert}` : ''}`,
  },

  termLegend: {
    official: 'Neuestes oben  ╰● Haupt-Session (Start)  ├● Aufgabe erledigt  ├◉ Aufgabe in Arbeit  ├─╯ Agent gestartet (eine Farbe pro Branch)  ├─╮ rot = berichtet (gemergt)  ✗ abgelehnt = fehlgeschlagen  ■ zurückgezogen = gestoppt (beide ohne Merge)',
    blueprint: 'Neuestes oben  ╰● Haupt-Session (Start)  ├● Aufgabe erledigt  ├◉ Aufgabe in Arbeit  ├─╯ Agent gestartet  ├─╮ berichtet (gemergt)  eine Farbe pro Branch: hell = läuft noch, blass = beendet  ✗ fehlgeschlagen  ■ gestoppt (ohne Merge)',
    standard: 'Neuestes oben  ╰● Haupt-Session (Start)  ├● Aufgabe erledigt  ├◉ Aufgabe in Arbeit  ├─╯ Agent gestartet  ├─╮ berichtet (gemergt)  eine Farbe pro Branch  ✗ fehlgeschlagen  ■ gestoppt (ohne Merge)',
    gitlog: 'Neuestes oben  ╰● Haupt-Session (Start)  ├● Aufgabe erledigt  ├◉ Aufgabe in Arbeit  ├─╯ Agent gestartet  ├─╮ berichtet (gemergt)  eine Farbe pro Branch  ✗ fehlgeschlagen  ■ gestoppt (ohne Merge)',
    pert: 'Neuestes oben  ╰● Haupt-Session (Start; der Stamm ist der kritische Pfad)  ├● Aufgabe erledigt  ├◉ Aufgabe in Arbeit  ├─╯ Agent gestartet  ├─╮ zurückgegeben (gemergt)  ✗ abgebrochen = fehlgeschlagen  ■ gestoppt (ohne Merge)',
    pcb: 'Neuestes oben  ╰● Haupt-Session (U1)  ├● Aufgabe erledigt  ├◉ Aufgabe in Arbeit  ├─╯ Agent gestartet (Leiterbahn)  ├─╮ berichtet (Lötstelle)  ✗ fehlgeschlagen (Unterbrechung)  ■ gestoppt (kalte Lötstelle)',
  } as Record<Theme, string>,

  term: {
    now: (title: string) => `Jetzt  ${title}`,
    latest: 'Letzter Bericht  ',
    roles: (list: string[]) => `Rollen  ${list.join('  ')}`,
  },

  pane: {
    pausedTitle: 'Agent Flow pausiert',
    pausedNote: 'Zeichnet keine Aufgaben oder Agenten auf. Mit /agent-flow fortsetzen.',
    busy: 'arbeitet',
    idle: 'bereit',
    main: (label: string) => `Haupt-Session: ${label}`,
  },

  commands: {
    agentFlow: { description: 'Öffnet das Agent-Flow-Panel (Aufgaben, Agenten-Workflow, Fortschritt); „off“ pausiert die Aufzeichnung und schließt das Panel, erneuter Aufruf setzt fort', argumentHint: '[on|off]' },
    zoom: { description: 'Ändert die Schriftgröße von Agent Flow: s, m, l, xl oder + / -', argumentHint: '[+|-|s|m|l|xl]' },
    reset: { description: 'Löscht die vom Agent-Flow-Panel aufgezeichneten Aufgaben und Agenten' },
    theme: { description: 'Wechselt das Design von Agent Flow: official, blueprint, standard, gitlog, pert, pcb; ohne Argument zum nächsten', argumentHint: '[official|blueprint|standard|gitlog|pert|pcb]' },
    lang: { description: 'Ändert die Sprache des Agent-Flow-Panels; auto folgt der Claude-Code-Einstellung language, sonst der Systemsprache', argumentHint: '[zh-TW|en|es|fr|de|pt-BR|ja|ko|auto]' },
  },

  replies: {
    switchUnknown: (arg: string) => `Unbekannt: „${arg}“. Möglich sind on oder off; ohne Argument öffnet sich das Panel.`,
    alreadyPaused: 'Agent Flow ist bereits pausiert. Mit /agent-flow fortsetzen.',
    paused: 'Agent Flow pausiert: Panel geschlossen, keine Aufzeichnung von Aufgaben oder Agenten mehr (auch neue Sessions bleiben pausiert). Mit /agent-flow fortsetzen.',
    resumed: 'Agent Flow zeichnet wieder auf; Panel geöffnet.',
    opened: 'Agent-Flow-Panel geöffnet.',
    zoom: (word: string, edge: 'max' | 'min' | '') => `Agent-Flow-Schriftgröße: ${word}${edge === 'max' ? ' (größte)' : edge === 'min' ? ' (kleinste)' : ''}`,
    reset: 'Agent Flow geleert.',
    themeUnknown: (arg: string) => `Unbekannt: „${arg}“. Möglich sind official, blueprint, standard, gitlog, pert oder pcb.`,
    theme: (word: string) => `Agent-Flow-Design: ${word}`,
    langFrom: { command: 'gesetzt mit /agent-flow-lang', setting: 'folgt der Claude-Code-Einstellung language', system: 'folgt der Systemsprache', default: 'Standard' },
    langNow: (name: string, from: string, codes: string) => `Agent-Flow-Sprache: ${name} (${from}). Verfügbar: ${codes}, auto (folgt der Claude-Code-Einstellung language, sonst der Systemsprache).`,
    langSet: (name: string) => `Agent-Flow-Sprache: ${name}.`,
    langAuto: (name: string, from: string) => `Agent-Flow-Sprache wieder automatisch: ${name} (${from}).`,
    langUnknown: (arg: string, codes: string) => `Unbekannt: „${arg}“. Möglich sind ${codes} oder auto.`,
    langNextSession: 'Die Befehlsbeschreibungen ändern sich ab der nächsten Session.',
  },

  args: {
    themes: { official: ['amtlich', 'akte'], blueprint: ['blaupause'], standard: ['standard'], gitlog: ['git-log'], pert: ['kritischer pfad', 'netzplan'], pcb: ['platine', 'leiterplatte'] },
    zooms: { S: ['klein'], M: ['mittel'], L: ['groß', 'gross'], XL: ['extra groß', 'extra gross', 'sehr groß', 'sehr gross'] },
    bigger: ['größer', 'groesser'],
    smaller: ['kleiner'],
    on: ['an', 'ein', 'öffnen', 'fortsetzen'],
    off: ['aus', 'pausieren'],
  },
} satisfies Words
