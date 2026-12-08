import { atom, read, update } from 'claude-code'
import type { CoreEngineInterface, Register, StateDollar } from 'claude-code'

import type { FlowAgent, Lang, LangFrom, Task, TaskStatus, Theme, Zoom } from '../types'

import { MAIN_STALE_MS, buildFlow, buildGraph, headline, keyOf, mainLabel, roleLegend, textGraph, toolWord } from './graph'
import type { View } from './graph'
import { TERM, runsOf, toneStyle, wrapCols } from './term'
import { THEMES, altText, fitDashboard } from './svg'
import { LANGS, LANG_NAME, argTable, langOfLocale, langOfSetting, parseLang, words } from './i18n'

const PANE = 'agent-flow'
const TITLE = 'Agent Flow'

// 欄位改了就換 shape 標籤：舊版本存下的值會被當成初始值，而不是讀成錯的形狀。
const tasks = atom({ plugin: 'agent-flow', key: 'tasks' } as const, [], {
  shape: 'tasks-2',
})
const agents = atom({ plugin: 'agent-flow', key: 'agents' } as const, [], {
  shape: 'agents-2',
})
const now = atom({ plugin: 'agent-flow', key: 'now' } as const, 0)
// 主 session 自己的迴圈是否在處理（思考或用工具）：on＝這一輪還沒結束，tool＝正在用的工具白話名稱，at＝最後一次有事件的時間
const main = atom({ plugin: 'agent-flow', key: 'main' } as const, { on: false, tool: '', at: 0 })
const zoom = atom({ plugin: 'agent-flow', key: 'zoom' } as const, 'M' as Zoom)
const ZOOMS: Zoom[] = ['S', 'M', 'L', 'XL']
// 外觀跟字級一樣存在 atom 裡；/agent-flow-reset 不清掉它
const theme = atom({ plugin: 'agent-flow', key: 'theme' } as const, 'official' as Theme)
// 專案資料夾名：藍晒圖的標題欄、公文的「簽於」
const place = atom({ plugin: 'agent-flow', key: 'place' } as const, '')
// 暫停（/agent-flow 關）：面板收起、不再記錄新的任務、代理與主 session 狀態。
// 存在外掛自己的儲存區（跨 session），新開的 session 也維持暫停；atom 是這個 session 的副本，讀起來快
const paused = atom({ plugin: 'agent-flow', key: 'paused' } as const, false)
const PAUSE_KEY = 'paused'
// 面板的語言：atom 是這個 session 用的語言（畫面讀它）；外掛儲存區只存 /agent-flow-lang 設定的值（跨 session）
// session 開始前（語言還沒決定）也用英文，跟「什麼都讀不到」時一致
const language = atom({ plugin: 'agent-flow', key: 'lang' } as const, 'en' as Lang)
// 語言是從哪裡決定的；不帶參數的 /agent-flow-lang 照實回報畫面正在用的語言，不重新讀設定
const languageFrom = atom({ plugin: 'agent-flow', key: 'langFrom' } as const, 'default' as LangFrom)
const LANG_KEY = 'lang'
// 面板的格數換成 CSS px：格寬、列高是程式碼字型的字寬與行高，從桌面 app 的實際畫面量得
const CELL_PX = 8.6
const ROW_PX = 19.5
// 偏好的縮放：字級越大，同樣的面板放得下的版面越少
const ZOOM_SCALE: Record<Zoom, number> = { S: 0.85, M: 1, L: 1.2, XL: 1.4 }

// 指令參數：8 種語言的詞加上固定的英文別名（小寫）；舊的中文詞在 zh-TW 字典裡，照樣有效
const EN_THEMES: Record<Theme, string[]> = { official: ['official'], blueprint: ['blueprint'], standard: ['standard', 'git'], gitlog: ['gitlog'], pert: ['pert'], pcb: ['pcb'] }
const EN_ZOOMS: Record<Zoom | '+' | '-', string[]> = { S: ['s'], M: ['m'], L: ['l'], XL: ['xl'], '+': ['+'], '-': ['-'] }
const EN_SWITCH: Record<'on' | 'off', string[]> = { on: ['on'], off: ['off'] }
export const THEME_NAMES = argTable(w => w.args.themes, EN_THEMES)
export const ZOOM_NAMES = argTable<Zoom | '+' | '-'>(w => ({ ...w.args.zooms, '+': w.args.bigger, '-': w.args.smaller }), EN_ZOOMS)
export const SWITCH_NAMES = argTable(w => ({ on: w.args.on, off: w.args.off }), EN_SWITCH)

