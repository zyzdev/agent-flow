// 產生 demo/screenshots/<lang>/*.png：8 種語言 × 9 張。
// 用法：node demo/scripts/screenshots.ts [--lang ja,ko] [--only running,blocks]
// 需要 macOS 上的 Google Chrome（或用環境變數 CHROME_PATH 指定執行檔）與 Node ≥ 22.18。
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

// hooks/ 裡的匯入不寫副檔名（外掛執行環境會補）；這裡替 Node 補上 .ts
registerHooks({
  resolve(spec, ctx, next) {
    if ((spec.startsWith('./') || spec.startsWith('../')) && !/\.[a-z]+$/.test(spec)) {
      for (const ext of ['.ts', '.tsx', '/index.ts']) {
        try {
          return next(spec + ext, ctx)
        } catch {}
      }
    }
    return next(spec, ctx)
  },
})

const { CAPTIONS, SHOTS, SIZE, demoView } = await import('./scenes.ts')
const { PALETTES, THEMES, dashboardSvg, fitDashboard } = await import('../../hooks/svg.ts')
const { LANGS, words } = await import('../../hooks/i18n/index.ts')
const { SANS_BOLD_EM, textW } = await import('../../hooks/graph.ts')

type Lang = (typeof LANGS)[number]
type ShotName = (typeof SHOTS)[number]
type View = ReturnType<typeof demoView>

// ---------- 參數 ----------

const arg = (name: string) => {
  const i = process.argv.indexOf(name)
  return i > 0 ? (process.argv[i + 1] ?? '').split(',').filter(Boolean) : undefined
}
const langs = (arg('--lang') ?? [...LANGS]) as Lang[]
const only = (arg('--only') ?? [...SHOTS]) as ShotName[]
for (const l of langs) if (!LANGS.includes(l)) throw new Error(`unknown language: ${l}`)
for (const s of only) if (!SHOTS.includes(s)) throw new Error(`unknown screenshot: ${s}`)

const OUT = fileURLToPath(new URL('../screenshots/', import.meta.url))
const YELLOW = '#ffd84d'

// ---------- 畫面 ----------

