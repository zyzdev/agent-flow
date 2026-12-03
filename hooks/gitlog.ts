// 字元圖：把分支圖排成 `git log --graph` 的字元列。固定欄位（車道 k 在第 2k 格），最新的在最上面。
// 事件列放 * ! x █，事件下面（較舊那一側）的連接列放 / \ _；穿過還開著的車道時那格保留 |。
import type { Branch, Graph, Segment } from './graph'

export type GitCell = { ch: string; lane: number; mark?: 'task' | 'commit' | 'run' | 'fail' | 'stop' }
export type GitLine = {
  kind: 'now' | 'event' | 'link' | 'fold' | 'origin'
  cells: GitCell[]
  /** event／fold：對應 g.rows 的索引（fold 是該段的 from） */
  row?: number
  /** fold 才有 */
  seg?: Segment
}

export const gitText = (l: GitLine) => l.cells.map(c => c.ch).join('').trimEnd()

/** 最新的在最上面；cap 以上的車道併進 cap；folded 的段各收成一列 */
export function gitLines(g: Graph, opts: { cap: number; folded: Segment[] }): GitLine[] {
  const cap = Math.max(1, opts.cap)
  const lane = (k: number) => Math.min(k, cap)
  const width = 2 * Math.min(g.maxLane, cap) + 2
  const last = g.rows.length - 1 + (g.live ? 1 : 0)
  const endOf = (b: Branch) => b.endRow ?? last + 1
  const blank = (): GitCell[] => Array.from({ length: width }, () => ({ ch: ' ', lane: 0 }))
  const fill = (lanes: Iterable<number>): GitCell[] => {
    const c = blank()
    for (const k of lanes) c[2 * lane(k)] = { ch: '|', lane: lane(k) }
    return c
  }
  /** 第 r 列直直穿過去的車道（不含這一列才分出或結束的那條） */
  const through = (r: number) => [0, ...g.branches.filter(b => b.spawnRow < r && endOf(b) > r).map(b => b.lane)]
  /** 第 r 列和較舊那一側之間還開著的車道 */
  const older = (r: number, skip?: Branch) => [0, ...g.branches.filter(b => b !== skip && b.spawnRow < r && endOf(b) >= r).map(b => b.lane)]
  const put = (c: GitCell[], x: number, ch: string, k: number, mark?: GitCell['mark']) => {
    if (x >= 0 && x < c.length) c[x] = { ch, lane: lane(k), ...(mark ? { mark } : {}) }
  }
  /** 橫線：from..to 之間不是開著車道的格放 _ */
  const under = (c: GitCell[], from: number, to: number, k: number) => {
    for (let x = from; x <= to; x++) if (c[x]?.ch === ' ') put(c, x, '_', k)
  }

  // 先由舊到新排，最後整個倒過來
  const out: GitLine[] = [{ kind: 'origin', cells: (() => {
    const c = blank()
    put(c, 0, '*', 0)
    return c
  })() }]
  const foldAt = new Map(opts.folded.map(s => [s.from, s]))
  for (let r = 0; r < g.rows.length; r++) {
    const seg = foldAt.get(r)
    if (seg) {
      const c = fill([0, ...g.branches.filter(b => b.spawnRow < seg.from && endOf(b) > seg.to).map(b => b.lane)])
      put(c, 0, '*', 0, 'task')
      out.push({ kind: 'fold', cells: c, row: seg.from, seg })
      r = seg.to
      continue
    }
    const row = g.rows[r]!
    if (row.kind === 'task') {
      const c = fill(through(r))
      put(c, 0, '*', 0, 'task')
      out.push({ kind: 'event', cells: c, row: r })
      continue
    }
    const b = g.byId.get(row.agent.id)
    if (!b) continue
    const L = lane(b.lane)
    if (row.kind === 'spawn') {
      const F = lane(b.from)
      // 連接列在事件下面：相鄰一列 /，隔車道兩列（上面那列走 _）
      if (L - F === 1) {
        const c = fill(older(r))
        put(c, 2 * F + 1, '/', b.lane)
        out.push({ kind: 'link', cells: c })
      } else if (L - F > 1) {
        const far = fill(older(r))
        put(far, 2 * F + 1, '/', b.lane)
        const near = fill(older(r))
        put(near, 2 * L - 1, '/', b.lane)
        under(near, 2 * F + 1, 2 * L - 2, b.lane)
        out.push({ kind: 'link', cells: far }, { kind: 'link', cells: near })
      }
      const c = fill(through(r))
      put(c, 2 * L, '*', b.lane, 'commit')
      out.push({ kind: 'event', cells: c, row: r })
      continue
    }
    // 結束：完成的合回派它的人；失敗、停止停在這裡，不畫連接列
    const st = row.agent.status
    if (st === 'completed') {
      const I = lane(b.into)
      if (L - I === 1) {
        const c = fill(older(r, b))
        put(c, 2 * I + 1, '\\', b.lane)
        out.push({ kind: 'link', cells: c })
      } else if (L - I > 1) {
        const far = fill(older(r, b))
        put(far, 2 * L - 1, '\\', b.lane)
        const near = fill(older(r, b))
        put(near, 2 * I + 1, '\\', b.lane)
        under(near, 2 * I + 2, 2 * L - 2, b.lane)
        out.push({ kind: 'link', cells: far }, { kind: 'link', cells: near })
      } else {
        // 兩條都併進最右一欄：沒有斜線可畫，仍留一列直線，合併摘要才有地方寫
        out.push({ kind: 'link', cells: fill(older(r, b)) })
      }
      const c = fill(through(r))
      put(c, 2 * I, '*', b.into, 'commit')
      out.push({ kind: 'event', cells: c, row: r })
    } else {
      const c = fill(through(r))
      put(c, 2 * L, st === 'failed' ? '!' : 'x', b.lane, st === 'failed' ? 'fail' : 'stop')
      out.push({ kind: 'event', cells: c, row: r })
    }
  }
  if (g.live) {
    const c = fill(through(last))
    for (const b of g.branches) if (b.endRow === undefined) put(c, 2 * lane(b.lane), '█', b.lane, 'run')
    out.push({ kind: 'now', cells: c })
  }
  return out.reverse()
}
