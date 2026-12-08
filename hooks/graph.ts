// 分支圖的資料模型：主 session 是主幹，派出代理＝從派它的人分出一條分支，回報＝合併回派它的人。
// 每個事件（任務開始、派出、回報、失敗或停止）佔一列，依發生先後由上往下排；
// 分支所在的欄依事件順序配給，同一批資料每次都得到同一種分配。SVG 畫布與終端機文字版共用這一份。
import type { AgentStatus, FlowAgent, Lang, Task, TaskStatus, Theme } from '../types'

import { words } from './i18n'

export type View = {
  tasks: Task[]
  agents: FlowAgent[]
  now: number
  /** 主 session 自己正在處理（思考或用工具）；tool 是白話的工具名，空字串就是在思考 */
  main?: { tool: string }
  theme?: Theme
  /** 專案資料夾名：藍晒圖標題欄、公文的「簽於」 */
  place?: string
  /** 面板的語言；缺省是繁體中文 */
  lang?: Lang
}

/** 超過這麼久沒有任何事件，就當主 session 已經結束（保險：漏了 turn.complete 也會回到靜止） */
export const MAIN_STALE_MS = 120_000

/** 工具名翻成白話（動詞片語）；不認得的統一說「使用工具」 */
export const toolWord = (tool: string, lang: Lang = 'zh-TW') => {
  const w = words(lang)
  return w.tools[tool] ?? w.toolOther
}
export const mainLabel = (m: { tool: string }, lang: Lang = 'zh-TW') => words(lang).mainLabel(m.tool)

export const keyOf = (t: Task) => `${t.source}:${t.id}`

// 角色友善名：畫面用友善名，原名放在圖例的角色對照；未知角色直接顯示原名
export const roleName = (type: string, lang: Lang = 'zh-TW') => words(lang).roles[type]?.name ?? type
export function roleLegend(agents: FlowAgent[], lang: Lang = 'zh-TW'): string[] {
  const w = words(lang)
  return [...new Set(agents.map(a => a.type))].flatMap(t => {
    const r = w.roles[t]
    return r ? [w.roleEntry(r.name, t, r.note)] : []
  })
}

export const STATUS_WORD: Record<AgentStatus, string> = words('zh-TW').status
export const TASK_WORD: Record<TaskStatus, string> = words('zh-TW').taskStatus

// ---------- 文字工具 ----------

export function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
    .replace(/[\u0000-\u001f\u007f\\]/g, ' ')
}

/** 英數字的寬度（em）：比例字約 0.56；字元圖整張用等寬字，Menlo 是 0.602 */
export const LATIN_EM = 0.56
export const MONO_EM = 0.602

/** 拉丁字的寬度（em）：一個固定值，或逐字查表 */
export type Em = number | ((ch: string) => number)

/**
 * 歐文 sans（EU_BODY 字型堆疊，macOS 上即 system-ui）逐字寬（em）：Chrome 以面板用到的 12–19px、tabular-nums
 * （面板的數字是等寬的）量得，取各字級的最大值。SF 在小字級字距較寬，所以不在大字級量。
 * 固定 0.56 對空格、i、l、t、標點估太寬，對大寫、數字與 m、w 又估太窄
 */
