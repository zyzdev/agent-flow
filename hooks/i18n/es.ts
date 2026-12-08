// Spanish. Keys and shapes follow zh-TW.ts (Words); see the translation glossary and demo/intro.es.md for the terms.
import type { AgentStatus, TaskStatus, Theme, Zoom } from '../../types'

import type { Words } from './zh-TW'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX']
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

export default {
  htmlLang: 'es',
  stamp: 'bar',

  themes: { official: 'Oficio', blueprint: 'Plano', standard: 'Grafo Git estándar', gitlog: 'Git log', pert: 'Ruta crítica', pcb: 'Placa de circuito' } as Record<Theme, string>,
  zooms: { S: 'pequeño', M: 'mediano', L: 'grande', XL: 'extragrande' } as Record<Zoom, string>,

  status: { running: 'en ejecución', completed: 'informado', failed: 'fallido', stopped: 'detenido' } as Record<AgentStatus, string>,
  taskStatus: { pending: 'pendiente', in_progress: 'en curso', completed: 'hecha' } as Record<TaskStatus, string>,
  end: {
    official: { completed: 'INFORMADO', failed: 'RECHAZADO', stopped: 'RETIRADO' },
    blueprint: { completed: 'informado', failed: 'fallido', stopped: 'detenido' },
    standard: { completed: 'informado', failed: 'fallido', stopped: 'detenido' },
    gitlog: { completed: 'informado', failed: 'fallido', stopped: 'detenido' },
    pert: { completed: 'devuelto', failed: 'interrumpido', stopped: 'detenido' },
    pcb: { completed: 'informado', failed: 'fallido', stopped: 'detenido' },
  },
  closed: 'EXPEDIENTE CERRADO',

  blocks: {
    official: { tasks: 'Asuntos a tramitar', graph: 'Circuito de firmas', results: 'Observaciones de firma' },
    blueprint: { tasks: 'Tareas', graph: 'Grafo de ramas', results: 'Resultados' },
    standard: { tasks: 'Tareas', graph: 'Ramas', results: 'Resultados' },
    gitlog: { tasks: '# Tareas', graph: '# Ramas', results: '# Informes' },
    pert: { tasks: 'Tareas', graph: 'Diagrama de red', results: 'Informes' },
    pcb: { tasks: 'Tareas', graph: 'Pistas', results: 'Informes' },
  },

  tools: {
    Read: 'leyendo archivos',
    Edit: 'editando archivos',
    MultiEdit: 'editando archivos',
    Write: 'editando archivos',
    NotebookEdit: 'editando archivos',
    Bash: 'ejecutando comandos',
    Agent: 'lanzando agentes',
    Task: 'lanzando agentes',
    Grep: 'buscando',
    Glob: 'buscando',
    WebFetch: 'consultando la web',
    WebSearch: 'consultando la web',
    TaskCreate: 'actualizando tareas',
    TaskUpdate: 'actualizando tareas',
    TodoWrite: 'actualizando tareas',
    mcp__ccd_turn__update_plan: 'actualizando tareas',
  } as Record<string, string>,
  toolOther: 'usando herramientas',
  mainLabel: (tool: string) => tool || 'pensando',

  roles: {
    Explore: { name: 'Explorador', note: 'busca información' },
    'general-purpose': { name: 'General', note: 'hace de todo' },
    Plan: { name: 'Planificador', note: 'redacta planes' },
  } as Record<string, { name: string; note: string }>,
  roleEntry: (name: string, type: string, note: string) => `${name} = ${type} (${note})`,

  listNumber: (i: number) => (ROMAN[i] ? `${ROMAN[i]}.` : `${i + 1}.`),
  eventNumber: (i: number) => `${i + 1}`,
  list: (items: string[]) => items.join(', '),

  mainName: 'sesión principal',
  now: 'Ahora',
  emptyNote: 'La sesión principal es el tronco; cada agente lanzado abre una rama y se fusiona de vuelta al informar.',

  headline: {
    parallel: (n: number) => `${n} agentes ejecutándose a la vez`,
    oneRunning: (role: string, since: string) => `${role} en ejecución · ${since}`,
    failedAlert: (n: number, why: string) => `${n === 1 ? '1 agente falló' : `${n} agentes fallaron`}: ${why}`,
    stoppedAlert: (n: number, why: string) => `${n === 1 ? '1 agente se detuvo' : `${n} agentes se detuvieron`}: ${why}`,
    report: (role: string, status: string, why: string) => `${role}${status ? ` (${status})` : ''}: ${why}`,
    allDone: 'Todo listo',
    doneMeta: (tasks: number, agents: number, dur: string, failed: number) =>
      `${plural(tasks, 'tarea', 'tareas')}${agents ? ` · ${plural(agents, 'agente lanzado', 'agentes lanzados')}` : ''}${dur ? ` · duró ${dur}` : ''}${failed ? ` (${plural(failed, 'fallido', 'fallidos')})` : ''}`,
    mainBusy: (since: string) => `Sesión principal trabajando${since ? ` · ${since}` : ''}`,
    parallelTasks: (n: number, total: number) => `${n} tareas en paralelo (de ${total})`,
    taskOf: (num: number, total: number) => `Tarea ${num}/${total}`,
    doneOf: (done: number, total: number) => `${done}/${total} tareas hechas`,
    mainSolo: 'La sesión principal trabaja sola, aún sin agentes',
    allEnded: (n: number) => (n === 1 ? 'El agente lanzado ha terminado' : `Los ${n} agentes lanzados han terminado`),
    nothing: 'Aún no hay tareas ni agentes',
    idle: 'En espera',
  },

  fold: {
    none: 'ningún agente lanzado',
    allReported: (n: number) => (n === 1 ? '1 agente informó' : `los ${n} agentes informaron`),
    failed: (n: number) => plural(n, 'fallido', 'fallidos'),
    stopped: (n: number) => plural(n, 'detenido', 'detenidos'),
    short: (n: number, bad: string) => `${plural(n, 'agente', 'agentes')} · ${bad}`,
    long: (n: number, bad: string) => `${plural(n, 'agente lanzado', 'agentes lanzados')} (${bad})`,
  },

  graph: {
    mergedLanes: (n: number, roles: string) => `La rama de la derecha agrupa ${n}: ${roles}`,
    oneRunning: '1 agente en ejecución',
    numbered: (num: number, subject: string) => `${num}. ${subject}`,
    pertTitle: (num: string, subject: string) => `${num} ${subject}`,
    taskDoing: (time: string) => `en curso ${time}`,
    agentRunning: (time: string) => `ejecutando ${time}`,
    nowMark: '  ← ahora',
    merge: (who: string) => `fusionar ${who}`,
    failed: (who: string, why: string) => `${who} falló: ${why}`,
    noReason: 'sin motivo indicado',
    stopped: (who: string) => `^C ${who} (detenido)`,
    crit: 'crítica',
    tentative: 'crítica provisional',
    float: (t: string) => `holgura ${t}`,
    ends: {
      official: { completed: 'informado', failed: 'fallido', stopped: 'detenido' },
      blueprint: { completed: 'informado', failed: 'fallido', stopped: 'detenido' },
      standard: { completed: 'informado', failed: 'fallido', stopped: 'detenido' },
      gitlog: { completed: 'informado', failed: 'fallido', stopped: 'detenido' },
      pert: { completed: 'devuelto', failed: 'interrumpido (fallido)', stopped: 'detenido' },
      pcb: { completed: 'informado', failed: 'circuito abierto (fallido)', stopped: 'soldadura fría (detenido)' },
    },
    olderHidden: 'Anteriores ocultos',
    tasksHidden: (before: number, after: number) => `${[before ? `${before} arriba` : '', after ? `${after} abajo` : ''].filter(Boolean).join(', ')} sin mostrar`,
  },

  band: {
    now: (title: string) => `Ahora: ${title}`,
    signedAt: (place: string) => `Firmado en ${place}`,
    bottleneck: (names: string, live: boolean) => `${live ? 'Ahora retrasa' : 'Retrasó'} este lote: ${names}${live ? ' (provisional)' : ''}`,
    totalTime: (total: string, segs: number) => `Total ${total}${segs ? ` · ruta crítica de ${plural(segs, 'tramo', 'tramos')}` : ''}`,
    critTime: (total: string, most: string) => `Ruta crítica ${total}${most ? ` · el resto puede retrasarse hasta ${most}` : ''}`,
  },

  tasks: { empty: 'Aún no hay lista de tareas.' },

  results: {
    newestFirst: 'Recientes primero',
    empty: 'Cuando los agentes informen, aquí aparecerán sus resúmenes y los motivos de fallo.',
    more: (n: number) => (n === 1 ? '1 informe anterior más' : `${n} informes anteriores más`),
    pertFailed: 'Interrumpido: ',
    pertStopped: 'Detenido: ',
  },

  titleBlock: { project: 'Proyecto', local: 'local', tasks: 'Tareas', sent: 'Agentes', time: 'Tiempo', failed: 'Fallidos' },

  legend: {
    official: { trunk: 'Tronco = sesión principal', branch: 'Rama = agente lanzado, un color cada una', doing: 'Tarea en curso', done: 'Tarea hecha', running: 'En ejecución', seal: 'Sello rojo = informado', reject: 'Rechazado = fallido', withdraw: 'Retirado = detenido' },
    pert: { crit: 'Ruta crítica (decide cuándo termina el lote; tronco = sesión principal)', normal: 'Otras actividades', tentative: 'Ruta crítica provisional (aún en ejecución)', event: 'Evento', failed: 'Interrumpido = fallido', stopped: 'Detenido', float: 'Holgura = cuánto puede retrasarse sin retrasar el lote' },
    pcb: { trunk: 'Tronco U1 = sesión principal', trace: 'Pista = agente lanzado', joint: 'Soldadura = informado', led: 'LED = en ejecución', open: 'Circuito abierto = fallido', cold: 'Soldadura fría = detenido', bottom: 'Capa inferior (discontinua)' },
    blueprint: { trunk: 'Tronco = sesión principal', colors: 'Un color por rama', running: 'En ejecución (gruesa)', done: 'Informado (fina, tenue)', failed: 'Rojo de revisión = fallido', stopped: 'Ámbar = detenido', dim: 'Línea de cota de duración', dot: 'Punto de tarea' },
    standard: { trunk: 'Tronco = sesión principal', colors: 'Un color por rama', merge: 'Punto de fusión = informado', running: 'En ejecución (círculo hueco)', failed: 'Fallido', stopped: 'Detenido', dot: 'Punto de tarea' },
    gitlog: ['# * informado / fusionado', '█ en ejecución', '! fallido', 'x detenido (^C)', '| tronco = sesión principal', '/ \\ _ lanzar y fusionar, un color por rama'],
    gap: '\u2002\u2002',
    roles: 'Roles:',
  },

  alt: {
    who: (role: string, desc: string) => `${role} «${desc}»`,
    fromParent: (who: string) => `sale de ${who}`,
    fromTrunk: 'sale del tronco',
    merged: (into: string) => `fusionada de vuelta en ${into}`,
    trunk: 'el tronco',
    upper: 'una rama superior',
    notMerged: (status: string) => `${status}, sin fusionar`,
    branch: (who: string, src: string, end: string) => `${who} ${src}, ${end}`,
    branchSep: '; ',
    task: (num: number, subject: string, status: string) => `${num} ${subject} (${status})`,
    whole: (p: { main: string; live: boolean; title: string; meta: string; tasks: string; branches: string; alert: string }) =>
      `Agent Flow: ${p.main ? `sesión principal: ${p.main}. ` : ''}${p.live ? `Ahora «${p.title}»` : p.title} (${p.meta})${p.tasks ? `. Tareas: ${p.tasks}` : ''}${p.branches ? `. Ramas: ${p.branches}` : ''}${p.alert ? `. ${p.alert}` : ''}`,
  },

  termLegend: {
    official: 'Lo más reciente arriba  ╰● sesión principal (inicio)  ├● tarea hecha  ├◉ tarea en curso  ├─╯ agente lanzado (un color por rama)  ├─╮ rojo = informado (fusionado)  ✗ rechazado = fallido  ■ retirado = detenido (ninguno se fusiona)',
    blueprint: 'Lo más reciente arriba  ╰● sesión principal (inicio)  ├● tarea hecha  ├◉ tarea en curso  ├─╯ agente lanzado  ├─╮ informado (fusionado)  un color por rama: brillante = aún en ejecución, tenue = terminado  ✗ fallido  ■ detenido (sin fusionar)',
    standard: 'Lo más reciente arriba  ╰● sesión principal (inicio)  ├● tarea hecha  ├◉ tarea en curso  ├─╯ agente lanzado  ├─╮ informado (fusionado)  un color por rama  ✗ fallido  ■ detenido (sin fusionar)',
    gitlog: 'Lo más reciente arriba  ╰● sesión principal (inicio)  ├● tarea hecha  ├◉ tarea en curso  ├─╯ agente lanzado  ├─╮ informado (fusionado)  un color por rama  ✗ fallido  ■ detenido (sin fusionar)',
    pert: 'Lo más reciente arriba  ╰● sesión principal (inicio; el tronco es la ruta crítica)  ├● tarea hecha  ├◉ tarea en curso  ├─╯ agente lanzado  ├─╮ devuelto (fusionado)  ✗ interrumpido = fallido  ■ detenido (sin fusionar)',
    pcb: 'Lo más reciente arriba  ╰● sesión principal (U1)  ├● tarea hecha  ├◉ tarea en curso  ├─╯ agente lanzado (pista)  ├─╮ informado (soldadura)  ✗ fallido (circuito abierto)  ■ detenido (soldadura fría)',
  } as Record<Theme, string>,

  term: {
    now: (title: string) => `Ahora  ${title}`,
    latest: 'Último informe  ',
    roles: (list: string[]) => `Roles  ${list.join('  ')}`,
  },

  pane: {
    pausedTitle: 'Agent Flow en pausa',
    pausedNote: 'No se registran tareas ni agentes. Escribe /agent-flow para reanudar.',
    busy: 'trabajando',
    idle: 'en espera',
    main: (label: string) => `Sesión principal: ${label}`,
  },

  commands: {
    agentFlow: { description: 'Abre el panel de Agent Flow (tareas, flujo de agentes, progreso); "off" pausa el registro y cierra el panel; ejecútalo otra vez para reanudar', argumentHint: '[on|off]' },
    zoom: { description: 'Cambia el tamaño de letra de Agent Flow: s, m, l, xl, o + / -', argumentHint: '[+|-|s|m|l|xl]' },
    reset: { description: 'Borra las tareas y los agentes registrados por el panel de Agent Flow' },
    theme: { description: 'Cambia el tema de Agent Flow: official, blueprint, standard, gitlog, pert, pcb; sin argumento, pasa al siguiente', argumentHint: '[official|blueprint|standard|gitlog|pert|pcb]' },
    lang: { description: 'Cambia el idioma del panel de Agent Flow; auto sigue el ajuste language de Claude Code y, si no hay, el idioma del sistema', argumentHint: '[zh-TW|en|es|fr|de|pt-BR|ja|ko|auto]' },
  },

  replies: {
    switchUnknown: (arg: string) => `No reconozco «${arg}». Usa on u off; sin argumento se abre el panel.`,
    alreadyPaused: 'Agent Flow ya está en pausa. Escribe /agent-flow para reanudar.',
    paused: 'Agent Flow en pausa: panel cerrado, ya no registra tareas ni agentes (las sesiones nuevas también quedan en pausa). Escribe /agent-flow para reanudar.',
    resumed: 'Agent Flow vuelve a registrar; panel abierto.',
    opened: 'Panel de Agent Flow abierto.',
    zoom: (word: string, edge: 'max' | 'min' | '') => `Tamaño de letra de Agent Flow: ${word}${edge === 'max' ? ' (el máximo)' : edge === 'min' ? ' (el mínimo)' : ''}`,
    reset: 'Agent Flow borrado.',
    themeUnknown: (arg: string) => `No reconozco «${arg}». Usa official, blueprint, standard, gitlog, pert o pcb.`,
    theme: (word: string) => `Tema de Agent Flow: ${word}`,
    langFrom: { command: 'elegido con /agent-flow-lang', setting: 'según el ajuste language de Claude Code', system: 'según el idioma del sistema', default: 'predeterminado' },
    langNow: (name: string, from: string, codes: string) => `Idioma de Agent Flow: ${name} (${from}). Disponibles: ${codes}, auto (según el ajuste language de Claude Code o, si no hay, el idioma del sistema).`,
    langSet: (name: string) => `Idioma de Agent Flow: ${name}.`,
    langAuto: (name: string, from: string) => `Idioma de Agent Flow de vuelta en automático: ${name} (${from}).`,
    langUnknown: (arg: string, codes: string) => `No reconozco «${arg}». Usa ${codes} o auto.`,
    langNextSession: 'Las descripciones de los comandos cambian en la próxima sesión.',
  },

  args: {
    themes: {
      official: ['oficio'],
      blueprint: ['plano'],
      standard: ['estándar', 'estandar'],
      gitlog: ['git log'],
      pert: ['ruta crítica', 'ruta critica'],
      pcb: ['placa de circuito', 'placa'],
    },
    zooms: { S: ['pequeño', 'pequeno', 'pequeña'], M: ['mediano', 'mediana'], L: ['grande'], XL: ['extragrande', 'extra grande', 'muy grande'] },
    bigger: ['más grande', 'mas grande', 'aumentar'],
    smaller: ['más pequeño', 'mas pequeño', 'mas pequeno', 'reducir'],
    on: ['abrir', 'activar', 'reanudar'],
    off: ['pausar', 'pausa', 'desactivar', 'cerrar'],
  },
} satisfies Words