/** 把 SVG 根元素的寬高換成指定的 CSS 尺寸（viewBox 不變，等比縮放） */
const sized = (svg: string, w: number, h: number) => svg.replace(/^<svg([^>]*?) width="[\d.]+" height="[\d.]+"/, `<svg$1 width="${w}" height="${h}"`)
// <img> 裡的 SVG 不跟著模擬的深色模式走：拿掉淺色那段，固定用深色
const dataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg.replace(/^@media \(prefers-color-scheme: light\).*\n?/gm, '')).toString('base64')}`

/**
 * 一整張面板，放進 w × h 的框。面板放得下就照面板自己的排法（必要時放大字）；
 * 放不下（面板會收起較舊的列）就改用較寬的設計寬度整張縮小，讓每一列都看得到。
 */
function panel(v: View, w: number, h: number): string {
  const fit = fitDashboard(v, w, h, 1)
  if (!fit.crops.length) return sized(fit.source, w, fit.height)
  let W = w
  while (dashboardSvg(v, W, 'wide').h * (w / W) > h && W < w * 2) W += 20
  return sized(dashboardSvg(v, W, 'wide', Infinity, (h * W) / w).source, w, h)
}

/** 橫線（區塊之間的格線）的 y，設計座標 */
const ruleYs = (svg: string) => [...svg.matchAll(/<path d="M[\d.]+ ([\d.]+) H[\d.]+"[^>]*class="s-rule"/g)].map(m => Number(m[1]))
/** 直線（欄與欄之間的格線）的 x，由左到右，設計座標 */
const ruleXs = (svg: string) => [...svg.matchAll(/<path d="M([\d.]+) [\d.]+ V[\d.]+"[^>]*class="s-rule"/g)].map(m => Number(m[1])).sort((a, b) => a - b)

const page = (w: number, h: number, body: string, bg = 'var(--bg, #181715)', script = '') => `<!doctype html>
<html><head><meta charset="utf-8"><style>
html, body { margin: 0; width: ${w}px; height: ${h}px; overflow: hidden; background: ${bg}; }
#stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
.ann { position: absolute; box-sizing: border-box; font: 700 17px/1 -apple-system, 'Helvetica Neue', 'PingFang TC', 'Hiragino Sans', 'Apple SD Gothic Neo', sans-serif; color: #1b1a17; }
.dot { width: 28px; height: 28px; border-radius: 50%; background: ${YELLOW}; display: flex; align-items: center; justify-content: center; }
.box { border: 2.5px solid ${YELLOW}; border-radius: 4px; }
.tag { background: ${YELLOW}; border-radius: 7px; padding: 5px 11px 6px; font-size: 19px; white-space: nowrap; }
</style></head><body>${body}<script>${script}</script></body></html>`

/** 在頁面裡執行：依 DOM 量出位置，畫標註。不寫死座標 */
function annotate(cfg: { kind: string; mainName: string; labels: string[]; view: [number, number] }) {
  const stage = document.getElementById('stage')!
  const svg = stage.querySelector('svg')!
  const graph = svg.querySelector('[data-part="graph"]')!
  const R = (el: Element) => el.getBoundingClientRect()
  const add = (cls: string, x: number, y: number, html = '', w?: number, h?: number) => {
    const d = document.createElement('div')
    d.className = `ann ${cls}`
    d.style.left = `${x}px`
    d.style.top = `${y}px`
    if (w !== undefined) d.style.width = `${w}px`
    if (h !== undefined) d.style.height = `${h}px`
    d.innerHTML = html
    stage.appendChild(d)
    return d
  }
  const dot = (n: number, cx: number, cy: number) => add('dot', cx - 14, cy - 14, String(n))
  const texts = (root: Element) => [...root.querySelectorAll('text')]
  const mainText = () => texts(graph).find(t => (t.textContent ?? '').includes(cfg.mainName))!
  // 區塊的格線：橫線（band 下、圖例上）與直線（欄與欄之間）
  const rules = [...svg.querySelectorAll('path.s-rule')].map(R)
  const hs = rules.filter(r => r.width > r.height).sort((a, b) => a.top - b.top)
  const vs = rules.filter(r => r.height > r.width).sort((a, b) => a.left - b.left)
  const sb = R(svg)
  const L = hs[0]!.left
  const Rt = hs[0]!.right
  const inset = L - sb.left
  const top = sb.top + inset
  const bottom = sb.bottom - inset
  const h1 = hs[0]!.top
  const h2 = hs[hs.length - 1]!.top
  const v1 = vs[0]!.left
  const v2 = vs[1]!.left

  if (cfg.kind === 'blocks') {
    const cells: [number, number, number, number][] = [
      [L, top, Rt, h1],
      [L, h1, v1, h2],
      [v1, h1, v2, h2],
      [v2, h1, Rt, h2],
      [L, h2, Rt, bottom],
    ]
    cells.forEach(([x1, y1, x2, y2], i) => {
      const g = 4
      add('box', x1 + g, y1 + g, '', x2 - x1 - g * 2, y2 - y1 - g * 2)
      const tag = add('tag', 0, 0, `${'①②③④⑤'[i]} ${cfg.labels[i]}`)
      const tw = tag.offsetWidth
      const th = tag.offsetHeight
      const pos: [number, number][] = [
        [(x1 + x2 - tw) / 2, y1 + 12],
        // 任務、分支圖：騎在上框線上，不蓋到區塊標題
        [x2 - tw - 14, y1 - th / 2 + 4],
        [x2 - tw - 14, y1 - th / 2 + 4],
        [x2 - tw - 14, y2 - th - 14],
        [x2 - tw - 14, (y1 + y2 - th) / 2],
      ]
      tag.style.left = `${pos[i]![0]}px`
      tag.style.top = `${pos[i]![1]}px`
    })
  }

  if (cfg.kind === 'running') {
    const title = texts(svg).reduce((a, b) => (Number(b.getAttribute('font-size')) > Number(a.getAttribute('font-size')) ? b : a))
    const tr = R(title)
    dot(1, tr.right + 20, tr.top + tr.height / 2)
    const first = texts(graph).reduce((a, b) => (R(b).top < R(a).top ? b : a))
    const fr = R(first)
    dot(2, fr.right + 20, fr.top + fr.height / 2)
    // ③ 指在「現在」那一列最右邊的虛線圈（執行中的代理）上方
    const ring = R([...graph.querySelectorAll('circle[stroke-dasharray]')].reduce((a, b) => (R(b).left > R(a).left ? b : a)))
    dot(3, ring.left + ring.width / 2, ring.top - 18)
    const mr = R(mainText())
    dot(4, mr.right + 20, mr.top + mr.height / 2)
  }

  if (cfg.kind === 'how-to-read') {
    const nums = (p: Element) => ((p.getAttribute('d') ?? '').match(/[\d.]+/g) ?? []).map(Number)
    const paths = [...graph.querySelectorAll('path')]
    const trunk = paths.filter(p => /^M[\d.]+ [\d.]+ V[\d.]+$/.test(p.getAttribute('d') ?? '')).reduce((a, b) => (R(b).height > R(a).height ? b : a))
    const tx = nums(trunk)[0]
    // 分支的第一段：從派它的人橫出去再斜上（M x y H … L …）
    const forks = paths.filter(p => /\bs-(l\d+|stop|fail)\b/.test(p.getAttribute('class') ?? '') && /^M[\d.]+ [\d.]+ H[\d.]+ L/.test(p.getAttribute('d') ?? ''))
    const fromTrunk = forks.filter(p => nums(p)[0] === tx).sort((a, b) => nums(b)[1]! - nums(a)[1]!)
    const grand = forks.find(p => nums(p)[0] !== tx)!
    const vert = (fork: Element) => fork.nextElementSibling!
    const endY = (fork: Element) => {
      const v = vert(fork)
      const m = v.nextElementSibling
      // 合回（M x y L x2 y2 H x3）：合併點的 y；停止、失敗沒有合回：直線的頂端
      const merge = m && nums(m)[0] === nums(v)[0] ? (m.getAttribute('d') ?? '').match(/L[\d.]+ ([\d.]+)/) : null
      return merge ? Number(merge[1]) : nums(v)[nums(v).length - 1]!
    }
    const stamps = [...graph.querySelectorAll('g[transform*="rotate"]')]
    const stampAt = (y: number) => stamps.find(s => Math.abs(Number((s.getAttribute('transform') ?? '').match(/translate\([\d.-]+ ([\d.-]+)\)/)?.[1]) - y) < 1.5)!
    const trunkX = R(trunk).left + R(trunk).width / 2
    const beside = (n: number, el: Element, right = false) => {
      const r = R(el)
      // 印蓋在主幹上（方印）就標在左邊，蓋在文字欄（橫式印）就標在右邊
      // 左邊離那一格的左框太近（標註會被裁掉）就改標在右邊
      if (!right && r.left + r.width / 2 < trunkX + 80 && r.left - 16 - 14 >= v1 + 2) dot(n, r.left - 16, r.top + 4)
      else dot(n, r.right + 20, r.top + r.height / 2)
    }
    const mr = R(mainText())
    dot(1, mr.right + 20, mr.top + mr.height / 2)
    const a = fromTrunk[0]!
    const ar = R(vert(a))
    dot(2, ar.right + 30, ar.top + ar.height / 2)
    beside(3, stampAt(endY(a)))
    const par = fromTrunk.slice(1, 4).map(f => R(vert(f)))
    const [c1, c2] = [par[1]!, par[2]!]
    dot(4, (c1.left + c2.left) / 2, Math.max(...par.map(r => r.top)) + (Math.min(...par.map(r => r.bottom)) - Math.max(...par.map(r => r.top))) / 2)
    // 孫代理的分支：標在它與父分支之間
    const gr = R(vert(grand))
    const pr = R(vert(fromTrunk[3]!))
    dot(5, (gr.left + pr.left) / 2, gr.top + gr.height / 2)
    beside(6, stampAt(endY(grand)))
    const stop = fromTrunk.find(f => /\bs-stop\b/.test(f.getAttribute('class') ?? ''))!
    beside(7, stampAt(endY(stop)), true)
    // 只留分支圖那一格：其他地方蓋上底色，再把那一格縮放到整個畫面
    // 那一格連同框線（線寬約 1px）貼齊畫面四邊
    const [x1, y1, x2, y2] = [v1 - 1, h1 - 1, v2 + 1, h2 + 1]
    for (const [x, y, w, h] of [
      [0, 0, sb.width, y1],
      [0, y2, sb.width, sb.height - y2],
      [0, y1, x1, y2 - y1],
      [x2, y1, sb.width - x2, y2 - y1],
    ]) {
      const m = add('', x, y, '', w, h)
      m.style.background = 'var(--bg)'
      m.style.zIndex = '-1'
    }
    svg.style.position = 'relative'
    svg.style.zIndex = '-2'
    const [vw, vh] = cfg.view
    // 面板寬高已選成讓這一格的長寬比等於畫面（誤差 < 1%），剩下的差距用兩軸各自的縮放吸收
    const kx = vw / (x2 - x1)
    const ky = vh / (y2 - y1)
    stage.style.transform = `translate(${-x1 * kx}px, ${-y1 * ky}px) scale(${kx}, ${ky})`
  }
}

type Built = { html: string; css: [number, number] }

function build(lang: Lang, shot: ShotName): Built {
  const [pw, ph] = SIZE[shot]
  const [w, h] = [pw / 2, ph / 2]
  const done = (theme: (typeof THEMES)[number]) => demoView(lang, 'done', theme)
  const cfg = (kind: string, view: [number, number] = [w, h]) =>
    `document.fonts.ready.then(() => requestAnimationFrame(() => { try { (${annotate.toString()})(${JSON.stringify({ kind, mainName: words(lang).mainName, labels: CAPTIONS[lang].blocks, view })}); window.__done = true } catch (e) { window.__error = String(e && e.stack || e) } }))`
  const stage = (svg: string, sw = w) => `<div id="stage" style="width:${sw}px">${svg}</div>`
  const plain = 'document.fonts.ready.then(() => requestAnimationFrame(() => { window.__done = true }))'

  if (shot.startsWith('theme-')) {
    const theme = shot.slice(6) as (typeof THEMES)[number]
    return { html: page(w, h, stage(panel(done(theme), w, h)), undefined, plain), css: [w, h] }
  }
  if (shot === 'blocks') return { html: page(w, h, stage(panel(done('official'), w, h)), undefined, cfg('blocks')), css: [w, h] }
  if (shot === 'running') return { html: page(w, h, stage(panel(demoView(lang, 'running', 'official'), w, h)), undefined, cfg('running')), css: [w, h] }
  if (shot === 'how-to-read') {
    // 分支圖那一格（含框線）要剛好填滿 557 × 702：找一組面板寬高，讓整張不必裁切（分支圖整段畫得出來），
    // 而且那一格的長寬比等於 557:702。高度越高格子越瘦，寬度越寬格子越胖
    const v = done('official')
    const want = w / h
    const cell = (W: number, H: number) => {
      const f = fitDashboard(v, W, H, 1)
      if (f.crops.length) return undefined
      const hs = ruleYs(f.source)
      const vs = ruleXs(f.source)
      return (vs[1]! - vs[0]!) / (hs[hs.length - 1]! - hs[0]!)
    }
    let best: [number, number, number] = [1200, 920, Infinity]
    for (let W = 1200; W <= 1600 && best[2] > 0.002; W += 20) {
      // 整張放得下的最矮高度
      let lo = 500
      let hi = 2400
      while (hi - lo > 2) {
        const mid = (lo + hi) / 2
        if (cell(W, mid) === undefined) lo = mid
        else hi = mid
      }
      if ((cell(W, hi) ?? 0) < want) continue
      // 再往高找長寬比剛好的那個高度
      let a = hi
      let b = 2400
      for (let i = 0; i < 30; i++) {
        const mid = (a + b) / 2
        if ((cell(W, mid) ?? 0) > want) a = mid
        else b = mid
      }
      const err = Math.abs((cell(W, a) ?? 0) / want - 1)
      if (err < best[2]) best = [W, a, err]
    }
    if (best[2] > 0.01) throw new Error(`how-to-read: no panel size gives a ${w}:${h} graph cell (best ${best.join(', ')})`)
    const [W, H] = best
    return { html: page(w, h, stage(panel(v, W, H), W), undefined, cfg('how-to-read', [w, h])), css: [w, h] }
  }
  if (shot === 'layouts-compare') {
    const v = done('official')
    const cols = ([[1100, 'wide'], [760, 'mid'], [400, 'narrow']] as const).map(([W, layout]) => dashboardSvg(v, W, layout))
    const caps = CAPTIONS[lang].layouts
    // 標題分兩行：冒號前是名稱與寬度範圍，冒號後是內容；每行不換行（「(< 620px)」不會被拆開）。
    // 三欄同一個字級：取讓最長那行放進欄寬的大小（上限 19px），三欄的標題一樣高
    const split = caps.map(c => {
      const m = /^(.*?[:：])\s*(.+)$/.exec(c)
      return m ? [m[1]!, m[2]!] : [c]
    })
    const rows = Math.max(...split.map(l => l.length))
    let k = 0.54
    let size = 19
    let capH = 0
    for (let i = 0; i < 4; i++) {
      size = Math.min(19, ...split.flatMap((l, j) => l.map(line => (cols[j]!.w * k) / textW(line, 1, SANS_BOLD_EM))))
      capH = Math.ceil(rows * size * 1.25) + 10
      k = Math.min(0.54, (h - capH - 22) / Math.max(...cols.map(c => c.h)), (w - 40 - 2 * 36) / cols.reduce((s, c) => s + c.w, 0))
    }
    size = Math.floor(size * 10) / 10
    const body = `<div style="display:flex;gap:36px;padding:12px 20px 0;align-items:flex-start;justify-content:center">${cols
      .map((c, i) => `<div style="width:${c.w * k}px"><div style="height:${capH}px;width:${c.w * k}px;padding-bottom:10px;box-sizing:border-box;white-space:nowrap;font:700 ${size}px/1.25 -apple-system,'PingFang TC','Hiragino Sans','Apple SD Gothic Neo',sans-serif;color:#ede6d6">${split[i]!.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('<br>')}</div><img src="${dataUri(c.source)}" style="display:block;width:${c.w * k}px;height:${c.h * k}px"></div>`)
      .join('')}</div>`
    return { html: page(w, h, body, '#181715', plain), css: [w, h] }
  }
  if (shot === 'legends-compare') {
    const strip = h / THEMES.length
    // 圖例那一條：從圖例上方的橫線往上一點，到面板底。六條用同一個設計寬度（同一個縮放比例）：
    // 取「每套都放得進一條」所需的最寬那個
    const cut = (theme: (typeof THEMES)[number], W: number) => {
      const d = dashboardSvg(done(theme), W, 'wide')
      return { svg: d.source, from: Math.max(...ruleYs(d.source)) - 14, hh: d.h }
    }
    const widths = [w, w * 1.15, w * 1.3, w * 1.5, w * 1.75]
    const W = Math.max(...THEMES.map(theme => widths.find(W => { const c = cut(theme, W); return (c.hh - c.from) * (w / W) <= strip }) ?? widths[widths.length - 1]!))
    const k = w / W
    const rows = THEMES.map(theme => {
      const pick = cut(theme, W)
      const bg = PALETTES[theme].dark.bg
      return `<div style="height:${strip}px;overflow:hidden;background:${bg}"><img src="${dataUri(pick.svg)}" style="display:block;width:${w}px;height:${pick.hh * k}px;margin-top:${-pick.from * k}px"></div>`
    })
    return { html: page(w, h, rows.join(''), '#181715', plain), css: [w, h] }
  }
  // themes-compare：3 × 2 格，每格 1200 × 960 像素
  const [cw, ch] = [w / 3, h / 2]
  const cells = THEMES.map(theme => `<img src="${dataUri(panel(done(theme), cw * 2, ch * 2))}" style="display:block;width:${cw}px;height:${ch}px;background:${PALETTES[theme].dark.bg}">`)
  return { html: page(w, h, `<div style="display:grid;grid-template-columns:repeat(3,${cw}px)">${cells.join('')}</div>`, '#181715', plain), css: [w, h] }
}

// ---------- Chrome（CDP） ----------

const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
if (!existsSync(CHROME)) throw new Error(`Google Chrome not found at ${CHROME} (set CHROME_PATH to its path)`)
const tmp = mkdtempSync(join(tmpdir(), 'agent-flow-shots-'))
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${join(tmp, 'profile')}`, '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--disable-gpu', 'about:blank'], { stdio: 'ignore' })

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))
let portFile = ''
for (let i = 0; i < 100 && !portFile; i++) {
  const f = join(tmp, 'profile', 'DevToolsActivePort')
  if (existsSync(f) && readFileSync(f, 'utf8').includes('\n')) portFile = readFileSync(f, 'utf8')
  else await sleep(100)
}
if (!portFile) throw new Error('Chrome did not start (no DevToolsActivePort)')
const [port, path] = portFile.trim().split('\n')
const ws = new WebSocket(`ws://127.0.0.1:${port}${path}`)
await new Promise((ok, fail) => {
  ws.onopen = ok
  ws.onerror = fail
})
let seq = 0
const pending = new Map<number, { ok: (v: any) => void; fail: (e: Error) => void }>()
ws.onmessage = e => {
  const m = JSON.parse(String(e.data))
  const p = m.id !== undefined ? pending.get(m.id) : undefined
  if (!p) return
  pending.delete(m.id)
  if (m.error) p.fail(new Error(`${m.error.message}`))
  else p.ok(m.result)
}
const send = (method: string, params: object = {}, sessionId?: string): Promise<any> =>
  new Promise((ok, fail) => {
    const id = ++seq
    pending.set(id, { ok, fail })
    ws.send(JSON.stringify({ id, method, params, sessionId }))
  })