const SANS_TABLE: Record<string, number> = {
  '0': 0.63, '1': 0.63, '2': 0.63, '3': 0.63, '4': 0.63, '5': 0.63, '6': 0.63, '7': 0.63, '8': 0.63, '9': 0.63,
  a: 0.56, b: 0.62, c: 0.56, d: 0.62, e: 0.58, f: 0.37, g: 0.61, h: 0.59, i: 0.25, j: 0.25, k: 0.55, l: 0.26, m: 0.88, n: 0.59, o: 0.6, p: 0.62, q: 0.61, r: 0.4, s: 0.52, t: 0.37, u: 0.59, v: 0.55, w: 0.78, x: 0.53, y: 0.55, z: 0.54,
  A: 0.68, B: 0.66, C: 0.72, D: 0.73, E: 0.6, F: 0.58, G: 0.75, H: 0.75, I: 0.27, J: 0.54, K: 0.66, L: 0.57, M: 0.88, N: 0.75, O: 0.78, P: 0.64, Q: 0.78, R: 0.66, S: 0.64, T: 0.64, U: 0.74, V: 0.68, W: 0.97, X: 0.68, Y: 0.66, Z: 0.67,
  ' ': 0.29, '·': 0.3, '.': 0.3, ',': 0.3, ':': 0.3, ';': 0.3, "'": 0.3, '!': 0.32, '-': 0.48, '(': 0.39, ')': 0.39, '/': 0.31, '…': 0.81, 'é': 0.58, 'è': 0.58, 'ê': 0.58,
  'ë': 0.58, 'à': 0.56, 'â': 0.56, 'ä': 0.56, 'ô': 0.6, 'ö': 0.6, 'û': 0.59, 'ü': 0.59, 'ù': 0.59, 'ç': 0.56, 'ã': 0.56, 'õ': 0.6, 'ñ': 0.59, 'í': 0.25, 'ó': 0.6, 'ú': 0.59,
  'á': 0.56, 'ß': 0.63, 'ø': 0.6, 'œ': 0.98, 'æ': 0.91, 'É': 0.6, 'È': 0.6, 'À': 0.68, 'Ä': 0.68, 'Ö': 0.78, 'Ü': 0.74, 'Ç': 0.72, '@': 0.92, '%': 0.93, '&': 0.72, '+': 0.63,
  '=': 0.63, '?': 0.52, '"': 0.48, '_': 0.55, '<': 0.63, '>': 0.63, '×': 0.63,
}
/** 同上，粗體 */
const SANS_BOLD_TABLE: Record<string, number> = {
  '0': 0.68, '1': 0.68, '2': 0.68, '3': 0.68, '4': 0.68, '5': 0.68, '6': 0.68, '7': 0.68, '8': 0.68, '9': 0.68,
  a: 0.59, b: 0.66, c: 0.59, d: 0.66, e: 0.61, f: 0.42, g: 0.65, h: 0.64, i: 0.29, j: 0.29, k: 0.61, l: 0.3, m: 0.94, n: 0.63, o: 0.62, p: 0.65, q: 0.65, r: 0.44, s: 0.56, t: 0.42, u: 0.63, v: 0.59, w: 0.85, x: 0.59, y: 0.6, z: 0.57,
  A: 0.74, B: 0.7, C: 0.75, D: 0.75, E: 0.63, F: 0.6, G: 0.77, H: 0.79, I: 0.32, J: 0.61, K: 0.71, L: 0.6, M: 0.91, N: 0.77, O: 0.79, P: 0.68, Q: 0.79, R: 0.7, S: 0.68, T: 0.67, U: 0.77, V: 0.73, W: 1.01, X: 0.73, Y: 0.71, Z: 0.68,
  ' ': 0.26, '·': 0.35, '.': 0.35, ',': 0.35, ':': 0.35, ';': 0.35, "'": 0.35, '!': 0.36, '-': 0.49, '(': 0.43, ')': 0.43, '/': 0.34, '…': 0.96, 'é': 0.61, 'è': 0.61, 'ê': 0.61,
  'ë': 0.61, 'à': 0.59, 'â': 0.59, 'ä': 0.59, 'ô': 0.62, 'ö': 0.62, 'û': 0.63, 'ü': 0.63, 'ù': 0.63, 'ç': 0.59, 'ã': 0.59, 'õ': 0.62, 'ñ': 0.63, 'í': 0.29, 'ó': 0.62, 'ú': 0.63,
  'á': 0.59, 'ß': 0.69, 'ø': 0.62, 'œ': 0.99, 'æ': 0.93, 'É': 0.63, 'È': 0.63, 'À': 0.74, 'Ä': 0.74, 'Ö': 0.79, 'Ü': 0.77, 'Ç': 0.75, '@': 0.93, '%': 1.04, '&': 0.75, '+': 0.68,
  '=': 0.68, '?': 0.56, '"': 0.57, '_': 0.59, '<': 0.68, '>': 0.68, '×': 0.68,
}
/** 歐洲語言的 body 字（不是公文標題、不是等寬字）用這個量；表上沒有的字用 0.65 */
export const SANS_EM = (ch: string): number => SANS_TABLE[ch] ?? 0.65
/** 歐洲語言的粗體 body 字（角色名、進行中的任務、執行中的用時） */
export const SANS_BOLD_EM = (ch: string): number => SANS_BOLD_TABLE[ch] ?? 0.7

