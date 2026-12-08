import { expect, test } from 'claude-code/testing'

import type { FlowAgent, Lang, Task, Theme, Zoom } from '../types'

import { SANS_BOLD_EM, SANS_EM, SERIF_EM, buildGraph, textGraph, textW, wrapLines } from './graph'
import type { Em } from './graph'
import { criticalOf } from './pert'
import { gitLines, gitText } from './gitlog'
import { BAR_EM, PALETTES, THEMES, altText, barBox, chip, fitDashboard, fontsOf, stamp } from './svg'
import { LEGEND, TERM, cellStyle, colsOf, laneColor, runsOf, toneStyle, wrapCols } from './term'
import type { View } from './graph'
import { LANGS, LANG_NAME, langOfLocale, langOfSetting, words } from './i18n'
import { demoView } from '../demo/scripts/scenes'
import { SWITCH_NAMES, THEME_NAMES, ZOOM_NAMES, nextTheme, nextZoom } from './register'

const PANE = {
  plugin: 'agent-flow',
  component: 'Pane',
  requestId: 'agent-flow',
  props: {
    title: 'Agent Flow',
    isFocused: false,
    bodyColumns: 140,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 40 },
    view: {},
  },
} as const

// 每個 hook 代表引擎本身。
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type On = Parameters<Extract<Parameters<typeof test>[1], (...args: any[]) => unknown>>[1]
const engine = (on: On, clock: () => number, count?: { opened: number }, own: { register?: boolean; system?: boolean } = {}) => {
  let next = 0
  if (!own.register) on('command.register', (_, e) => ({ value: { command: e.name } }))
  on('ui.open', () => {
    if (count) count.opened++
    return { value: { isPlaced: true } }
  })
  on('clock.now', () => ({ value: clock() }))
  // 既有測試都以繁體中文畫面寫成：模擬系統語言是 zh-Hant-TW 的 Mac（own.system 為 false 時由測試自己掛）
  if (own.system !== false) {
    on('session.info', () => ({ value: { platform: 'macos' } }) as never)
    on('process.run', () => ({ value: { exitCode: 0, stdout: '(\n    "zh-Hant-TW"\n)\n', stderr: '' } }) as never)
  }
  // 外掛自己的儲存區（跨 session）：放在記憶體裡
  const store = new Map<string, unknown>()
  on('store.get', (_, e) => ({ value: store.get(e.key) }))
  on('store.set', (_, e) => (store.set(e.key, e.value), { value: undefined }))
  on('store.delete', (_, e) => (store.delete(e.key), { value: undefined }))
  on('clock.every', () => ({ value: undefined }))
  on('agent.list', () => ({ value: [] }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('tool.call', async () => {
    return { result: {} }
  })
  on('agent.spawn', () => ({ model: 'claude-opus-5-5', agentId: `a${++next}` }))
  on('agent.report', (_, e) => ({ text: e.text }))
  return store
}

const report = (agentId: string, status: 'completed' | 'failed' | 'stopped', text: string, parentAgentId?: string) =>
  ({ agentId, parentAgentId, subagentType: 'Explore', provider: { kind: 'core' }, status, text }) as never
const spawn = (description: string, parentAgentId?: string, subagentType = 'Explore') =>
  ({ prompt: 'p', description, subagentType, parentAgentId }) as never

// 純資料：直接建一張圖
const agent = (id: string, startedAt: number, endedAt?: number, status: FlowAgent['status'] = endedAt ? 'completed' : 'running', parentId?: string): FlowAgent => ({
  id,
  description: id,
  type: 'Explore',
  status,
  startedAt,
  endedAt,
  parentId,
})
const view = (agents: FlowAgent[], tasks: Task[] = []): View => ({ tasks, agents, now: 100_000 })
const laneOf = (v: View) => Object.fromEntries(buildGraph(v).branches.map(b => [b.agent.id, b.lane]))

test('分支的欄位分配穩定：依開始時間配給，結束後空出，同一批資料每次都一樣', () => {
  const list = [agent('a', 1_000, 5_000), agent('b', 2_000, 9_000), agent('c', 6_000), agent('d', 10_000)]
  const lanes = laneOf(view(list))
  // a、b 同時開著 → 1、2；a 結束後 c 拿回 1；b 結束後 d 拿回 2
  expect(lanes).toEqual({ a: 1, b: 2, c: 1, d: 2 })
  // 陣列順序打亂、重算一次：分配不變（依 startedAt，不依畫面狀態）
  expect(laneOf(view([...list].reverse()))).toEqual(lanes)
  expect(laneOf(view(list))).toEqual(lanes)
})

test('平行：兩個同時在跑的代理各開一條分支，一起延伸到最上面的「現在」', () => {
  const g = buildGraph(view([agent('a', 1_000), agent('b', 1_500)]))
  expect(g.branches.map(b => b.lane)).toEqual([1, 2])
  expect(g.branches.every(b => b.endRow === undefined)).toBe(true)
  expect(g.live).toBe(true)
  // 文字版最新的在最上面：第一列就是「現在」，兩條分支都有執行中的記號
  const last = textGraph(g, view([])).at(0)
  expect(last?.graph).toBe('│ ◉ ◉ ')
  expect(last?.label).toContain('2 個代理同時在跑')
})

test('會簽流程最新的在最上面：由上往下是現在、新、舊，起點主 session 在最下面；派出的線從下面往上分', () => {
  for (const theme of ['official', 'blueprint', 'standard'] as const) {
    const v: View = { ...view([{ ...agent('a', 1_000, 5_000), description: '較早的代理' }, { ...agent('b', 6_000), description: '較晚的代理' }]), theme }
    const fit = fitDashboard(v, 1200, 900, 1)
    const graph = fit.source.match(/<g data-part="graph">([\s\S]*?)<g data-part="graph-end"\/>/)![1]!
    const yOf = (word: string) => Number(graph.match(new RegExp(`<text x="[\\d.]+" y="([\\d.]+)"[^>]*>(?:(?!</text>).)*${word}`))![1])
    const now = yOf('現在')
    const late = yOf('較晚的代理')
    const early = yOf('較早的代理')
    const origin = yOf('主 session')
    expect(now).toBeLessThan(late)
    expect(late).toBeLessThan(early)
    expect(early).toBeLessThan(origin)
    // 派出：從主幹（x=18）較低的地方出發，斜斜往上接到分支那一欄
    const fork = [...graph.matchAll(/<path d="M18 ([\d.]+) H[\d.]+ L[\d.]+ ([\d.]+)"/g)].map(m => [Number(m[1]), Number(m[2])])
    expect(fork.length).toBeGreaterThan(0)
    for (const [from, to] of fork) expect(from).toBeGreaterThan(to!)
  }
})

test('終端機最新的在最上面：回報摘要畫在合併那一列下面，前面接著較舊那一側還開著的分支', () => {
  const list = [{ ...agent('a', 1_000, 5_000), summary: '找到三個檔案' }, agent('b', 2_000)]
  const rows = textGraph(buildGraph(view(list)), view(list))
  expect(rows[0]?.label).toMatch(/^現在/)
  const merged = rows.find(r => r.tone === 'seal')!
  expect(merged.graph).toBe('├─╮ │ ')
  // 合併列下面（較舊那一側）a 的分支還開著，b 也還在跑
  expect(merged.sub?.graph).toBe('│ │ │ ')
})

test('孫代理從父分支分出，回報時合回父分支，不合回主幹；失敗與停止不合回', () => {
  const list = [
    agent('p', 1_000, 20_000),
    agent('kid', 2_000, 5_000, 'completed', 'p'),
    agent('bad', 6_000, 7_000, 'failed', 'p'),
    agent('halt', 8_000, 9_000, 'stopped'),
  ]
  const g = buildGraph(view(list))
  const by = (id: string) => g.byId.get(id)
  expect(by('p')).toMatchObject({ lane: 1, from: 0, into: 0, depth: 1 })
  expect(by('kid')).toMatchObject({ lane: 2, from: 1, into: 1, depth: 2 })
  expect(by('bad')).toMatchObject({ lane: 2, from: 1, depth: 2 })
  const rows = textGraph(g, view(list))
  const line = (label: RegExp) => rows.find(r => label.test(r.label))?.graph
  // 孫代理：從 p 的分支分出、合回 p 的分支（最新的在上面：派出的分支往上延伸 ╯，合併的分支從下面接上來 ╮）
  expect(line(/^探索 · kid/)).toBe('│ ├─╯ ')
  expect(line(/^探索 回報.*3s/)).toBe('│ ├─╮ ')
  // 失敗：尾端 ✗，沒有合併線；停止：尾端 ■（預設的公文會簽說「退件」「撤回」）
  expect(line(/^探索 退件/)).toBe('│ │ ✗ ')
  expect(line(/^探索 撤回/)).toBe('│ │ ■ ')
  // p 最後合回主幹
  expect(line(/^探索 回報.*19s/)).toBe('├─╮   ')
})

test('分支圖：任務是主幹上的點，派出的代理從派它的人分出，回報合併回去', async ($, on) => {
  let clock = 1_000
  engine(on, () => clock)

  await $.session.start({ cwd: '/Users/me/agent-flow', surface: 'desktop', isInteractive: true })
  await $.tool.call({
    tool: 'mcp__ccd_turn__update_plan',
    items: [
      { content: '讀 API', status: 'in_progress' },
      { content: '寫 mod', status: 'pending' },
    ],
    scope: 'first_task',
  })
  clock = 5_000
  await $.tool.call({ tool: 'mcp__ccd_turn__update_plan', advance: true })
  await $.agent.spawn(spawn('搜尋事件型別'))

  // 剛派出：斜線畫出、分支往下長，尾端是執行中的記號
  const fresh = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const freshSource = String((await fresh.find({ type: 'Svg' }))?.props.source)
  expect(freshSource).toContain('animation: draw')
  expect(freshSource).toContain('class="run-tail"')
  await fresh.unmount()

  // 終端機：git log --graph 風格
  const ui = await $.ui.mount({ ...PANE, surface: 'terminal' })
  expect((await ui.find({ type: 'Text', text: /現在　寫 mod/ }))?.text).toBeTruthy()
  expect((await ui.find({ type: 'Text', text: /任務 2／2 · 「探索」在跑 · 0s/ }))?.text).toBeTruthy()
  expect((await ui.find({ type: 'Text', text: /2 寫 mod {2}← 現在/ }))?.text).toMatch(/^├◉ +2 寫 mod/)
  expect((await ui.find({ type: 'Text', text: /探索 · 搜尋事件型別/ }))?.text).toMatch(/^├─╯ +探索 · 搜尋事件型別 {2}執行中 0s/)
  expect((await ui.find({ type: 'Text', text: /^│ ◉ +現在/ }))?.text).toBeTruthy()
  expect((await ui.find({ type: 'Text', text: /角色　探索＝Explore（查找資料）/ }))?.text).toBeTruthy()

  clock = 65_000
  await $.agent.report(report('a1', 'completed', '找到 12 個事件，重點是 agent.spawn 與 agent.report。'))

  expect((await ui.find({ type: 'Text', text: /探索 回報/ }))?.text).toMatch(/^├─╮ +探索 回報　1m00s/)
  expect((await ui.find({ type: 'Text', text: /找到 12 個事件/ }))?.text).toBeTruthy()
  expect((await ui.find({ type: 'Text', text: /任務 2／2 · 主 session 正在處理/ }))?.text).toBeTruthy()
  await ui.unmount()

  // 有 SVG 的介面：一整張分支圖，內容寫在 alt 裡
  for (const surface of ['desktop', 'vscode', 'mobile'] as const) {
    const rich = await $.ui.mount({ ...PANE, surface })
    const svgs = await rich.findAll({ type: 'Svg' })
    expect(svgs).toHaveLength(1)
    const alt = String(svgs[0]?.props.alt)
    expect(alt).toMatch(/^Agent Flow：現在「寫 mod」（任務 2／2/)
    expect(alt).toContain('探索「搜尋事件型別」從主幹分出，已合併回主幹')
    const source = String(svgs[0]?.props.source)
    expect(source).toContain('搜尋事件型別')
    expect(source).toContain('找到 12 個事件')
    // 預設外觀是公文會簽：剛回報，朱印蓋下去
    expect(source).toContain('animation: stamp')
    expect(source).toContain('會簽意見')
    // 不畫舊的車站語彙；沒有常駐動畫、沒有點陣與外部資源
    expect(source).not.toMatch(/work-train|現在」|終點|infinite|<image|foreignObject|url\(|Gradient|<pattern/)
    expect(svgs[0]?.props.isInteractive).toBeUndefined()
    await rich.unmount()
  }

  // 過了時效：整張靜止
  clock = 80_000
  const still = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(String((await still.find({ type: 'Svg' }))?.props.source)).not.toMatch(/style="[^"]*animation/)
  await still.unmount()
})

test('失敗與停止：分支斷在那裡，不畫合併；現況換成警示', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.agent.spawn(spawn('協調者', undefined, 'general-purpose'))
  await $.agent.spawn(spawn('孫代理', 'a1'))
  await $.agent.report(report('a2', 'failed', '找不到檔案', 'a1'))

  const ui = await $.ui.mount({ ...PANE, surface: 'terminal' })
  // 孫代理從協調者的分支分出，失敗後尾端 ✗
  expect((await ui.find({ type: 'Text', text: /探索 · 孫代理/ }))?.text).toMatch(/^│ ├─╯ +探索 · 孫代理/)
  expect((await ui.find({ type: 'Text', text: /探索 退件/ }))?.text).toMatch(/^│ │ ✗ /)
  expect((await ui.find({ type: 'Text', text: /有 1 個代理失敗：找不到檔案/ }))?.text).toMatch(/^✗/)
  await ui.unmount()

  const rich = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const svg = await rich.find({ type: 'Svg' })
  const source = String(svg?.props.source)
  expect(source).toContain('有 1 個代理失敗')
  expect(source).toMatch(/>退<\/text><text[^>]*>件</)
  expect(String(svg?.props.alt)).toContain('探索「孫代理」從通用「協調者」分出，失敗，沒有合回')
  await rich.unmount()
})

test('外觀：/agent-flow-theme 依序切換或直接指定，reset 不會清掉', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const run = async (command: string, args = '') =>
    String(((await $.command.run({ command, args } as never)) as { text?: string }).text)
  const source = async () => {
    const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
    const s = String((await ui.find({ type: 'Svg' }))?.props.source)
    await ui.unmount()
    return s
  }
  // 預設公文會簽：圖例列出朱印＝已回報、退件＝失敗
  expect(await source()).toContain('朱印＝已回報')
  expect(await source()).toContain('退件＝失敗')
  expect(await run('agent-flow-theme')).toBe('Agent Flow 外觀：藍晒圖')
  expect(await source()).toContain('工期尺寸線')
  expect(await run('agent-flow-theme')).toBe('Agent Flow 外觀：標準 Git 分支圖')
  expect(await source()).toContain('每條分支一種顏色')
  expect(await run('agent-flow-theme')).toBe('Agent Flow 外觀：字元圖')
  expect(await run('agent-flow-theme')).toBe('Agent Flow 外觀：要徑圖')
  expect(await run('agent-flow-theme')).toBe('Agent Flow 外觀：電路板')
  expect(await run('agent-flow-theme')).toBe('Agent Flow 外觀：公文會簽')
  expect(await run('agent-flow-theme', 'gitlog')).toBe('Agent Flow 外觀：字元圖')
  expect(await run('agent-flow-theme', '要徑圖')).toBe('Agent Flow 外觀：要徑圖')
  expect(await run('agent-flow-theme', 'pcb')).toBe('Agent Flow 外觀：電路板')
  expect(await run('agent-flow-theme', 'git')).toBe('Agent Flow 外觀：標準 Git 分支圖')
  expect(await run('agent-flow-theme', '彩虹')).toMatch(/字元圖、要徑圖、電路板/)
  expect(await run('agent-flow-theme', '藍晒圖')).toBe('Agent Flow 外觀：藍晒圖')
  expect(await run('agent-flow-theme', 'standard')).toBe('Agent Flow 外觀：標準 Git 分支圖')
  expect(await run('agent-flow-theme', '公文')).toBe('Agent Flow 外觀：公文會簽')
  expect(await run('agent-flow-theme', '彩虹')).toMatch(/^認不得「彩虹」/)
  await run('agent-flow-theme', 'blueprint')
  await run('agent-flow-reset')
  expect(await source()).toContain('工期尺寸線')
})