export function nextZoom(cur: Zoom, arg: string): Zoom {
  const hit = ZOOM_NAMES.get(arg.trim().toLowerCase())
  if (hit && hit !== '+' && hit !== '-') return hit
  const i = ZOOMS.indexOf(cur)
  const step = hit === '-' ? -1 : 1
  return ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, i + step))] ?? cur
}

/** 不帶參數依序切換；帶名稱就直接換。認不得的名稱回 undefined */
export function nextTheme(cur: Theme, arg: string): Theme | undefined {
  const a = arg.trim().toLowerCase()
  if (!a) return THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length] ?? 'official'
  return THEME_NAMES.get(a)
}

async function changeTasks($: StateDollar, change: (list: Task[]) => Task[]) {
  await update($, tasks, change)
}

// 模組變數在重新載入時會重來，只拿來放計時器把手。
let tick: { cancel: () => void } | undefined

/** 每 2 秒對一次代理的狀態，並推進動畫的時間；暫停時停掉 */
function startTick($: Pick<CoreEngineInterface, 'state' | 'clock' | 'agent'>) {
  tick?.cancel()
  tick = $.clock.every(2000, async () => {
    const current = await read($, agents)
    const at = await $.clock.now()
    // 主 session 處理中也要更新 now（亮光與起伏的相位）；太久沒有事件就視為結束
    const m = await read($, main)
    const mainOn = m.on && at - m.at <= MAIN_STALE_MS
    if (m.on && !mainOn) await update($, main, () => ({ on: false, tool: '', at }))
    if (!current.some(a => a.status === 'running')) {
      if (mainOn) await update($, now, () => at)
      return
    }
    const live = await $.agent.list()
    const byId = new Map(live.map(info => [info.id, info]))
    await update($, agents, list =>
      list.map(a => {
        const info = byId.get(a.id)
        if (a.status !== 'running' || !info) return a
        const ended =
          info.taskStatus === 'completed'
            ? 'completed'
            : info.taskStatus === 'failed'
              ? 'failed'
              : info.taskStatus === 'killed'
                ? 'stopped'
                : undefined
        const label = info.label && info.label !== a.description ? firstLines(info.label) : a.summary
        return ended ? { ...a, status: ended, endedAt: at, summary: label } : { ...a, summary: label }
      }),
    )
    await update($, now, () => at)
  })
}

/** /agent-flow 的參數：空白或「開」＝on，「關」＝off，其他認不得 */
export function switchOf(arg: string): 'on' | 'off' | undefined {
  const a = arg.trim().toLowerCase()
  return a ? SWITCH_NAMES.get(a) : 'on'
}

/** 暫停：存進外掛儲存區（跨 session）、停掉計時器、收起面板；回傳原本是不是已經暫停 */
async function pause($: Pick<CoreEngineInterface, 'state' | 'clock' | 'store' | 'ui'>): Promise<boolean> {
  const was = await read($, paused)
  if (was) return true
  await $.store.set(PAUSE_KEY, true)
  await update($, paused, () => true)
  tick?.cancel()
  tick = undefined
  const at = await $.clock.now()
  await update($, main, () => ({ on: false, tool: '', at }))
  await $.ui.close({ id: PANE })
  return was
}

/** 恢復：清掉暫停、重新開始計時器並打開面板；回傳原本是不是暫停中 */
async function resume($: Pick<CoreEngineInterface, 'state' | 'clock' | 'agent' | 'store' | 'ui'>): Promise<boolean> {
  const was = await read($, paused)
  await $.store.delete(PAUSE_KEY)
  await update($, paused, () => false)
  if (was) startTick($)
  await $.ui.open({ id: PANE, title: TITLE })
  return was
}

// ---------- 語言 ----------