/** 歐文 serif（公文外觀的標題字 Iowan Old Style）逐字寬，量法同上 */
const SERIF_TABLE: Record<string, number> = {
  '0': 0.6, '1': 0.6, '2': 0.6, '3': 0.6, '4': 0.6, '5': 0.6, '6': 0.6, '7': 0.6, '8': 0.6, '9': 0.6,
  a: 0.53, b: 0.6, c: 0.49, d: 0.61, e: 0.53, f: 0.34, g: 0.56, h: 0.63, i: 0.33, j: 0.3, k: 0.6, l: 0.32, m: 0.92, n: 0.63, o: 0.59, p: 0.61, q: 0.6, r: 0.45, s: 0.49, t: 0.4, u: 0.63, v: 0.54, w: 0.84, x: 0.58, y: 0.54, z: 0.51,
  A: 0.81, B: 0.69, C: 0.73, D: 0.83, E: 0.68, F: 0.63, G: 0.8, H: 0.85, I: 0.39, J: 0.37, K: 0.77, L: 0.63, M: 0.95, N: 0.85, O: 0.84, P: 0.65, Q: 0.84, R: 0.76, S: 0.61, T: 0.72, U: 0.83, V: 0.77, W: 1.08, X: 0.74, Y: 0.7, Z: 0.74,
  ' ': 0.3, '·': 0.3, '.': 0.3, ',': 0.3, ':': 0.3, ';': 0.3, "'": 0.18, '!': 0.34, '-': 0.38, '(': 0.46, ')': 0.46, '/': 0.48, '…': 1.0, 'é': 0.53, 'è': 0.53, 'ê': 0.53,
  'ë': 0.53, 'à': 0.53, 'â': 0.53, 'ä': 0.53, 'ô': 0.59, 'ö': 0.59, 'û': 0.63, 'ü': 0.63, 'ù': 0.63, 'ç': 0.49, 'ã': 0.53, 'õ': 0.59, 'ñ': 0.63, 'í': 0.33, 'ó': 0.59, 'ú': 0.63,
  'á': 0.53, 'ß': 0.65, 'ø': 0.59, 'œ': 0.92, 'æ': 0.81, 'É': 0.68, 'È': 0.68, 'À': 0.81, 'Ä': 0.81, 'Ö': 0.84, 'Ü': 0.83, 'Ç': 0.73, '@': 1.0, '%': 0.92, '&': 0.86, '+': 0.84,
  '=': 0.84, '?': 0.49, '"': 0.34, '_': 0.5, '<': 0.84, '>': 0.84, '×': 0.84,
}
/** 歐洲語言、公文外觀的標題字（任務清單）用這個量；表上沒有的字用 0.7 */
export const SERIF_EM = (ch: string): number => SERIF_TABLE[ch] ?? 0.7

function charEm(ch: string, latin: Em = LATIN_EM): number {
  return /[ᄀ-ᅟ⺀-꓏가-힣豈-﫿︰-﹏＀-｠￠-￦]/.test(ch) ? 1 : typeof latin === 'number' ? latin : latin(ch)
}

export function textW(s: string, size: number, latin: Em = LATIN_EM): number {
  let w = 0
  for (const ch of s) w += charEm(ch, latin)
  return w * size
}

/** 任務標題前加編號。標題本身以數字開頭（「3 つの…」「３件」）時改用該語言的編號寫法（「1、」「1.」），免得兩個數字讀成一個 */
export function taskTitle(num: number, subject: string, lang?: Lang): string {
  return startsWithDigit(subject) ? words(lang).graph.numbered(num, subject) : `${num} ${subject}`
}

export const startsWithDigit = (s: string): boolean => /^\p{Nd}/u.test(s)

/**
 * 「角色 · 說明」放進 px 寬：說明至少留幾個字，否則拿掉說明、只截角色名；
 * 連角色名的第一個字都放不下就不寫（只剩一個刪節號沒有意義，還會壓到右邊的用時）。
 * bold 是角色名（粗體）的量法：加寬比例，或另一張逐字寬
 */
export function roleAndDesc(role: string, desc: string, px: number, size: number, latin: Em = LATIN_EM, bold: number | ((ch: string) => number) = 1): { role: string; desc: string } {
  const rw = (s: string) => (typeof bold === 'number' ? textW(s, size, latin) * bold : textW(s, size, bold))
  const roleW = rw(role) + textW(' · ', size, latin)
  const descW = textW(desc.replace(/\s+/g, ' ').trim(), size, latin)
  if (roleW + Math.min(descW, textW('Revie…', size, latin)) <= px) return { role, desc: clip(desc, px - roleW, size, latin) }
  const r = typeof bold === 'number' ? clip(role, px / bold, size, latin) : clip(role, px, size, bold)
  return { role: r === '…' ? '' : r, desc: '' }
}

export function clip(text: string, px: number, size: number, latin: Em = LATIN_EM): string {
  const max = px / size
  let w = 0
  let out = ''
  const flat = text.replace(/\s+/g, ' ').trim()
  if (textW(flat, 1, latin) <= max) return flat
  for (const ch of flat) {
    const cw = charEm(ch, latin)
    if (w + cw > max - (typeof latin === 'number' ? 0.6 : latin('…'))) return `${out}…`
    w += cw
    out += ch
  }
  return out
}