test('六套外觀都有深淺兩組色票，字不小於 12px，只用純向量', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.tool.call({ tool: 'mcp__ccd_turn__update_plan', items: [{ content: '讀', status: 'in_progress' }], scope: 'first_task' })
  await $.agent.spawn(spawn('找'))
  await $.agent.spawn(spawn('停', undefined, 'Plan'))
  await $.agent.report(report('a2', 'stopped', '使用者停止'))
  for (const look of ['公文', '藍晒圖', '標準', '字元圖', '要徑圖', '電路板']) {
    await $.command.run({ command: 'agent-flow-theme', args: look } as never)
    for (const cols of [60, 100, 150]) {
      const ui = await $.ui.mount({ ...PANE, props: { ...PANE.props, bodyColumns: cols }, surface: 'desktop' })
      const source = String((await ui.find({ type: 'Svg' }))?.props.source)
      expect(source).toMatch(/:root \{ --bg: #[0-9a-f]{6};/)
      expect(source).toMatch(/@media \(prefers-color-scheme: light\) \{ :root \{ --bg: #[0-9a-f]{6};/)
      const sizes = [...source.matchAll(/font-size="([\d.]+)"/g)].map(m => Number(m[1]))
      expect(Math.min(...sizes)).toBeGreaterThanOrEqual(12)
      expect(source).not.toMatch(/<image|foreignObject|url\(|@font-face/)
      await ui.unmount()
    }
  }
})

test('執行中的分支尾端有「處理中」循環動畫，完成後整張靜止', async ($, on) => {
  let clock = 1_000
  engine(on, () => clock)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.agent.spawn(spawn('還在跑'))
  await $.agent.spawn(spawn('已經好'))
  await $.agent.report(report('a2', 'completed', '好了'))
  clock = 61_000 // 一次性事件都過了時效，只剩執行中的循環動畫
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const source = String((await ui.find({ type: 'Svg' }))?.props.source)
  // 只有 1 個執行中的代理：1 個起伏的尾端；週期 2 秒、相位 = -(61 % 4) = -1
  expect(source.match(/class="run-tail"/g)).toHaveLength(1)
  expect(source).toContain('animation: breathe 2s ease-in-out -1s infinite')
  await ui.unmount()
  await $.agent.report(report('a1', 'completed', '也好了'))
  clock = 120_000
  const done = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(String((await done.find({ type: 'Svg' }))?.props.source)).not.toMatch(/run-tail|infinite/)
  await done.unmount()
})

test('全部完成：每套外觀各有一次收尾，結算只出現一次', async ($, on) => {
  let clock = 1_000
  engine(on, () => clock)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.tool.call({ tool: 'mcp__ccd_turn__update_plan', items: [{ content: '讀', status: 'in_progress' }, { content: '寫', status: 'pending' }], scope: 'first_task' })
  await $.agent.spawn(spawn('找'))
  clock = 61_000
  await $.agent.report(report('a1', 'completed', '好了'))
  await $.tool.call({ tool: 'mcp__ccd_turn__update_plan', advance: true })
  clock = 253_000
  await $.tool.call({ tool: 'mcp__ccd_turn__update_plan', advance: true })
  const source = async () => {
    const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
    const svg = await ui.find({ type: 'Svg' })
    await ui.unmount()
    return { s: String(svg?.props.source), alt: String(svg?.props.alt) }
  }
  const official = await source()
  expect(official.alt).toMatch(/^Agent Flow：全部完成（2 個任務 · 派出 1 個代理 · 用時 4m12s）/)
  expect(official.s).toMatch(/>結<\/text><text[^>]*>案</)
  expect(official.s.match(/2 個任務/g)).toHaveLength(1)
  await $.command.run({ command: 'agent-flow-theme', args: '藍晒圖' } as never)
  expect((await source()).s).toMatch(/<svg [^>]*style="animation: negative 1\.6s/)
  await $.command.run({ command: 'agent-flow-theme', args: '標準' } as never)
  expect((await source()).s).toContain('animation: grow')
  await $.command.run({ command: 'agent-flow-theme', args: '電路板' } as never)
  expect((await source()).s).toContain('animation: power')
  await $.command.run({ command: 'agent-flow-theme', args: '字元圖' } as never)
  const gitlog = (await source()).s
  expect(gitlog).toMatch(/>[^<]*\$ </)
  expect(gitlog).not.toContain('infinite')
  await $.command.run({ command: 'agent-flow-theme', args: '要徑圖' } as never)
  const pert = (await source()).s
  expect(pert).toContain('總用時')
  expect(pert).toMatch(/class="s-mark" stroke-width="3\.4"[^>]*animation: draw/)
})

test('電路板：焊點只給回報、LED 只給執行中、跨線走底層打過孔', () => {
  const v = { ...view([agent('b', 1_000), agent('c', 2_000, 6_000), agent('d', 3_000, 7_000, 'failed')]), theme: 'pcb' as const }
  const s = fitDashboard(v, 1200, 900, 1).source
  const graph = s.slice(s.indexOf('data-part="graph"'), s.indexOf('data-part="graph-end"'))
  expect(graph).toContain('class="f-led')
  expect(graph.match(/<circle[^>]*class="f-mark"/g)).toHaveLength(1)
  expect(graph).toContain('stroke-dasharray="7 4"')
  expect(graph).toMatch(/>A1<\/text>/)
  expect(graph).toMatch(/>U1<\/text>/)
})

test('空狀態：主幹起點、一句說明與完整圖例，不顯示 0%', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const source = String((await ui.find({ type: 'Svg' }))?.props.source)
  // 說明會依欄寬換行：把各行接回來比對
  const words = [...source.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1]).join('')
  expect(words).toContain('主 session 是主幹；派出代理就分出一條分支，回報時合併回來。')
  for (const word of ['主幹＝主 session', '分支＝派出的代理', '朱印＝已回報', '退件＝失敗', '撤回＝已停止', '執行中']) expect(source).toContain(word)
  expect(source.replace(/<style>[\s\S]*<\/style>/, '')).not.toMatch(/0%|0\/0|0／0/)
  await ui.unmount()
})

test('放不下時字級不變、不捲動、不收合：畫布等於面板高，分支圖只畫最新的一段', async ($, on) => {
  let clock = 1_000
  engine(on, () => clock)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const items = Array.from({ length: 6 }, (_, i) => ({ content: `任務${i + 1}`, status: i === 0 ? 'in_progress' : 'pending' }))
  await $.tool.call({ tool: 'mcp__ccd_turn__update_plan', items, scope: 'first_task' })
  let id = 0
  for (let k = 0; k < 5; k++) {
    for (let j = 0; j < 3; j++) {
      clock += 1_000
      await $.agent.spawn(spawn(`第 ${k + 1} 段的代理 ${j + 1}`))
      id++
    }
    for (let j = 2; j >= 0; j--) {
      clock += 1_000
      await $.agent.report(report(`a${id - j}`, 'completed', '好了'))
    }
    clock += 1_000
    await $.tool.call({ tool: 'mcp__ccd_turn__update_plan', advance: true })
  }
  clock += 1_000
  await $.agent.spawn(spawn('最後一段還在跑'))
  const small = { ...PANE, props: { ...PANE.props, bodyColumns: 62, scroll: { offset: 0, bodyRows: 40 } } }
  const ui = await $.ui.mount({ ...small, surface: 'desktop' })
  const svg = await ui.find({ type: 'Svg' })
  const source = String(svg?.props.source)
  // 畫布剛好等於面板高（40 列 × 19.5 − 8），不再往下長
  expect(svg?.props.height).toBe(Math.floor(40 * 19.5) - 8)
  // 執行中的那一段畫出來，較早的不顯示並在標題旁註明；不收合成一列
  expect(source).toContain('最後一段還在跑')
  expect(source).toContain('較早的未顯示')
  expect(source).not.toMatch(/3 個代理都已回報/)
  // 不捲動：沒有捲軸；還是純向量，用巢狀 svg 裁切，不用 clipPath 或 url()
  expect(source).not.toContain('scrollbar')
  expect(source).toMatch(/<svg x="[\d.-]+" y="[\d.-]+" width="[\d.]+" height="[\d.]+" viewBox=/)
  expect(source).not.toMatch(/clipPath|url\(/)
  await ui.unmount()
})

/** 很多任務、很多代理：一定放不下。long 時任務名稱長到要換兩行 */
const crowded = (theme: View['theme'] = 'official', long = false): View => {
  const agents: FlowAgent[] = []
  const tasks: Task[] = []
  for (let i = 0; i < 14; i++) {
    const subject = long && i % 3 === 0 ? `第 ${i + 1} 步：這個任務的名稱很長很長，要換成兩行才放得下，用來測只畫整列` : `第 ${i + 1} 步`
    tasks.push({ id: `plan-${i}`, subject, status: i < 10 ? 'completed' : i === 10 ? 'in_progress' : 'pending', source: 'plan', startedAt: i * 5_000 })
    agents.push({ ...agent(`a${i}`, i * 5_000 + 100, i < 10 ? i * 5_000 + 3_000 : undefined), description: `第${i + 1}個代理`, summary: '回報摘要' })
  }
  return { ...view(agents, tasks), now: 80_000, theme }
}
const THEME_LIST = ['official', 'blueprint', 'standard', 'gitlog', 'pert', 'pcb'] as const
/** 畫布裡各區塊實際畫的範圍：巢狀 svg 的 y、高與 viewBox 的起點 */
const boxesOf = (source: string) =>
  [...source.matchAll(/<svg x="[\d.-]+" y="([\d.-]+)" width="[\d.]+" height="([\d.]+)" viewBox="[\d.-]+ ([\d.-]+) /g)].map(m => ({ y: +m[1]!, h: +m[2]!, off: +m[3]! }))

test('放不下時各區塊只顯示最新的一段：分支圖取最底的「現在」、任務清單圍著進行中的那一項、回報列最新的幾筆', () => {
  for (const theme of THEME_LIST)
    for (const [w, keys] of [[500, ['graph', 'tasks']], [800, ['tasks', 'graph', 'results']], [1200, ['tasks', 'graph', 'results']]] as const) {
      const fit = fitDashboard(crowded(theme), w, 420, 1)
      expect(fit.height).toBe(420)
      expect(fit.crops.map(x => x.key)).toEqual([...keys])
      for (const x of fit.crops) {
        expect(x.view).toBeGreaterThanOrEqual(36)
        expect(x.y + x.view).toBeLessThanOrEqual(420)
        // 從某一列的頂端開始畫，不切半列
        expect(x.rows).toContain(x.off)
      }
      // 分支圖：最新的在最上面，從頂端的「現在」畫到放得下的最後一整列，下面較早的沒畫出來，標題旁註明
      const graph = fit.crops.find(x => x.key === 'graph')!
      expect(graph.off).toBe(0)
      expect(graph.view).toBeLessThan(graph.content)
      expect([...graph.rows, graph.content]).toContain(graph.view)
      expect(graph.hidden[1]).toBeGreaterThan(0)
      expect(fit.source).toContain('較早的未顯示')
      // 任務清單：進行中的第 11 項整列都在畫面裡，前面省略的項數寫在標題旁
      const tw = fit.crops.find(x => x.key === 'tasks')!
      // 中版的任務清單排成兩欄（每欄 7 項）：第 11 項在第二欄第 4 列
      const focus = tw.rows[w === 800 ? 3 : 10]!
      expect(focus).toBeGreaterThanOrEqual(tw.off)
      expect(focus + 36).toBeLessThanOrEqual(tw.off + tw.view)
      expect(tw.hidden[0]).toBeGreaterThan(0)
      expect(fit.source).toMatch(new RegExp(`前 ${tw.hidden[0]} 項${tw.hidden[1] ? `、後 ${tw.hidden[1]} 項` : ''}未顯示`))
      // 回報：只列放得下的筆數，其餘寫「另有 n 筆較早的回報」，不切掉任何一筆
      const res = fit.crops.find(x => x.key === 'results')
      if (res) {
        expect(res.content).toBeLessThanOrEqual(res.h)
        expect(fit.source).toMatch(/另有 \d+ 筆較早的回報/)
      }
      // 沒有捲軸、沒有捲動提示
      expect(fit.source).not.toContain('scrollbar')
      expect(fit.source).not.toContain('follow-hint')
    }
  // 放得下時整張畫出來，沒有省略
  const all = fitDashboard(view([agent('a', 1_000)]), 1200, 900, 1)
  expect(all.crops).toEqual([])
  expect(all.source).not.toContain('未顯示')
})

test('任務清單只畫整列：兩行的任務也不會被切半；整份不超過一半高時整份畫出', () => {
  for (const theme of THEME_LIST)
    for (const w of [500, 800, 1200]) {
      const fit = fitDashboard(crowded(theme, true), w, 420, 1)
      const tw = fit.crops.find(x => x.key === 'tasks')!
      // 可用的範圍至少放得下最高的一列（兩行的任務 56）
      expect(tw.h).toBeGreaterThanOrEqual(56)
      const box = boxesOf(fit.source).find(b => Math.abs(b.y - tw.y) < 0.1)!
      expect(box.off).toBe(tw.off)
      expect(box.h).toBe(tw.view)
      // 畫出的那一段頭尾都對齊列邊界
      const marks = [...tw.rows, tw.content]
      expect(marks.some(m => Math.abs(m - (tw.off + tw.view)) < 0.1)).toBe(true)
      const shownRows = tw.rows.filter(r => r >= tw.off && r < tw.off + tw.view).length
      const aboveRows = tw.rows.filter(r => r < tw.off).length
      if (w === 800) {
        // 中版排成兩欄：省略的是任務項數，比上面省略的列數多（一列有兩項）
        expect(tw.hidden[0]).toBeGreaterThan(aboveRows)
      } else {
        // 單欄：前後省略的項數加上畫出的項數＝全部任務
        expect(tw.hidden[0] + shownRows + tw.hidden[1]).toBe(14)
      }
    }
  // 只有 3 個任務、很多代理：整份清單不到一半高，整份畫出、不省略
  const few = crowded()
  const fit = fitDashboard({ ...few, tasks: few.tasks.slice(0, 3) }, 800, 700, 1)
  expect(fit.height).toBe(700)
  const tw = fit.crops.find(x => x.key === 'tasks')!
  expect(tw.hidden).toEqual([0, 0])
  expect(tw.content).toBeLessThanOrEqual(tw.h)
})

test('藍晒圖的標題欄：放得下才畫，放不下時先拿掉，回報欄不會變成負的高度', () => {
  for (const [w, h] of [[800, 420], [1200, 300], [1200, 420], [800, 700], [500, 700], [500, 420]] as const) {
    const fit = fitDashboard(crowded('blueprint'), w, h, 1)
    expect(fit.height).toBe(h)
    for (const x of fit.crops) expect(x.h).toBeGreaterThanOrEqual(40)
    const res = fit.crops.find(x => x.key === 'results')
    if (res) expect(res.h).toBeGreaterThanOrEqual(90)
  }
  // 夠高時三種版面都有標題欄
  for (const w of [500, 800, 1200]) expect(fitDashboard(crowded('blueprint'), w, 760, 1).source).toContain('>專案<')
})

test('面板很矮：先拿掉圖例、再縮小各區塊，還是只畫最新的一段、不收合；矮到極點才整張往下長', () => {
  for (const theme of THEME_LIST) {
    for (const h of [400, 360]) {
      const fit = fitDashboard(crowded(theme), 400, h, 1)
      expect(fit.height).toBe(h)
      expect(fit.crops.length).toBeGreaterThan(0)
      // 不收合：最舊的任務段沒有收成一列（只是沒畫在可見範圍裡）
      expect(fit.source).not.toMatch(/個代理都已回報/)
    }
    // 圖例在高度夠時常駐
    expect(fitDashboard(crowded(theme), 1200, 600, 1).source).toContain('主幹＝主 session')
    // 矮到連最小範圍都放不下：整張往下長，仍不收合
    const tiny = fitDashboard(crowded(theme), 400, 200, 1)
    expect(tiny.crops).toEqual([])
    expect(tiny.height).toBeGreaterThan(200)
    expect(tiny.source).toContain('第1個代理')
  }
})

test('色票只放在最外層：巢狀的區塊繼承它，藍晒圖收尾的整張反相傳得進去', () => {
  const done = crowded('blueprint')
  const v: View = { ...done, tasks: done.tasks.map(t => ({ ...t, status: 'completed' as const, doneAt: 79_000 })), agents: done.agents.map(a => ({ ...a, status: 'completed' as const, endedAt: a.endedAt ?? 79_500 })) }
  const fit = fitDashboard(v, 800, 420, 1)
  expect(fit.crops.length).toBeGreaterThan(0)
  expect(fit.source).toContain('animation: negative')
  const css = fit.source.match(/<style>([\s\S]*?)<\/style>/)![1]!
  expect(css).toMatch(/:root \{ --/)
  expect(css).not.toMatch(/(^|[\s}])svg \{/)
})

test('暫停與恢復：/agent-flow 關 收起面板、不再記錄，新開的 session 也維持暫停；/agent-flow（或「開」）恢復', async ($, on) => {
  let clock = 1_000
  const count = { opened: 0 }
  let closed = 0
  on('ui.close', () => (closed++, { value: undefined }) as never)
  engine(on, () => clock, count)
  const run = async (args: string) => String(((await $.command.run({ command: 'agent-flow', args } as never)) as { text?: string }).text)
  const source = async () => {
    const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
    const svg = await ui.find({ type: 'Svg' })
    const paused = await ui.find({ type: 'Text', text: /Agent Flow 已暫停/ })
    await ui.unmount()
    return { svg: svg ? String(svg.props.source) : undefined, paused: !!paused }
  }

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(count.opened).toBe(1)
  await $.tool.call({ tool: 'mcp__ccd_turn__update_plan', items: [{ content: '暫停前的任務', status: 'in_progress' }], scope: 'first_task' })
  await $.agent.spawn(spawn('暫停前派的'))

  // 暫停：收起面板
  expect(await run('關')).toMatch(/已暫停.*輸入 \/agent-flow 恢復/)
  // 再關一次：說明本來就暫停中
  expect(await run('off')).toMatch(/本來就暫停中/)
  expect(closed).toBe(1)
  // 暫停中：新的任務與代理不記；暫停前派的代理照樣標成回報
  clock += 5_000
  await $.tool.call({ tool: 'mcp__ccd_turn__update_plan', items: [{ content: '暫停前的任務', status: 'completed' }, { content: '暫停時的任務', status: 'in_progress' }], scope: 'continuation' })
  await $.agent.spawn(spawn('暫停時派的'))
  await $.agent.report(report('a1', 'completed', '暫停時回報'))
  // 面板被打開時只說明怎麼恢復
  expect((await source()).paused).toBe(true)
  // 新開的 session 也維持暫停，不自動打開面板
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(count.opened).toBe(1)

  // 恢復：打開面板，暫停時的事沒有記下，暫停前派的代理已經回報、不再顯示執行中
  expect(await run('')).toMatch(/已恢復記錄/)
  expect(count.opened).toBe(2)
  const back = await source()
  expect(back.paused).toBe(false)
  expect(back.svg).toContain('暫停前的任務')
  expect(back.svg).toContain('暫停前派的')
  expect(back.svg).not.toContain('暫停時的任務')
  expect(back.svg).not.toContain('暫停時派的')
  expect(back.svg).not.toContain('class="run-tail"')
  // 恢復後照常記錄
  await $.agent.spawn(spawn('恢復後派的'))
  expect((await source()).svg).toContain('恢復後派的')
  // 沒暫停時只打開面板；「開」、on 也一樣；認不得的參數說明可以用哪些
  expect(await run('開')).toBe('Agent Flow 面板已打開。')
  expect(await run('on')).toBe('Agent Flow 面板已打開。')
  expect(await run('彩虹')).toMatch(/^認不得「彩虹」。可以用：開、關/)
  // 用「off」暫停、「開」恢復
  expect(await run('off')).toMatch(/已暫停/)
  expect(await run('開')).toMatch(/已恢復記錄/)
})

test('縮小成 widget 時只顯示一眼看得懂的摘要', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const ui = await $.ui.mount({
    ...PANE,
    props: { ...PANE.props, placement: 'widget' },
    surface: 'desktop',
  })
  expect((await ui.find({ type: 'Text', text: /◆ Agent Flow/ }))?.text).toMatch(/待命/)
  await ui.unmount()
})

test('字級指令：大一號、指定、到頂', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const run = async (args: string) =>
    String(((await $.command.run({ command: 'agent-flow-zoom', args } as never)) as { text?: string }).text)
  expect(await run('')).toBe('Agent Flow 字級：大')
  expect(await run('特大')).toBe('Agent Flow 字級：特大（最大）')
  expect(await run('+')).toBe('Agent Flow 字級：特大（最大）')
  expect(await run('小')).toBe('Agent Flow 字級：小（最小）')

  // 字級越大，畫布設計寬度越窄（撐滿面板後字就越大）
  await run('特大')
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const slotW = Math.floor(140 * 8.6) - 8
  const [, zw] = /viewBox="0 0 ([\d.]+) /.exec(String((await ui.find({ type: 'Svg' }))?.props.source)) ?? []
  expect(Number(zw)).toBeLessThanOrEqual(slotW / 1.4 + 0.1)
  // 明確給 CSS px 寬高，否則介面會塞進預設的小框
  const svg = await ui.find({ type: 'Svg' })
  expect(svg?.props.width).toBe(slotW)
  const [, vw, vh] = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(String(svg?.props.source)) ?? []
  expect(Math.abs(Number(svg?.props.height) - (slotW * Number(vh)) / Number(vw))).toBeLessThan(2)
  await ui.unmount()
})

test('視窗夠大時一次全部放得下，先放大字再拉長填滿', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.tool.call({ tool: 'mcp__ccd_turn__update_plan', items: [{ content: '讀', status: 'in_progress' }, { content: '寫', status: 'pending' }], scope: 'first_task' })
  const big = { ...PANE, props: { ...PANE.props, bodyColumns: 150, scroll: { offset: 0, bodyRows: 50 } } }
  const ui = await $.ui.mount({ ...big, surface: 'desktop' })
  const svg = await ui.find({ type: 'Svg' })
  expect(svg?.props.height).toBe(Math.floor(50 * 19.5) - 8)
  expect(svg?.props.width).toBe(Math.floor(150 * 8.6) - 8)
  const [, bw] = /viewBox="0 0 ([\d.]+) /.exec(String(svg?.props.source)) ?? []
  expect(Number(bw)).toBeLessThan(Math.floor(150 * 8.6) - 8)
  expect(svg?.props.isInteractive).toBeUndefined()
  await ui.unmount()
})

test('主 session 處理中：turn.start 後畫出狀態與主幹流光，turn.complete 後消失；子代理的事件不算', async ($, on) => {
  let clock = 1_000
  engine(on, () => clock)
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('turn.complete', (_, e) => ({ text: String((e as { answer?: string }).answer ?? '') }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.tool.call({ tool: 'mcp__ccd_turn__update_plan', items: [{ content: '讀', status: 'in_progress' }], scope: 'first_task' })
  const source = async () => {
    const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
    const s = String((await ui.find({ type: 'Svg' }))?.props.source)
    await ui.unmount()
    return s
  }
  const busy = /正在(思考|讀檔|執行指令)/
  expect(await source()).not.toMatch(busy)

  await $.turn.start({ text: '', turnId: 't0', agentId: 'sub' } as never)
  await $.tool.call({ tool: 'Read', agentId: 'sub' } as never)
  expect(await source()).not.toMatch(busy)

  await $.turn.start({ text: '做點事', turnId: 't1' } as never)
  expect(await source()).toContain('正在思考')
  expect(await source()).toContain('main-flow')

  await $.tool.call({ tool: 'Read' } as never)
  expect(await source()).toContain('正在讀檔')
  await $.tool.call({ tool: 'Bash' } as never)
  expect(await source()).toContain('正在執行指令')

  await $.turn.complete({ turnId: 't1', reason: 'answer', answer: '好了' } as never)
  expect(await source()).not.toMatch(busy)
  expect(await source()).not.toContain('main-flow')

  await $.turn.start({ text: '再做', turnId: 't2' } as never)
  expect(await source()).toContain('正在思考')
  clock += 121_000
  expect(await source()).not.toMatch(busy)
})

test('代理剛派出就帶著處理中動畫：不必等下一次重畫', async ($, on) => {
  let clock = 10_000
  engine(on, () => clock)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.agent.spawn(spawn('跑'))
  for (const dt of [0, 500, 1500, 3000]) {
    clock = 10_000 + dt
    const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
    const s = String((await ui.find({ type: 'Svg' }))?.props.source)
    expect(s.match(/class="run-tail"/g)).toHaveLength(1)
    // 派出動畫演完前斜線與分支還在畫，之後直接顯示
    expect(s.includes('animation: draw')).toBe(dt < 1600)
    await ui.unmount()
  }
})

test('並行任務：兩個進行中的任務同時在現況裡，同時派出的代理各開一條分支', async ($, on) => {
  engine(on, () => 5_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.tool.call({
    tool: 'mcp__ccd_turn__update_plan',
    items: [
      { content: '任務甲', status: 'in_progress' },
      { content: '任務乙', status: 'in_progress' },
      { content: '任務丙', status: 'pending' },
    ],
    scope: 'first_task',
  })
  await $.agent.spawn(spawn('甲的事'))
  await $.agent.spawn(spawn('乙的事'))
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const svg = await ui.find({ type: 'Svg' })
  const source = String(svg?.props.source)
  expect(source.match(/class="run-tail"/g)).toHaveLength(2)
  expect(source).toContain('2 個代理同時在跑')
  expect(String(svg?.props.alt)).toMatch(/現在「任務甲、任務乙」（並行 2 個任務（共 3 個）/)
  await ui.unmount()
  const term = await $.ui.mount({ ...PANE, surface: 'terminal' })
  expect((await term.find({ type: 'Text', text: /^│ ◉ ◉ +現在/ }))?.text).toBeTruthy()
  await term.unmount()
})

/** 只取分支圖本身：圖例也畫了同樣的分支色記號，不能拿來算 */
const graphPart = (source: string) => source.slice(source.indexOf('data-part="graph"'), source.indexOf('data-part="graph-end"'))
/** 分支圖裡每條分支線（path）用的色票鍵與線寬 */
const strokes = (graph: string) => [...graph.matchAll(/<path [^>]*class="s-([\w]+)" stroke-width="([\d.]+)"/g)].map(m => ({ key: m[1]!, w: Number(m[2]) }))
/** 執行中尾端的色票鍵，依派出先後 */
const tails = (graph: string) => [...graph.matchAll(/class="run-tail"[^>]*>(?:<g [^>]*>)?<circle [^>]*class="f-bg s-(\w+)"/g)].map(m => m[1])
/** 相對亮度與對比（WCAG） */
const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}
const contrast = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi! + 0.05) / (lo! + 0.05)
}
const blend = (fg: string, bg: string, op: number) =>
  `#${[1, 3, 5].map(i => Math.round(op * parseInt(fg.slice(i, i + 2), 16) + (1 - op) * parseInt(bg.slice(i, i + 2), 16)).toString(16).padStart(2, '0')).join('')}`

test('新外觀的色票對比：文字 ≥ 4.5、線與記號 ≥ 3', () => {
  for (const t of ['gitlog', 'pert', 'pcb'] as const)
    for (const mode of ['light', 'dark'] as const) {
      const p = PALETTES[t][mode]
      const bg = p.bg!
      for (const k of ['ink', 'ink2', 'run', 'fail']) expect([t, mode, k, contrast(p[k]!, bg) >= 4.5]).toEqual([t, mode, k, true])
      if (t === 'gitlog') expect(contrast(p.failtx!, p.failbg!)).toBeGreaterThanOrEqual(4.5)
      // 字元圖的綠條（grid）也是字的底：線與記號在綠條上也要 3:1
      if (t === 'gitlog') for (const k of ['mute', 'l1', 'l2', 'l3', 'l4']) expect([mode, k, contrast(p[k]!, p.grid!) >= 3]).toEqual([mode, k, true])
      for (const k of ['mute', 'mark', 'l0', 'l1', 'l2', 'l3', 'l4', 'led', ...(t === 'pcb' ? ['grid'] : [])]) {
        if (p[k] === undefined) continue
        expect([t, mode, k, contrast(p[k]!, bg) >= 3]).toEqual([t, mode, k, true])
      }
    }
})

test('三套外觀都替分支上色：同時開著的分支各一色，失敗與停止改用狀態色', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  for (const d of ['甲', '乙', '丙']) await $.agent.spawn(spawn(d))
  await $.agent.spawn(spawn('壞'))
  await $.agent.report(report('a4', 'failed', '找不到檔案'))
  await $.agent.spawn(spawn('停'))
  await $.agent.report(report('a5', 'stopped', '使用者停止'))
  for (const [look, failW, stopW] of [['公文', 2.5, 2.5], ['藍晒圖', 2, 2], ['標準', 0, 0]] as const) {
    await $.command.run({ command: 'agent-flow-theme', args: look } as never)
    const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
    const source = String((await ui.find({ type: 'Svg' }))?.props.source)
    const graph = graphPart(source)
    expect(graph.length).toBeGreaterThan(0)
    // 三個同時在跑的代理：尾端依派出先後是三種不同的分支色
    expect(tails(graph)).toEqual(['l1', 'l2', 'l3'])
    const lines = strokes(graph).filter(s => s.w >= 2)
    const used = new Set(lines.filter(s => /^l[1-4]$/.test(s.key)).map(s => s.key))
    if (look === '標準') {
      // 標準：失敗、停止的線也是分支色（第 4 欄被兩條分支先後使用）
      expect(used).toEqual(new Set(['l1', 'l2', 'l3', 'l4']))
    } else {
      // 公文、藍晒圖：第 4 欄的兩條分支（失敗、停止）整條改用狀態色，不出現 l4
      expect(used).toEqual(new Set(['l1', 'l2', 'l3']))
      expect(lines.filter(s => s.key === 'fail' && s.w === failW).length).toBeGreaterThanOrEqual(2)
      expect(lines.filter(s => s.key === 'stop' && s.w === stopW).length).toBeGreaterThanOrEqual(2)
    }
    // 色票：分支色深淺各四種，彼此不同，不和主幹、執行中字色、回報、失敗、停止撞色，對底色至少 3:1
    for (const mode of [/:root \{ ([^}]*) \}/, /prefers-color-scheme: light\) \{ :root \{ ([^}]*) \}/]) {
      const vars = source.match(mode)![1]!
      const val = (k: string) => vars.match(new RegExp(`--${k}: (#[0-9a-f]{6})`))![1]!
      const lanes = [1, 2, 3, 4].map(k => val(`l${k}`))
      expect(new Set(lanes).size).toBe(4)
      const reserved = ['bg', 'ink', 'run', 'mark', 'fail', 'stop'].map(val)
      for (const c of lanes) {
        expect(reserved).not.toContain(c)
        expect(contrast(c, val('bg'))).toBeGreaterThanOrEqual(3)
        // 藍晒圖已回報的分支是淡線：疊上不透明度後仍要 3:1
        if (look === '藍晒圖') expect(contrast(blend(c, val('bg'), 0.75), val('bg'))).toBeGreaterThanOrEqual(3)
      }
    }
    if (look === '藍晒圖') expect(source).toContain('stroke-opacity="0.75"')
    await ui.unmount()
  }
})

test('分支多到要併成最右一欄時，併進去的分支改用淡墨，不混色', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  for (let i = 1; i <= 16; i++) await $.agent.spawn(spawn(`代理${i}`))
  const narrow = { ...PANE, props: { ...PANE.props, bodyColumns: 60 } }
  for (const look of ['公文', '藍晒圖', '標準']) {
    await $.command.run({ command: 'agent-flow-theme', args: look } as never)
    const ui = await $.ui.mount({ ...narrow, surface: 'desktop' })
    const graph = graphPart(String((await ui.find({ type: 'Svg' }))?.props.source))
    expect(graph).toContain('最右一條分支併了')
    const t = tails(graph)
    expect(t).toHaveLength(16)
    // 前面幾欄各自上色；從被併的那一欄起一律淡墨
    const firstMute = t.indexOf('mute')
    expect(firstMute).toBeGreaterThan(0)
    expect(t.slice(0, firstMute).every(k => /^l[1-4]$/.test(k!))).toBe(true)
    expect(t.slice(firstMute).every(k => k === 'mute')).toBe(true)
    await ui.unmount()
  }
})

test('終端機跟著外觀上色：公文朱紅只給回報、藍晒圖還在跑的亮、三套都每條分支一色', () => {
  const list = [agent('p', 1_000, 20_000), agent('bad', 2_000, 3_000, 'failed'), agent('run', 4_000)]
  const rows = (theme: View['theme']) => textGraph(buildGraph({ ...view(list), theme }), { ...view(list), theme })
  const merge = (rs: ReturnType<typeof rows>) => rs.find(r => r.tone === 'seal')!
  const fail = (rs: ReturnType<typeof rows>) => rs.find(r => r.tone === 'fail')!
  const spawnOf = (rs: ReturnType<typeof rows>, who: string) => rs.find(r => r.label.startsWith(`探索 · ${who}`))!
  const cell = (r: { cells: { ch: string }[] }, ch: string) => r.cells.find(c => c.ch === ch)! as Parameters<typeof cellStyle>[1]
  // p 在第 1 欄；bad 在第 2 欄、失敗；run 在 bad 結束後重用第 2 欄
  expect(spawnOf(rows('official'), 'p').lane).toBe(1)
  expect(spawnOf(rows('official'), 'bad').lane).toBe(2)
  expect(spawnOf(rows('official'), 'run').lane).toBe(2)

  // 公文會簽：合併記號與「回報」是朱紅；失敗不用紅，改說「退件」
  const off = rows('official')
  expect(cellStyle('official', cell(merge(off), '╮'))).toEqual({ color: TERM.official.seal, bold: true })
  expect(toneStyle('official', merge(off)).color).toBe(TERM.official.seal)
  expect(fail(off).label).toMatch(/^探索 退件/)
  expect(cellStyle('official', cell(fail(off), '✗')).color).toBeUndefined()
  expect(toneStyle('official', fail(off)).color).toBeUndefined()
  // 公文會簽：主幹用終端機字色，分支各有自己的顏色（靛青、松綠…）；失敗的分支整條是墨色
  expect(cellStyle('official', cell(spawnOf(off, 'p'), '╯'))).toEqual({ color: '#5b7fc7' })
  expect(cellStyle('official', cell(spawnOf(off, 'run'), '╯'))).toEqual({ color: '#3f9a78' })
  expect(cellStyle('official', cell(spawnOf(off, 'bad'), '╯'))).toEqual({})
  expect(laneColor(0, 'official')).toBeUndefined()

  // 藍晒圖：主幹藍，分支各一色；還在跑的分支亮（粗），已結束的淡；失敗的分支整條紅
  const bp = rows('blueprint')
  expect(fail(bp).label).toMatch(/^探索 失敗/)
  expect(cellStyle('blueprint', cell(fail(bp), '✗')).color).toBe('error')
  expect(cellStyle('blueprint', cell(spawnOf(bp, 'bad'), '╯'))).toEqual({ color: 'error' })
  const live = bp.at(0)!.cells.find(c => c.mark === 'run')!
  expect(cellStyle('blueprint', live)).toEqual({ color: '#a371f7', bold: true })
  const doneLane = merge(bp).cells.find(c => c.ch === '╮')!
  expect(cellStyle('blueprint', { ...doneLane, mark: undefined })).toEqual({ color: '#2fb3bd', dimColor: true })
  expect(laneColor(0, 'blueprint')).toBe(TERM.blueprint.ink)
  // 四種分支色彼此不同，也不等於主幹藍
  expect(new Set(TERM.blueprint.lanes.slice(1)).size).toBe(4)
  expect(TERM.blueprint.lanes.slice(1)).not.toContain(TERM.blueprint.ink)

  // 標準：每條分支一色，標籤跟著分支色；失敗的分支線仍是分支色（和畫布一樣），只有 ✗ 是紅；色盤不含紅與琥珀
  const st = rows('standard')
  expect(cellStyle('standard', cell(spawnOf(st, 'p'), '╯')).color).toBe('#a371f7')
  expect(cellStyle('standard', cell(spawnOf(st, 'bad'), '╯')).color).toBe('#2fb3bd')
  const spawnRun = spawnOf(st, 'run')
  expect(toneStyle('standard', spawnRun).color).toBe('#2fb3bd')
  expect(TERM.standard.lanes).not.toContain('error')

  // 相鄰同樣子的格子併成一段，拼回去還是原本的線
  for (const look of ['official', 'blueprint', 'standard', 'gitlog', 'pert', 'pcb'] as const) for (const r of rows(look)) expect(runsOf(look, r.cells).map(p => p.text).join('')).toBe(r.graph)

  // 字元圖跟標準一樣每條分支一色；要徑圖的分支不上色；電路板的走線一律綠
  expect(cellStyle('gitlog', cell(spawnOf(rows('gitlog'), 'p'), '╯')).color).toBe('#a371f7')
  expect(cellStyle('pert', cell(spawnOf(rows('pert'), 'p'), '╯')).color).toBeUndefined()
  expect(cellStyle('pcb', cell(spawnOf(rows('pcb'), 'p'), '╯')).color).toBe('#4caf50')
  expect(fail(rows('pert')).label).toMatch(/^探索 中斷/)
  expect(merge(rows('pert')).label).toMatch(/^探索 交回/)

  // 圖例跟著外觀換說法
  expect(LEGEND.official).toContain('退件＝失敗')
  expect(LEGEND.official).toContain('每條分支一種顏色')
  expect(LEGEND.blueprint).toContain('亮線＝還在跑')
  expect(LEGEND.standard).toContain('每條分支一種顏色')
})

test('終端機面板：切換外觀後框線與圖例跟著換', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  await $.agent.spawn(spawn('找檔案'))
  await $.agent.report(report('a1', 'completed', '找到了'))
  const legend = async () => {
    const ui = await $.ui.mount({ ...PANE, surface: 'terminal' })
    const text = (await ui.find({ type: 'Text', text: /派出代理/ }))?.text
    const box = (await ui.findAll({ type: 'Box' })).find(b => b.props.borderStyle === 'round')
    await ui.unmount()
    return { text, border: box?.props.borderColor }
  }
  expect(await legend()).toEqual({ text: LEGEND.official, border: TERM.official.frame })
  await $.command.run({ command: 'agent-flow-theme', args: '藍晒圖' } as never)
  expect(await legend()).toEqual({ text: LEGEND.blueprint, border: TERM.blueprint.frame })
  await $.command.run({ command: 'agent-flow-theme', args: '標準' } as never)
  expect(await legend()).toEqual({ text: LEGEND.standard, border: TERM.standard.frame })
})