/** Claude Code 的 language 設定；讀不到（資料夾未受信任、讀取丟錯）就當沒設定 */
async function settingLang($: Pick<CoreEngineInterface, 'settings'>): Promise<Lang | undefined> {
  try {
    const got: unknown = await $.settings.read({ key: 'language' })
    const value = got && typeof got === 'object' && 'language' in got ? (got as { language: unknown }).language : got
    return langOfSetting(value)
  } catch {
    return undefined
  }
}

/**
 * 系統語言：只讀 macOS 的 AppleLanguages 第一個（偏好語言清單）。
 * Intl 不用：外掛環境裡它不反映系統（實測系統語言 zh-Hant-TW 的 Mac 給 en-US）。
 * 其他平台、讀取失敗或對應不到都當沒設定。
 */
async function systemLang($: Pick<CoreEngineInterface, 'session' | 'process'>): Promise<Lang | undefined> {
  try {
    const { platform } = await $.session.info()
    if (platform !== 'macos') return undefined
    const r = await $.process.run(['defaults', 'read', '-g', 'AppleLanguages'], { timeoutMs: 3000 })
    if (r.exitCode !== 0) return undefined
    return langOfLocale(/[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*/.exec(r.stdout)?.[0])
  } catch {
    return undefined
  }
}

/** 決定語言：/agent-flow-lang 設定的 > Claude Code 的 language 設定 > 系統語言 > 英文。儲存區的值認不得時當作沒設定 */
export async function resolveLang($: Pick<CoreEngineInterface, 'store' | 'settings' | 'session' | 'process'>): Promise<{ lang: Lang; from: LangFrom }> {
  const stored = await $.store.get(LANG_KEY)
  const set = typeof stored === 'string' ? parseLang(stored) : undefined
  if (set && set !== 'auto') return { lang: set, from: 'command' }
  const follow = await settingLang($)
  if (follow) return { lang: follow, from: 'setting' }
  const system = await systemLang($)
  if (system) return { lang: system, from: 'system' }
  return { lang: 'en', from: 'default' }
}

// 已註冊的指令：換語言時拆掉、依新語言的說明再註冊（模組變數在重新載入時會重來）
let commands: { dispose?: () => unknown }[] = []

/** 依語言註冊指令；回傳 false 表示這個 runtime 拆不掉舊的，說明要等下次 session */
async function registerCommands($: Pick<CoreEngineInterface, 'command'>, lang: Lang, again = false): Promise<boolean> {
  if (again) {
    if (!commands.length || commands.some(c => typeof c.dispose !== 'function')) return false
    try {
      for (const c of commands) await c.dispose?.()
    } catch {
      return false
    }
  }
  const C = words(lang).commands
  commands = [
    await $.command.register({ name: 'agent-flow', ...C.agentFlow }),
    await $.command.register({ name: 'agent-flow-zoom', ...C.zoom }),
    await $.command.register({ name: 'agent-flow-reset', ...C.reset }),
    await $.command.register({ name: 'agent-flow-theme', ...C.theme }),
    await $.command.register({ name: 'agent-flow-lang', ...C.lang }),
  ] as { dispose?: () => unknown }[]
  return true
}

const LANG_CODES = (w: ReturnType<typeof words>) => w.list([...LANGS])

// ---------- 任務清單的更新 ----------

type PlanItem = { content?: string; status?: string }
type PlanInput = {
  items?: PlanItem[]
  advance?: boolean
  done?: number[]
  start?: number
}

function asStatus(s: unknown): TaskStatus {
  return s === 'completed' || s === 'in_progress' ? s : 'pending'
}

function stamp(t: Task, status: TaskStatus, at: number): Task {
  return status === t.status
    ? t
    : {
        ...t,
        status,
        doneAt: status === 'completed' ? at : undefined,
        startedAt: status === 'in_progress' ? at : status === 'completed' ? t.startedAt : undefined,
      }
}

/** 清單整份重寫時，沿用同一列原本的開始時間 */
function startOf(status: TaskStatus, old: Task | undefined, at: number): number | undefined {
  if (status === 'in_progress') return old?.status === 'in_progress' ? (old.startedAt ?? at) : at
  return status === 'completed' ? old?.startedAt : undefined
}

function applyPlan(list: Task[], input: PlanInput, at: number): Task[] {
  const others = list.filter(t => t.source !== 'plan')
  let plan = list.filter(t => t.source === 'plan')

  if (Array.isArray(input.items)) {
    plan = input.items.map((item, i) => {
      const status = asStatus(item.status)
      const old = plan[i]
      return {
        id: `plan-${i}`,
        subject: String(item.content ?? ''),
        status,
        source: 'plan' as const,
        doneAt:
          status === 'completed' ? (old?.status === 'completed' ? old.doneAt : at) : undefined,
        startedAt: startOf(status, old, at),
      }
    })
  }
  const mark = (i: number, status: TaskStatus) => {
    const t = plan[i]
    if (t) plan[i] = stamp(t, status, at)
  }
  if (input.advance) {
    const cur = plan.findIndex(t => t.status === 'in_progress')
    if (cur >= 0) mark(cur, 'completed')
    mark(plan.findIndex((t, i) => i > cur && t.status === 'pending'), 'in_progress')
  }
  for (const n of input.done ?? []) mark(n - 1, 'completed')
  if (typeof input.start === 'number') mark(input.start - 1, 'in_progress')
  return [...others, ...plan]
}

type TodoItem = { content: string; status: string; activeForm?: string }

function applyTodos(list: Task[], todos: readonly TodoItem[], at: number): Task[] {
  const old = list.filter(t => t.source === 'todo')
  const fresh = todos.map((todo, i): Task => {
    const status = asStatus(todo.status)
    const prev = old[i]
    return {
      id: `todo-${i}`,
      subject: todo.content,
      activeForm: todo.activeForm,
      status,
      source: 'todo',
      doneAt:
        status === 'completed' ? (prev?.status === 'completed' ? prev.doneAt : at) : undefined,
      startedAt: startOf(status, prev, at),
    }
  })
  return [...list.filter(t => t.source !== 'todo'), ...fresh]
}

type TaskPatch = {
  taskId: string
  subject?: string
  activeForm?: string
  status?: string
}

function applyTaskUpdate(list: Task[], patch: TaskPatch, at: number): Task[] {
  if (patch.status === 'deleted') {
    return list.filter(t => !(t.source === 'task' && t.id === patch.taskId))
  }
  return list.map(t => {
    if (t.source !== 'task' || t.id !== patch.taskId) return t
    const next: Task = {
      ...t,
      subject: patch.subject ?? t.subject,
      activeForm: patch.activeForm ?? t.activeForm,
    }
    return patch.status ? stamp(next, asStatus(patch.status), at) : next
  })
}

function firstLines(text: string, max = 240): string {
  const flat = text.replace(/\s+/g, ' ').trim()
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat
}

// ---------- 終端機文字版：git log --graph 風格 ----------


// ---------- hooks ----------

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const { lang, from } = await resolveLang($)
    await update($, language, () => lang)
    await update($, languageFrom, () => from)
    await registerCommands($, lang)
    const folder = String(e.cwd ?? '').replace(/[\\/]+$/, '').split(/[\\/]/).pop() ?? ''
    await update($, place, () => folder)

    const off = (await $.store.get(PAUSE_KEY)) === true
    await update($, paused, () => off)
    if (!off) {
      void $.ui.open({ id: PANE, title: TITLE })
      startTick($)
    }

    return next(e)
  })

  // /agent-flow [開|關]：不帶參數或「開」＝打開面板（暫停中一併恢復）；「關」＝暫停
  on('command.run', { command: 'agent-flow' }, async ($, e) => {
    const R = words(await read($, language)).replies
    const want = switchOf(e.args)
    if (!want) return { text: R.switchUnknown(e.args.trim()) }
    if (want === 'off') {
      const was = await pause($)
      return { text: was ? R.alreadyPaused : R.paused }
    }
    const was = await resume($)

    return { text: was ? R.resumed : R.opened }
  })

  on('command.run', { command: 'agent-flow-zoom' }, async ($, e) => {
    const cur = await read($, zoom)
    const set = await update($, zoom, z => nextZoom(z ?? cur, e.args))

    const W = words(await read($, language))
    return { text: W.replies.zoom(W.zooms[set], set === 'XL' ? 'max' : set === 'S' ? 'min' : '') }
  })

  on('command.run', { command: 'agent-flow-reset' }, async $ => {
    await update($, tasks, () => [])
    await update($, agents, () => [])

    return { text: words(await read($, language)).replies.reset }
  })

  on('command.run', { command: 'agent-flow-theme' }, async ($, e) => {
    const cur = await read($, theme)
    const want = nextTheme(cur, e.args)
    const W = words(await read($, language))
    if (!want) return { text: W.replies.themeUnknown(e.args.trim()) }
    await update($, theme, () => want)

    return { text: W.replies.theme(W.themes[want]) }
  })

  // /agent-flow-lang [代碼|名稱|auto]：不帶參數說明目前語言與來源；auto 回到跟隨 Claude Code 的 language 設定
  on('command.run', { command: 'agent-flow-lang' }, async ($, e) => {
    const cur = await read($, language)
    const arg = e.args.trim()
    if (!arg) {
      const W = words(cur)
      return { text: W.replies.langNow(LANG_NAME[cur], W.replies.langFrom[await read($, languageFrom)], LANG_CODES(W)) }
    }
    const want = parseLang(arg)
    if (!want) {
      const W = words(cur)
      return { text: W.replies.langUnknown(arg, LANG_CODES(W)) }
    }
    if (want === 'auto') await $.store.delete(LANG_KEY)
    else await $.store.set(LANG_KEY, want)
    const { lang, from } = await resolveLang($)
    await update($, language, () => lang)
    await update($, languageFrom, () => from)
    const W = words(lang)
    const text = want === 'auto' ? W.replies.langAuto(LANG_NAME[lang], W.replies.langFrom[from]) : W.replies.langSet(LANG_NAME[lang])
    const fresh = lang === cur || (await registerCommands($, lang, true))
    return { text: fresh ? text : `${text}${W.replies.langNextSession}` }
  })

  // 主 session 的處理中：只算主迴圈（事件沒有 agentId）。子代理的事件不動這個狀態。
  on('turn.start', async ($, e, next) => {
    if (!e.agentId && !(await read($, paused))) {
      const at = await $.clock.now()
      await update($, main, () => ({ on: true, tool: '', at }))
      await update($, now, () => at)
    }

    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    const done = await next(e)
    if (!e.agentId && !(await read($, paused))) {
      const at = await $.clock.now()
      await update($, main, () => ({ on: false, tool: '', at }))
      await update($, now, () => at)
    }

    return done
  })

  on('tool.call', async ($, e, next) => {
    if (e.agentId || (await read($, paused))) return next(e)
    const at = await $.clock.now()
    // 只在這一輪還沒結束時更新：晚到的工具事件不會把結束的主 session 又喚醒
    await update($, main, m => (m.on ? { on: true, tool: e.tool, at } : m))
    // 存原本的工具名，畫面依語言翻成白話；工具名一直留到下一個工具或這一輪結束，不在工具之間來回閃
    const ran = await next(e)

    return ran
  })

  // 左欄：任務。支援 TaskCreate/TaskUpdate、TodoWrite，以及桌面 app 的計畫清單。
  on('tool.call', { tool: 'TaskCreate' }, async ($, e, next) => {
    const ran = await next(e)
    const id = (ran.result as { task?: { id?: string } } | undefined)?.task?.id
    if (id && !(await read($, paused))) {
      await update($, tasks, list => [
        ...list.filter(t => !(t.source === 'task' && t.id === id)),
        {
          id,
          subject: e.subject,
          activeForm: e.activeForm,
          status: 'pending' as const,
          source: 'task' as const,
          agentId: e.agentId,
        },
      ])
    }

    return ran
  })

  on('tool.call', { tool: 'TaskUpdate' }, async ($, e, next) => {
    const ran = await next(e)
    if (!ran.deny && !(await read($, paused))) {
      const at = await $.clock.now()
      await changeTasks($, list => applyTaskUpdate(list, e, at))
    }

    return ran
  })

  on('tool.call', { tool: 'TodoWrite' }, async ($, e, next) => {
    const ran = await next(e)
    if (!ran.deny && !(await read($, paused))) {
      const at = await $.clock.now()
      await changeTasks($, list => applyTodos(list, e.todos, at))
    }

    return ran
  })

  on('tool.call', { tool: 'mcp__ccd_turn__update_plan' }, async ($, e, next) => {
    const ran = await next(e)
    if (!ran.deny && !(await read($, paused))) {
      const at = await $.clock.now()
      await changeTasks($, list => applyPlan(list, e as PlanInput, at))
    }

    return ran
  })

  // 中欄：代理。派出時記下，回報時標成完成並留下摘要。
  on('agent.spawn', async ($, e, next) => {
    const started = await next(e)
    if (started.agentId && !(await read($, paused))) {
      const at = await $.clock.now()
      // 代理掛在派出當下進行中的任務底下；孫代理沿用父代理的任務
      const parent = e.parentAgentId ? (await read($, agents)).find(a => a.id === e.parentAgentId) : undefined
      // 並行任務：引擎不會說代理是替哪個任務做的，所以優先掛在還沒有執行中代理的進行中任務，讓並行的代理分開掛
      const list = await read($, agents)
      const doing = (await read($, tasks)).filter(t => t.status === 'in_progress')
      const busy = (t: Task) => list.some(a => a.status === 'running' && a.taskKey === keyOf(t) && !a.parentId)
      const active = doing.find(t => !busy(t)) ?? doing[0]
      const agent: FlowAgent = {
        taskKey: parent ? parent.taskKey : active ? keyOf(active) : undefined,
        id: started.agentId,
        description: e.description || firstLines(e.prompt, 60),
        type: e.subagentType,
        parentId: e.parentAgentId,
        model: started.model,
        status: 'running',
        startedAt: at,
      }
      await update($, agents, list => [...list.filter(a => a.id !== agent.id), agent].slice(-100))
      await update($, now, () => at)
    }

    return started
  })

  // 暫停時也照樣把已經記下的代理標成結束（只改已有的那一筆，不新增），恢復後才不會一直顯示「執行中」
  on('agent.report', async ($, e, next) => {
    const delivered = await next(e)
    const at = await $.clock.now()
    await update($, agents, list =>
      list.map(a =>
        a.id === e.agentId
          ? {
              ...a,
              status: e.status,
              endedAt: at,
              summary: e.text ? firstLines(e.text) : a.summary,
            }
          : a,
      ),
    )

    return delivered
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const els = $.ui.resolve(e)
    const { Box, Text } = els
    // 暫停中被打開（例如從介面重新開啟面板）：只說明怎麼恢復，不畫舊的資料
    const lang = await read($, language)
    const W = words(lang)
    if (await read($, paused)) {
      return (
        <Box flexDirection="column">
          <Text bold>{W.pane.pausedTitle}</Text>
          <Text dimColor>{W.pane.pausedNote}</Text>
        </Box>
      )
    }
    const Svg = e.surface !== 'terminal' && 'Svg' in els ? els.Svg : undefined
    const taskList = await read($, tasks)
    const agentList = await read($, agents)
    await read($, now) // 訂閱計時器，讓耗時與動畫相位跟著更新
    const clock = await $.clock.now()
    const m = await read($, main)
    const look = await read($, theme)
    const folder = await read($, place)
    const working = m.on && clock - m.at <= MAIN_STALE_MS
    const view: View = { tasks: taskList, agents: agentList, now: clock, main: working ? { tool: m.tool ? toolWord(m.tool, lang) : '' } : undefined, theme: look, place: folder, lang }
    const graph = buildGraph(view)
    const flow = buildFlow(view, graph)
    const hl = headline(flow, view)

    const placement = e.props.placement
    const size = await read($, zoom)
    // 介面不會依標記尺寸開框，要明確給 CSS px；留一點餘裕免得出現捲軸
    const slotW = Math.max(240, Math.floor(e.props.bodyColumns * CELL_PX) - 8)
    const slotH = Math.max(200, Math.floor(e.props.scroll.bodyRows * ROW_PX) - 8)
    const mainWord = view.main ? W.pane.main(mainLabel(view.main, lang)) : ''
    const state = flow.running.length || working ? W.pane.busy : W.pane.idle

    // ---- 縮小成 widget：一眼看懂 ----
    const glance = (
      <Box flexDirection="column">
        <Text bold color="claude">
          ◆ Agent Flow · {state}
        </Text>
        <Text bold wrap="truncate-end">
          {hl.live ? W.band.now(hl.title) : hl.title}
        </Text>
        <Text dimColor wrap="truncate-end">
          {hl.meta}
        </Text>
        {working && (
          <Text color="claude" wrap="truncate-end">
            {mainWord}
          </Text>
        )}
      </Box>
    )

    // ---- 有 SVG 的介面：一整張分支圖；放不下時各區塊只顯示最新的一段，不捲動 ----
    const canvas = Svg ? fitDashboard(view, slotW, slotH, ZOOM_SCALE[size]) : undefined
    const rich =
      Svg && canvas ? (
        // 不開互動模式：互動模式的框會吃掉滑鼠滾輪，面板就捲不動；動畫在圖片模式照樣會跑
        <Svg source={canvas.source} alt={altText(view)} width={canvas.width} height={canvas.height} />
      ) : undefined

    // ---- 終端機：git log --graph 風格的文字線 ----
    // 文字框的可用格數：面板寬扣掉圓角框兩側的邊與 paddingX
    const textCols = Math.max(20, e.props.bodyColumns - 4)
    const lines = textGraph(graph, view).map(row => (
      <Box flexDirection="column">
        <Text wrap="truncate-end">
          {runsOf(look, row.cells).map(part => (
            <Text {...part.style}>{part.text}</Text>
          ))}
          <Text {...toneStyle(look, row)}>{`  ${row.label}`}</Text>
        </Text>
        {row.sub &&
          // 摘要自己斷行，每一行前面都重畫還開著的分支；交給介面換行的話，第二行會從最左邊開始蓋掉分支
          wrapCols(row.sub.text, textCols - row.sub.graph.length - 4, 2).map(part => (
            <Text wrap="truncate-end">
              {runsOf(look, row.sub!.cells).map(cell => (
                <Text {...cell.style}>{cell.text}</Text>
              ))}
              <Text {...(row.tone === 'fail' ? toneStyle(look, row) : { dimColor: true })}>{`    ${part}`}</Text>
            </Text>
          ))}
      </Box>
    ))
    const roles = roleLegend(agentList, lang)
    const alert = hl.alert
    const text = (
      <Box flexDirection="column">
        <Text>
          <Text bold color={TERM[look].frame}>
            ◆ Agent Flow
          </Text>
          <Text dimColor>
            {'  '}
            {state}
          </Text>
        </Text>
        <Box flexDirection="column" borderStyle="round" borderColor={TERM[look].frame} paddingX={1}>
          <Text bold wrap="wrap">
            {hl.live ? W.term.now(hl.title) : hl.title}
          </Text>
          <Text dimColor wrap="wrap">
            {hl.meta}
          </Text>
          {alert ? (
            <Text color={alert.tone === 'fail' ? 'error' : 'warning'} wrap="truncate-end">
              {`${alert.tone === 'fail' ? '✗' : '■'} ${alert.text}`}
            </Text>
          ) : (
            hl.report && (
              <Text wrap="truncate-end">
                <Text dimColor>{W.term.latest}</Text>
                {hl.report.text}
              </Text>
            )
          )}
        </Box>
        <Box flexDirection="column" borderStyle="round" borderColor={TERM[look].frame} paddingX={1}>
          {graph.rows.length || graph.live ? lines : [<Text dimColor>{W.emptyNote}</Text>]}
        </Box>
        <Text dimColor wrap="wrap">
          {W.termLegend[look]}
        </Text>
        {roles.length > 0 && (
          <Text dimColor wrap="wrap">
            {W.term.roles(roles)}
          </Text>
        )}
      </Box>
    )

    return placement === 'widget' ? glance : (rich ?? text)
  })
}