/** 不放行首的字：句讀、閉括號、長音、小寫假名、引號 */
const NO_START = /[，。、；：！？）」』〉》,.;:!?)ーぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮ»”]/
/** 其中可以掛在行尾（超出一點點）的：句讀、閉括號、引號；長音與小寫假名是整個字，不掛，改把前一個字帶下去 */
const HANG = /[，。、；：！？）」』〉》,.;:!?)»”]/
/** 不放行尾的字：開括號、開引號（跟著後面的字一起換行） */
const NO_END = /[（「『〈《(\[“«¿¡]/
const HANGUL = /[\u1100-\u11ff\u3130-\u318f\uac00-\ud7a3]/
/** 這個字屬於哪一種「不從中間斷」的詞：拉丁字（含重音字母、數字、._-/）或韓文 */
function wordKind(ch: string): 'latin' | 'hangul' | undefined {
  if (HANGUL.test(ch)) return 'hangul'
  return /[\p{L}\p{N}_.\-/]/u.test(ch) && charEm(ch) < 1 ? 'latin' : undefined
}

export function wrapLines(text: string, px: number, size: number, maxLines: number, latin: Em = LATIN_EM): string[] {
  const max = px / size
  const lines: string[] = []
  let line = ''
  let w = 0
  for (const ch of text.replace(/\s+/g, ' ').trim()) {
    const cw = charEm(ch, latin)
    // 句讀不放行首：塞得下一點點就讓它跟著上一行
    if (w + cw > max && !(HANG.test(ch) && w + cw <= max + 1)) {
      // 拉丁字（含重音字母）與韓文詞不從中間斷：把行尾那個詞整個帶到下一行（24 字以內）
      const kind = wordKind(ch)
      let word = ''
      if (kind) for (const c of [...line].reverse()) if (wordKind(c) === kind) word = c + word; else break
      let carry = word && word.length < line.length && [...word].length <= 24 ? word : ''
      // 整行就是一個長詞（Health-Check-Bericht）：在最後一個連字號後斷
      if (!carry && word && word.length === line.length) {
        const cut = word.lastIndexOf('-', word.length - 2)
        if (cut > 0) carry = word.slice(cut + 1)
      }
      // 不放行首的字掛不上行尾（前一個字已經掛著）：把行尾不是行首禁則的那個字連同後面一起帶下去
      if (!carry && NO_START.test(ch)) {
        const chars = [...line]
        let k = chars.length - 1
        while (k > 0 && NO_START.test(chars[k]!)) k--
        if (k > 0 && chars.length - k <= 3) carry = chars.slice(k).join('')
      }
      // 行尾是開括號、開引號：一起帶下去
      while (carry.length < line.length - 1 && NO_END.test(line[line.length - carry.length - 1]!)) carry = line[line.length - carry.length - 1] + carry
      const full = line
      if (carry) line = line.slice(0, -carry.length)
      lines.push(line)
      if (lines.length === maxLines) {
        lines[maxLines - 1] = clip(`${full}${ch}　…`, px, size, latin)
        return lines
      }
      line = carry
      w = textW(carry, 1, latin)
    }
    line += ch
    w += cw
  }
  if (line) lines.push(line)
  return lines
}

export function elapsed(from: number, to: number): string {
  const s = Math.max(0, Math.round((to - from) / 1000))
  if (s < 60) return `${s}s`
  const m = Math.floor(s / 60)
  return m < 60 ? `${m}m${String(s % 60).padStart(2, '0')}s` : `${Math.floor(m / 60)}h${m % 60}m`
}

// ---------- 列與分支 ----------

export type Row =
  | { kind: 'task'; task: Task; num: number; at: number }
  | { kind: 'spawn'; agent: FlowAgent; at: number }
  | { kind: 'end'; agent: FlowAgent; at: number }

export type Branch = {
  agent: FlowAgent
  /** 分支所在的欄：0 是主幹 */
  lane: number
  /** 從哪一欄分出（派它的人所在的欄） */
  from: number
  /** 回報時合併回哪一欄：派它的人；它已經結束就往上找還開著的祖先，最後是主幹 */
  into: number
  /** 1＝主幹派出，2＝孫代理… */
  depth: number
  spawnRow: number
  /** 結束的那一列；執行中沒有 */
  endRow?: number
}

/** 一段任務：從任務開始那一列，到下一個任務開始前 */
export type Segment = { task: Task; num: number; from: number; to: number; agents: FlowAgent[] }

export type Graph = {
  rows: Row[]
  branches: Branch[]
  byId: Map<string, Branch>
  /** 用到的最大欄號 */
  maxLane: number
  /** 底部「現在」那一列：有代理在跑或主 session 在處理時才有 */
  live: boolean
  /** 可以收成一列的任務段，最舊的在前 */
  foldable: Segment[]
}

const RANK = { task: 0, spawn: 1, end: 2 } as const

export function buildGraph(v: View): Graph {
  const taskIdx = new Map(v.tasks.map((t, i) => [keyOf(t), i]))
  const ids = new Set(v.agents.map(a => a.id))
  const depthOf = (a: FlowAgent): number => {
    let d = 1
    let p = a.parentId
    const seen = new Set<string>()
    while (p && ids.has(p) && !seen.has(p)) {
      seen.add(p)
      d++
      p = v.agents.find(x => x.id === p)?.parentId
    }
    return d
  }
  type Ev = { row: Row; group: number; sub: number }
  const evs: Ev[] = []
  v.tasks.forEach((task, i) => {
    const at = task.startedAt ?? (task.status === 'completed' ? task.doneAt : undefined)
    if (at !== undefined && task.status !== 'pending') evs.push({ row: { kind: 'task', task, num: i + 1, at }, group: i, sub: 0 })
  })
  // 同時發生的事件：依任務分組，派出先於結束，父代理先派出，孫代理先合回
  const ordered = [...v.agents].sort((a, b) => a.startedAt - b.startedAt)
  ordered.forEach((agent, i) => {
    const group = agent.taskKey !== undefined ? (taskIdx.get(agent.taskKey) ?? -1) : -1
    evs.push({ row: { kind: 'spawn', agent, at: agent.startedAt }, group, sub: i })
    if (agent.status !== 'running') {
      evs.push({ row: { kind: 'end', agent, at: Math.max(agent.endedAt ?? agent.startedAt, agent.startedAt) }, group, sub: -depthOf(agent) * 1000 + i })
    }
  })
  evs.sort((x, y) => x.row.at - y.row.at || x.group - y.group || RANK[x.row.kind] - RANK[y.row.kind] || x.sub - y.sub)
  const rows = evs.map(e => e.row)

  const branches: Branch[] = []
  const byId = new Map<string, Branch>()
  // busy[lane]＝佔用到第幾列（含）；執行中＝無限
  const busy: number[] = [Infinity]
  const openAt = (b: Branch, r: number) => b.spawnRow < r && (b.endRow === undefined || b.endRow > r)
  rows.forEach((row, r) => {
    if (row.kind === 'spawn') {
      const a = row.agent
      const parent = a.parentId ? byId.get(a.parentId) : undefined
      const from = parent && openAt(parent, r) ? parent.lane : 0
      let lane = from + 1
      while ((busy[lane] ?? -1) >= r) lane++
      const end = rows.findIndex((x, k) => k > r && x.kind === 'end' && x.agent.id === a.id)
      busy[lane] = end < 0 ? Infinity : end
      const b: Branch = { agent: a, lane, from, into: from, depth: depthOf(a), spawnRow: r, endRow: end < 0 ? undefined : end }
      branches.push(b)
      byId.set(a.id, b)
    } else if (row.kind === 'end') {
      const b = byId.get(row.agent.id)
      if (!b) return
      // 合回派它的人；它已經結束就往上找還開著的祖先
      let p = b.agent.parentId ? byId.get(b.agent.parentId) : undefined
      while (p && !openAt(p, r)) p = p.agent.parentId ? byId.get(p.agent.parentId) : undefined
      b.into = p ? p.lane : 0
    }
  })

  const live = v.agents.some(a => a.status === 'running') || !!v.main
  // 任務段：已完成、段內派出的代理都已結束，而且沒有分支跨進或跨出這一段，才能收成一列
  const starts = rows.flatMap((row, r) => (row.kind === 'task' ? [r] : []))
  const foldable: Segment[] = []
  starts.forEach((from, k) => {
    const row = rows[from]
    if (row?.kind !== 'task' || row.task.status !== 'completed') return
    const to = (starts[k + 1] ?? rows.length) - 1
    const crossing = branches.some(b => {
      const end = b.endRow ?? Infinity
      const inside = (x: number) => x >= from && x <= to
      return inside(b.spawnRow) !== inside(end)
    })
    if (crossing) return
    // 最後一段後面沒有別的事件時不收：那是剛做完的地方
    if (to === rows.length - 1 && k === starts.length - 1) return
    foldable.push({ task: row.task, num: row.num, from, to, agents: branches.filter(b => b.spawnRow >= from && b.spawnRow <= to).map(b => b.agent) })
  })
  return { rows, branches, byId, maxLane: Math.max(0, ...branches.map(b => b.lane)), live, foldable }
}

/** 收成一列的任務段的說明 */
export function foldNote(s: Segment, short = false, lang: Lang = 'zh-TW'): string {
  const w = words(lang).fold
  const n = s.agents.length
  if (!n) return w.none
  const failed = s.agents.filter(a => a.status === 'failed').length
  const stopped = s.agents.filter(a => a.status === 'stopped').length
  if (!failed && !stopped) return w.allReported(n)
  const bad = words(lang).list([failed ? w.failed(failed) : '', stopped ? w.stopped(stopped) : ''].filter(Boolean))
  // 短版：欄窄時，保住失敗與停止的數目，不截在括號中間
  return short ? w.short(n, bad) : w.long(n, bad)
}

// ---------- 整體狀態 ----------

export type Flow = {
  graph: Graph
  /** 進行中的任務（依清單順序） */
  active: { task: Task; num: number }[]
  running: FlowAgent[]
  done: number
  total: number
  allDone: boolean
  endAt?: number
  startAt?: number
  lastReport?: FlowAgent
  /** 最新的事件時間 */
  latestAt?: number
}

export function buildFlow(v: View, graph = buildGraph(v)): Flow {
  const running = v.agents.filter(a => a.status === 'running')
  const done = v.tasks.filter(t => t.status === 'completed').length
  const total = v.tasks.length
  const allDone = total > 0 && done === total && running.length === 0
  const ends = [...v.tasks.map(t => t.doneAt ?? 0), ...v.agents.map(a => a.endedAt ?? 0)]
  const starts = [...v.tasks.map(t => t.startedAt ?? 0), ...v.agents.map(a => a.startedAt)].filter(x => x > 0)
  const reported = v.agents.filter(a => a.status !== 'running' && a.endedAt)
  return {
    graph,
    active: v.tasks.flatMap((task, i) => (task.status === 'in_progress' ? [{ task, num: i + 1 }] : [])),
    running,
    done,
    total,
    allDone,
    endAt: allDone ? Math.max(...ends) : undefined,
    startAt: starts.length ? Math.min(...starts) : undefined,
    lastReport: reported.sort((a, b) => (b.endedAt ?? 0) - (a.endedAt ?? 0))[0],
    latestAt: Math.max(0, ...ends, ...starts) || undefined,
  }
}

export type Headline = {
  /** 有正在做的事（任務或代理） */
  live: boolean
  title: string
  meta: string
  /** 失敗或停止是最新的事件時的警示；成功的回報寫在結果欄 */
  alert?: { tone: 'fail' | 'stop'; text: string; agentId: string }
  /** 最新一筆回報（終端機與 widget 用） */
  report?: { text: string; agentId: string }
}

export const EMPTY_NOTE = words('zh-TW').emptyNote

export function headline(f: Flow, v: View): Headline {
  const W = words(v.lang)
  const h = W.headline
  const since = (at: number) => elapsed(at, Math.max(v.now, at))
  const runWord = (list: FlowAgent[]) => {
    const first = list[0]
    if (!first) return ''
    if (list.length > 1) return h.parallel(list.length)
    return h.oneRunning(roleName(first.type, v.lang), since(first.startedAt))
  }
  let alert: Headline['alert']
  let report: Headline['report']
  const last = f.lastReport
  if (last) {
    const why = (last.summary ?? last.description).replace(/\s+/g, ' ').trim()
    const newest = last.endedAt !== undefined && last.endedAt >= (f.latestAt ?? 0)
    if (newest && last.status === 'failed') {
      const count = v.agents.filter(a => a.status === 'failed').length
      alert = { tone: 'fail', agentId: last.id, text: h.failedAlert(count, why) }
    } else if (newest && last.status === 'stopped') {
      const count = v.agents.filter(a => a.status === 'stopped').length
      alert = { tone: 'stop', agentId: last.id, text: h.stoppedAlert(count, why) }
    }
    report = { agentId: last.id, text: h.report(roleName(last.type, v.lang), last.status === 'completed' ? '' : W.status[last.status], why) }
  }
  if (f.allDone) {
    const failed = v.agents.filter(a => a.status === 'failed').length
    const dur = f.startAt && f.endAt ? elapsed(f.startAt, f.endAt) : ''
    return { live: false, title: h.allDone, meta: h.doneMeta(f.total, v.agents.length, dur, failed), alert, report }
  }
  const solo = (at?: number) => h.mainBusy(at ? since(at) : '')
  if (f.active.length) {
    const first = f.active[0]
    const head = f.active.length > 1 ? h.parallelTasks(f.active.length, f.total) : h.taskOf(first?.num ?? 0, f.total)
    return {
      live: true,
      title: f.active.length > 1 ? W.list(f.active.map(a => a.task.subject)) : (first?.task.activeForm ?? first?.task.subject ?? ''),
      meta: `${head} · ${f.running.length ? runWord(f.running) : solo(f.active.length === 1 ? first?.task.startedAt : undefined)}`,
      alert,
      report,
    }
  }
  if (f.running.length) {
    const head = f.total ? `${h.doneOf(f.done, f.total)} · ` : ''
    const one = f.running.length === 1 ? f.running[0] : undefined
    return { live: true, title: one ? one.description : h.parallel(f.running.length), meta: `${head}${runWord(f.running)}`, alert, report }
  }
  if (v.main) return { live: true, title: mainLabel(v.main, v.lang), meta: f.total ? h.doneOf(f.done, f.total) : h.mainSolo, alert, report }
  const meta = f.total ? h.doneOf(f.done, f.total) : v.agents.length ? h.allEnded(v.agents.length) : h.nothing
  return { live: false, title: h.idle, meta, alert, report }
}
// ---------- 終端機：git log --graph 風格的文字線 ----------

/** 文字線的一格：哪條分支的線、是不是記號，讓各外觀自己上色 */
export type Cell = {
  ch: string
  /** 這一格屬於哪一欄的分支（0＝主幹）；空白沒有 */
  lane?: number
  mark?: 'merge' | 'fail' | 'stop' | 'run' | 'task'
  /** 這條分支上的代理還在跑 */
  live?: boolean
  /** 這條分支最後失敗或停止：公文與藍晒圖整條線改用狀態色 */
  end?: 'fail' | 'stop'
}

export type TextRow = {
  graph: string
  cells: Cell[]
  label: string
  tone?: 'run' | 'fail' | 'stop' | 'dim' | 'bold' | 'seal'
  /** 這一列在說哪條分支的代理（派出或結束）；標準外觀拿來替標籤上分支色 */
  lane?: number
  /** 標籤下一行的回報摘要（最多兩行），前面接著還開著的分支 */
  sub?: { graph: string; cells: Cell[]; text: string }
}

/** 某一列有哪些分支是直直穿過去的（不含這一列才分出或結束的那條） */
function through(g: Graph, r: number, last: number): Set<number> {
  const s = new Set<number>([0])
  for (const b of g.branches) {
    const end = b.endRow ?? last + 1
    if (b.spawnRow < r && end > r) s.add(b.lane)
  }
  return s
}

export function textGraph(g: Graph, v: View): TextRow[] {
  const L = g.maxLane + 1
  const last = g.rows.length - 1 + (g.live ? 1 : 0)
  const look = v.theme ?? 'official'
  const W = words(v.lang)
  const main = v.main ? mainLabel(v.main, v.lang) : ''
  const blank = (): Cell[] => Array.from({ length: L * 2 }, () => ({ ch: ' ' }))
  const lanes = (r: number) => {
    const c = blank()
    for (const k of through(g, r, last)) c[k * 2] = { ch: '│', lane: k }
    return c
  }
  const span = (c: Cell[], from: number, to: number, cross: Set<number>, lane: number) => {
    for (let k = from + 1; k < to; k++) c[k * 2] = cross.has(k) ? { ch: '┼', lane: k } : { ch: '─', lane }
    for (let x = from * 2 + 1; x < to * 2; x++) if (x % 2) c[x] = { ch: '─', lane }
  }
  // 第 k 欄在第 r 列時，佔著它的代理還在跑嗎（同一欄會被後來的分支重複使用，所以要看列）
  const liveAt = (k: number, r: number) => g.branches.some(b => b.lane === k && b.endRow === undefined && b.spawnRow <= r)
  // 第 k 欄在第 r 列時，佔著它的代理最後是不是失敗或停止
  const endAt = (k: number, r: number): Cell['end'] => {
    const b = g.branches.find(x => x.lane === k && x.spawnRow <= r && (x.endRow ?? Infinity) >= r)
    return b?.agent.status === 'failed' ? 'fail' : b?.agent.status === 'stopped' ? 'stop' : undefined
  }
  // 第 r 列和前一列（較舊那一側）之間還開著的分支：r 列之前就派出、r 列或之後才結束
  const older = (r: number) => {
    const s = new Set<number>([0])
    for (const b of g.branches) if (b.spawnRow < r && (b.endRow ?? last + 1) >= r) s.add(b.lane)
    return s
  }
  const finish = (c: Cell[], r: number): Cell[] =>
    c.map(x => {
      if (!x.lane) return x
      const end = endAt(x.lane, r)
      return { ...x, ...(liveAt(x.lane, r) ? { live: true } : {}), ...(end ? { end } : {}) }
    })
  const join = (c: Cell[]) => c.map(x => x.ch).join('')
  const row = (c: Cell[], r: number, rest: Omit<TextRow, 'graph' | 'cells'>): TextRow => {
    const cells = finish(c, r)
    return { graph: join(cells), cells, ...rest }
  }
  // 跟 git log 一樣最新的在最上面：先照時間順序排，最後整個倒過來。
  // 起點在最下面，主幹從它往上長（╰）；派出的分支往上（較新那一側）延伸（╯），合併的分支從下面接上來（╮）
  const head = blank()
  // 主幹那一格永遠是線，點畫在右邊一格：點只佔格子中間，放在主幹上會讓上下兩列的線斷開
  head[0] = { ch: '╰', lane: 0 }
  head[1] = { ch: '●', lane: 0, mark: 'task' }
  const out: TextRow[] = [row(head, -1, { label: main ? `${W.mainName} · ${main}` : W.mainName, tone: v.main ? 'run' : 'dim' })]
  const time = (a: FlowAgent) => elapsed(a.startedAt, a.endedAt ?? Math.max(v.now, a.startedAt))
  g.rows.forEach((item, r) => {
    const c = lanes(r)
    const cross = through(g, r, last)
    if (item.kind === 'task') {
      const doing = item.task.status === 'in_progress'
      c[0] = { ch: '├', lane: 0 }
      c[1] = { ch: doing ? '◉' : '●', lane: 0, mark: 'task' }
      out.push(row(c, r, { label: `${taskTitle(item.num, item.task.subject, v.lang)}${doing ? W.graph.nowMark : ''}`, tone: doing ? 'run' : 'bold' }))
      return
    }
    const b = g.byId.get(item.agent.id)
    if (!b) return
    const a = item.agent
    const role = `${roleName(a.type, v.lang)} · ${a.description}`
    if (item.kind === 'spawn') {
      c[b.from * 2] = { ch: '├', lane: b.from }
      span(c, b.from, b.lane, cross, b.lane)
      c[b.lane * 2] = { ch: '╯', lane: b.lane }
      out.push(row(c, r, { label: `${role}  ${a.status === 'running' ? W.graph.agentRunning(time(a)) : time(a)}`, tone: a.status === 'running' ? 'run' : undefined, lane: b.lane }))
      return
    }
    // 結束：完成的合回派它的人；失敗、停止不合回，尾端畫記號
    let tone: TextRow['tone']
    if (a.status === 'completed') {
      c[b.into * 2] = { ch: '├', lane: b.into }
      span(c, b.into, b.lane, cross, b.lane)
      c[b.lane * 2] = { ch: '╮', lane: b.lane, mark: 'merge' }
      tone = 'seal'
    } else {
      const failed = a.status === 'failed'
      c[b.lane * 2] = { ch: failed ? '✗' : '■', lane: b.lane, mark: failed ? 'fail' : 'stop' }
      tone = failed ? 'fail' : 'stop'
    }
    const word = a.status === 'running' ? W.status.running : W.end[look][a.status]
    // 摘要畫在這一列下面，也就是較舊那一側：這條分支在那裡還開著
    const below = blank()
    for (const k of older(r)) below[k * 2] = { ch: '│', lane: k }
    const next = finish(below, r - 1)
    out.push(
      row(c, r, {
        label: `${roleName(a.type, v.lang)} ${word}　${time(a)}`,
        tone,
        lane: b.lane,
        sub: a.summary ? { graph: join(next), cells: next, text: a.summary } : undefined,
      }),
    )
  })
  if (g.live) {
    const c = lanes(last)
    for (const b of g.branches) if (b.endRow === undefined) c[b.lane * 2] = { ch: '◉', lane: b.lane, mark: 'run' }
    const run = g.branches.filter(b => b.endRow === undefined).length
    const what = [run > 1 ? W.headline.parallel(run) : run === 1 ? W.graph.oneRunning : '', main ? `${W.mainName} ${main}` : ''].filter(Boolean).join(' · ')
    out.push(row(c, last, { label: `${W.now}${what ? ` · ${what}` : ''}`, tone: 'run' }))
  }
  return out.reverse()
}