test('終端機摘要自己斷行：中文算兩格，超過兩行以「…」收尾', () => {
  expect(colsOf('中')).toBe(2)
  expect(colsOf('a')).toBe(1)
  expect(colsOf('│')).toBe(1)
  const lines = wrapCols('一二三四五六七八九十甲乙丙丁戊己庚辛壬癸', 10, 2)
  expect(lines).toHaveLength(2)
  for (const l of lines) expect(Array.from(l).reduce((n, c) => n + colsOf(c), 0)).toBeLessThanOrEqual(10)
  expect(lines[1]).toMatch(/…$/)
  expect(wrapCols('short', 10, 2)).toEqual(['short'])
})

test('終端機面板：摘要換行時，每一行前面都還畫著開著的分支', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  await $.agent.spawn(spawn('長跑'))
  await $.agent.spawn(spawn('找檔案'))
  const long = 'Hooks folder: /Users/someone/development/claude-mods/agent-flow/hooks Files relative to working directory: hooks/register.test.tsx hooks/register.tsx hooks/svg.ts'
  await $.agent.report(report('a2', 'completed', long))
  const ui = await $.ui.mount({ ...PANE, surface: 'terminal', props: { ...PANE.props, bodyColumns: 70 } })
  const parts = (await ui.findAll({ type: 'Text', text: /Hooks folder|working directory/ })).map(t => t.text ?? '')
  // 只看最外層那一行（含分支前綴的）
  const rows = parts.filter(t => /^[│ ]+ {4}\S/.test(t))
  expect(rows.length).toBe(2)
  for (const r of rows) expect(r.startsWith('│ │')).toBe(true)
  await ui.unmount()
})

