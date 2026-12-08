// Brazilian Portuguese. Keys and shapes follow zh-TW.ts (Words); see the translation glossary and demo/intro.pt-BR.md for the terms.
import type { AgentStatus, TaskStatus, Theme, Zoom } from '../../types'

import type { Words } from './zh-TW'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX']
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

export default {
  htmlLang: 'pt-BR',
  stamp: 'bar',

  themes: { official: 'Ofício', blueprint: 'Planta', standard: 'Grafo Git padrão', gitlog: 'Git log', pert: 'Caminho crítico', pcb: 'Placa de circuito' } as Record<Theme, string>,
  zooms: { S: 'pequeno', M: 'médio', L: 'grande', XL: 'extragrande' } as Record<Zoom, string>,

  status: { running: 'rodando', completed: 'relatado', failed: 'falhou', stopped: 'parado' } as Record<AgentStatus, string>,
  taskStatus: { pending: 'a fazer', in_progress: 'em andamento', completed: 'concluída' } as Record<TaskStatus, string>,
  end: {
    official: { completed: 'RELATADO', failed: 'INDEFERIDO', stopped: 'RETIRADO' },
    blueprint: { completed: 'relatado', failed: 'falhou', stopped: 'parado' },
    standard: { completed: 'relatado', failed: 'falhou', stopped: 'parado' },
    gitlog: { completed: 'relatado', failed: 'falhou', stopped: 'parado' },
    pert: { completed: 'devolvido', failed: 'interrompido', stopped: 'parado' },
    pcb: { completed: 'relatado', failed: 'falhou', stopped: 'parado' },
  },
  closed: 'CASO ENCERRADO',

  blocks: {
    official: { tasks: 'Itens a tratar', graph: 'Tramitação', results: 'Pareceres da tramitação' },
    blueprint: { tasks: 'Tarefas', graph: 'Grafo de branches', results: 'Resultados' },
    standard: { tasks: 'Tarefas', graph: 'Branches', results: 'Resultados' },
    gitlog: { tasks: '# Tarefas', graph: '# Branches', results: '# Relatórios' },
    pert: { tasks: 'Tarefas', graph: 'Diagrama de rede', results: 'Relatórios' },
    pcb: { tasks: 'Tarefas', graph: 'Trilhas', results: 'Relatórios' },
  },

  tools: {
    Read: 'lendo arquivos',
    Edit: 'editando arquivos',
    MultiEdit: 'editando arquivos',
    Write: 'editando arquivos',
    NotebookEdit: 'editando arquivos',
    Bash: 'executando comandos',
    Agent: 'disparando agentes',
    Task: 'disparando agentes',
    Grep: 'buscando',
    Glob: 'buscando',
    WebFetch: 'consultando a web',
    WebSearch: 'consultando a web',
    TaskCreate: 'atualizando tarefas',
    TaskUpdate: 'atualizando tarefas',
    TodoWrite: 'atualizando tarefas',
    mcp__ccd_turn__update_plan: 'atualizando tarefas',
  } as Record<string, string>,
  toolOther: 'usando ferramentas',
  mainLabel: (tool: string) => tool || 'pensando',

  roles: {
    Explore: { name: 'Explorador', note: 'pesquisa informações' },
    'general-purpose': { name: 'Geral', note: 'faz de tudo' },
    Plan: { name: 'Planejador', note: 'elabora planos' },
  } as Record<string, { name: string; note: string }>,
  roleEntry: (name: string, type: string, note: string) => `${name} = ${type} (${note})`,

  listNumber: (i: number) => (ROMAN[i] ? `${ROMAN[i]}.` : `${i + 1}.`),
  eventNumber: (i: number) => `${i + 1}`,
  list: (items: string[]) => items.join(', '),

  mainName: 'sessão principal',
  now: 'Agora',
  emptyNote: 'A sessão principal é o tronco; cada agente disparado abre um branch e faz o merge de volta ao relatar.',

  headline: {
    parallel: (n: number) => `${n} agentes rodando ao mesmo tempo`,
    oneRunning: (role: string, since: string) => `${role} rodando · ${since}`,
    failedAlert: (n: number, why: string) => `${plural(n, 'agente falhou', 'agentes falharam')}: ${why}`,
    stoppedAlert: (n: number, why: string) => `${plural(n, 'agente parado', 'agentes parados')}: ${why}`,
    report: (role: string, status: string, why: string) => `${role}${status ? ` (${status})` : ''}: ${why}`,
    allDone: 'Tudo concluído',
    doneMeta: (tasks: number, agents: number, dur: string, failed: number) =>
      `${plural(tasks, 'tarefa', 'tarefas')}${agents ? ` · ${plural(agents, 'agente disparado', 'agentes disparados')}` : ''}${dur ? ` · levou ${dur}` : ''}${failed ? ` (${plural(failed, 'falhou', 'falharam')})` : ''}`,
    mainBusy: (since: string) => `Sessão principal trabalhando${since ? ` · ${since}` : ''}`,
    parallelTasks: (n: number, total: number) => `${n} tarefas em paralelo (de ${total})`,
    taskOf: (num: number, total: number) => `Tarefa ${num}/${total}`,
    doneOf: (done: number, total: number) => `${done}/${total} tarefas concluídas`,
    mainSolo: 'Sessão principal trabalhando sozinha, nenhum agente ainda',
    allEnded: (n: number) => (n === 1 ? 'O agente disparado terminou' : `Os ${n} agentes disparados terminaram`),
    nothing: 'Nenhuma tarefa nem agente ainda',
    idle: 'Ociosa',
  },

  fold: {
    none: 'nenhum agente disparado',
    allReported: (n: number) => (n === 1 ? '1 agente relatou' : `os ${n} agentes relataram`),
    failed: (n: number) => `${n} ${n === 1 ? 'falhou' : 'falharam'}`,
    stopped: (n: number) => `${n} ${n === 1 ? 'parado' : 'parados'}`,
    short: (n: number, bad: string) => `${plural(n, 'agente', 'agentes')} · ${bad}`,
    long: (n: number, bad: string) => `${plural(n, 'agente disparado', 'agentes disparados')} (${bad})`,
  },

  graph: {
    mergedLanes: (n: number, roles: string) => `O branch mais à direita reúne ${n}: ${roles}`,
    oneRunning: '1 agente rodando',
    numbered: (num: number, subject: string) => `${num}. ${subject}`,
    pertTitle: (num: string, subject: string) => `${num} ${subject}`,
    taskDoing: (time: string) => `em andamento ${time}`,
    agentRunning: (time: string) => `rodando ${time}`,
    nowMark: '  ← agora',
    merge: (who: string) => `merge ${who}`,
    failed: (who: string, why: string) => `${who} falhou: ${why}`,
    noReason: 'sem motivo informado',
    stopped: (who: string) => `^C ${who} (parado)`,
    crit: 'crítico',
    tentative: 'crítico provisório',
    float: (t: string) => `folga ${t}`,
    ends: {
      official: { completed: 'relatado', failed: 'falhou', stopped: 'parado' },
      blueprint: { completed: 'relatado', failed: 'falhou', stopped: 'parado' },
      standard: { completed: 'relatado', failed: 'falhou', stopped: 'parado' },
      gitlog: { completed: 'relatado', failed: 'falhou', stopped: 'parado' },
      pert: { completed: 'devolvido', failed: 'interrompido (falhou)', stopped: 'parado' },
      pcb: { completed: 'relatado', failed: 'circuito aberto (falhou)', stopped: 'solda fria (parado)' },
    },
    olderHidden: 'Antigos ocultos',
    tasksHidden: (before: number, after: number) => `${[before ? `${before} acima` : '', after ? `${after} abaixo` : ''].filter(Boolean).join(', ')} ocultas`,
  },

  band: {
    now: (title: string) => `Agora: ${title}`,
    signedAt: (place: string) => `Assinado em ${place}`,
    bottleneck: (names: string, live: boolean) => `${live ? 'Segurando' : 'Segurou'} este lote: ${names}${live ? ' (provisório)' : ''}`,
    totalTime: (total: string, segs: number) => `Total ${total}${segs ? ` · caminho crítico em ${plural(segs, 'trecho', 'trechos')}` : ''}`,
    critTime: (total: string, most: string) => `Caminho crítico ${total}${most ? ` · o resto pode atrasar até ${most}` : ''}`,
  },

  tasks: { empty: 'Ainda não há lista de tarefas.' },

  results: {
    newestFirst: 'Recentes primeiro',
    empty: 'Quando os agentes relatarem, os resumos e motivos de falha aparecem aqui.',
    more: (n: number) => `mais ${plural(n, 'relatório anterior', 'relatórios anteriores')}`,
    pertFailed: 'Interrompido: ',
    pertStopped: 'Parado: ',
  },

  titleBlock: { project: 'Projeto', local: 'local', tasks: 'Tarefas', sent: 'Agentes', time: 'Tempo', failed: 'Falhas' },

  legend: {
    official: { trunk: 'Tronco = sessão principal', branch: 'Branch = agente disparado, uma cor cada', doing: 'Tarefa em andamento', done: 'Tarefa concluída', running: 'Rodando', seal: 'Selo vermelho = relatado', reject: 'Indeferido = falhou', withdraw: 'Retirado = parado' },
    pert: { crit: 'Caminho crítico (define quando o lote termina; tronco = sessão principal)', normal: 'Outras atividades', tentative: 'Caminho crítico provisório (ainda rodando)', event: 'Evento', failed: 'Interrompido = falhou', stopped: 'Parado', float: 'Folga = quanto pode atrasar sem atrasar o lote' },
    pcb: { trunk: 'Tronco U1 = sessão principal', trace: 'Trilha = agente disparado', joint: 'Ponto de solda = relatado', led: 'LED = rodando', open: 'Circuito aberto = falhou', cold: 'Solda fria = parado', bottom: 'Camada inferior (tracejada)' },
    blueprint: { trunk: 'Tronco = sessão principal', colors: 'Uma cor por branch', running: 'Rodando (grossa)', done: 'Relatado (fina, apagada)', failed: 'Vermelho de revisão = falhou', stopped: 'Âmbar = parado', dim: 'Linha de cota de duração', dot: 'Ponto de tarefa' },
    standard: { trunk: 'Tronco = sessão principal', colors: 'Uma cor por branch', merge: 'Ponto de merge = relatado', running: 'Rodando (círculo vazado)', failed: 'Falhou', stopped: 'Parado', dot: 'Ponto de tarefa' },
    gitlog: ['# * relatado / merge', '█ rodando', '! falhou', 'x parado (^C)', '| tronco = sessão principal', '/ \\ _ disparo e merge, uma cor por branch'],
    gap: '\u2002\u2002',
    roles: 'Papéis:',
  },

  alt: {
    who: (role: string, desc: string) => `${role} "${desc}"`,
    fromParent: (who: string) => `saiu de ${who}`,
    fromTrunk: 'saiu do tronco',
    merged: (into: string) => `fez merge de volta em ${into}`,
    trunk: 'o tronco',
    upper: 'um branch ancestral',
    notMerged: (status: string) => `${status}, sem merge`,
    branch: (who: string, src: string, end: string) => `${who} ${src}, ${end}`,
    branchSep: '; ',
    task: (num: number, subject: string, status: string) => `${num} ${subject} (${status})`,
    whole: (p: { main: string; live: boolean; title: string; meta: string; tasks: string; branches: string; alert: string }) =>
      `Agent Flow: ${p.main ? `sessão principal: ${p.main}. ` : ''}${p.live ? `Agora "${p.title}"` : p.title} (${p.meta})${p.tasks ? `. Tarefas: ${p.tasks}` : ''}${p.branches ? `. Branches: ${p.branches}` : ''}${p.alert ? `. ${p.alert}` : ''}`,
  },

  termLegend: {
    official: 'Mais recente no topo  ╰● sessão principal (início)  ├● tarefa concluída  ├◉ tarefa em andamento  ├─╯ agente disparado (uma cor por branch)  ├─╮ vermelho = relatado (merge)  ✗ indeferido = falhou  ■ retirado = parado (nenhum faz merge)',
    blueprint: 'Mais recente no topo  ╰● sessão principal (início)  ├● tarefa concluída  ├◉ tarefa em andamento  ├─╯ agente disparado  ├─╮ relatado (merge)  uma cor por branch: forte = ainda rodando, apagada = terminou  ✗ falhou  ■ parado (sem merge)',
    standard: 'Mais recente no topo  ╰● sessão principal (início)  ├● tarefa concluída  ├◉ tarefa em andamento  ├─╯ agente disparado  ├─╮ relatado (merge)  uma cor por branch  ✗ falhou  ■ parado (sem merge)',
    gitlog: 'Mais recente no topo  ╰● sessão principal (início)  ├● tarefa concluída  ├◉ tarefa em andamento  ├─╯ agente disparado  ├─╮ relatado (merge)  uma cor por branch  ✗ falhou  ■ parado (sem merge)',
    pert: 'Mais recente no topo  ╰● sessão principal (início; o tronco é o caminho crítico)  ├● tarefa concluída  ├◉ tarefa em andamento  ├─╯ agente disparado  ├─╮ devolvido (merge)  ✗ interrompido = falhou  ■ parado (sem merge)',
    pcb: 'Mais recente no topo  ╰● sessão principal (U1)  ├● tarefa concluída  ├◉ tarefa em andamento  ├─╯ agente disparado (trilha)  ├─╮ relatado (ponto de solda)  ✗ falhou (circuito aberto)  ■ parado (solda fria)',
  } as Record<Theme, string>,

  term: {
    now: (title: string) => `Agora  ${title}`,
    latest: 'Último relatório  ',
    roles: (list: string[]) => `Papéis  ${list.join('  ')}`,
  },

  pane: {
    pausedTitle: 'Agent Flow pausado',
    pausedNote: 'Não está registrando tarefas nem agentes. Digite /agent-flow para retomar.',
    busy: 'trabalhando',
    idle: 'ociosa',
    main: (label: string) => `Sessão principal: ${label}`,
  },

  commands: {
    agentFlow: { description: 'Abre o painel do Agent Flow (tarefas, fluxo dos agentes, progresso); "off" pausa o registro e fecha o painel, rode de novo para retomar', argumentHint: '[on|off]' },
    zoom: { description: 'Muda o tamanho da fonte do Agent Flow: s, m, l, xl, ou + / -', argumentHint: '[+|-|s|m|l|xl]' },
    reset: { description: 'Limpa as tarefas e os agentes registrados pelo painel do Agent Flow' },
    theme: { description: 'Troca o tema do Agent Flow: official, blueprint, standard, gitlog, pert, pcb; sem argumento, passa para o próximo', argumentHint: '[official|blueprint|standard|gitlog|pert|pcb]' },
    lang: { description: 'Muda o idioma do painel do Agent Flow; auto segue a configuração language do Claude Code ou, sem ela, o idioma do sistema', argumentHint: '[zh-TW|en|es|fr|de|pt-BR|ja|ko|auto]' },
  },

  replies: {
    switchUnknown: (arg: string) => `"${arg}" não reconhecido. Use on ou off (ou ligar, desligar); sem argumento, o painel abre.`,
    alreadyPaused: 'O Agent Flow já está pausado. Digite /agent-flow para retomar.',
    paused: 'Agent Flow pausado: painel fechado, sem registrar tarefas nem agentes (novas sessões também ficam pausadas). Digite /agent-flow para retomar.',
    resumed: 'O Agent Flow voltou a registrar; painel aberto.',
    opened: 'Painel do Agent Flow aberto.',
    zoom: (word: string, edge: 'max' | 'min' | '') => `Tamanho da fonte do Agent Flow: ${word}${edge === 'max' ? ' (máximo)' : edge === 'min' ? ' (mínimo)' : ''}`,
    reset: 'Agent Flow limpo.',
    themeUnknown: (arg: string) => `"${arg}" não reconhecido. Use official, blueprint, standard, gitlog, pert ou pcb.`,
    theme: (word: string) => `Tema do Agent Flow: ${word}`,
    langFrom: { command: 'definido com /agent-flow-lang', setting: 'seguindo a configuração language do Claude Code', system: 'seguindo o idioma do sistema', default: 'padrão' },
    langNow: (name: string, from: string, codes: string) => `Idioma do Agent Flow: ${name} (${from}). Disponíveis: ${codes}, auto (segue a configuração language do Claude Code ou, sem ela, o idioma do sistema).`,
    langSet: (name: string) => `Idioma do Agent Flow: ${name}.`,
    langAuto: (name: string, from: string) => `Idioma do Agent Flow de volta ao automático: ${name} (${from}).`,
    langUnknown: (arg: string, codes: string) => `"${arg}" não reconhecido. Use ${codes} ou auto.`,
    langNextSession: 'As descrições dos comandos mudam na próxima sessão.',
  },

  args: {
    themes: {
      official: ['ofício', 'oficio'],
      blueprint: ['planta'],
      standard: ['padrão', 'padrao'],
      gitlog: ['git log'],
      pert: ['caminho crítico', 'caminho critico'],
      pcb: ['placa de circuito', 'placa'],
    },
    zooms: { S: ['pequeno'], M: ['médio', 'medio'], L: ['grande'], XL: ['extragrande', 'muito grande'] },
    bigger: ['maior', 'aumentar'],
    smaller: ['menor', 'diminuir'],
    on: ['ligar', 'abrir', 'retomar'],
    off: ['desligar', 'pausar'],
  },
} satisfies Words