const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
const S = (method: string, params: object = {}) => send(method, params, sessionId)
await S('Page.enable')
await S('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] })

const pngSize = (buf: Buffer): [number, number] => [buf.readUInt32BE(16), buf.readUInt32BE(20)]

let bad = 0
try {
  for (const lang of langs) {
    mkdirSync(join(OUT, lang), { recursive: true })
    for (const shot of only) {
      const { html, css } = build(lang, shot)
      const file = join(tmp, `${lang}-${shot}.html`)
      writeFileSync(file, html)
      await S('Emulation.setDeviceMetricsOverride', { width: css[0], height: css[1], deviceScaleFactor: 2, mobile: false })
      await S('Page.navigate', { url: pathToFileURL(file).href })
      let state: { done?: boolean; error?: string } = {}
      for (let i = 0; i < 100 && !state.done && !state.error; i++) {
        await sleep(100)
        const r = await S('Runtime.evaluate', { expression: 'JSON.stringify({ done: !!window.__done, error: window.__error })', returnByValue: true })
        state = JSON.parse(r.result.value ?? '{}')
      }
      if (state.error || !state.done) throw new Error(`${lang}/${shot}: ${state.error ?? 'page did not finish'}`)
      // 動畫（處理中的呼吸、主幹流光）停在起點，每次重跑截到同一格
      await S('Runtime.evaluate', { expression: 'document.getAnimations().forEach(a => { a.pause(); a.currentTime = 0 })' })
      await sleep(250)
      const { data } = await S('Page.captureScreenshot', { format: 'png' })
      const buf = Buffer.from(data, 'base64')
      const out = join(OUT, lang, `${shot}.png`)
      writeFileSync(out, buf)
      const [pw, ph] = pngSize(buf)
      const ok = pw === SIZE[shot][0] && ph === SIZE[shot][1]
      if (!ok) bad++
      console.log(`${ok ? 'ok ' : 'BAD'} ${lang}/${shot}.png ${pw}×${ph}`)
    }
  }
} finally {
  ws.close()
  chrome.kill()
  await sleep(200)
  rmSync(tmp, { recursive: true, force: true })
}
if (bad) {
  console.error(`${bad} screenshot(s) have the wrong size`)
  process.exit(1)
}