test('終端機的主幹不會斷：主幹那一格永遠是線，點畫在旁邊', () => {
  const tasks: Task[] = [
    { id: '1', subject: '甲', status: 'completed', source: 'plan', startedAt: 500, doneAt: 9_000 },
    { id: '2', subject: '乙', status: 'in_progress', source: 'plan', startedAt: 9_500 },
  ]
  const list = [agent('a', 1_000, 5_000), agent('b', 2_000, 6_000), agent('c', 10_000)]
  const v = view(list, tasks)
  const rows = textGraph(buildGraph(v), v)
  // 最新的在最上面：最後一列是主 session 的起點，主幹從它往上長；其餘每一列的主幹格都接得上上下兩列
  expect(rows.at(-1)?.graph.startsWith('╰●')).toBe(true)
  for (const r of rows.slice(0, -1)) {
    expect('│├').toContain(r.graph[0]!)
    if (r.sub) expect(r.sub.graph[0]).toBe('│')
  }
  expect(rows.find(r => r.label.startsWith('1 甲'))?.graph.startsWith('├●')).toBe(true)
  expect(rows.find(r => r.label.startsWith('2 乙'))?.graph.startsWith('├◉')).toBe(true)
})

test('要徑：每批最晚交回的那條是要徑，孫代理跟著父代理，其他標浮時；還在跑的那批暫定', () => {
  const list = [
    agent('x', 0, 10_000), agent('y', 500, 4_000), agent('z', 1_000, 6_000, 'failed'),
    agent('w', 2_000, 9_000, 'completed', 'x'),
    agent('p', 20_000), agent('q', 21_000, 25_000),
  ]
  list.forEach(a => (a.description = a.id))
  const c = criticalOf(list, 30_000)
  expect([...c.crit].sort()).toEqual(['w', 'x'])
  expect([...c.tentative]).toEqual(['p'])
  expect(c.slack.get('y')).toBe(6_000)
  expect(c.slack.has('z')).toBe(false)
  expect(c.slack.has('q')).toBe(false)
  expect(c.latest).toEqual(['p'])
  expect(criticalOf([], 0)).toEqual({ crit: new Set(), tentative: new Set(), slack: new Map(), latest: [] })
  expect(() => criticalOf([agent('m', 0, 3_000), agent('g', 1_000, 5_000, 'completed', 'm')], 9_000)).not.toThrow()
})

