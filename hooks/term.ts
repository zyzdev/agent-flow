import type { Theme } from '../types'
import type { Cell, TextRow } from './graph'

// ---------- 終端機文字版：依外觀上色 ----------

export type Style = { color?: string; bold?: boolean; dimColor?: boolean }

/** 終端機不知道底色是深是淺，所以每個顏色都挑在黑底、白底都讀得到的中間調 */
export const TERM: Record<Theme, { frame: string; ink?: string; seal?: string; lanes: string[] }> = {
  // 公文會簽：主幹是墨色（終端機的字色），紅框，朱紅只給「回報」；分支用靛青、松綠、赭石、紫棠的中間調
  official: { frame: '#d9806f', seal: '#e0482f', lanes: ['', '#5b7fc7', '#3f9a78', '#b08040', '#9a6cc0'] },
  // 藍晒圖：主幹藍；分支青、紫、綠、橄欖綠輪流（不用主幹藍），還在跑的亮、結束的淡
  blueprint: { frame: '#4a86d8', ink: '#4a86d8', lanes: ['#4a86d8', '#2fb3bd', '#a371f7', '#4caf50', '#8c9b30'] },
  // 標準：每條分支一色，不用紅、粉紅與琥珀系（終端機的失敗紅、停止黃會撞色）
  standard: { frame: 'subtle', lanes: ['#4a90e2', '#a371f7', '#2fb3bd', '#8c9b30', '#4caf50'] },
  // 字元圖：跟標準一樣每條分支一色
  gitlog: { frame: 'subtle', lanes: ['#4a90e2', '#a371f7', '#2fb3bd', '#8c9b30', '#4caf50'] },
  // 要徑圖：主幹是要徑色，分支不上色（終端機字色）
  pert: { frame: 'subtle', lanes: ['#d9534f', '', '', '', ''] },
  // 電路板：走線一律綠
  pcb: { frame: 'subtle', lanes: ['#4caf50', '#4caf50', '#4caf50', '#4caf50', '#4caf50'] },
}
/** 分支色：0 是主幹，其餘四色依分支所在的欄輪流（4 條以內同時開著時一定不同色）；公文的主幹用終端機字色（回傳 undefined） */
export const laneColor = (lane: number, t: Theme = 'standard'): string | undefined => TERM[t].lanes[lane === 0 ? 0 : 1 + ((lane - 1) % 4)] || undefined

/** 一格線條的樣子 */
export function cellStyle(t: Theme, c: Cell): Style {
  if (c.lane === undefined) return {}
  // 公文與要徑圖的失敗、停止在畫布上是墨色：終端機只加粗或變淡，紅色留給公文的朱印與要徑圖的主幹
  const inkEnds = t === 'official' || t === 'pert'
  if (c.mark === 'fail') return inkEnds ? { bold: true } : { color: 'error', bold: true }
  if (c.mark === 'stop') return inkEnds ? { dimColor: true } : { color: 'warning' }
  // 公文、藍晒圖、要徑圖：最後失敗或停止的分支，整條線都用狀態色（標準、字元圖是分支色線，電路板的走線一律同色，這裡跟著不變）
  const perLane = t === 'standard' || t === 'gitlog' || t === 'pcb'
  if (c.end && !perLane) {
    if (inkEnds) return c.end === 'stop' ? { dimColor: true } : {}
    return c.end === 'fail' ? { color: 'error' } : { color: 'warning' }
  }
  if (t === 'official') {
    if (c.mark === 'merge') return { color: TERM.official.seal, bold: true }
    const color = laneColor(c.lane, t)
    return { ...(color ? { color } : {}), ...(c.mark === 'task' || c.mark === 'run' ? { bold: true } : {}) }
  }
  if (t === 'blueprint') {
    const color = laneColor(c.lane, t)
    return c.live || c.lane === 0 || c.mark ? { color, bold: c.live || c.mark === 'run' } : { color, dimColor: true }
  }
  const color = laneColor(c.lane, t)
  return { ...(color ? { color } : {}), bold: c.live || c.mark === 'run' }
}

/** 標籤的樣子 */
export function toneStyle(t: Theme, row: Pick<TextRow, 'tone' | 'lane'>): Style {
  const off = t === 'official'
  const inkEnds = off || t === 'pert'
  const perLane = t === 'standard' || t === 'gitlog'
  switch (row.tone) {
    case 'run':
      return t === 'blueprint' ? { color: TERM.blueprint.ink, bold: true } : perLane && row.lane ? { color: laneColor(row.lane, t), bold: true } : { bold: true }
    case 'fail':
      return inkEnds ? { bold: true } : { color: 'error' }
    case 'stop':
      return inkEnds ? { dimColor: true } : { color: 'warning' }
    case 'seal':
      return off ? { color: TERM.official.seal, bold: true } : perLane && row.lane ? { color: laneColor(row.lane, t) } : {}
    case 'dim':
      return { dimColor: true }
    case 'bold':
      return { bold: true }
    default:
      return perLane && row.lane ? { color: laneColor(row.lane, t) } : {}
  }
}

