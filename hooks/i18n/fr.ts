// French. Keys and shapes follow zh-TW.ts (Words); see the translation glossary and demo/intro.fr.md for the terms.
import type { AgentStatus, TaskStatus, Theme, Zoom } from '../../types'

import type { Words } from './zh-TW'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX']
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

export default {
  htmlLang: 'fr',
  stamp: 'bar',

  themes: { official: 'Officiel', blueprint: 'Plan bleu', standard: 'Graphe Git standard', gitlog: 'Git log', pert: 'Chemin critique', pcb: 'Circuit imprimé' } as Record<Theme, string>,
  zooms: { S: 'petit', M: 'moyen', L: 'grand', XL: 'très grand' } as Record<Zoom, string>,

  status: { running: 'en cours', completed: 'rapporté', failed: 'échec', stopped: 'arrêté' } as Record<AgentStatus, string>,
  taskStatus: { pending: 'à faire', in_progress: 'en cours', completed: 'fait' } as Record<TaskStatus, string>,
  end: {
    official: { completed: 'RAPPORTÉ', failed: 'REJETÉ', stopped: 'RETIRÉ' },
    blueprint: { completed: 'rapporté', failed: 'échec', stopped: 'arrêté' },
    standard: { completed: 'rapporté', failed: 'échec', stopped: 'arrêté' },
    gitlog: { completed: 'rapporté', failed: 'échec', stopped: 'arrêté' },
    pert: { completed: 'remis', failed: 'interrompu', stopped: 'arrêté' },
    pcb: { completed: 'rapporté', failed: 'échec', stopped: 'arrêté' },
  },
  closed: 'DOSSIER CLOS',

  blocks: {
    official: { tasks: 'Points à traiter', graph: 'Circuit de visa', results: 'Avis de visa' },
    blueprint: { tasks: 'Tâches', graph: 'Graphe de branches', results: 'Résultats' },
    standard: { tasks: 'Tâches', graph: 'Branches', results: 'Résultats' },
    gitlog: { tasks: '# Tâches', graph: '# Branches', results: '# Rapports' },
    pert: { tasks: 'Tâches', graph: 'Réseau', results: 'Rapports' },
    pcb: { tasks: 'Tâches', graph: 'Pistes', results: 'Rapports' },
  },

  tools: {
    Read: 'lecture de fichiers',
    Edit: 'modification de fichiers',
    MultiEdit: 'modification de fichiers',
    Write: 'modification de fichiers',
    NotebookEdit: 'modification de fichiers',
    Bash: 'exécution de commandes',
    Agent: "lancement d'agents",
    Task: "lancement d'agents",
    Grep: 'recherche',
    Glob: 'recherche',
    WebFetch: 'consultation du web',
    WebSearch: 'consultation du web',
    TaskCreate: 'mise à jour des tâches',
    TaskUpdate: 'mise à jour des tâches',
    TodoWrite: 'mise à jour des tâches',
    mcp__ccd_turn__update_plan: 'mise à jour des tâches',
  } as Record<string, string>,
  toolOther: "utilisation d'outils",
  mainLabel: (tool: string) => tool || 'réflexion',

  roles: {
    Explore: { name: 'Explorateur', note: 'cherche des infos' },
    'general-purpose': { name: 'Polyvalent', note: 'fait de tout' },
    Plan: { name: 'Planificateur', note: 'rédige des plans' },
  } as Record<string, { name: string; note: string }>,
  roleEntry: (name: string, type: string, note: string) => `${name} = ${type} (${note})`,

  listNumber: (i: number) => (ROMAN[i] ? `${ROMAN[i]}.` : `${i + 1}.`),
  eventNumber: (i: number) => `${i + 1}`,
  list: (items: string[]) => items.join(', '),

  mainName: 'session principale',
  now: 'En cours',
  emptyNote: "La session principale est le tronc ; chaque agent lancé ouvre une branche, qui fusionne à son rapport.",

  headline: {
    parallel: (n: number) => `${n} agents actifs en même temps`,
    oneRunning: (role: string, since: string) => `${role} actif · ${since}`,
    failedAlert: (n: number, why: string) => `${plural(n, 'agent en échec', 'agents en échec')} : ${why}`,
    stoppedAlert: (n: number, why: string) => `${plural(n, 'agent arrêté', 'agents arrêtés')} : ${why}`,
    report: (role: string, status: string, why: string) => `${role}${status ? ` (${status})` : ''} : ${why}`,
    allDone: 'Tout est terminé',
    doneMeta: (tasks: number, agents: number, dur: string, failed: number) =>
      `${plural(tasks, 'tâche', 'tâches')}${agents ? ` · ${plural(agents, 'agent lancé', 'agents lancés')}` : ''}${dur ? ` · durée ${dur}` : ''}${failed ? ` (${plural(failed, 'échec', 'échecs')})` : ''}`,
    mainBusy: (since: string) => `Session principale au travail${since ? ` · ${since}` : ''}`,
    parallelTasks: (n: number, total: number) => `${n} tâches en parallèle (sur ${total})`,
    taskOf: (num: number, total: number) => `Tâche ${num}/${total}`,
    doneOf: (done: number, total: number) => `${done}/${total} ${total === 1 ? 'tâche faite' : 'tâches faites'}`,
    mainSolo: "La session principale travaille seule, aucun agent lancé",
    allEnded: (n: number) => (n === 1 ? "L'agent lancé a terminé" : `Les ${n} agents lancés ont tous terminé`),
    nothing: 'Aucune tâche ni aucun agent pour le moment',
    idle: 'Inactif',
  },

  fold: {
    none: 'aucun agent lancé',
    allReported: (n: number) => (n === 1 ? '1 agent a rapporté' : `les ${n} agents ont rapporté`),
    failed: (n: number) => plural(n, 'échec', 'échecs'),
    stopped: (n: number) => plural(n, 'arrêté', 'arrêtés'),
    short: (n: number, bad: string) => `${plural(n, 'agent', 'agents')} · ${bad}`,
    long: (n: number, bad: string) => `${plural(n, 'agent lancé', 'agents lancés')} (${bad})`,
  },

  graph: {
    mergedLanes: (n: number, roles: string) => `La branche de droite en regroupe ${n} : ${roles}`,
    oneRunning: '1 agent actif',
    numbered: (num: number, subject: string) => `${num}. ${subject}`,
    pertTitle: (num: string, subject: string) => `${num} ${subject}`,
    taskDoing: (time: string) => `en cours ${time}`,
    agentRunning: (time: string) => `actif ${time}`,
    nowMark: '  ← en cours',
    merge: (who: string) => `fusion ${who}`,
    failed: (who: string, why: string) => `${who} en échec : ${why}`,
    noReason: 'aucune raison donnée',
    stopped: (who: string) => `^C ${who} (arrêté)`,
    crit: 'critique',
    tentative: 'critique provisoire',
    float: (t: string) => `marge ${t}`,
    ends: {
      official: { completed: 'rapporté', failed: 'échec', stopped: 'arrêté' },
      blueprint: { completed: 'rapporté', failed: 'échec', stopped: 'arrêté' },
      standard: { completed: 'rapporté', failed: 'échec', stopped: 'arrêté' },
      gitlog: { completed: 'rapporté', failed: 'échec', stopped: 'arrêté' },
      pert: { completed: 'remis', failed: 'interrompu (échec)', stopped: 'arrêté' },
      pcb: { completed: 'rapporté', failed: 'circuit ouvert (échec)', stopped: 'soudure sèche (arrêté)' },
    },
    olderHidden: 'Plus anciens masqués',
    tasksHidden: (before: number, after: number) => `${[before ? `${before} avant` : '', after ? `${after} après` : ''].filter(Boolean).join(', ')} masqué${before + after === 1 ? '' : 's'}`,
  },

  band: {
    now: (title: string) => `En cours : ${title}`,
    signedAt: (place: string) => `Visé à ${place}`,
    bottleneck: (names: string, live: boolean) => `${live ? 'Retient actuellement' : 'A retenu'} ce lot : ${names}${live ? ' (provisoire)' : ''}`,
    totalTime: (total: string, segs: number) => `Durée totale ${total}${segs ? ` · chemin critique ${plural(segs, 'segment', 'segments')}` : ''}`,
    critTime: (total: string, most: string) => `Chemin critique ${total}${most ? ` · le reste peut prendre jusqu'à ${most} de retard` : ''}`,
  },

  tasks: { empty: 'Pas encore de liste de tâches.' },

  results: {
    newestFirst: 'Récents en tête',
    empty: 'Quand les agents rapportent, leurs résumés et les raisons des échecs apparaissent ici.',
    more: (n: number) => `${plural(n, 'rapport plus ancien', 'rapports plus anciens')}`,
    pertFailed: 'Interrompu : ',
    pertStopped: 'Arrêté : ',
  },

  titleBlock: { project: 'Projet', local: 'local', tasks: 'Tâches', sent: 'Agents', time: 'Durée', failed: 'Échecs' },

  legend: {
    official: { trunk: 'Tronc = session principale', branch: 'Branche = agent lancé, une couleur chacun', doing: 'Tâche en cours', done: 'Tâche faite', running: 'En cours', seal: 'Sceau rouge = rapporté', reject: 'Rejeté = échec', withdraw: 'Retiré = arrêté' },
    pert: { crit: 'Chemin critique (fixe la fin du lot ; tronc = session principale)', normal: 'Autres activités', tentative: 'Chemin critique provisoire (encore actif)', event: 'Événement', failed: 'Interrompu = échec', stopped: 'Arrêté', float: 'Marge = retard possible sans retarder le lot' },
    pcb: { trunk: 'Tronc U1 = session principale', trace: 'Piste = agent lancé', joint: 'Soudure = rapporté', led: 'LED = actif', open: 'Circuit ouvert = échec', cold: 'Soudure sèche = arrêté', bottom: 'Face inférieure (pointillés)' },
    blueprint: { trunk: 'Tronc = session principale', colors: 'Une couleur par branche', running: 'Actif (épais)', done: 'Rapporté (fin, pâle)', failed: 'Rouge de révision = échec', stopped: 'Ambre = arrêté', dim: 'Ligne de cote de durée', dot: 'Point de tâche' },
    standard: { trunk: 'Tronc = session principale', colors: 'Une couleur par branche', merge: 'Point de fusion = rapporté', running: 'Actif (cercle vide)', failed: 'Échec', stopped: 'Arrêté', dot: 'Point de tâche' },
    gitlog: ['# * rapporté / fusionné', '█ actif', '! échec', 'x arrêté (^C)', '| tronc = session principale', '/ \\ _ départ et fusion, une couleur par branche'],
    gap: '\u2002\u2002',
    roles: 'Rôles :',
  },

  alt: {
    who: (role: string, desc: string) => `${role} « ${desc} »`,
    fromParent: (who: string) => `issu de ${who}`,
    fromTrunk: 'issu du tronc',
    merged: (into: string) => `fusionné dans ${into}`,
    trunk: 'le tronc',
    upper: 'une branche parente',
    notMerged: (status: string) => `${status}, non fusionné`,
    branch: (who: string, src: string, end: string) => `${who} ${src}, ${end}`,
    branchSep: ' ; ',
    task: (num: number, subject: string, status: string) => `${num} ${subject} (${status})`,
    whole: (p: { main: string; live: boolean; title: string; meta: string; tasks: string; branches: string; alert: string }) =>
      `Agent Flow : ${p.main ? `session principale : ${p.main}. ` : ''}${p.live ? `En cours « ${p.title} »` : p.title} (${p.meta})${p.tasks ? `. Tâches : ${p.tasks}` : ''}${p.branches ? `. Branches : ${p.branches}` : ''}${p.alert ? `. ${p.alert}` : ''}`,
  },

  termLegend: {
    official: 'Plus récent en haut  ╰● session principale (départ)  ├● tâche faite  ├◉ tâche en cours  ├─╯ agent lancé (une couleur par branche)  ├─╮ rouge = rapporté (fusion)  ✗ rejeté = échec  ■ retiré = arrêté (aucun ne fusionne)',
    blueprint: 'Plus récent en haut  ╰● session principale (départ)  ├● tâche faite  ├◉ tâche en cours  ├─╯ agent lancé  ├─╮ rapporté (fusion)  une couleur par branche : vive = encore actif, pâle = terminé  ✗ échec  ■ arrêté (non fusionné)',
    standard: 'Plus récent en haut  ╰● session principale (départ)  ├● tâche faite  ├◉ tâche en cours  ├─╯ agent lancé  ├─╮ rapporté (fusion)  une couleur par branche  ✗ échec  ■ arrêté (non fusionné)',
    gitlog: 'Plus récent en haut  ╰● session principale (départ)  ├● tâche faite  ├◉ tâche en cours  ├─╯ agent lancé  ├─╮ rapporté (fusion)  une couleur par branche  ✗ échec  ■ arrêté (non fusionné)',
    pert: 'Plus récent en haut  ╰● session principale (départ ; le tronc est le chemin critique)  ├● tâche faite  ├◉ tâche en cours  ├─╯ agent lancé  ├─╮ remis (fusion)  ✗ interrompu = échec  ■ arrêté (non fusionné)',
    pcb: 'Plus récent en haut  ╰● session principale (U1)  ├● tâche faite  ├◉ tâche en cours  ├─╯ agent lancé (piste)  ├─╮ rapporté (soudure)  ✗ échec (circuit ouvert)  ■ arrêté (soudure sèche)',
  } as Record<Theme, string>,

  term: {
    now: (title: string) => `En cours  ${title}`,
    latest: 'Dernier rapport  ',
    roles: (list: string[]) => `Rôles  ${list.join('  ')}`,
  },

  pane: {
    pausedTitle: 'Agent Flow en pause',
    pausedNote: "Les tâches et les agents ne sont pas enregistrés. Tapez /agent-flow pour reprendre.",
    busy: 'au travail',
    idle: 'inactif',
    main: (label: string) => `Session principale : ${label}`,
  },

  commands: {
    agentFlow: { description: "Ouvre le panneau Agent Flow (tâches, flux des agents, progression) ; « off » met l'enregistrement en pause et ferme le panneau, relancez la commande pour reprendre", argumentHint: '[on|off]' },
    zoom: { description: "Change la taille de police d'Agent Flow : s, m, l, xl, ou + / -", argumentHint: '[+|-|s|m|l|xl]' },
    reset: { description: 'Efface les tâches et les agents enregistrés par le panneau Agent Flow' },
    theme: { description: "Change le thème d'Agent Flow : official, blueprint, standard, gitlog, pert, pcb ; sans argument, passe au suivant", argumentHint: '[official|blueprint|standard|gitlog|pert|pcb]' },
    lang: { description: "Change la langue du panneau Agent Flow ; auto suit le réglage language de Claude Code, sinon la langue du système", argumentHint: '[zh-TW|en|es|fr|de|pt-BR|ja|ko|auto]' },
  },

  replies: {
    switchUnknown: (arg: string) => `« ${arg} » inconnu. Utilisez on ou off ; sans argument, le panneau s'ouvre.`,
    alreadyPaused: 'Agent Flow est déjà en pause. Tapez /agent-flow pour reprendre.',
    paused: "Agent Flow en pause : panneau fermé, les tâches et les agents ne sont plus enregistrés (les nouvelles sessions restent aussi en pause). Tapez /agent-flow pour reprendre.",
    resumed: "Agent Flow a repris l'enregistrement ; panneau ouvert.",
    opened: 'Panneau Agent Flow ouvert.',
    zoom: (word: string, edge: 'max' | 'min' | '') => `Taille de police d'Agent Flow : ${word}${edge === 'max' ? ' (maximum)' : edge === 'min' ? ' (minimum)' : ''}`,
    reset: 'Agent Flow effacé.',
    themeUnknown: (arg: string) => `« ${arg} » inconnu. Utilisez official, blueprint, standard, gitlog, pert ou pcb.`,
    theme: (word: string) => `Thème d'Agent Flow : ${word}`,
    langFrom: { command: 'défini avec /agent-flow-lang', setting: 'suit le réglage language de Claude Code', system: 'suit la langue du système', default: 'par défaut' },
    langNow: (name: string, from: string, codes: string) => `Langue d'Agent Flow : ${name} (${from}). Disponibles : ${codes}, auto (suit le réglage language de Claude Code, sinon la langue du système).`,
    langSet: (name: string) => `Langue d'Agent Flow : ${name}.`,
    langAuto: (name: string, from: string) => `Langue d'Agent Flow de nouveau automatique : ${name} (${from}).`,
    langUnknown: (arg: string, codes: string) => `« ${arg} » inconnu. Utilisez ${codes} ou auto.`,
    langNextSession: 'Les descriptions des commandes changeront à la prochaine session.',
  },

  args: {
    themes: { official: ['officiel'], blueprint: ['plan bleu'], standard: ['standard'], gitlog: ['git log'], pert: ['chemin critique'], pcb: ['circuit imprimé', 'circuit imprime'] },
    zooms: { S: ['petit'], M: ['moyen'], L: ['grand'], XL: ['très grand', 'tres grand'] },
    bigger: ['plus grand'],
    smaller: ['plus petit'],
    on: ['ouvrir', 'reprendre', 'activer'],
    off: ['pause', 'mettre en pause', 'désactiver', 'desactiver'],
  },
} satisfies Words