test('要徑圖：主幹與要徑用要徑色、事件圈有編號、浮時寫在標籤，暫定要徑是虛線', () => {
  const list = [
    agent('x', 0, 10_000), agent('y', 500, 4_000), agent('z', 1_000, 6_000, 'failed'),
    agent('w', 2_000, 9_000, 'completed', 'x'),
    agent('p', 20_000), agent('q', 21_000, 25_000),
  ]
  list.forEach(a => (a.description = a.id))
  const v = { ...view(list), now: 30_000, theme: 'pert' as const }
  const source = fitDashboard(v, 1200, 900, 1).source
  const graph = source.slice(source.indexOf('data-part="graph"'), source.indexOf('data-part="graph-end"'))
  expect(graph).toMatch(/class="s-mark" stroke-width="3\.4"/)
  expect(graph).toMatch(/stroke-dasharray="6 4"[^>]*class="s-mark"|class="s-mark"[^>]*stroke-dasharray="6 4"/)
  expect(graph).toMatch(/>1<\/text>/)
  expect(graph).toContain('浮時 6s')
  expect(graph).toContain('· 要徑')
  expect(source).toContain('拖住這一批的是：p')
  expect(fitDashboard(v, 480, 900, 1).source).not.toContain('拖住這一批')
  expect(fitDashboard({ ...v, agents: [] }, 1200, 900, 1).source).not.toContain('拖住這一批')
})

test('字元圖：相鄰車道一列連接、隔車道兩列連接走底線、失敗停止不接回、孫代理合回父分支', () => {
  const lines = (v: View) => gitLines(buildGraph(v), { cap: 9, folded: [] }).map(gitText)
  expect(lines(view([agent('a', 1_000, 5_000)]))).toEqual(['*', '|\\', '| *', '|/', '*'])
  expect(lines(view([agent('b', 1_000), agent('c', 2_000, 3_000)]))).toEqual(['| █', '* |', '|\\|', '| |\\', '| | *', '|_|/', '|/|', '| *', '|/', '*'])
  expect(lines(view([agent('b', 1_000, 2_000), agent('c', 1_500, 3_000)]))).toContain('|\\_')
  expect(lines(view([agent('f', 1_000, 2_000, 'failed')]))).toEqual(['| !', '| *', '|/', '*'])
  const nest = lines(view([agent('p', 1_000, 9_000), agent('k', 2_000, 5_000, 'completed', 'p')]))
  expect(nest.slice(0, 5)).toEqual(['*', '|\\', '| *', '| |\\', '| | *'])
  const late = lines(view([agent('p', 1_000, 3_000), agent('k', 2_000, 5_000, 'completed', 'p')]))
  expect(late[0]).toBe('*')
  const many = view(['a', 'b', 'c', 'd'].map((id, i) => agent(id, 1_000 + i)))
  expect(Math.max(...gitLines(buildGraph(many), { cap: 2, folded: [] }).flatMap(l => l.cells.map((c, i) => (c.ch === ' ' ? 0 : i))))).toBeLessThanOrEqual(4)
})

test('字元圖：分支是一格一格的字元、每條車道一色、失敗反白或紅字、空狀態仍有起點', () => {
  const v = { ...view([agent('b', 1_000), agent('c', 2_000, 3_000), agent('d', 2_500, 4_000, 'failed')]), theme: 'gitlog' as const }
  const s = fitDashboard(v, 1200, 900, 1).source
  const graph = s.slice(s.indexOf('data-part="graph"'), s.indexOf('data-part="graph-end"'))
  expect(graph).toMatch(/class="f-l1"[^>]*>\|<\/text>/)
  expect(graph).toMatch(/>\\<\/text>/)
  expect(graph).toContain('class="run-tail"')
  expect(graph).toContain('f-failbg')
  expect(s).toContain(`font-family="Menlo`)
  expect(s).toContain('# 分支')
  const withTask = { ...v, tasks: [{ id: '1', subject: '讀', status: 'in_progress', source: 'plan', startedAt: 0 } as Task] }
  expect(fitDashboard(withTask, 1200, 900, 1).source).toContain('[&gt;]')
  const empty = fitDashboard({ ...view([]), theme: 'gitlog' }, 1200, 900, 1).source
  expect(empty).toMatch(/>\*<\/text>/)
  // 併欄：併進最右一欄的車道用淡墨，字元不畫出分支圖的寬度
  const many = { ...view(Array.from({ length: 16 }, (_, i) => agent(`m${i}`, 1_000 + i))), theme: 'gitlog' as const }
  const narrow = fitDashboard(many, 480, 900, 1).source
  const ng = narrow.slice(narrow.indexOf('data-part="graph"'), narrow.indexOf('data-part="graph-end"'))
  expect(ng).toContain('最右一條分支併了')
  expect(ng).toMatch(/class="f-mute"[^>]*>[^<]*\|[^<]*<\/text>/)
})

test('新外觀的分支色：字元圖每條車道一色，要徑圖與電路板的分支同色（靠位置與線型分）', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  for (const d of ['甲', '乙', '丙']) await $.agent.spawn(spawn(d))
  for (const look of ['字元圖', '要徑圖', '電路板']) {
    await $.command.run({ command: 'agent-flow-theme', args: look } as never)
    const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
    const source = String((await ui.find({ type: 'Svg' }))?.props.source)
    for (const mode of [/:root \{ ([^}]*) \}/, /prefers-color-scheme: light\) \{ :root \{ ([^}]*) \}/]) {
      const vars = source.match(mode)![1]!
      const val = (k: string) => vars.match(new RegExp(`--${k}: (#[0-9a-f]{6})`))![1]!
      const lanes = [1, 2, 3, 4].map(k => val(`l${k}`))
      if (look === '字元圖') expect(new Set(lanes).size).toBe(4)
      else expect(new Set(lanes).size).toBe(1)
      if (look === '電路板') expect(lanes[0]).toBe(val('l0'))
    }
    // 字元圖：三個同時在跑的代理，游標方塊依派出先後是三種車道色
    if (look === '字元圖') expect([...graphPart(source).matchAll(/class="run-tail"[^>]*><rect [^>]*class="f-(\w+)"/g)].map(m => m[1])).toEqual(['l1', 'l2', 'l3'])
    await ui.unmount()
  }
})

test('審查修正：要徑圖主幹上的節點用要徑色、整句描述優先、暫定的瓶頸寫明暫定', () => {
  const list = [agent('x', 0, 10_000), agent('y', 500, 4_000), agent('p', 20_000), agent('q', 21_000, 25_000)]
  list.forEach(a => (a.description = a.id))
  list[2]!.description = '比對規則與實作並列出差異'
  const v = { ...view(list), now: 30_000, theme: 'pert' as const }
  const source = fitDashboard(v, 1200, 900, 1).source
  const graph = source.slice(source.indexOf('data-part="graph"'), source.indexOf('data-part="graph-end"'))
  // y 不在要徑上，但它的派出點在主幹（永遠是要徑）上：圈是要徑色
  expect(graph).not.toMatch(/<circle cx="18" cy="[\d.]+" r="10\.5" class="f-bg s-ink"/)
  // 描述完整，不為了「· 暫定要徑」註記被截掉
  expect(graph).toContain('比對規則與實作並列出差異')
  // 還在跑的那條是暫定的：瓶頸句寫明
  expect(source).toContain('目前拖住這一批的是：比對規則與實作')
  expect(source).toMatch(/（暫定）/)
})