/** 把同樣子的相鄰格子併成一段，少開幾個 Text */
export function runsOf(t: Theme, cells: Cell[]): { text: string; style: Style }[] {
  const out: { text: string; style: Style; key: string }[] = []
  for (const c of cells) {
    const style = cellStyle(t, c)
    const key = JSON.stringify(style)
    const prev = out[out.length - 1]
    if (prev && prev.key === key) prev.text += c.ch
    else out.push({ text: c.ch, style, key })
  }
  return out
}

export const LEGEND: Record<Theme, string> = {
  official: '最新的在最上面  ╰● 主 session（起點）  ├● 完成的任務  ├◉ 進行中的任務  ├─╯ 派出代理（每條分支一種顏色）  ├─╮ 朱紅＝回報（合併）  ✗ 退件＝失敗  ■ 撤回＝已停止（都不合回）',
  blueprint: '最新的在最上面  ╰● 主 session（起點）  ├● 完成的任務  ├◉ 進行中的任務  ├─╯ 派出代理  ├─╮ 回報（合併）  每條分支一種顏色：亮線＝還在跑、淡線＝已結束  ✗ 失敗  ■ 已停止（不合回）',
  standard: '最新的在最上面  ╰● 主 session（起點）  ├● 完成的任務  ├◉ 進行中的任務  ├─╯ 派出代理  ├─╮ 回報（合併）  每條分支一種顏色  ✗ 失敗  ■ 已停止（不合回）',
  gitlog: '最新的在最上面  ╰● 主 session（起點）  ├● 完成的任務  ├◉ 進行中的任務  ├─╯ 派出代理  ├─╮ 回報（合併）  每條分支一種顏色  ✗ 失敗  ■ 已停止（不合回）',
  pert: '最新的在最上面  ╰● 主 session（起點，主幹是要徑）  ├● 完成的任務  ├◉ 進行中的任務  ├─╯ 派出代理  ├─╮ 交回（合併）  ✗ 中斷＝失敗  ■ 停止（不合回）',
  pcb: '最新的在最上面  ╰● 主 session（U1）  ├● 完成的任務  ├◉ 進行中的任務  ├─╯ 派出代理（走線）  ├─╮ 回報（焊點）  ✗ 失敗（斷路）  ■ 已停止（空焊）',
}

/** 終端機裡一個字佔幾格：中日韓文字與全形符號佔兩格 */
export function colsOf(ch: string): number {
  const c = ch.codePointAt(0) ?? 0
  const wide =
    (c >= 0x1100 && c <= 0x115f) ||
    (c >= 0x2e80 && c <= 0xa4cf) ||
    (c >= 0xac00 && c <= 0xd7a3) ||
    (c >= 0xf900 && c <= 0xfaff) ||
    (c >= 0xfe30 && c <= 0xfe4f) ||
    (c >= 0xff00 && c <= 0xff60) ||
    (c >= 0xffe0 && c <= 0xffe6) ||
    (c >= 0x20000 && c <= 0x3fffd)
  return wide ? 2 : 1
}

/**
 * 依終端機的格數自己斷行，每一行前面才能重畫分支（交給介面換行時，第二行會從最左邊開始，蓋掉分支）。
 * 超過 maxLines 時最後一行以「…」收尾。
 */
export function wrapCols(text: string, cols: number, maxLines: number): string[] {
  const width = Math.max(4, cols)
  const flat = text.replace(/\s+/g, ' ').trim()
  const lines: string[] = []
  let cur = ''
  let used = 0
  const chars = Array.from(flat)
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i]!
    const w = colsOf(ch)
    if (used + w > width) {
      lines.push(cur)
      cur = ''
      used = 0
      if (lines.length === maxLines) {
        const lastLine = lines[maxLines - 1]!
        // 最後一行留一格給「…」
        let cut = Array.from(lastLine)
        let lw = cut.reduce((s, x) => s + colsOf(x), 0)
        while (cut.length && lw + 1 > width) lw -= colsOf(cut.pop()!)
        lines[maxLines - 1] = `${cut.join('').trimEnd()}…`
        return lines
      }
      if (ch === ' ') continue
    }
    cur += ch
    used += w
  }
  if (cur) lines.push(cur)
  return lines
}
