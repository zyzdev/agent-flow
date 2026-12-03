// 要徑圖的純邏輯：同一個派它的人底下，時間有重疊的子代理算一批；每批整條分支（含子孫代理）最晚做完的那條是要徑，
// 還在跑的那批最晚的是「暫定要徑」。已全部結束的批次，非要徑而已回報的代理標浮時（還能晚多久而不拖到整批）。
import type { FlowAgent } from '../types'

export type Critical = {
  /** 已確定的要徑代理 id */
  crit: Set<string>
  /** 還在跑、暫定的要徑代理 id */
  tentative: Set<string>
  /** 非要徑、已回報、且整批已結束的代理：浮時（毫秒） */
  slack: Map<string, number>
  /** 主 session 最近一批（≥2 個子代理）要徑上的描述，由外而內；沒有就空陣列 */
  latest: string[]
}

export function criticalOf(agents: FlowAgent[], now: number): Critical {
  const ids = new Set(agents.map(a => a.id))
  const kids = new Map<string | undefined, FlowAgent[]>()
  for (const a of agents) {
    const p = a.parentId && ids.has(a.parentId) && a.parentId !== a.id ? a.parentId : undefined
    kids.set(p, [...(kids.get(p) ?? []), a])
  }
  const ownEnd = (a: FlowAgent) => (a.status === 'running' ? Math.max(now, a.startedAt) : Math.max(a.endedAt ?? a.startedAt, a.startedAt))
  /** 整條分支做完的時間：自己和所有子孫代理裡最晚的那個（子代理可能比派它的人晚結束） */
  const reach = new Map<string, number>()
  /** 這條分支（含子孫）還有代理在跑 */
  const busy = new Map<string, boolean>()
  const visit = (a: FlowAgent, path: Set<string>): void => {
    if (reach.has(a.id) || path.has(a.id)) return
    path.add(a.id)
    let end = ownEnd(a)
    let live = a.status === 'running'
    for (const c of kids.get(a.id) ?? []) {
      visit(c, path)
      end = Math.max(end, reach.get(c.id) ?? ownEnd(c))
      live = live || (busy.get(c.id) ?? c.status === 'running')
    }
    path.delete(a.id)
    reach.set(a.id, end)
    busy.set(a.id, live)
  }
  for (const a of agents) visit(a, new Set())
  const endOf = (a: FlowAgent) => reach.get(a.id) ?? ownEnd(a)
  const liveOf = (a: FlowAgent) => busy.get(a.id) ?? a.status === 'running'

  /** 依開始時間排，區間有重疊（遞移）就是同一批 */
  const batchesOf = (list: FlowAgent[]): FlowAgent[][] => {
    const sorted = list.map((a, i) => ({ a, i })).sort((x, y) => x.a.startedAt - y.a.startedAt || x.i - y.i).map(x => x.a)
    const out: FlowAgent[][] = []
    let end = -Infinity
    for (const a of sorted) {
      const cur = out[out.length - 1]
      if (cur && a.startedAt <= end) {
        cur.push(a)
        end = Math.max(end, endOf(a))
      } else {
        out.push([a])
        end = endOf(a)
      }
    }
    return out
  }

  /** 一批裡的要徑：已回報或還在跑的候選中，整條分支做完最晚的那條 */
  const pickOf = (batch: FlowAgent[]): FlowAgent | undefined =>
    batch.filter(a => a.status === 'completed' || a.status === 'running').reduce<FlowAgent | undefined>((best, a) => (!best || endOf(a) > endOf(best) ? a : best), undefined)

  const crit = new Set<string>()
  const tentative = new Set<string>()
  const slack = new Map<string, number>()
  const seen = new Set<string | undefined>()
  const walk = (parent: string | undefined) => {
    if (seen.has(parent)) return
    seen.add(parent)
    for (const batch of batchesOf(kids.get(parent) ?? [])) {
      const pick = pickOf(batch)
      if (!pick) continue
      ;(pick.status === 'running' ? tentative : crit).add(pick.id)
      if (!batch.some(liveOf)) {
        const end = endOf(pick)
        for (const a of batch) if (a !== pick && a.status === 'completed') slack.set(a.id, end - endOf(a))
      }
      walk(pick.id)
    }
  }
  walk(undefined)

  // 主 session 最近一批有 ≥2 個子代理時：沿著要徑由外而內寫出描述
  const latest: string[] = []
  const top = batchesOf(kids.get(undefined) ?? []).at(-1)
  if (top && top.length >= 2) {
    let batch: FlowAgent[] | undefined = top
    const guard = new Set<string>()
    while (batch) {
      const pick = pickOf(batch)
      if (!pick || guard.has(pick.id)) break
      guard.add(pick.id)
      latest.push(pick.description)
      batch = batchesOf(kids.get(pick.id) ?? []).at(-1)
    }
  }
  return { crit, tentative, slack, latest }
}