test('審查修正：字元圖淺色的失敗不墊白塊、窄版圖例不在詞中間換行', () => {
  const v = { ...view([agent('d', 2_500, 4_000, 'failed')]), theme: 'gitlog' as const }
  const s = fitDashboard(v, 480, 900, 1).source
  expect(s).toMatch(/prefers-color-scheme: light\) \{[^}]*\.f-failbg \{ fill-opacity: 0; \}/)
  const legendLines = [...s.matchAll(/<text x="0" y="[\d.]+" class="f-ink2" font-size="12">(#?[^<]*)<\/text>/g)].map(m => m[1]!)
  const legendText = legendLines.filter(l => /[█!x|*]/.test(l))
  expect(legendText.length).toBeGreaterThan(1)
  for (const l of legendText) expect(l).not.toMatch(/主幹＝主$|^session|每條$|^分支一色/)
})

test('小修：字元圖兩條都併進最右一欄的合併，摘要仍寫在合併下面', () => {
  // 9 條一直在跑的分支把窄版的欄位佔滿，p 與它的子代理 k 都併進最右一欄（L 與 I 同一欄，沒有連接列）
  const run = Array.from({ length: 9 }, (_, i) => agent(`a${i}`, 1_000 + i * 100))
  const k = { ...agent('k', 3_000, 4_000, 'completed', 'p'), summary: '子代理的回報摘要' }
  const v = { ...view([...run, agent('p', 2_000), k]), theme: 'gitlog' as const }
  const s = fitDashboard(v, 480, 2000, 1).source
  const graph = s.slice(s.indexOf('data-part="graph"'), s.indexOf('data-part="graph-end"'))
  expect(graph).toContain('最右一條分支併了')
  expect(graph).toContain('子代理的回報摘要')
})

test('小修：終端機的要徑圖只有主幹（要徑）是紅的，電路板失敗的走線仍是綠的', () => {
  // 要徑圖：失敗跟畫布一樣是墨色，只加粗；停止變淡
  expect(cellStyle('pert', { ch: '✗', lane: 1, mark: 'fail' })).toEqual({ bold: true })
  expect(cellStyle('pert', { ch: '│', lane: 1, end: 'fail' })).not.toHaveProperty('color')
  expect(toneStyle('pert', { tone: 'fail', lane: 1 })).toEqual({ bold: true })
  expect(cellStyle('pert', { ch: '│', lane: 0 }).color).toBe('#d9534f')
  // 電路板：只有 ✕ 是紅的，走線照樣是綠
  expect(cellStyle('pcb', { ch: '✗', lane: 1, mark: 'fail' }).color).toBe('error')
  expect(cellStyle('pcb', { ch: '│', lane: 1, end: 'fail' }).color).toBe('#4caf50')
})

test('小修：字元圖的回報欄依等寬字的寬度截斷，長英文描述不會碰到右邊的用時', () => {
  // Menlo：英數 0.602 em、中文 1 em
  const mono = (s: string, size: number) => [...s].reduce((w, ch) => w + (/[\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]/.test(ch) ? 1 : 0.602), 0) * size
  const long = { ...agent('d', 1_000, 61_000), description: 'analyze the dependency graph of every module in the repository and report cycles' }
  const s = fitDashboard({ ...view([long]), theme: 'gitlog' as const }, 1200, 900, 1).source
  const m = s.match(/<text x="([\d.]+)" y="([\d.]+)" class="f-ink" font-size="13"><tspan font-weight="700">([^<]*)<\/tspan><tspan class="f-ink2">([^<]*)<\/tspan>([^<]*)<\/text><text x="([\d.]+)"[^>]*text-anchor="end">([^<]*)<\/text>/)
  expect(m).not.toBeNull()
  const [, lx, , role, dot, desc, right, time] = m!
  const end = Number(lx) + mono(`${role}${dot}${desc}`.replace(/&amp;/g, '&'), 13)
  expect(desc).toContain('…')
  expect(end).toBeLessThanOrEqual(Number(right) - mono(time!, 12) - 6)
})

test('小修：字元圖的現在列在代理執行時也寫出主 session 在處理（字元圖沒有主幹的流動亮光）', () => {
  const v = { ...view([agent('b', 1_000)]), theme: 'gitlog' as const, main: { tool: '' } }
  const s = fitDashboard(v, 1200, 900, 1).source
  const graph = s.slice(s.indexOf('data-part="graph"'), s.indexOf('data-part="graph-end"'))
  expect(graph).toMatch(/現在 · 1 個代理在跑 · 主 session [^<]+</)
})

test('小修：要徑看整條分支（含子代理）何時做完：父代理先回報、子代理還在跑時，那條才是暫定要徑', () => {
  // x 0–10s、y 0–5s 已回報，但 y 派出的 k 到 30s 還在跑：拖住這一批的是 y → k，不是 x
  const x = { ...agent('x', 0, 10_000), description: 'x' }
  const y = { ...agent('y', 0, 5_000), description: 'y' }
  const k = { ...agent('k', 1_000, undefined, 'running', 'y'), description: 'k' }
  const cr = criticalOf([x, y, k], 30_000)
  expect([...cr.crit]).toEqual(['y'])
  expect([...cr.tentative]).toEqual(['k'])
  expect(cr.slack.has('x')).toBe(false)
  expect(cr.latest).toEqual(['y', 'k'])
  // 全部結束後：浮時以整條分支做完的時間算（y 的分支做到 k 的 40s，x 浮時 30s）
  const done = criticalOf([x, y, { ...k, status: 'completed' as const, endedAt: 40_000 }], 50_000)
  expect([...done.crit].sort()).toEqual(['k', 'y'])
  expect(done.slack.get('x')).toBe(30_000)
})

test('小修：電路板全部完成時只有走線通電，主幹上主 session 的流動亮光不跟著閃', () => {
  const tasks = [{ id: '1', subject: '甲', status: 'completed', source: 'plan', startedAt: 500, doneAt: 9_000 } as Task]
  const v = { ...view([agent('b', 1_000, 8_000)], tasks), now: 9_200, theme: 'pcb' as const, main: { tool: '' } }
  const s = fitDashboard(v, 1200, 900, 1).source
  const flow = s.match(/<path[^>]*main-flow[^>]*>/)?.[0] ?? ''
  expect(flow).not.toBe('')
  expect(flow).not.toContain('power')
  expect(s).toMatch(/<path(?![^>]*main-flow)[^>]*animation: power/)
})

test('審查修正：長 session 沒有任務可收合時，六套外觀的 SVG 都在 Svg 的字數上限內（300 個代理）', () => {
  // 一個一直在跑的代理，加上 300 個依序派出又回報的代理；沒有任務清單，所以沒有段可以收合
  const named = (a: FlowAgent): FlowAgent => ({ ...a, description: `分析模組 ${a.id} 的相依關係與測試`, summary: '找到 3 個問題，已列出檔案與行號' })
  const agents = [agent('long', 500), ...Array.from({ length: 300 }, (_, i) => agent(`s${i}`, 1_000 + i * 1_000, 1_000 + i * 1_000 + 800))].map(named)
  const v = { ...view(agents), now: 310_000 }
  for (const theme of THEME_LIST) {
    const s = fitDashboard({ ...v, theme }, 1200, 900, 1).source
    expect([theme, s.length < 120_000]).toEqual([theme, true])
  }
})

test('審查修正：電路板的區塊標題框是絲印色（ink），跟 LED 外框、通電同一色', () => {
  const v = { ...view([agent('b', 1_000)]), theme: 'pcb' as const }
  const s = fitDashboard(v, 1200, 900, 1).source
  const boxes = [...s.matchAll(/<rect x="0\.6" y="0\.6"[^>]*>/g)].map(m => m[0])
  expect(boxes.length).toBeGreaterThan(0)
  for (const b of boxes) expect(b).toContain('class="s-ink"')
})

test('審查修正：字元圖的任務、分支、回報都對齊報表紙的 20px 列', () => {
  for (const w of [500, 800, 1200]) {
    const fit = fitDashboard(crowded('gitlog'), w, 420, 1)
    for (const x of fit.crops) {
      expect([w, x.key, x.y % 20]).toEqual([w, x.key, 0])
      for (const r of x.rows) expect([w, x.key, r % 20]).toEqual([w, x.key, 0])
    }
  }
})

test('語言預設 zh-TW：View 不帶 lang 與帶 zh-TW 的 SVG、終端機文字完全相同', () => {
  const v = { ...view([agent('a', 1_000, 5_000), agent('b', 2_000)], [{ id: '1', subject: '讀', status: 'in_progress', source: 'plan', startedAt: 500 }]), now: 9_000 }
  for (const theme of THEMES) {
    for (const w of [400, 800, 1200]) {
      expect(fitDashboard({ ...v, theme, lang: 'zh-TW' }, w, 900, 1).source).toBe(fitDashboard({ ...v, theme }, w, 900, 1).source)
    }
    expect(textGraph(buildGraph({ ...v, theme, lang: 'zh-TW' }), { ...v, theme, lang: 'zh-TW' })).toEqual(textGraph(buildGraph({ ...v, theme }), { ...v, theme }))
  }
})

// ---------- 語言 ----------

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Dollar = Parameters<Extract<Parameters<typeof test>[1], (...args: any[]) => unknown>>[0]
const runCmd = async ($: Dollar, command: string, args = '') =>
  String(((await $.command.run({ command, args } as never)) as { text?: string }).text)
const mountSvg = async ($: Dollar) => {
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const s = String((await ui.find({ type: 'Svg' }))?.props.source)
  await ui.unmount()
  return s
}

test('語言指令：/agent-flow-lang en 存進儲存區、面板改成英文；auto 清掉；認不得的參數不改設定', async ($, on) => {
  const store = engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(await mountSvg($)).toContain(words('zh-TW').blocks.official.tasks)
  expect(await runCmd($, 'agent-flow-lang', 'en')).toMatch(/^Agent Flow language: English/)
  expect(store.get('lang')).toBe('en')
  const svg = await mountSvg($)
  expect(svg).toContain(words('en').blocks.official.tasks)
  expect(svg).not.toContain(words('zh-TW').blocks.official.tasks)
  // 認不得：回覆列出 8 個代碼（用目前的語言），設定不變
  const bad = await runCmd($, 'agent-flow-lang', 'xx')
  for (const code of LANGS) expect(bad).toContain(code)
  expect(store.get('lang')).toBe('en')
  expect(await mountSvg($)).toContain(words('en').blocks.official.tasks)
  // 名稱與大小寫：日本語、PT-BR、zh-tw 都認得
  await runCmd($, 'agent-flow-lang', '日本語')
  expect(store.get('lang')).toBe('ja')
  expect(await mountSvg($)).toContain(words('ja').blocks.official.tasks)
  await runCmd($, 'agent-flow-lang', 'PT-BR')
  expect(store.get('lang')).toBe('pt-BR')
  await runCmd($, 'agent-flow-lang', 'zh-tw')
  expect(store.get('lang')).toBe('zh-TW')
  // auto：清掉指令設定，回到跟隨（沒有設定時是繁體中文）
  await runCmd($, 'agent-flow-lang', 'en')
  expect(await runCmd($, 'agent-flow-lang', 'auto')).toMatch(/繁體中文/)
  expect(store.has('lang')).toBe(false)
  expect(await mountSvg($)).toContain(words('zh-TW').blocks.official.tasks)
})

test('跟隨設定：language 為 japanese、日本語、Korean、简体中文、klingon 時分別得到 ja、ja、ko、zh-TW、zh-TW', () => {
  const pick = (v: unknown): Lang => langOfSetting(v) ?? 'zh-TW'
  expect(['japanese', '日本語', 'Korean', '简体中文', 'klingon'].map(pick)).toEqual(['ja', 'ja', 'ko', 'zh-TW', 'zh-TW'])
  expect(langOfSetting('klingon')).toBeUndefined()
  expect(['ja-JP', ' English ', 'pt_br', 'portuguese', 'Português', 'chinese', 'zh-CN', '繁體中文', 'Deutsch', 'french', 'español'].map(langOfSetting)).toEqual(['ja', 'en', 'pt-BR', 'pt-BR', 'pt-BR', 'zh-TW', 'zh-TW', 'zh-TW', 'de', 'fr', 'es'])
  expect([undefined, 42, '', { language: 'en' }].map(langOfSetting)).toEqual([undefined, undefined, undefined, undefined])
})

test('優先序：指令設定 > language 設定 > zh-TW', async ($, on) => {
  on('settings.read', () => ({ value: { language: 'english' } }) as never)
  const store = engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(await mountSvg($)).toContain(words('en').blocks.official.tasks)
  expect(await runCmd($, 'agent-flow-lang')).toContain(words('en').replies.langFrom.setting)
  await runCmd($, 'agent-flow-lang', 'de')
  expect(store.get('lang')).toBe('de')
  expect(await runCmd($, 'agent-flow-lang')).toContain('Deutsch')
  expect(await runCmd($, 'agent-flow-lang', 'auto')).toMatch(/^Agent Flow language back to automatic: English/)
  expect(await mountSvg($)).toContain(words('en').blocks.official.tasks)
})

test('session 開始前（還沒決定語言）畫面是英文，不是繁中', async ($, on) => {
  engine(on, () => 1_000)
  expect(await mountSvg($)).toContain(words('en').blocks.official.tasks)
})

test('讀設定丟錯、也讀不到系統語言時是英文', async ($, on) => {
  on('settings.read', () => {
    throw new Error('folder not trusted')
  })
  engine(on, () => 1_000, undefined, { system: false })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(await mountSvg($)).toContain(words('en').blocks.official.tasks)
  expect(await runCmd($, 'agent-flow-lang')).toContain(words('en').replies.langFrom.default)
})

test('不帶參數的 /agent-flow-lang 回覆畫面正在用的語言與來源，不重讀設定或系統語言', async ($, on) => {
  let setting = 'english'
  let reads = 0
  on('settings.read', () => (reads++, { value: { language: setting } }) as never)
  on('session.info', () => ({ value: { platform: 'macos' } }) as never)
  on('process.run', () => (reads++, { value: { exitCode: 0, stdout: '("ja-JP")', stderr: '' } }) as never)
  engine(on, () => 1_000, undefined, { system: false })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const before = reads
  setting = 'japanese'
  const now = await runCmd($, 'agent-flow-lang')
  expect(now).toContain(LANG_NAME.en)
  expect(now).toContain(words('en').replies.langFrom.setting)
  expect(reads).toBe(before)
  expect(await mountSvg($)).toContain(words('en').blocks.official.tasks)
})

test('什麼都讀不到時是英文', async ($, on) => {
  on('settings.read', () => ({ value: {} }) as never)
  engine(on, () => 1_000, undefined, { system: false })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(await mountSvg($)).toContain(words('en').blocks.official.tasks)
  expect(await runCmd($, 'agent-flow-lang')).toContain(words('en').replies.langFrom.default)
})

const macJa = (on: On, out = '(\n    "ja-JP",\n    "zh-Hant-TW"\n)\n') => {
  on('session.info', () => ({ value: { platform: 'macos' } }) as never)
  on('process.run', (_, e) => ({ value: (e as { argv: string[] }).argv.join(' ') === 'defaults read -g AppleLanguages' ? { exitCode: 0, stdout: out, stderr: '' } : { exitCode: 1, stdout: '', stderr: '' } }) as never)
}

test('沒有 language 設定時跟系統語言：macOS 的 AppleLanguages 第一個是 ja-JP 就是日文', async ($, on) => {
  on('settings.read', () => ({ value: {} }) as never)
  macJa(on)
  engine(on, () => 1_000, undefined, { system: false })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(await mountSvg($)).toContain(words('ja').blocks.official.tasks)
  expect(await runCmd($, 'agent-flow-lang')).toContain(words('ja').replies.langFrom.system)
})

test('language 設定優先於系統語言', async ($, on) => {
  on('settings.read', () => ({ value: { language: 'korean' } }) as never)
  macJa(on)
  engine(on, () => 1_000, undefined, { system: false })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(await mountSvg($)).toContain(words('ko').blocks.official.tasks)
})

test('系統語言對應：中文都是繁體中文、pt 是 pt-BR、其他語言當沒設定', () => {
  expect(['zh-Hant-TW', 'zh-HK', 'zh-Hans-CN', 'zh_CN', 'ja-JP', 'ko', 'es-419', 'fr-CA', 'de-AT', 'pt-PT', 'pt-BR', 'en-GB'].map(langOfLocale))
    .toEqual(['zh-TW', 'zh-TW', 'zh-TW', 'zh-TW', 'ja', 'ko', 'es', 'fr', 'de', 'pt-BR', 'pt-BR', 'en'])
  expect(['it-IT', 'ru', '', undefined, 42].map(langOfLocale)).toEqual([undefined, undefined, undefined, undefined, undefined])
})

test('新 session 讀回儲存區的語言', async ($, on) => {
  const store = engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await runCmd($, 'agent-flow-lang', 'en')
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(store.get('lang')).toBe('en')
  expect(await mountSvg($)).toContain(words('en').blocks.official.tasks)
  expect(await runCmd($, 'agent-flow-lang')).toContain(words('en').replies.langFrom.command)
})

test('儲存區的值認不得時當作沒設定', async ($, on) => {
  const store = engine(on, () => 1_000)
  store.set('lang', 'xx')
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(await mountSvg($)).toContain(words('zh-TW').blocks.official.tasks)
  const now = await runCmd($, 'agent-flow-lang')
  expect(now).toContain(LANG_NAME['zh-TW'])
  expect(now).toContain(words('zh-TW').replies.langFrom.system)
})

test('讀設定丟錯時用預設', async ($, on) => {
  on('settings.read', () => {
    throw new Error('folder not trusted')
  })
  const count = { opened: 0 }
  engine(on, () => 1_000, count)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(count.opened).toBe(1)
  expect(await mountSvg($)).toContain(words('zh-TW').blocks.official.tasks)
})

test('換語言後畫面立刻換、資料不變', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.tool.call({ tool: 'mcp__ccd_turn__update_plan', items: [{ content: '盤點專案結構', status: 'in_progress' }], scope: 'first_task' })
  await $.agent.spawn(spawn('分析 graph.ts'))
  await runCmd($, 'agent-flow-lang', 'en')
  const svg = await mountSvg($)
  expect(svg).toContain('Action items')
  expect(svg).toContain('盤點專案結構')
  expect(svg).toContain('分析 graph.ts')
  const term = await $.ui.mount({ ...PANE, surface: 'terminal' })
  expect((await term.find({ type: 'Text', text: /Newest at the top/ }))?.text).toBe(words('en').termLegend.official)
  expect(await term.find({ type: 'Text', text: /分析 graph\.ts/ })).toBeTruthy()
  await term.unmount()
  const widget = await $.ui.mount({ ...PANE, props: { ...PANE.props, placement: 'widget' }, surface: 'desktop' })
  expect((await widget.find({ type: 'Text', text: /◆ Agent Flow/ }))?.text).toMatch(/working/)
  expect((await widget.find({ type: 'Text', text: /^Now: / }))?.text).toBe('Now: 盤點專案結構')
  await widget.unmount()
})

test('參數聯集：各語言的外觀、字級、開關詞都解析到同一個目標，英文別名永遠有效', () => {
  for (const lang of LANGS) {
    const w = words(lang)
    for (const t of THEMES) for (const word of w.args.themes[t]) expect(nextTheme('official', word)).toBe(t)
    for (const z of ['S', 'M', 'L', 'XL'] as Zoom[]) for (const word of w.args.zooms[z]) expect(nextZoom('M', word)).toBe(z)
    for (const word of w.args.bigger) expect(nextZoom('M', word)).toBe('L')
    for (const word of w.args.smaller) expect(nextZoom('M', word)).toBe('S')
    for (const word of w.args.on) expect(SWITCH_NAMES.get(word.toLowerCase())).toBe('on')
    for (const word of w.args.off) expect(SWITCH_NAMES.get(word.toLowerCase())).toBe('off')
  }
  const en: Record<string, Theme> = { official: 'official', blueprint: 'blueprint', standard: 'standard', gitlog: 'gitlog', pert: 'pert', pcb: 'pcb', OFFICIAL: 'official' }
  for (const [word, t] of Object.entries(en)) expect(nextTheme('pcb', word)).toBe(t)
  expect(['s', 'm', 'l', 'xl', 'XL'].map(z => nextZoom('M', z))).toEqual(['S', 'M', 'L', 'XL', 'XL'])
  expect([nextZoom('M', '+'), nextZoom('M', '-')]).toEqual(['L', 'S'])
  expect([ZOOM_NAMES.get('特大'), SWITCH_NAMES.get('關'), SWITCH_NAMES.get('on'), SWITCH_NAMES.get('off'), nextTheme('pcb', '公文')]).toEqual(['XL', 'off', 'on', 'off', 'official'])
})

test('不帶參數的 /agent-flow-lang 回覆目前語言與來源', async ($, on) => {
  engine(on, () => 1_000)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const now = await runCmd($, 'agent-flow-lang')
  expect(now).toContain(LANG_NAME['zh-TW'])
  expect(now).toContain(words('zh-TW').replies.langFrom.system)
  for (const code of LANGS) expect(now).toContain(code)
})

test('換語言時指令說明依新語言重新註冊；拆不掉舊的就說明下次 session 生效', async ($, on) => {
  const seen: { name: string; description: string }[] = []
  on('command.register', (_, e) => (seen.push({ name: e.name, description: e.description }), { value: { command: e.name } }))
  engine(on, () => 1_000, undefined, { register: true })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(seen.map(c => c.name)).toEqual(['agent-flow', 'agent-flow-zoom', 'agent-flow-reset', 'agent-flow-theme', 'agent-flow-lang'])
  expect(seen[0]?.description).toBe(words('zh-TW').commands.agentFlow.description)
  const reply = await runCmd($, 'agent-flow-lang', 'en')
  if (seen.length > 5) {
    expect(seen.slice(5).map(c => c.description)).toEqual(['agentFlow', 'zoom', 'reset', 'theme', 'lang'].map(k => words('en').commands[k as 'lang'].description))
    expect(reply).not.toContain(words('en').replies.langNextSession)
  } else expect(reply).toContain(words('en').replies.langNextSession)
})

// ---------- 排版：歐洲語言、日韓 ----------

const HAN = /[\u3400-\u9fff]/
const enTasks = (st: Task['status'][]): Task[] =>
  ['Survey project structure', 'Analyze three modules in parallel', 'Compile health report'].map((subject, i) => ({ id: String(i + 1), subject, status: st[i] ?? 'pending', source: 'plan', startedAt: st[i] === 'pending' ? undefined : 500 + i * 2_000, doneAt: st[i] === 'completed' ? 2_500 + i * 2_000 : undefined }))
const enAgent = (id: string, description: string, s: number, e?: number, status?: FlowAgent['status'], parentId?: string): FlowAgent => ({
  ...agent(id, s, e, status ?? (e ? 'completed' : 'running'), parentId),
  description,
  summary: e ? 'Found three files, read all of them, no problems' : undefined,
})
const enViews = (): View[] => [
  // 執行中：回報、失敗、停止、還在跑、孫代理
  {
    tasks: enTasks(['completed', 'in_progress', 'pending']),
    agents: [enAgent('a', 'Analyze graph.ts', 1_000, 2_500), enAgent('b', 'Analyze svg.ts', 3_100, 6_000, 'failed'), enAgent('c', 'Analyze term.ts', 3_200, 7_000, 'stopped'), enAgent('d', 'Review register.tsx', 3_300), enAgent('e', 'Check the tests', 3_400, undefined, undefined, 'd')],
    now: 9_000,
    main: { tool: 'Agent' },
    lang: 'en',
  },
  // 全部完成
  {
    tasks: enTasks(['completed', 'completed', 'completed']),
    agents: [enAgent('a', 'Analyze graph.ts', 1_000, 2_500), enAgent('b', 'Analyze svg.ts', 3_100, 6_000, 'failed'), enAgent('c', 'Analyze term.ts', 3_200, 7_000, 'stopped')],
    now: 9_000,
    lang: 'en',
  },
]

test('英文面板不殘留中文：六套外觀、三種寬度，SVG 與終端機文字裡沒有漢字', () => {
  for (const v of enViews()) {
    for (const theme of THEMES) {
      for (const w of [400, 800, 1300]) {
        const s = fitDashboard({ ...v, theme }, w, 900, 1).source
        expect([theme, w, s.match(HAN)?.[0]]).toEqual([theme, w, undefined])
        expect(s).toContain('lang="en"')
      }
      const text = JSON.stringify(textGraph(buildGraph({ ...v, theme }), { ...v, theme }))
      expect([theme, text.match(HAN)?.[0]]).toEqual([theme, undefined])
    }
  }
})

test('英文介面配中文資料：中文任務名照原樣，介面字是英文，字型堆疊以 sans-serif 收尾', () => {
  const v: View = { ...view([agent('a', 1_000)], [{ id: '1', subject: '盤點專案結構', status: 'in_progress', source: 'plan', startedAt: 500 }]), lang: 'en', theme: 'official' }
  const s = fitDashboard(v, 1200, 900, 1).source
  expect(s).toContain('盤點專案結構')
  expect(s).toContain(words('en').blocks.official.tasks)
  expect(fontsOf('en').body.trim().endsWith('sans-serif')).toBe(true)
})

test('日文面板：lang="ja"，字型堆疊第一個是日文字型', () => {
  expect(fontsOf('ja').body.startsWith("'Hiragino Sans'")).toBe(true)
  const s = fitDashboard({ ...view([agent('a', 1_000)]), lang: 'ja' }, 800, 900, 1).source
  expect(s).toContain(`lang="${words('ja').htmlLang}"`)
})

// 歐洲語言印文的實際字寬（每 1px 字級的寬度）：macOS Chrome 以 'Iowan Old Style' 700 量的
const STAMP_INK: Record<string, number> = {
  WITHDRAWN: 7.21, RECHAZADO: 6.96, ZURÜCKGEZOGEN: 9.99, INFORMADO: 6.83, ABGELEHNT: 6.6, RELATADO: 5.84, REPORTED: 5.81,
  'CASO ENCERRADO': 10.11, RAPPORTÉ: 5.73, RETIRADO: 5.7, 'EXPEDIENTE CERRADO': 12.48, 'AKTE GESCHLOSSEN': 11.01,
  INDEFERIDO: 6.83, BERICHTET: 6.12, REJECTED: 5.39, 'CASE CLOSED': 7.37, RETIRÉ: 3.93, 'DOSSIER CLOS': 7.77, REJETÉ: 3.83,
}

test('橫式印與小印的框裝得下實際的字（襯線粗體大寫）', () => {
  const words8 = LANGS.filter(l => words(l).stamp === 'bar').flatMap(l => [...Object.values(words(l).end.official), words(l).closed].map(w => w.toUpperCase()))
  expect([...new Set(words8)].sort()).toEqual(Object.keys(STAMP_INK).sort())
  const bad: string[] = []
  for (const [word, ink] of Object.entries(STAMP_INK)) {
    for (const size of [28, 30, 34, 44]) {
      const b = barBox(word, size)
      // 內框線在外框往內 3px，字左右各留 1px
      if (ink * b.font > b.w - 8) bad.push(`stamp ${word} @${size}: ${Math.round(ink * b.font)} > ${Math.round(b.w - 8)}`)
    }
    // 結果欄的小印：12px 字，框線 1.5px，字左右各留 2px
    const c = chip(0, 0, word, 'stop', 'official', 'bar')
    if (ink * 12 > c.w - 7) bad.push(`chip ${word}: ${Math.round(ink * 12)} > ${Math.round(c.w - 7)}`)
  }
  expect(bad).toEqual([])
})

test('橫式印：框寬依字寬，字不小於 12px，日韓與繁中維持方印', () => {
  const bar = stamp('official', 0, 0, 'WITHDRAWN', 'stop', 30, '', 'bar')
  const width = Number(bar.match(/<rect [^>]* width="([\d.]+)"/)?.[1])
  expect(width).toBe(Math.round((textW('WITHDRAWN', 13, BAR_EM) + 13 * 1.2) * 10) / 10)
  expect(bar).toContain('font-size="13"')
  const de = barBox('Zurückgezogen')
  expect(de.text).toBe('ZURÜCKGEZOGEN')
  expect(de.w).toBeLessThanOrEqual(145)
  expect(de.font).toBeGreaterThanOrEqual(12)
  // 方印：與改版前的輸出逐字相同
  const FONT = "'Songti TC', 'Noto Serif TC', 'PMingLiU', 'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', system-ui, sans-serif"
  const ch = (y: string, c: string) => `<text x="0" y="${y}" class="f-onmark" font-size="13" font-weight="700" text-anchor="middle" font-family="${FONT}">${c}</text>`
  expect(stamp('official', 10, 20, '回報', 'mark', 30)).toBe(`<g transform="translate(10 20) rotate(-7)"><rect x="-15" y="-15" width="30" height="30" rx="2.5" class="f-mark"/>${ch('-1', '回')}${ch('11.7', '報')}</g>`)
})

test('斷行：重音字不從中間斷、韓文以空白分詞、日文行首不放長音與小寫假名', () => {
  for (let px = 70; px <= 200; px += 6) {
    // 70px 以上放得下最長的詞（módulos 約 51px）
    const es = wrapLines('Analizar los módulos principales', px, 13, 9).join('|')
    expect([px, es.includes('módulos')]).toEqual([px, true])
    // 開括號不留在行尾
    for (const line of wrapLines('Revisar docs de diseño (tiempo limitado)', px, 13, 9)) expect([px, line, /[(（]$/.test(line)]).toEqual([px, line, false])
    // 比一行長的複合詞在連字號後斷，不從字中間斷
    const de = wrapLines('Health-Check-Bericht zusammenstellen', px, 13, 9).join('|')
    if (px >= 120) expect([px, de, /[a-z]\|[a-z]/i.test(de)]).toEqual([px, de, false])
    const ko = wrapLines('세 모듈을 병렬로 분석', px, 13, 9).join('|')
    expect([px, ko.includes('모듈을'), ko.includes('병렬로')]).toEqual([px, true, true])
    // 長音與小寫假名不掛在行尾：每一行都不超出寬度
    for (const line of wrapLines('派遣、マージ、処理中、幹の光にそれぞれアニメーションがあり', px, 12, 20)) expect([px, line, textW(line.replace(/[、。）」]$/, ''), 12) <= px + 0.01]).toEqual([px, line, true])
    for (const line of wrapLines('エージェントがモジュールをチェックしてレビューしています', px, 13, 20)) {
      expect([px, line, /^[ーぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮ]/.test(line)]).toEqual([px, line, false])
    }
  }
})

test('公文編號：英文羅馬數字、要徑圖事件圈阿拉伯數字', () => {
  const [v] = enViews()
  const official = fitDashboard({ ...v!, theme: 'official' }, 1300, 900, 1).source
  expect(official).toMatch(/>I\.[ <]/)
  expect(official).toMatch(/>II\.[ <]/)
  const pert = fitDashboard({ ...v!, theme: 'pert' }, 1300, 900, 1).source
  expect(pert).toMatch(/<circle[^>]*\/>\s*<text[^>]*>1</)
})

// ---------- 8 種語言的矩陣 ----------

/** 每種語言一組短資料：三個任務、五個代理的描述、一句回報 */
const DATA: Record<Lang, { tasks: string[]; agents: string[]; summary: string }> = {
  'zh-TW': { tasks: ['盤點專案結構', '平行分析三個模組', '彙整健檢報告'], agents: ['分析 graph.ts', '分析 svg.ts', '分析 term.ts', '審查 register.tsx', '檢查測試'], summary: '找到三個檔案，全部讀完了，沒有問題' },
  en: { tasks: ['Survey project structure', 'Analyze three modules in parallel', 'Compile health report'], agents: ['Analyze graph.ts', 'Analyze svg.ts', 'Analyze term.ts', 'Review register.tsx', 'Check the tests'], summary: 'Found three files, read all of them, no problems' },
  es: { tasks: ['Revisar la estructura del proyecto', 'Analizar tres módulos en paralelo', 'Redactar el informe de salud'], agents: ['Analizar graph.ts', 'Analizar svg.ts', 'Analizar term.ts', 'Revisar register.tsx', 'Comprobar las pruebas'], summary: 'Encontré tres archivos, los leí todos, sin problemas' },
  fr: { tasks: ['Inventorier la structure du projet', 'Analyser trois modules en parallèle', 'Rédiger le rapport de santé'], agents: ['Analyser graph.ts', 'Analyser svg.ts', 'Analyser term.ts', 'Relire register.tsx', 'Vérifier les tests'], summary: 'Trois fichiers trouvés, tous lus, aucun problème' },
  de: { tasks: ['Projektstruktur erfassen', 'Drei Module parallel analysieren', 'Gesundheitsbericht zusammenstellen'], agents: ['graph.ts analysieren', 'svg.ts analysieren', 'term.ts analysieren', 'register.tsx prüfen', 'Tests überprüfen'], summary: 'Drei Dateien gefunden, alle gelesen, keine Probleme' },
  'pt-BR': { tasks: ['Mapear a estrutura do projeto', 'Analisar três módulos em paralelo', 'Compilar o relatório de saúde'], agents: ['Analisar graph.ts', 'Analisar svg.ts', 'Analisar term.ts', 'Revisar register.tsx', 'Verificar os testes'], summary: 'Encontrei três arquivos, li todos, sem problemas' },
  ja: { tasks: ['プロジェクト構成を棚卸し', '3つのモジュールを並行分析', 'ヘルスチェック報告をまとめる'], agents: ['graph.ts を分析', 'svg.ts を分析', 'term.ts を分析', 'register.tsx をレビュー', 'テストを確認'], summary: '3つのファイルを見つけ、すべて読みました。問題なし' },
  ko: { tasks: ['프로젝트 구조 파악', '세 모듈을 병렬로 분석', '상태 점검 보고서 작성'], agents: ['graph.ts 분석', 'svg.ts 분석', 'term.ts 분석', 'register.tsx 검토', '테스트 확인'], summary: '파일 세 개를 찾아 모두 읽었고 문제 없음' },
}
/** 某語言的兩個畫面：執行中（回報、失敗、停止、還在跑、孫代理）與全部完成 */
const langViews = (lang: Lang): View[] => {
  const d = DATA[lang]
  const task = (i: number, status: Task['status']): Task => ({ id: String(i + 1), subject: d.tasks[i]!, status, source: 'plan', startedAt: status === 'pending' ? undefined : 500 + i * 2_000, doneAt: status === 'completed' ? 2_500 + i * 2_000 : undefined })
  const ag = (i: number, s: number, e?: number, status?: FlowAgent['status'], parentId?: string): FlowAgent => ({
    ...agent('abcde'[i]!, s, e, status ?? (e ? 'completed' : 'running'), parentId),
    description: d.agents[i]!,
    summary: e ? d.summary : undefined,
  })
  return [
    { tasks: [task(0, 'completed'), task(1, 'in_progress'), task(2, 'pending')], agents: [ag(0, 1_000, 2_500), ag(1, 3_100, 6_000, 'failed'), ag(2, 3_200, 7_000, 'stopped'), ag(3, 3_300), ag(4, 3_400, undefined, undefined, 'd')], now: 9_000, main: { tool: 'Agent' }, lang },
    { tasks: [task(0, 'completed'), task(1, 'completed'), task(2, 'completed')], agents: [ag(0, 1_000, 2_500), ag(1, 3_100, 6_000, 'failed'), ag(2, 3_200, 7_000, 'stopped')], now: 9_000, lang },
  ]
}

test('8 種語言的字典鍵完全相同', () => {
  const shape = (o: unknown, at: string, out: string[]) => {
    if (typeof o === 'function') return out.push(`${at}()`)
    if (o === null || typeof o !== 'object' || Array.isArray(o)) return out.push(at)
    for (const k of Object.keys(o).sort()) shape((o as Record<string, unknown>)[k], `${at}.${k}`, out)
  }
  const keys = (l: Lang) => { const out: string[] = []; shape(words(l), '', out); return out }
  const base = keys('zh-TW')
  for (const l of LANGS) expect([l, keys(l)]).toEqual([l, base])
  // 每個語言真的有自己的字典（不是落回繁中）
  for (const l of LANGS.filter(l => l !== 'zh-TW')) expect([l, words(l) === words('zh-TW')]).toEqual([l, false])
  expect(LANGS.map(l => words(l).stamp)).toEqual(['seal', 'bar', 'bar', 'bar', 'bar', 'bar', 'seal', 'seal'])
})

test('非中日語言不殘留漢字：六套外觀、三種寬度，SVG 與終端機文字', () => {
  for (const lang of ['en', 'es', 'fr', 'de', 'pt-BR', 'ko'] as const) {
    for (const v of langViews(lang)) {
      for (const theme of THEMES) {
        for (const w of [400, 800, 1200]) {
          const s = fitDashboard({ ...v, theme }, w, 900, 1).source
          expect([lang, theme, w, s.match(HAN)?.[0]]).toEqual([lang, theme, w, undefined])
        }
        const text = JSON.stringify(textGraph(buildGraph({ ...v, theme }), { ...v, theme }))
        expect([lang, theme, text.match(HAN)?.[0]]).toEqual([lang, theme, undefined])
      }
    }
  }
})

test('每種語言字不小於 12px、只用純向量', () => {
  for (const lang of LANGS) {
    for (const v of langViews(lang)) {
      for (const theme of THEMES) {
        for (const w of [400, 800, 1200]) {
          const s = fitDashboard({ ...v, theme }, w, 900, 1).source
          const sizes = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => Number(m[1]))
          expect([lang, theme, w, Math.min(...sizes) >= 12]).toEqual([lang, theme, w, true])
          expect(s).not.toMatch(/<image|foreignObject|url\(|@font-face/)
          expect(s).toContain(`lang="${words(lang).htmlLang}"`)
        }
      }
    }
  }
})

test('每種語言 300 個代理的 SVG 小於 120,000 字', { timeoutMs: 20000 }, () => {
  for (const lang of LANGS) {
    const d = DATA[lang]
    const named = (a: FlowAgent, i: number): FlowAgent => ({ ...a, description: `${d.agents[i % 5]} ${i}`, summary: d.summary })
    const agents = [agent('long', 500), ...Array.from({ length: 300 }, (_, i) => agent(`s${i}`, 1_000 + i * 1_000, 1_000 + i * 1_000 + 800))].map(named)
    const v = { ...view(agents), now: 310_000, lang }
    for (const theme of THEMES) {
      const s = fitDashboard({ ...v, theme }, 1200, 900, 1).source
      expect([lang, theme, s.length < 120_000]).toEqual([lang, theme, true])
    }
  }
})

/** 估出 SVG 每段文字的左右邊界（累加巢狀 translate；旋轉的印不計） */
/** latin 為 'eu' 時照每段文字的字型量：公文標題 serif、等寬字、其他 sans（歐洲語言的實測逐字寬） */
const textBoxes = (svg: string, latin: Em | 'eu'): { text: string; left: number; right: number }[] => {
  const unesc = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
  const out: { text: string; left: number; right: number }[] = []
  const stack: number[] = []
  let dx = 0
  for (const m of svg.matchAll(/<g\b[^>]*?(\/?)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    if (m[0] === '</g>') { dx = stack.pop() ?? 0; continue }
    if (m[0].startsWith('<g')) {
      if (m[1]) continue
      stack.push(dx)
      const tr = m[0].match(/transform="translate\(([-\d.]+)[ ,]+[-\d.]+\)( rotate)?/)
      if (tr) dx += tr[2] ? NaN : Number(tr[1])
      continue
    }
    if (Number.isNaN(dx)) continue
    const attrs = m[2] ?? ''
    const x = Number(attrs.match(/ x="([-\d.]+)"/)?.[1] ?? 0)
    const size = Number(attrs.match(/font-size="([\d.]+)"/)?.[1] ?? 13)
    const anchor = attrs.match(/text-anchor="(\w+)"/)?.[1] ?? 'start'
    const text = unesc(m[3] ?? '')
    // 'eu'：逐段（tspan）照字型與字重量，粗體的角色名、一般字重的說明各用各的表
    const segW = (body: string, attrs2: string): number => {
      const bold = /font-weight="700"/.test(attrs2)
      const em = /Iowan/.test(attrs2) ? SERIF_EM : /Menlo/.test(attrs2) ? 0.602 : bold ? SANS_BOLD_EM : SANS_EM
      return textW(unesc(body), size, em)
    }
    let w = 0
    if (latin !== 'eu') w = textW(text, size, latin)
    else {
      const inner = m[3] ?? ''
      const font = attrs.match(/font-family="[^"]*"/)?.[0] ?? ''
      const weight = attrs.match(/font-weight="\d+"/)?.[0] ?? ''
      let rest = inner
      for (const t of inner.matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)) {
        const tw = t[1]!.match(/font-weight="\d+"/)?.[0] ?? weight
        w += segW(t[2]!, `${font} ${tw}`)
        rest = rest.replace(t[0], '')
      }
      w += segW(rest, `${font} ${weight}`)
    }
    const left = dx + x - (anchor === 'middle' ? w / 2 : anchor === 'end' ? w : 0)
    out.push({ text, left, right: left + w })
  }
  return out
}

test('文字估算不超出畫布：8 種語言 × 6 套外觀 × 3 種寬度', () => {
  const bad: string[] = []
  for (const lang of LANGS) {
    for (const v of langViews(lang)) {
      for (const theme of THEMES) {
        for (const w of [400, 800, 1200]) {
          const s = fitDashboard({ ...v, theme }, w, 900, 1).source
          const width = Number(s.match(/viewBox="0 0 ([\d.]+)/)?.[1])
          const over = textBoxes(s, theme === 'gitlog' ? 0.602 : ['zh-TW', 'ja', 'ko'].includes(lang) ? 0.56 : 'eu').filter(b => b.left < -1 || b.right > width + 1)
          for (const b of over) bad.push(`${lang} ${theme} ${w}: ${b.text} [${Math.round(b.left)}, ${Math.round(b.right)}] / ${width}`)
        }
      }
    }
  }
  expect(bad).toEqual([])
})

/** 公文的印（translate(x y) rotate(-7) 的群組）：疊上外層的 translate，回傳斜過之後的左右邊界 */
const stampBoxes = (svg: string): { text: string; left: number; right: number }[] => {
  const out: { text: string; left: number; right: number }[] = []
  const stack: number[] = []
  let dx = 0
  const cos = Math.cos((7 * Math.PI) / 180)
  const sin = Math.sin((7 * Math.PI) / 180)
  const re = /<g\b[^>]*?(\/?)>|<\/g>/g
  for (let m = re.exec(svg); m; m = re.exec(svg)) {
    if (m[0] === '</g>') { dx = stack.pop() ?? 0; continue }
    if (m[1]) continue
    stack.push(dx)
    const tr = m[0].match(/transform="translate\(([-\d.]+)[ ,]+[-\d.]+\)( rotate\(-7\))?/)
    if (!tr) continue
    if (!tr[2]) { dx += Number(tr[1]); continue }
    const rect = svg.slice(re.lastIndex).match(/<rect x="[-\d.]+" y="[-\d.]+" width="([\d.]+)" height="([\d.]+)"/)
    const text = svg.slice(re.lastIndex).match(/<text\b[^>]*>([^<]*)<\/text>/)?.[1] ?? ''
    const [w, h] = [Number(rect?.[1] ?? 0), Number(rect?.[2] ?? 0)]
    const half = (w / 2) * cos + (h / 2) * sin
    const cx = dx + Number(tr[1])
    out.push({ text, left: cx - half, right: cx + half })
  }
  return out
}

test('公文的橫式印不溢出畫布：歐洲語言、外掛代理類型（長角色名）、巢狀，窄到寬', () => {
  const bad: string[] = []
  for (const lang of LANGS.filter(l => words(l).stamp === 'bar')) {
    for (const base of langViews(lang)) {
      // 外掛的代理類型沒有對應的角色名，直接用原字串，最長
      const v: View = { ...base, agents: base.agents.map((a, i) => (i % 2 ? { ...a, type: 'superpowers:code-reviewer' } : a)) }
      for (const w of [300, 360, 400, 600, 800, 1200]) {
        const s = fitDashboard({ ...v, theme: 'official' }, w, 900, 1).source
        const width = Number(s.match(/viewBox="0 0 ([\d.]+)/)?.[1])
        for (const b of stampBoxes(s)) if (b.left < -1 || b.right > width + 1) bad.push(`${lang} ${w}: ${b.text} [${Math.round(b.left)}, ${Math.round(b.right)}] / ${width}`)
      }
    }
  }
  expect(bad).toEqual([])
})

test('派出列：角色名太長（外掛代理類型）時截短，不壓到右邊的用時；巢狀到最窄的面板也一樣', () => {
  const ROLE = 'superpowers:code-reviewer'
  const bad: string[] = []
  let seen = 0
  let withDesc = 0
  // 深度 1～3：外層用內建類型，最裡面那個是長類型
  const chains: FlowAgent[][] = [
    [{ ...agent('a', 1_000), type: ROLE, description: 'Review the branch' }],
    [agent('a', 1_000), { ...agent('b', 1_100, undefined, 'running', 'a'), type: ROLE, description: 'Review the branch' }],
    [agent('a', 1_000), agent('b', 1_100, undefined, 'running', 'a'), { ...agent('c', 1_200, undefined, 'running', 'b'), type: ROLE, description: 'Review the branch' }],
  ]
  for (const lang of LANGS) {
    for (const theme of THEMES) {
      for (const list of chains) {
        for (const w of [240, 300, 360, 400, 600, 1200, 2000]) {
          const full = fitDashboard({ ...view(list), lang, theme }, w, 900, 1).source
          // 只看分支圖，逐列比：同一個 y 的字都不能壓到這一列右邊的用時（連只剩「…」的字也算）
          const s = full.slice(full.indexOf('data-part="graph"'), full.indexOf('data-part="graph-end"'))
          const rows = new Map<string, { text: string; left: number; right: number }[]>()
          for (const m of s.matchAll(/<text\b[^>]*\by="([-\d.]+)"[^>]*>[\s\S]*?<\/text>/g)) {
            // 量字跟畫面一樣：Git log 是等寬字，歐洲語言的 body 字用實測的逐字寬
            const box = textBoxes(m[0], theme === 'gitlog' ? 0.602 : ['zh-TW', 'ja', 'ko'].includes(lang) ? 0.56 : 'eu')[0]
            if (box) rows.set(m[1], [...(rows.get(m[1]) ?? []), box])
          }
          for (const [y, boxes] of rows) {
            const time = boxes.find(b => /\d+s$/.test(b.text))
            if (!time) continue
            for (const b of boxes) {
              if (b === time) continue
              const head = b.text.split(' · ')[0].replace(/…$/, '')
              if (head && ROLE.startsWith(head)) {
                seen++
                if (b.text.includes(' · ')) withDesc++
              }
              if (b.right > time.left - 4) bad.push(`${lang} ${theme} d${list.length} ${w} y${y}: "${b.text}" ends ${Math.round(b.right)} > "${time.text}" starts ${Math.round(time.left)}`)
              // 說明被截短時至少留幾個字，不要只剩一個字母加刪節號
              const desc = b.text.split(' · ')[1]
              if (desc?.endsWith('…') && desc.length - 1 < 4) bad.push(`${lang} ${theme} d${list.length} ${w}: description too short "${b.text}"`)
            }
          }
        }
      }
    }
  }
  expect(bad).toEqual([])
  expect(seen).toBeGreaterThan(300)
  // 寬的時候角色名與說明都在
  expect(withDesc).toBeGreaterThan(0)
})

test('歐洲語言的 running 截圖：分支圖上四個執行中的代理看得出是哪個（分析 graph.ts、svg.ts 的說明完整）', () => {
  const bad: string[] = []
  for (const lang of ['en', 'es', 'fr', 'de', 'pt-BR'] as const) {
    for (const theme of ['official', 'blueprint', 'standard'] as const) {
      const v = demoView(lang, 'running', theme)
      const full = fitDashboard(v, 1200, 920, 1).source
      const s = full.slice(full.indexOf('data-part="graph"'), full.indexOf('data-part="graph-end"'))
      for (const a of v.agents.filter(x => x.status === 'running' && /\.ts$/.test(x.description))) if (!s.includes(`</tspan>${a.description}</text>`)) bad.push(`${lang} ${theme}: ${a.description}`)
      // 執行中的用時寫法整張一致：都寫「執行中」或都只寫時間
      const runRows = [...s.matchAll(/class="f-run"[^>]*text-anchor="end">([^<]*)<\/text>/g)].map(m => m[1]).filter(x => !x.startsWith(words(lang).graph.taskDoing('').trim()))
      if (new Set(runRows.map(x => /^\d/.test(x))).size > 1) bad.push(`${lang} ${theme}: mixed ${runRows.join(' | ')}`)
    }
  }
  expect(bad).toEqual([])
})

test('任務名以數字開頭時，編號與標題之間加該語言的分隔，各外觀、終端機文字版與替代文字一致', () => {
  const t = (subject: string): Task => ({ id: '1', subject, status: 'in_progress', source: 'plan', startedAt: 500 })
  const cases: [Lang, string, string, string][] = [
    // 語言、任務名、一般寫法、要徑圖（國字編號不會跟數字混在一起，照原本的全形空白）
    ['ja', '3 つのモジュールを並列で分析', '1、3 つの', '一　3 つの'],
    ['ja', '３つのモジュール', '1、３つの', '一　３つの'],
    ['en', '3 modules in parallel', '1. 3 modules', '1. 3 modules'],
    ['ko', '3개 모듈 분석', '1. 3개', '1. 3개'],
  ]
  for (const [lang, subject, want, pertWant] of cases) {
    const v = { ...view([], [t(subject)]), lang }
    for (const theme of THEMES) {
      // 電路板的 TP 編號用不同字型另外畫，標題自成一段
      if (theme === 'pcb') continue
      const s = fitDashboard({ ...v, theme }, 1200, 900, 1).source
      const w = theme === 'pert' ? pertWant : want
      expect([lang, theme, subject, s.includes(`>${w}`)]).toEqual([lang, theme, subject, true])
    }
    expect([lang, subject, textGraph(buildGraph(v), v).map(r => r.label).join('\n').includes(want)]).toEqual([lang, subject, true])
    expect([lang, subject, altText(v).includes(want)]).toEqual([lang, subject, true])
  }
  // 不是數字開頭就照舊（繁中輸出不變）
  const plain = view([], [t('盤點專案結構')])
  expect(fitDashboard(plain, 1200, 900, 1).source).toContain('>1 盤點專案結構')
  expect(textGraph(buildGraph(plain), plain).map(r => r.label).join('\n')).toContain('1 盤點專案結構')
  expect(altText(plain)).toContain('1 盤點專案結構')
})

test('參數聯集沒有一詞多指：每種語言的外觀、字級、開關詞都解析到自己的目標', () => {
  const low = (s: string) => s.trim().toLowerCase()
  for (const lang of LANGS) {
    const a = words(lang).args
    for (const [k, list] of Object.entries(a.themes)) for (const word of list) expect([lang, word, THEME_NAMES.get(low(word))]).toEqual([lang, word, k])
    for (const [k, list] of Object.entries(a.zooms)) for (const word of list) expect([lang, word, ZOOM_NAMES.get(low(word))]).toEqual([lang, word, k])
    for (const word of a.bigger) expect([lang, word, ZOOM_NAMES.get(low(word))]).toEqual([lang, word, '+'])
    for (const word of a.smaller) expect([lang, word, ZOOM_NAMES.get(low(word))]).toEqual([lang, word, '-'])
    for (const word of a.on) expect([lang, word, SWITCH_NAMES.get(low(word))]).toEqual([lang, word, 'on'])
    for (const word of a.off) expect([lang, word, SWITCH_NAMES.get(low(word))]).toEqual([lang, word, 'off'])
  }
})

test('結果欄標題與「最新在前」不重疊：8 種語言 × 6 套外觀 × 3 種寬度，執行中與全部完成', () => {
  const bad: string[] = []
  for (const lang of LANGS) {
    const W = words(lang)
    for (const v of langViews(lang)) {
      for (const theme of THEMES) {
        for (const w of [400, 800, 1200]) {
          const s = fitDashboard({ ...v, theme }, w, 900, 1).source
          const boxes = textBoxes(s, theme === 'gitlog' ? 0.602 : 0.56)
          const title = boxes.find(b => b.text === W.blocks[theme].results)
          const note = boxes.find(b => b.text === W.results.newestFirst)
          if (title && note && title.right + 8 > note.left) bad.push(`${lang} ${theme} ${w}: ${Math.round(title.right)} > ${Math.round(note.left)}`)
        }
      }
    }
  }
  expect(bad).toEqual([])
})
