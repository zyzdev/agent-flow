// 桌面、VS Code、手機用的單一 SVG 畫布：直式的 git 分支圖。
// 主幹在最左、分支只往右長、最新在最上面；六套外觀（公文會簽、藍晒圖、標準 Git 分支圖、
// 字元圖、要徑圖、電路板）共用同一套版面，只換色票、記號與招牌。只有真實事件會動：一次性的 CSS 動畫依事件的「年紀」
// 用負的 animation-delay 接上每 2 秒的重畫，過了時效就畫最終狀態，閒置時整張靜止。純向量。
import type { AgentStatus, FlowAgent, Lang, Task, TaskStatus, Theme } from '../types'

import type { Em } from './graph'
import { LATIN_EM, MONO_EM, buildFlow, buildGraph, clip, elapsed, esc, foldNote, headline, mainLabel, roleAndDesc, roleLegend, roleName, SANS_BOLD_EM, SANS_EM, SERIF_EM, startsWithDigit, taskTitle, textW, wrapLines } from './graph'
import type { Branch, Flow, Graph, Headline, View } from './graph'
import { gitLines } from './gitlog'
import type { GitLine } from './gitlog'
import { criticalOf } from './pert'
import { words } from './i18n'
import type { Words } from './i18n'

export const THEMES: Theme[] = ['official', 'blueprint', 'standard', 'gitlog', 'pert', 'pcb']
export const THEME_WORD: Record<Theme, string> = words('zh-TW').themes

// ---------- 色票：每套外觀深淺各一，一個顏色只負責一件事 ----------

type Palette = Record<string, string>
/** 分支色盤：l0 是主幹，l1–l4 四色依分支輪流（l5、l6 重複 l1、l2，留給舊的類別名） */
const lanes = (l0: string, [l1, l2, l3, l4]: [string, string, string, string]) => ({ l0, l1, l2, l3, l4, l5: l1, l6: l2 })

export const PALETTES: Record<Theme, { dark: Palette; light: Palette }> = {
  // 公文會簽：米白紙、紅框、黑墨；朱紅只給「已回報」。分支用傳統顏料色（靛青、松綠、赭石、紫棠），不用朱紅系
  official: {
    light: { bg: '#f7f3ea', ink: '#22201c', ink2: '#5f594f', mute: '#93897a', rule: '#c0604d', mark: '#c8321e', onmark: '#f7f3ea', fail: '#22201c', stop: '#6c665c', run: '#22201c', done: '#22201c', grid: '#f7f3ea', grid2: '#f7f3ea', ...lanes('#22201c', ['#2c4f8a', '#2f6f55', '#8a5a24', '#6a4483']) },
    dark: { bg: '#1d1b18', ink: '#ede6d6', ink2: '#b5ac9b', mute: '#7b7366', rule: '#d98a78', mark: '#ec5a40', onmark: '#1d1b18', fail: '#ede6d6', stop: '#a69d8d', run: '#ede6d6', done: '#ede6d6', grid: '#1d1b18', grid2: '#1d1b18', ...lanes('#ede6d6', ['#8fb0e6', '#7fc4a3', '#d9a86a', '#c3a0dc']) },
  },
  // 藍晒圖：深色是普魯士藍底白線，淺色是白紙藍線；紅筆線只給失敗、琥珀只給停止。分支用製圖色鉛筆（青、紫、綠、天藍），不用主幹與執行中字色
  blueprint: {
    dark: { bg: '#123a6b', ink: '#eef4fb', ink2: '#bcd0e8', mute: '#7f9fc9', rule: '#a9c3e3', mark: '#eef4fb', onmark: '#123a6b', fail: '#ff8f80', stop: '#f5c25b', run: '#ffffff', done: '#8fb0d9', grid: '#19457a', grid2: '#24538c', ...lanes('#eef4fb', ['#7fe3f0', '#d6c2ff', '#a6f0b8', '#9cc8ff']) },
    light: { bg: '#f8fbfe', ink: '#15457e', ink2: '#3a6293', mute: '#6a8cb8', rule: '#6a8cb8', mark: '#15457e', onmark: '#f8fbfe', fail: '#c42f2a', stop: '#965f00', run: '#0b3466', done: '#6a8cb8', grid: '#e4edf7', grid2: '#cfdcee', ...lanes('#15457e', ['#0b7285', '#5b3fa3', '#2b7a3d', '#3b5bdb']) },
  },
  // 標準：每條分支一色，色盤不用紅與琥珀系
  standard: {
    dark: { bg: '#1e1f24', ink: '#e8e9ed', ink2: '#a7aab3', mute: '#6c6f79', rule: '#383a42', mark: '#4aa3ff', onmark: '#1e1f24', fail: '#ff6b6b', stop: '#f0b44c', run: '#e8e9ed', done: '#e8e9ed', grid: '#1e1f24', grid2: '#1e1f24', l0: '#4aa3ff', l1: '#b67cff', l2: '#3fd0d8', l3: '#f07ac0', l4: '#6fd36f', l5: '#b67cff', l6: '#3fd0d8' },
    light: { bg: '#ffffff', ink: '#1d1f24', ink2: '#565a64', mute: '#858994', rule: '#e3e4e8', mark: '#1f6fd1', onmark: '#ffffff', fail: '#d1312f', stop: '#a35f00', run: '#1d1f24', done: '#1d1f24', grid: '#ffffff', grid2: '#ffffff', l0: '#1f6fd1', l1: '#8240d6', l2: '#00808c', l3: '#c0267a', l4: '#2e7d32', l5: '#8240d6', l6: '#00808c' },
  },
  // 字元圖：淺色是連續報表紙（綠條、送紙孔），深色是暖黑底琥珀字的終端機。每條車道一色（git log --graph --color）；
  // 失敗墊一塊 failbg、字用 failtx：淺色是紙底紅字，深色是琥珀底黑字（反白）
  gitlog: {
    light: { bg: '#fbfbf6', ink: '#141414', ink2: '#4f4f4a', mute: '#7a7a70', rule: '#b4b4a8', mark: '#141414', onmark: '#fbfbf6', fail: '#b81d16', stop: '#4f4f4a', run: '#141414', done: '#141414', grid: '#e3eedd', grid2: '#b4b4a8', failbg: '#fbfbf6', failtx: '#b81d16', ...lanes('#141414', ['#00708a', '#7a3fb8', '#2e7a32', '#2556c4']) },
    dark: { bg: '#120c04', ink: '#ffb347', ink2: '#c08a3a', mute: '#7a5a2a', rule: '#3a2a12', mark: '#ffb347', onmark: '#120c04', fail: '#ffb347', stop: '#c08a3a', run: '#ffb347', done: '#ffb347', grid: '#120c04', grid2: '#3a2a12', failbg: '#ffb347', failtx: '#120c04', ...lanes('#ffb347', ['#6fd3e8', '#d59cff', '#8fdc7a', '#8fb4ff']) },
  },
  // 要徑圖：製圖白紙／石板底；要徑色只給主幹與要徑，一般活動是墨色，分支不分色
  pert: {
    light: { bg: '#f7f6f1', ink: '#1d1d1b', ink2: '#57554e', mute: '#8d8a80', rule: '#c9c6bc', mark: '#c4122f', onmark: '#f7f6f1', fail: '#1d1d1b', stop: '#57554e', run: '#1d1d1b', done: '#1d1d1b', grid: '#f7f6f1', grid2: '#f7f6f1', ...lanes('#c4122f', ['#1d1d1b', '#1d1d1b', '#1d1d1b', '#1d1d1b']) },
    dark: { bg: '#15181c', ink: '#ebe8e1', ink2: '#aaa79f', mute: '#7b7e85', rule: '#33373d', mark: '#ff6b4d', onmark: '#15181c', fail: '#ebe8e1', stop: '#aaa79f', run: '#ebe8e1', done: '#ebe8e1', grid: '#15181c', grid2: '#15181c', ...lanes('#ff6b4d', ['#ebe8e1', '#ebe8e1', '#ebe8e1', '#ebe8e1']) },
  },
  // 電路板：白色／綠色防焊。走線一色（平行靠位置分）；金色只給焊點（回報）、LED 色只給執行中、紅只給失敗。
  // grid 是底層走線（較暗、虛線），grid2 是安裝孔
  pcb: {
    light: { bg: '#f3f2ec', ink: '#1b1b18', ink2: '#4c4b43', mute: '#8a8775', rule: '#b9b6a5', mark: '#a8760c', onmark: '#f3f2ec', fail: '#c4321f', stop: '#4c4b43', run: '#1b1b18', done: '#1b1b18', grid: '#8f8c7c', grid2: '#dcdad2', led: '#0a7fb0', ...lanes('#8a8775', ['#8a8775', '#8a8775', '#8a8775', '#8a8775']) },
    dark: { bg: '#0f3b2b', ink: '#f3f1e7', ink2: '#b8cabd', mute: '#57a67a', rule: '#2f6e4c', mark: '#e2b24e', onmark: '#0f3b2b', fail: '#ff7461', stop: '#b8cabd', run: '#f3f1e7', done: '#f3f1e7', grid: '#448f65', grid2: '#08130e', led: '#6fe0ff', ...lanes('#57a67a', ['#57a67a', '#57a67a', '#57a67a', '#57a67a']) },
  },
}

const BODY_FONT = `'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', system-ui, sans-serif`
/** 等寬字：字元圖整張用它，電路板的絲印編號也用它（系統字，不內嵌） */
const MONO_FONT = `Menlo, 'SF Mono', ui-monospace, 'PingFang TC', monospace`
/** 公文會簽的標題用明體；系統沒有就退回 PingFang TC */
const HEAD_FONT = `'Songti TC', 'Noto Serif TC', 'PMingLiU', ${BODY_FONT}`

const JA_BODY = `'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', 'Yu Gothic', system-ui, sans-serif`
const KO_BODY = `'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', system-ui, sans-serif`
const EU_BODY = `system-ui, -apple-system, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif`
const FONTS: Record<'zh' | 'ja' | 'ko' | 'eu', { body: string; head: string; mono: string }> = {
  zh: { body: BODY_FONT, head: HEAD_FONT, mono: MONO_FONT },
  ja: { body: JA_BODY, head: `'Hiragino Mincho ProN', 'Noto Serif JP', 'Yu Mincho', ${JA_BODY}`, mono: `Menlo, 'SF Mono', ui-monospace, 'Hiragino Sans', monospace` },
  ko: { body: KO_BODY, head: `'AppleMyungjo', 'Noto Serif KR', 'Batang', ${KO_BODY}`, mono: `Menlo, 'SF Mono', ui-monospace, 'Apple SD Gothic Neo', monospace` },
  eu: { body: EU_BODY, head: `'Iowan Old Style', 'Palatino', Georgia, 'Times New Roman', serif`, mono: `Menlo, 'SF Mono', ui-monospace, monospace` },
}
/** 各語言的字型堆疊：該語言自己的字型放第一位，不借別的語言的字形。公文標題用 head，字元圖用 mono，其他用 body */
export function fontsOf(lang: Lang = 'zh-TW'): { body: string; head: string; mono: string } {
  return FONTS[lang === 'zh-TW' ? 'zh' : lang === 'ja' ? 'ja' : lang === 'ko' ? 'ko' : 'eu']
}

/** 一次性動畫的時效（秒）：超過就畫成靜止的最終狀態 */
const ONE_SHOT = 1.6
/** 統一的減速曲線，不回彈 */
const EASE = 'cubic-bezier(.22,1,.36,1)'

const n = (x: number) => (Math.round(x * 10) / 10).toString()
const vars = (p: Palette) => Object.entries(p).map(([k, c]) => `--${k}: ${c};`).join(' ')

function style(t: Theme): string {
  const p = PALETTES[t]
  const keys = Object.keys(p.dark)
  const cls = keys.map(k => `.f-${k} { fill: var(--${k}); } .s-${k} { stroke: var(--${k}); }`).join('\n')
  // 色票只放在最外層（:root）：各區塊裁切用的巢狀 <svg> 要繼承它，反相動畫改的值才傳得進去
  // 藍晒圖的「全部完成」：整張反相一次（深色翻成淺色、淺色翻成深色），自訂屬性離散切換
  const flip = t === 'blueprint' ? `@keyframes negative { 4%, 72% { ${vars(p.light)} } }\n@media (prefers-color-scheme: light) { @keyframes negative { 4%, 72% { ${vars(p.dark)} } } }` : ''
  return `<style>
:root { ${vars(p.dark)} }
@media (prefers-color-scheme: light) { :root { ${vars(p.light)} } }
${cls}
text { font-variant-numeric: tabular-nums; }
.tbx { transform-box: fill-box; transform-origin: center; }
@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes fade { from { opacity: 0; } }
@keyframes pop { from { opacity: 0; transform: scale(0.4); } }
@keyframes stamp { 0% { opacity: 0; transform: scale(1.9); } 60% { opacity: 1; transform: scale(0.94); } 100% { opacity: 1; transform: none; } }
@keyframes grow { from { opacity: 0; transform: translateY(-5px); } }
@keyframes breathe { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
@keyframes flow { from { stroke-dashoffset: 0.4; } to { stroke-dashoffset: 0; } }
${flip}${t === 'pcb' ? '\n@keyframes power { 35% { stroke: var(--ink); } }' : ''}${t === 'gitlog' ? '\n@media (prefers-color-scheme: light) { .f-failbg { fill-opacity: 0; } }' : ''}
@media (prefers-reduced-motion: reduce) { [style*="animation"] { animation: none !important; } }
</style>`
}

// ---------- 動畫小工具 ----------

/** 事件發生到現在幾秒；太久或沒有就回 undefined */
function ageOf(now: number, at: number | undefined, limit = ONE_SHOT): number | undefined {
  if (at === undefined || at <= 0) return undefined
  const age = (now - at) / 1000
  return age >= 0 && age < limit ? age : undefined
}

/** 一次性 CSS 動畫的 style：負的 delay 讓每 2 秒的重畫接上進度 */
function once(name: string, dur: number, age: number, delay = 0): string {
  return `style="animation: ${name} ${dur}s ${EASE} ${n(delay - age)}s both"`
}

/** 處理中的循環動畫：週期 2 秒（整除 4），以牆上時鐘定相位，每 2 秒重畫也接得上 */
function working(name: string, now: number): string {
  const phase = (now / 1000) % 4
  return `style="animation: ${name} 2s ${name === 'flow' ? 'linear' : 'ease-in-out'} ${n(-phase)}s infinite"`
}

const anim = (body: string, how: string) => (how ? `<g class="tbx" ${how}>${body}</g>` : body)

// ---------- 圖元 ----------

function txt(x: number, y: number, s: string, cls: string, size: number, weight = 400, extra = ''): string {
  return `<text x="${n(x)}" y="${n(y)}" class="${cls}" font-size="${size}"${weight !== 400 ? ` font-weight="${weight}"` : ''}${extra ? ` ${extra}` : ''}>${esc(s)}</text>`
}
const head = (t: Theme, lang?: Lang) => (t === 'official' ? `font-family="${fontsOf(lang).head}"` : '')
const mono = (lang?: Lang) => `font-family="${fontsOf(lang).mono}"`
/** 等寬字的寬度估計（拉丁字 0.602 em） */
const monoW = (s: string, size: number) => [...s].length * 0.602 * size
/** 等寬字混中文的寬度：中文 1 em、其他 0.602 em */
const mixW = (s: string, size: number) => textW(s, size, MONO_EM)
/** 量字用的英數字寬：字元圖整張是等寬字 */
const em = (t: Theme) => (t === 'gitlog' ? MONO_EM : LATIN_EM)
/** 歐洲語言的 body 字（sans）用實測的逐字寬量；其他語言、Git log 同 em */
const bodyEm = (t: Theme, lang?: Lang): Em => (t === 'gitlog' ? MONO_EM : fontsOf(lang) === FONTS.eu ? SANS_EM : LATIN_EM)
/** 同上，粗體 */
const boldEm = (t: Theme, lang?: Lang): Em => (t === 'gitlog' ? MONO_EM : fontsOf(lang) === FONTS.eu ? SANS_BOLD_EM : LATIN_EM)
/** 任務清單的字（進行中是粗體）：公文外觀在歐洲語言是 serif（Iowan Old Style），用另一張逐字寬表 */
const headEm = (t: Theme, lang?: Lang): Em => (t === 'official' && fontsOf(lang) === FONTS.eu ? SERIF_EM : boldEm(t, lang))
/** 只跳脫 XML 必要字元：字元圖要畫出反斜線（esc 會把它換成空白） */
const raw = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
/** 電路板的絲印編號：代理依派出先後 A1、A2…（同時間依陣列順序） */
export function designators(agents: FlowAgent[]): Map<string, string> {
  const order = agents.map((a, i) => ({ a, i })).sort((x, y) => x.a.startedAt - y.a.startedAt || x.i - y.i)
  return new Map(order.map(({ a }, k) => [a.id, `A${k + 1}`]))
}
const path = (d: string, cls: string, w: number, extra = '') =>
  `<path d="${d}" fill="none" class="${cls}" stroke-width="${w}"${extra.includes('stroke-linecap') ? '' : ' stroke-linecap="round"'} stroke-linejoin="round"${extra ? ` ${extra}` : ''}/>`

type Tone = 'mark' | 'fail' | 'stop'
/** 橫式印的大寫襯線粗體字寬（em）：以 'Iowan Old Style' 700 實測最寬的 WITHDRAWN（0.80 em）為準 */
export const BAR_EM = 0.81
/** 橫式橡皮章的字級與框：字轉大寫、框寬依字寬（BAR_EM 估），超過 size × 4.5 就縮字（最小 12） */
export function barBox(word: string, size = 30): { text: string; font: number; w: number; h: number } {
  const text = word.toUpperCase()
  let font = Math.max(12, Math.round(size * 0.42))
  const width = (f: number) => textW(text, f, BAR_EM) + f * 1.2
  while (font > 12 && width(font) > size * 4.5) font--
  return { text, font, w: width(font), h: Math.round(font * 1.9) }
}

/**
 * 公文的印。seal：兩字直排的方印（中、日、韓）；bar：橫式橡皮章（歐洲語言），大寫字橫排在雙線框裡。
 * 回報＝朱紅實心，退件、撤回＝外框；都以 (x, y) 為中心、斜 −7°
 */
export function stamp(t: Theme, x: number, y: number, word: string, tone: Tone, size = 30, how = '', shape: 'seal' | 'bar' = 'seal', lang?: Lang): string {
  const ink = tone === 'mark' ? 'f-onmark' : `f-${tone}`
  let inner: string
  if (shape === 'bar') {
    const b = barBox(word, size)
    const [hw, hh] = [b.w / 2, b.h / 2]
    const outer =
      tone === 'mark'
        ? `<rect x="${n(-hw)}" y="${n(-hh)}" width="${n(b.w)}" height="${n(b.h)}" rx="2" class="f-mark s-mark" stroke-width="2"/>`
        : `<rect x="${n(-hw)}" y="${n(-hh)}" width="${n(b.w)}" height="${n(b.h)}" rx="2" class="f-bg s-${tone}" stroke-width="2"/>`
    const line = `<rect x="${n(-hw + 3)}" y="${n(-hh + 3)}" width="${n(b.w - 6)}" height="${n(b.h - 6)}" rx="1" fill="none" class="${tone === 'mark' ? 's-onmark' : `s-${tone}`}" stroke-width="1"/>`
    inner = `${outer}${line}${txt(0, b.font * 0.36, b.text, ink, b.font, 700, `text-anchor="middle" ${head(t, lang)}`)}`
  } else {
    const h = size / 2
    const font = Math.max(12, Math.round(size * 0.42))
    const box =
      tone === 'mark'
        ? `<rect x="${-h}" y="${-h}" width="${size}" height="${size}" rx="2.5" class="f-mark"/>`
        : `<rect x="${n(-h + 1)}" y="${n(-h + 1)}" width="${size - 2}" height="${size - 2}" rx="2.5" class="f-bg s-${tone}" stroke-width="2"/>`
    const [a = '', b = ''] = [...word]
    const chars = `${txt(0, -font * 0.08, a, ink, font, 700, `text-anchor="middle" ${head(t, lang)}`)}${txt(0, font * 0.9, b, ink, font, 700, `text-anchor="middle" ${head(t, lang)}`)}`
    inner = `${box}${chars}`
  }
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(-7)">${how ? `<g class="tbx" ${how}>${inner}</g>` : inner}</g>`
}

/** 一行的小印（結果欄、現況列的警示）：seal 寬 32；bar 依字寬，字轉大寫。回傳畫好的字與寬度 */
export function chip(x: number, y: number, word: string, tone: Tone, t: Theme, shape: 'seal' | 'bar' = 'seal', lang?: Lang): { svg: string; w: number } {
  const text = shape === 'bar' ? word.toUpperCase() : word
  const w = shape === 'bar' ? Math.max(32, textW(text, 12, BAR_EM) + 12) : 32
  const box = tone === 'mark' ? `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="19" rx="2" class="f-mark"/>` : `<rect x="${n(x + 0.75)}" y="${n(y + 0.75)}" width="${n(w - 1.5)}" height="17.5" rx="2" class="f-bg s-${tone}" stroke-width="1.5"/>`
  return { svg: `${box}${txt(x + w / 2, y + 14, text, tone === 'mark' ? 'f-onmark' : `f-${tone}`, 12, 700, `text-anchor="middle" ${head(t, lang)}`)}`, w }
}

/** 任務點：待辦、進行中、完成三種，每套外觀各有一組 */
function taskDot(t: Theme, x: number, y: number, st: TaskStatus, r = 8): string {
  const c = `cx="${n(x)}" cy="${n(y)}"`
  if (t === 'official') {
    const box = (s: number, cls: string, w: number) => `<rect x="${n(x - s)}" y="${n(y - s)}" width="${n(s * 2)}" height="${n(s * 2)}" class="${cls}" stroke-width="${w}"/>`
    if (st === 'pending') return box(r - 1.5, 'f-bg s-mute', 2)
    if (st === 'in_progress') return box(r, 'f-bg s-ink', 3)
    return `${box(r, 'f-bg s-ink', 2.5)}${box(r * 0.45, 'f-ink', 0)}`
  }
  if (t === 'blueprint') {
    if (st === 'pending') return `<circle ${c} r="${r - 2}" class="f-bg s-mute" stroke-width="2" stroke-dasharray="3 3"/>`
    const ring = `<circle ${c} r="${r}" class="f-bg s-ink" stroke-width="2.5"/>`
    if (st === 'in_progress') return `${ring}${path(`M${n(x - r - 6)} ${n(y)} H${n(x + r + 6)} M${n(x)} ${n(y - r - 6)} V${n(y + r + 6)}`, 's-run', 1)}`
    return `${ring}<circle ${c} r="${n(r * 0.42)}" class="f-ink"/>`
  }
  if (t === 'pert') {
    // 事件圈：完成實心、進行中粗框、待辦淡框
    if (st === 'pending') return `<circle ${c} r="${r - 1.5}" class="f-bg s-mute" stroke-width="1.4"/>`
    if (st === 'in_progress') return `<circle ${c} r="${r}" class="f-bg s-ink" stroke-width="2.5"/>`
    return `<circle ${c} r="${r}" class="f-ink"/>`
  }
  if (t === 'pcb') {
    // 方形焊墊：完成實心、進行中粗框、待辦細框
    const pad = (s: number, cls: string, w = 0) => `<rect x="${n(x - s)}" y="${n(y - s)}" width="${n(s * 2)}" height="${n(s * 2)}" class="${cls}"${w ? ` stroke-width="${w}"` : ''}/>`
    if (st === 'pending') return pad(r - 2, 'f-bg s-mute', 1.4)
    if (st === 'in_progress') return pad(r - 1, 'f-bg s-ink', 3)
    return pad(r - 1, 'f-ink')
  }
  if (st === 'pending') return `<circle ${c} r="${r - 2}" class="f-bg s-mute" stroke-width="2"/>`
  if (st === 'in_progress') return `<circle ${c} r="${r}" class="f-bg s-l0" stroke-width="3"/><circle ${c} r="${n(r * 0.4)}" class="f-l0"/>`
  return `<circle ${c} r="${r}" class="f-l0 s-bg" stroke-width="2"/>`
}

// 分支色：公文會簽、藍晒圖、標準與字元圖都是四色依分支的位置（欄）輪流（要徑圖、電路板的分支同一色，見色票），相鄰兩欄一定不同色；同時開著的分支在 4 條以內時一定不同色
const laneCls = (lane: number) => `l${lane === 0 ? 0 : 1 + ((lane - 1) % 4)}`

/** 藍晒圖已回報的分支：細線加這個不透明度（淺色模式下對底色仍有 3:1 以上） */
const DONE_OPACITY = 0.75

/** 分支線的樣式：分支色（paint 是色票鍵，例如 l1；併入最右一欄的分支用 mute）分出誰是誰；失敗、停止改用狀態色蓋過分支色；藍晒圖已結束的分支變細變淡 */
function lineOf(t: Theme, paint: string, st: AgentStatus | 'trunk', role?: 'crit' | 'tentative'): { cls: string; w: number; op?: number; dash?: string } {
  const own = `s-${st === 'trunk' ? 'l0' : paint}`
  if (t === 'official') return st === 'trunk' ? { cls: 's-ink', w: 3.5 } : { cls: st === 'stopped' ? 's-stop' : st === 'failed' ? 's-fail' : own, w: 2.5 }
  if (t === 'blueprint') {
    if (st === 'trunk') return { cls: 's-ink', w: 4 }
    return st === 'running' ? { cls: own, w: 3.5 } : st === 'completed' ? { cls: own, w: 2, op: DONE_OPACITY } : { cls: st === 'failed' ? 's-fail' : 's-stop', w: 2 }
  }
  // 要徑圖：主幹與要徑粗、要徑色；暫定要徑是虛線；其他是細墨線
  if (t === 'pert') return st === 'trunk' || role === 'crit' ? { cls: 's-mark', w: 3.4 } : role === 'tentative' ? { cls: 's-mark', w: 3.4, dash: '6 4' } : { cls: 's-ink', w: 1.6 }
  // 電路板：走線一色，主幹粗、分支細，不論狀態
  if (t === 'pcb') return st === 'trunk' ? { cls: 's-l0', w: 7 } : { cls: own, w: 3.4 }
  return { cls: own, w: 3 }
}

/** 執行中的尾端：跟著分支色（paint 是色票鍵） */
function runTail(t: Theme, x: number, y: number, paint: string): string {
  const c = `cx="${n(x)}" cy="${n(y)}"`
  const own = `s-${paint}`
  if (t === 'official') return `<circle ${c} r="7.5" class="f-bg ${own}" stroke-width="2.5" stroke-dasharray="4 3"/>`
  if (t === 'blueprint') return `<circle ${c} r="7.5" class="f-bg ${own}" stroke-width="2.5"/>${path(`M${n(x - 13)} ${n(y)} H${n(x + 13)} M${n(x)} ${n(y - 13)} V${n(y + 13)}`, own, 1)}`
  // 字元圖：游標方塊
  if (t === 'gitlog') return `<rect x="${n(x - 4.5)}" y="${n(y - 8.5)}" width="9" height="17" class="f-${paint}"/>`
  // 要徑圖：實心圓點，跟著線色（暫定要徑是要徑色）
  if (t === 'pert') return `<circle ${c} r="6" class="f-${paint}"/>`
  // 電路板：LED，絲印外框裡一顆 LED 色（只給執行中）
  if (t === 'pcb') return `<rect x="${n(x - 7)}" y="${n(y - 9)}" width="14" height="18" class="f-bg s-ink" stroke-width="1.2"/><rect x="${n(x - 4.5)}" y="${n(y - 6.5)}" width="9" height="13" class="f-led"/>`
  return `<circle ${c} r="6.5" class="f-bg ${own}" stroke-width="2.5"/>`
}

/** 合併記號（已回報）：公文蓋朱印、藍晒圖一個合併點、標準是實心圓點 */
function mergeMark(t: Theme, x: number, y: number, lane: number, how = '', lang?: Lang): string {
  const W = words(lang)
  // 橫式印太寬，不壓在分支線上：線上只畫一個朱點，印蓋在這一列的標籤後面（見 graphBlock）
  if (t === 'official') return W.stamp === 'bar' ? anim(`<circle cx="${n(x)}" cy="${n(y)}" r="6" class="f-mark s-bg" stroke-width="2"/>`, how) : stamp(t, x, y, W.end.official.completed, 'mark', 28, how, 'seal', lang)
  const c = `cx="${n(x)}" cy="${n(y)}"`
  if (t === 'blueprint') return anim(`<circle ${c} r="5" class="f-ink s-bg" stroke-width="2"/>`, how)
  // 字元圖：一個粗的 *
  if (t === 'gitlog') return anim(`<text x="${n(x)}" y="${n(y + 5)}" class="f-ink" font-size="15" font-weight="700" text-anchor="middle">*</text>`, how)
  // 電路板：金色焊點（金色只給回報）
  if (t === 'pcb') return anim(`<circle ${c} r="6" class="f-mark"/>`, how)
  void lane
  return anim(`<circle ${c} r="6" class="f-ink s-bg" stroke-width="2"/>`, how)
}

/** 沒有合回的尾端：失敗、停止 */
function endMark(t: Theme, x: number, y: number, st: 'failed' | 'stopped', how = '', lang?: Lang): string {
  const W = words(lang)
  if (t === 'official') {
    if (W.stamp !== 'bar') return stamp(t, x, y, W.end.official[st], st === 'failed' ? 'fail' : 'stop', 28, how, 'seal', lang)
    // 橫式印：線尾一個空心記號（退件圓、撤回方），印蓋在標籤後面
    return anim(
      st === 'failed'
        ? `<circle cx="${n(x)}" cy="${n(y)}" r="6" class="f-bg s-fail" stroke-width="2.5"/>`
        : `<rect x="${n(x - 5.5)}" y="${n(y - 5.5)}" width="11" height="11" class="f-bg s-stop" stroke-width="2.5"/>`,
      how,
    )
  }
  const c = `cx="${n(x)}" cy="${n(y)}"`
  if (t === 'blueprint') {
    return anim(
      st === 'failed'
        ? path(`M${n(x - 6)} ${n(y - 6)} L${n(x + 6)} ${n(y + 6)} M${n(x + 6)} ${n(y - 6)} L${n(x - 6)} ${n(y + 6)}`, 's-fail', 3)
        : path(`M${n(x - 8)} ${n(y)} H${n(x + 8)}`, 's-stop', 3.5),
      how,
    )
  }
  if (t === 'gitlog') {
    // 字元圖：失敗 !（墊 failbg：淺色紅字、深色反白）、停止 x
    return anim(
      st === 'failed'
        ? `<rect x="${n(x - 6)}" y="${n(y - 9)}" width="12" height="18" class="f-failbg"/><text x="${n(x)}" y="${n(y + 5)}" class="f-failtx" font-size="15" font-weight="700" text-anchor="middle">!</text>`
        : `<text x="${n(x)}" y="${n(y + 5)}" class="f-ink2" font-size="15" font-weight="700" text-anchor="middle">x</text>`,
      how,
    )
  }
  if (t === 'pert') {
    // 失敗＝墨色 ✕「中斷」；停止＝線尾一條 16px 橫槓
    return anim(
      st === 'failed'
        ? path(`M${n(x - 6)} ${n(y - 6)} L${n(x + 6)} ${n(y + 6)} M${n(x + 6)} ${n(y - 6)} L${n(x - 6)} ${n(y + 6)}`, 's-ink', 2.2)
        : path(`M${n(x - 8)} ${n(y)} H${n(x + 8)}`, 's-ink', 3, 'stroke-linecap="butt"'),
      how,
    )
  }
  if (t === 'pcb') {
    // 失敗＝紅色 ✕「斷路」；停止＝空心焊墊
    return anim(
      st === 'failed'
        ? path(`M${n(x - 6)} ${n(y - 6)} L${n(x + 6)} ${n(y + 6)} M${n(x + 6)} ${n(y - 6)} L${n(x - 6)} ${n(y + 6)}`, 's-fail', 2.6)
        : `<circle ${c} r="6" class="f-bg s-ink2" stroke-width="2"/>`,
      how,
    )
  }
  return anim(
    st === 'failed'
      ? `<circle ${c} r="7.5" class="f-fail"/>${path(`M${n(x - 3)} ${n(y - 3)} l6 6 M${n(x + 3)} ${n(y - 3)} l-6 6`, 's-bg', 2)}`
      : `<rect x="${n(x - 6)}" y="${n(y - 6)}" width="12" height="12" rx="1.5" class="f-stop"/>`,
    how,
  )
}

/** 藍晒圖的工期尺寸線：一條細線，兩端斜短線 */
function dimLine(x: number, y1: number, y2: number, cls: string): string {
  return `${path(`M${n(x)} ${n(y1)} V${n(y2)}`, cls, 1.2)}${path(`M${n(x - 4)} ${n(y1 + 4)} l8 -8 M${n(x - 4)} ${n(y2 + 4)} l8 -8`, cls, 1.5)}`
}

/** 區塊的小標籤 */
/** 區塊標題佔的寬度（與 sectionTitle 的畫法一致） */
function sectionTitleW(t: Theme, word: string): number {
  if (t === 'official') return textW(word, 15)
  if (t === 'blueprint') return textW(word, 12) + 16
  if (t === 'gitlog') return textW(word, 14, MONO_EM)
  if (t === 'pcb') return textW(word, 13) + 16
  return textW(word, 13)
}

/** 結果欄標題右邊的「最新在前」：和標題擠在一起時不畫（標題優先） */
function newestNote(t: Theme, w: number, lang?: Lang): string {
  const W = words(lang)
  const note = W.results.newestFirst
  if (sectionTitleW(t, W.blocks[t].results) + 16 + textW(note, 12, em(t)) > w) return ''
  return txt(w, 15, note, 'f-ink2', 12, 400, 'text-anchor="end"')
}

function sectionTitle(t: Theme, word: string, lang?: Lang): { body: string; h: number } {
  if (t === 'official') return { body: `${txt(0, 15, word, 'f-ink', 15, 700, head(t, lang))}${path(`M0 23 H${n(textW(word, 15))}`, 's-rule', 1.5)}`, h: 34 }
  if (t === 'blueprint') {
    const w = textW(word, 12) + 16
    return { body: `<rect x="0.5" y="0.5" width="${n(w)}" height="21" class="s-rule" fill="none" stroke-width="1"/>${txt(8, 15.5, word, 'f-ink2', 12, 700)}`, h: 32 }
  }
  if (t === 'gitlog') return { body: txt(0, 15, word, 'f-ink', 14, 700), h: 20 }
  if (t === 'pcb') {
    const w = textW(word, 13) + 16
    return { body: `<rect x="0.6" y="0.6" width="${n(w)}" height="22" class="s-ink" fill="none" stroke-width="1.2"/>${txt(8, 16, word, 'f-ink', 13, 700)}`, h: 34 }
  }
  return { body: txt(0, 14, word, 'f-ink2', 13, 700), h: 26 }
}

/** 最多兩行、兩行長度接近：不讓第二行只剩一兩個字 */
function balance(text: string, px: number, size: number): string[] {
  const lines = wrapLines(text, px, size, 2)
  if (lines.length < 2 || lines[1]?.endsWith('…')) return lines
  const half = Math.min(px, textW(text, size) / 2 + size * 1.5)
  const even = wrapLines(text, half, size, 2)
  return even.length === 2 && !even[1]?.endsWith('…') ? even : lines
}

const at = (x: number, y: number, body: string, extra = '') => `<g transform="translate(${n(x)} ${n(y)})"${extra ? ` ${extra}` : ''}>${body}</g>`

/** 一塊畫好的內容；focus 是要留在可視範圍裡的位置（任務清單：進行中的那一項） */
/** 一個區塊：focus 是進行中那一項的頂端，stops 是每一列的頂端（放不下時從某一列的頂端開始畫，不切半列），items 是每一項任務的頂端（兩欄時一列有兩項） */
type Part = { body: string; h: number; focus?: number; stops?: number[]; items?: number[] }

const agentTime = (a: FlowAgent, now: number) => elapsed(a.startedAt, a.endedAt ?? Math.max(now, a.startedAt))

// ---------- 分支圖 ----------

type GraphOpts = {
  /** 窄版沒有結果欄：回報摘要寫在結束那一列下面 */
  inline: boolean
  /** 收起最舊的幾段任務 */
  fold: number
}

/** 同時發生的事件依先後錯開 0.15 秒，才分得出誰是誰 */
function staggers(g: Graph, now: number): Map<number, number> {
  const fresh = g.rows.flatMap((row, r) => (ageOf(now, row.at) !== undefined ? [r] : []))
  return new Map(fresh.map((r, i) => [r, Math.min(i, 3) * 0.15]))
}

// ---------- 字元圖的分支圖：一格一格的字元 ----------

/** 字元圖的列距、字級與字寬（等寬字 0.602 em） */
const GL = { row: 20, ch: 15, label: 14, cw: 0.602 * 15 }

function gitBlock(g: Graph, v: View, w: number, o: GraphOpts): Part {
  const t: Theme = 'gitlog'
  const W = words(v.lang)
  const G = W.graph
  const folded = g.foldable.slice(0, o.fold)
  const hidden = new Set<number>()
  for (const s of folded) for (let r = s.from; r <= s.to; r++) hidden.add(r)
  const vis = g.branches.filter(b => !hidden.has(b.spawnRow))
  const visMax = Math.max(0, ...vis.map(b => b.lane))
  const TX = 2
  // 每條車道固定 2 格寬；放不下就把最右邊幾條併成一欄（淡墨）
  const lane = 2 * GL.cw
  const avail = w - TX - (o.inline ? 196 : 232) - 22
  const cap = visMax > 0 && visMax * lane > avail ? Math.max(1, Math.floor(avail / lane)) : Math.max(1, visMax)
  const LX = TX + (2 * cap + 2) * GL.cw + 16
  const right = w
  const lines = gitLines(g, { cap, folded })
  const fresh = staggers(g, v.now)
  const out: string[] = []
  const tops: number[] = []
  // 每一列 20px，從 0 開始：跟報表紙的綠條對齊
  let y = 0
  if (cap < visMax) {
    const merged = vis.filter(b => b.lane >= cap).map(b => roleName(b.agent.type, v.lang))
    out.push(txt(TX, y + 14, clip(G.mergedLanes(visMax - cap + 1, W.list(merged)), right - TX, 12, MONO_EM), 'f-ink2', 12))
    y += GL.row
  }
  const room = right - LX
  const label = (x: number, yy: number, s: string, cls: string, weight = 400, size: number = GL.label) => txt(x, yy, clip(s, right - x - 4, size, MONO_EM), cls, size, weight)
  const timeAt = (yy: number, s: string, cls: string, weight = 400) => txt(right, yy, s, cls, 12, weight, 'text-anchor="end"')
  const empty = !g.rows.length
  // 一行字元：每個字一個 <text>，依車道上色；併欄的車道用淡墨；█ 畫成方塊，失敗的 ! 墊 failbg
  const glyphs = (l: GitLine, cy: number) => {
    const marks: string[] = []
    // 同色同字重的字擠進同一個 <text>，每個字由 x 清單各自定位（字數上限：長 session 一列一列的字很快就超過）
    const runs = new Map<string, { xs: string[]; chs: string }>()
    l.cells.forEach((c, i) => {
      if (c.ch === ' ') return
      const x = TX + i * GL.cw + GL.cw / 2
      const paint = c.lane === 0 ? 'ink' : cap < visMax && c.lane >= cap ? 'mute' : laneCls(c.lane)
      if (c.mark === 'run') {
        marks.push(`<g class="run-tail" ${working('breathe', v.now)}>${runTail(t, x, cy, paint)}</g>`)
        return
      }
      if (c.mark === 'fail' || c.mark === 'stop') {
        marks.push(endMark(t, x, cy, c.mark === 'fail' ? 'failed' : 'stopped', '', v.lang))
        return
      }
      const bold = c.mark === 'task' || c.mark === 'commit' || c.ch === '*'
      const key = `${paint}${bold ? ' b' : ''}`
      const run = runs.get(key) ?? { xs: [], chs: '' }
      run.xs.push(n(x))
      run.chs += c.ch
      runs.set(key, run)
    })
    const texts = [...runs].map(([key, r]) => {
      const [paint, bold] = key.split(' ')
      return `<text x="${r.xs.join(' ')}" y="${n(cy + 5)}" class="f-${paint}"${bold ? ' font-weight="700"' : ''}>${raw(r.chs)}</text>`
    })
    return (texts.length ? `<g font-size="${GL.ch}" text-anchor="middle">${texts.join('')}</g>` : '') + marks.join('')
  }
  /** 合併那一列的摘要：寫在它下面的連接列上（那幾列沒有自己的標籤） */
  let carry: { text: string; cls: string } | undefined
  lines.forEach((l, i) => {
    const top = y + i * GL.row
    const cy = top + GL.row / 2
    if (l.kind !== 'link') tops.push(top)
    const row = l.row !== undefined ? g.rows[l.row] : undefined
    const age = row ? ageOf(v.now, row.at) : undefined
    const fadeIn = age !== undefined && l.row !== undefined ? once('fade', 0.4, age, 0.15 + (fresh.get(l.row) ?? 0)) : ''
    const parts: string[] = [glyphs(l, cy)]
    const by = cy + 5
    if (l.kind === 'link') {
      if (carry) {
        parts.push(label(LX + 24, by, carry.text, carry.cls, 400, 13))
        carry = undefined
      }
    } else carry = undefined
    if (l.kind === 'now') {
      // 字元圖沒有主幹的流動亮光：主 session 在處理就一定寫出來（跟終端機文字版一樣）
      const run = g.branches.filter(b => b.endRow === undefined).length
      const what = [run > 1 ? W.headline.parallel(run) : run === 1 ? G.oneRunning : '', v.main ? `${W.mainName} ${mainLabel(v.main, v.lang)}` : ''].filter(Boolean).join(' · ')
      parts.push(label(LX, by, `${W.now}${what ? ` · ${what}` : ''}`, 'f-ink', 700))
    } else if (l.kind === 'origin') {
      parts.push(label(LX, by, v.main ? `${W.mainName} · ${mainLabel(v.main, v.lang)}` : W.mainName, 'f-ink2', 700))
    } else if (l.kind === 'fold' && l.seg) {
      parts.push(label(LX, by, `${G.numbered(l.seg.num, l.seg.task.subject)} · ${foldNote(l.seg, room < 260, v.lang)}`, 'f-ink2', 700))
    } else if (l.kind === 'event' && row) {
      if (row.kind === 'task') {
        const task = row.task
        const doing = task.status === 'in_progress'
        const time = task.startedAt ? elapsed(task.startedAt, task.doneAt ?? Math.max(v.now, task.startedAt)) : ''
        const tw = time ? textW(doing ? G.taskDoing(time) : time, 12, MONO_EM) + 14 : 0
        parts.push(txt(LX, by, clip(G.numbered(row.num, task.subject), room - tw, GL.label, MONO_EM), doing ? 'f-ink' : 'f-ink2', GL.label, 700))
        if (time) parts.push(timeAt(by, doing ? G.taskDoing(time) : time, doing ? 'f-ink' : 'f-ink2', doing ? 700 : 400))
      } else {
        const a = row.agent
        const b = g.byId.get(a.id)
        const indent = b ? Math.min(b.depth - 1, 3) * 14 : 0
        const x = LX + indent
        const who = `${roleName(a.type, v.lang)} · ${a.description}`
        const time = a.status === 'running' ? G.agentRunning(agentTime(a, v.now)) : agentTime(a, v.now)
        const tw = textW(time, 12, MONO_EM) + 14
        const fit = (s: string) => clip(s, right - x - tw, GL.label, MONO_EM)
        if (row.kind === 'spawn') {
          const rd = roleAndDesc(roleName(a.type, v.lang), a.description, right - x - tw, GL.label, MONO_EM)
          if (rd.role) parts.push(txt(x, by, rd.desc ? `${rd.role} · ${rd.desc}` : rd.role, 'f-ink', GL.label))
          parts.push(timeAt(by, time, a.status === 'running' ? 'f-ink' : 'f-ink2', a.status === 'running' ? 700 : 400))
        } else if (a.status === 'completed') {
          parts.push(txt(x, by, fit(G.merge(who)), 'f-ink', GL.label, 700))
          parts.push(timeAt(by, time, 'f-ink2'))
          if (a.summary) carry = { text: a.summary, cls: 'f-ink2' }
        } else if (a.status === 'failed') {
          const s = fit(G.failed(who, a.summary ?? G.noReason))
          parts.push(`<rect x="${n(x - 3)}" y="${n(cy - 9)}" width="${n(mixW(s, GL.label) + 6)}" height="18" class="f-failbg"/>${txt(x, by, s, 'f-failtx', GL.label, 700)}`)
          parts.push(timeAt(by, time, 'f-ink2'))
        } else {
          parts.push(txt(x, by, fit(G.stopped(who)), 'f-ink2', GL.label))
          parts.push(timeAt(by, time, 'f-ink2'))
        }
      }
    }
    out.push(fadeIn ? `<g ${fadeIn}>${parts.join('')}</g>` : parts.join(''))
  })
  let lastY = y + lines.length * GL.row
  if (empty) {
    wrapLines(W.emptyNote, right - TX - 4, 13, 3, MONO_EM).forEach((l, k) => out.push(txt(TX, lastY + 16 + k * 19, l, 'f-ink2', 13)))
    lastY += 16 + 2 * 19 + 8
  }
  return { body: `<g data-part="graph">${out.join('')}</g><g data-part="graph-end"/>`, h: lastY + 14, stops: [...new Set(tops)] }
}

/** 電路板：from 與 lane 之間有沒有別的分支在這一列還開著（有的話橫向那段要走底層） */
export function pcbCrossing(g: Graph, from: number, lane: number, row: number): boolean {
  const [lo, hi] = from < lane ? [from, lane] : [lane, from]
  return g.branches.some(b => b.lane > lo && b.lane < hi && b.spawnRow < row && (b.endRow ?? Infinity) > row)
}

function graphBlock(g: Graph, f: Flow, v: View, t: Theme, w: number, o: GraphOpts): Part {
  const W = words(v.lang)
  const GW = W.graph
  const folded = g.foldable.slice(0, o.fold)
  const foldAt = new Map(folded.map(s => [s.from, s]))
  const hidden = new Set<number>()
  for (const s of folded) for (let r = s.from; r <= s.to; r++) hidden.add(r)
  const vis = g.branches.filter(b => !hidden.has(b.spawnRow))
  const visMax = Math.max(0, ...vis.map(b => b.lane))

  // 分支間距從 40 開始縮，最小 16；還放不下就把最右邊幾條併成「另外 n 條」
  const TX = 18
  const dims = t === 'blueprint'
  const DIM = 6
  const avail = w - TX - (o.inline ? 196 : 232) - 22
  let G = 40
  let cap = visMax
  if (visMax > 0) {
    const per = (avail - (dims ? 12 : 0)) / visMax - (dims ? DIM : 0)
    G = Math.max(16, Math.min(40, per))
    if (per < 16) cap = Math.max(1, Math.floor((avail - (dims ? 12 : 0)) / (16 + (dims ? DIM : 0))))
  }
  const lx = (lane: number) => TX + Math.min(lane, cap) * G
  const dimX = (lane: number) => lx(cap) + 16 + (Math.min(lane, cap) - 1) * DIM
  const LX = lx(cap) + 24 + (dims && cap > 0 ? cap * DIM + 10 : 0)
  // 電路板的轉角是 9px 切角
  const d = t === 'pcb' ? 9 : Math.min(G, 20)
  const right = w
  const pcb = t === 'pcb'
  const des = pcb ? designators(v.agents) : undefined
  const pert = t === 'pert'
  const cr = pert ? criticalOf(v.agents, v.now) : undefined
  const roleOf = (a: FlowAgent): 'crit' | 'tentative' | undefined => (cr?.crit.has(a.id) ? 'crit' : cr?.tentative.has(a.id) ? 'tentative' : undefined)
  /** 要徑圖：某一列時某一欄（主幹或分支）在不在要徑上；主幹永遠在 */
  const critLane = (lane: number, r: number) => {
    if (lane === 0) return true
    const owner = g.branches.find(x => x.lane === lane && x.spawnRow < r && (x.endRow ?? Infinity) > r)
    return !!owner && !!roleOf(owner.agent)
  }
  /** 要徑圖的事件節點：每一列在主幹或分支上的那一點；編號最後依由舊到新排 */
  const nodes: { x: number; y: number; crit: boolean; how: string }[] = []
  /** 電路板：代理的絲印編號，寫在標籤前面；回傳畫好的字與佔掉的寬度 */
  const tag = (a: FlowAgent, x: number, cy: number) => {
    const id = des?.get(a.id)
    return id ? { body: txt(x, cy + 4.5, id, 'f-ink2', 12, 700, mono(v.lang)), w: monoW(id, 12) + 7 } : { body: '', w: 0 }
  }
  // 公文的印比記號大：代理的列高一點，連續兩個印才不會疊在一起
  const SP = t === 'official' ? 34 : 30
  const EN = t === 'official' ? 34 : 28

  // 派出列：歐洲語言是 sans，逐字量寬（一律 0.56 的估計會把說明截得太短）；固定估計時角色名粗體約寬 7%
  const LE = bodyEm(t, v.lang)
  const BOLD = LE === SANS_EM ? SANS_BOLD_EM : 1.07
  /** 派出列的版面：用時寫在最右；電路板的元件編號（A1）連自己都放不下時不畫；角色名與說明擠剩下的寬 */
  const spawnFit = (a: FlowAgent, tx: number, cy: number, time: string) => {
    // 用時（執行中是粗體）與左邊的字之間：逐字量得準時留 8，固定估計時留 12
    const tw = textW(time, 12, LE === SANS_EM ? SANS_BOLD_EM : LE) + (LE === SANS_EM ? 8 : 12)
    const t0 = tag(a, tx, cy)
    const id = t0.w <= right - tx - tw ? t0 : { body: '', w: 0 }
    return { id, fit: roleAndDesc(roleName(a.type, v.lang), a.description, right - tx - id.w - tw, 13, LE, BOLD) }
  }
  // 有任何一列執行中的代理因為「執行中」幾個字讓說明被截短，整張圖執行中的用時都只寫時間
  // （「執行中」已由虛線圈與粗體用時表示；各列寫法一致，不會有的有、有的沒有）
  const bareRun = g.rows.some(row => {
    if (row.kind !== 'spawn' || row.agent.status !== 'running') return false
    const b = g.byId.get(row.agent.id)
    if (!b) return false
    const tx = LX + Math.min(b.depth - 1, 3) * 14
    const bare = agentTime(row.agent, v.now)
    const worded = spawnFit(row.agent, tx, 0, GW.agentRunning(bare)).fit.desc
    return worded !== row.agent.description.replace(/\s+/g, ' ').trim() && spawnFit(row.agent, tx, 0, bare).fit.desc.length > worded.length
  })
  const lag = staggers(g, v.now)
  /** 過孔：頂層與底層之間的圓圈 */
  const via = (x: number, y: number) => `<circle cx="${n(x)}" cy="${n(y)}" r="5.5" class="f-bg s-l0" stroke-width="3"/>`
  const texts: string[] = []
  const marks: string[] = []
  const lines: string[] = []
  const back: string[] = []
  const ys = new Map<number, number>()

  const runCls = t === 'standard' ? 'f-ink' : 'f-run'
  const empty = !g.rows.length
  const originMark = (cy: number) =>
    t === 'official'
      ? `<circle cx="${TX}" cy="${n(cy)}" r="9" class="f-ink"/>`
      : t === 'blueprint'
        ? `<circle cx="${TX}" cy="${n(cy)}" r="10" fill="none" class="s-ink" stroke-width="2.5"/><circle cx="${TX}" cy="${n(cy)}" r="5" class="f-ink"/>`
        : pcb
          ? `<rect x="${TX - 12}" y="${n(cy - 7)}" width="24" height="14" class="f-bg s-ink" stroke-width="1.2"/>${txt(TX, cy + 4.3, 'U1', 'f-ink', 12, 700, `text-anchor="middle" ${mono(v.lang)}`)}`
          : `<circle cx="${TX}" cy="${n(cy)}" r="8" class="f-l0"/>`
  const originLabel = (cy: number) =>
    v.main
      ? `<text x="${TX + (pcb || pert ? 22 : 20)}" y="${n(cy + 4.5)}" class="f-ink2" font-size="13" font-weight="700">${esc(W.mainName)}<tspan class="${runCls}" font-weight="400"> · ${esc(mainLabel(v.main, v.lang))}</tspan></text>`
      : txt(TX + (pcb || pert ? 22 : 20), cy + 4.5, W.mainName, 'f-ink2', 13, 700)

  // 最新的在最上面（跟回報欄一樣）：由上往下是「現在」→ 最新的一列 … 最舊的一列 → 起點「主 session」
  let y = 4
  if (cap < visMax) {
    const merged = vis.filter(b => b.lane >= cap).map(b => roleName(b.agent.type, v.lang))
    const note = GW.mergedLanes(visMax - cap + 1, W.list(merged))
    texts.push(txt(TX + 20, y + 10, clip(note, right - TX - 20, 12), 'f-ink2', 12))
    y += 18
  }

  // 最上面「現在」那一列
  let nowY: number | undefined
  // 每一列的頂端：放不下時畫到某一列的底為止，不切半列
  const tops: number[] = []
  if (g.live && !empty) {
    tops.push(y)
    nowY = y + 15
    const run = g.branches.filter(b => b.endRow === undefined).length
    const what = run > 1 ? W.headline.parallel(run) : run === 1 ? GW.oneRunning : v.main ? `${W.mainName} ${mainLabel(v.main, v.lang)}` : ''
    const whatTxt = what ? ` · ${clip(what, right - LX - textW(`${W.now} · `, 13) - 8, 13)}` : ''
    texts.push(`<text x="${n(LX)}" y="${n(nowY + 4.5)}" class="f-ink" font-size="13" font-weight="700">${esc(W.now)}<tspan class="${runCls}" font-weight="400">${esc(whatTxt)}</tspan></text>`)
    back.push(path(`M${TX + 8} ${n(nowY)} H${n(LX - 8)}`, 's-mute', 1, 'stroke-dasharray="1 4"'))
    y += 30
  }

  const timeCls = (a: FlowAgent) => (a.status === 'running' ? `${runCls}` : 'f-ink2')
  const foldEnd = new Map(folded.map(s => [s.to, s]))
  for (let r = g.rows.length - 1; r >= 0; r--) {
    const seg = foldEnd.get(r)
    if (seg) {
      // 收起來的一段任務：一列寫完
      tops.push(y)
      const cy = y + 15
      for (let k = seg.from; k <= seg.to; k++) ys.set(k, cy)
      marks.push(taskDot(t, TX, cy, 'completed', 6))
      back.push(path(`M${TX + 12} ${n(cy)} H${n(LX - 8)}`, 's-mute', 1, 'stroke-dasharray="1 4"'))
      // 任務名優先：放不下時先截說明
      const name = clip(`${pcb ? 'TP' : ''}${taskTitle(seg.num, seg.task.subject, v.lang)}`, right - LX, 13)
      const room = right - LX - textW(name, 13) - textW(' · ', 13)
      const full = foldNote(seg, false, v.lang)
      const note = room < 60 ? '' : textW(full, 12) <= room ? full : clip(foldNote(seg, true, v.lang), room, 12)
      texts.push(`<text x="${n(LX)}" y="${n(cy + 4.5)}" class="f-ink2" font-size="13"><tspan font-weight="700" ${head(t, v.lang)}>${esc(name)}</tspan>${note ? `<tspan> · </tspan><tspan font-size="12">${esc(note)}</tspan>` : ''}</text>`)
      y += 30
      r = seg.from
      continue
    }
    if (hidden.has(r)) continue
    const row = g.rows[r]
    if (!row) continue
    tops.push(y)
    const age = ageOf(v.now, row.at)
    const lg = lag.get(r) ?? 0
    const fadeIn = age !== undefined ? ` ${once('fade', 0.4, age, 0.15 + lg)}` : ''
    if (row.kind === 'task') {
      const task = row.task
      const doing = task.status === 'in_progress'
      const time = task.startedAt ? elapsed(task.startedAt, task.doneAt ?? Math.max(v.now, task.startedAt)) : ''
      const tw = time ? textW(doing ? GW.taskDoing(time) : time, 12) + 12 : 0
      // 電路板：任務的絲印編號 TPn 寫在標題前面，標題往右讓
      const tp = pcb ? `TP${row.num}` : ''
      const TL = LX + (tp ? monoW(tp, 12) + 7 : 0)
      // 要徑圖：任務用國字編號，和事件圈的數字分開
      // 要徑圖用阿拉伯數字編號的語言，標題又以數字開頭時，跟一般外觀一樣用編號寫法
      const ev = W.eventNumber(row.num - 1)
      const title = tp ? task.subject : pert && !(startsWithDigit(ev) && startsWithDigit(task.subject)) ? GW.pertTitle(ev, task.subject) : taskTitle(row.num, task.subject, v.lang)
      const oneLine = textW(title, 15) * 0.92 + tw + 10 <= right - TL
      const lines2 = oneLine ? [title] : balance(title, right - TL - 8, 15)
      const lastW = textW(lines2[lines2.length - 1] ?? '', 15)
      // 標題換行時，用時放在最後一行的右邊；放不下就自己一行
      const timeBelow = !oneLine && lastW * 0.92 + tw + 10 > right - TL
      const cy = y + 18
      ys.set(r, cy)
      if (pert) nodes.push({ x: TX, y: cy, crit: true, how: age !== undefined ? once('pop', 0.4, age, lg) : '' })
      else marks.push(anim(taskDot(t, TX, cy, task.status), age !== undefined ? once('pop', 0.4, age, lg) : ''))
      back.push(path(`M${TX + 13} ${n(cy)} H${n(LX - 8)}`, 's-mute', 1, 'stroke-dasharray="3 4"'))
      const body = (tp ? txt(LX, cy + 5, tp, 'f-ink2', 12, 400, mono(v.lang)) : '') + lines2.map((l, k) => txt(TL, cy + 5.5 + k * 21, l, doing ? 'f-ink' : 'f-ink2', 15, 700, head(t, v.lang))).join('')
      const timeY = cy + 4.5 + (lines2.length - 1 + (timeBelow ? 1 : 0)) * 21
      const timeTxt = time ? txt(right, timeY, doing ? GW.taskDoing(time) : time, doing ? runCls : 'f-ink2', 12, doing ? 700 : 400, 'text-anchor="end"') : ''
      texts.push(fadeIn ? `<g${fadeIn}>${body}${timeTxt}</g>` : body + timeTxt)
      y += 36 + (lines2.length - 1 + (timeBelow ? 1 : 0)) * 21
      continue
    }
    const a = row.agent
    const b = g.byId.get(a.id)
    if (!b) continue
    const indent = Math.min(b.depth - 1, 3) * 14
    const tx = LX + indent
    const role = roleName(a.type, v.lang)
    if (row.kind === 'spawn') {
      const cy = y + SP / 2
      ys.set(r, cy)
      const role2 = roleOf(a)
      const slack = cr?.slack.get(a.id)
      const base = a.status === 'running' && !bareRun ? GW.agentRunning(agentTime(a, v.now)) : agentTime(a, v.now)
      // 要徑圖：用時後面註明要徑、暫定要徑、浮時、中斷或停止
      const noted = !pert
        ? base
        : role2 === 'crit'
          ? `${base} · ${GW.crit}`
          : role2 === 'tentative'
            ? `${base} · ${GW.tentative}`
            : slack !== undefined
              ? `${base} · ${GW.float(elapsed(0, slack))}`
              : a.status === 'failed' || a.status === 'stopped'
                ? `${base} · ${W.end.pert[a.status]}`
                : base
      // 描述優先：整句放不下時拿掉註記（要徑仍靠顏色與線型分出）
      const time = noted !== base && textW(`${role} · ${a.description}`, 13, LE) + textW(noted, 12, BOLD === SANS_BOLD_EM ? SANS_BOLD_EM : LE) + 12 > right - tx ? base : noted
      if (pert) nodes.push({ x: lx(b.from), y: cy, crit: !!role2 || critLane(b.from, r), how: age !== undefined ? once('pop', 0.4, age, lg) : '' })
      // 角色名（外掛的代理類型可能很長）也不能壓到右邊的用時：說明放不下幾個字就拿掉、截短角色名
      const { id, fit } = spawnFit(a, tx, cy, time)
      const label = `${id.body}${fit.role ? `<text x="${n(tx + id.w)}" y="${n(cy + 4.5)}" class="f-ink" font-size="13"><tspan font-weight="700">${esc(fit.role)}</tspan>${fit.desc ? `<tspan class="f-ink2"> · </tspan>${esc(fit.desc)}` : ''}</text>` : ''}`
      const timeTxt = pert && role2
        ? txt(right, cy + 4.5, time, 'f-mark', 12, 700, 'text-anchor="end"')
        : txt(right, cy + 4.5, time, timeCls(a), 12, a.status === 'running' ? 700 : 400, 'text-anchor="end"')
      texts.push(fadeIn ? `<g${fadeIn}>${label}${timeTxt}</g>` : label + timeTxt)
      y += SP
      continue
    }
    // 結束：完成的合回派它的人；失敗、停止停在這裡
    const cy = y + EN / 2
    ys.set(r, cy)
    const word = GW.ends[t][a.status === 'running' ? 'completed' : a.status]
    if (pert && a.status === 'completed') nodes.push({ x: lx(b.into), y: cy, crit: !!roleOf(a) || critLane(b.into, r), how: age !== undefined ? once('pop', 0.35, age, 0.4 + lg) : '' })
    const tone = a.status === 'failed' ? 'f-fail' : a.status === 'stopped' ? 'f-stop' : 'f-ink2'
    const why = a.summary ?? (a.status === 'completed' ? '' : a.description)
    const id = tag(a, tx, cy)
    // 公文的橫式印：角色名後面蓋一個印（印太寬，不壓在分支線上）
    const bar = t === 'official' && W.stamp === 'bar' && a.status !== 'running'
    const sealWord = W.end.official[a.status === 'running' ? 'completed' : a.status]
    const box = bar ? barBox(sealWord, 28) : undefined
    // 窄版放不下「角色 狀態」時，狀態字改寫在下一行（摘要的第一行）；寬版放不下就截斷
    const room = right - tx - id.w
    const lead = !bar && o.inline && textW(`${role} ${word}`, 13) > room ? word : ''
    // 橫式印放在角色名後面，角色名截短讓出位子（間距 10，斜 −7° 再多留 4）；
    // 窄版連短短的角色名都放不下時，印改蓋在下一行行首
    const beside = box ? room - box.w - 14 : room
    const below = !!box && o.inline && beside < Math.min(textW(role, 13), 36)
    const first = clip(bar || lead ? role : `${role} ${word}`, box && !below ? Math.max(0, beside) : room, 13)
    const out: string[] = [id.body, txt(tx + id.w, cy + 4.5, first, tone, 13, 700)]
    if (box) {
      const sx = below ? tx + box.w / 2 + 2 : tx + id.w + textW(first, 13) + 10 + box.w / 2
      const sy = below ? cy + 12 + box.h / 2 : cy
      out.push(stamp(t, sx, sy, sealWord, a.status === 'completed' ? 'mark' : a.status === 'failed' ? 'fail' : 'stop', 28, age !== undefined ? once('stamp', 0.5, age, 0.4 + lg) : '', 'bar', v.lang))
    }
    let extra = 0
    if (o.inline) {
      // 印蓋在下一行時，那一行的高度先算進去
      if (below) extra = box!.h + 6
      // 窄版：摘要寫在下一行，最多兩行
      if (why || lead) {
        // 橫式印比字高、又斜著蓋，摘要往下讓 8px 才不壓到印；印在下一行就讓出整個印高
        const drop = box ? (below ? box.h + 6 : 8) : 0
        const ls = why ? wrapLines(why, right - tx, 12, 2) : []
        if (lead) out.push(txt(tx, cy + 22 + drop, clip(lead, right - tx, 12), tone, 12, 700))
        const top = lead ? 17 : 0
        ls.forEach((l, k) => out.push(txt(tx, cy + 22 + drop + top + k * 17, l, a.status === 'completed' ? 'f-ink2' : tone, 12)))
        extra = ls.length * 17 + drop + top
      }
    }
    texts.push(fadeIn ? `<g${fadeIn}>${out.join('')}</g>` : out.join(''))
    y += EN + extra
  }

  // 最下面的起點：主 session（空的時候在最上面，下面接一句說明）
  if (!empty) tops.push(y)
  const originY = empty ? 12 : y + 14
  texts.push(originLabel(originY))
  if (pert) nodes.push({ x: TX, y: originY, crit: true, how: '' })
  else marks.push(originMark(originY))
  let lastY = originY

  // 主幹：從最下面的起點往上長到「現在」（或最新的一列）
  const trunkEnd = empty ? originY + 40 : (nowY ?? Math.min(...[...ys.values()]))
  const trunk = lineOf(t, 'l0', 'trunk')
  const trunkD = `M${TX} ${originY} V${n(trunkEnd)}`
  lines.push(empty ? path(trunkD, 's-mute', 2.5, 'stroke-dasharray="4 5"') : path(trunkD, trunk.cls, trunk.w))
  if (v.main && !empty) {
    // 主 session 處理中：主幹上流動的亮光
    lines.push(path(trunkD, 's-bg main-flow', trunk.w * 0.4, `stroke-opacity="0.55" pathLength="1" stroke-dasharray="0.05 0.35" ${working('flow', v.now)}`))
  }

  // 分支
  for (const b of vis) {
    const a = b.agent
    const ys0 = ys.get(b.spawnRow)
    if (ys0 === undefined) continue
    const ye = b.endRow !== undefined ? ys.get(b.endRow) : undefined
    const xL = lx(b.lane)
    const xF = lx(b.from)
    const st = a.status
    // 併進最右一欄的分支疊在同一條線上，不再分色，改用淡墨
    const paint = cap < visMax && b.lane >= cap ? 'mute' : laneCls(b.lane)
    const ln = lineOf(t, paint, st, roleOf(a))
    const sAge = ageOf(v.now, a.startedAt)
    const sLag = lag.get(b.spawnRow) ?? 0
    // 派出：從下面（較舊那一側）派它的人那條線斜斜往上分出來
    const fork = xL - xF >= d ? `M${n(xF)} ${n(ys0 + d)} H${n(xL - d)} L${n(xL)} ${n(ys0)}` : `M${n(xF)} ${n(ys0 + d)} L${n(xL)} ${n(ys0)}`
    const tailY = ye === undefined ? (nowY ?? ys0) : st === 'completed' ? ye + d : ye
    const op = ln.op !== undefined ? `stroke-opacity="${ln.op}"` : ''
    // 虛線（暫定要徑）不能同時用 dasharray 畫出來：直接出現
    const drawn = (dur: number, delay: number, a0: number | undefined) =>
      [op, ln.dash ? `stroke-dasharray="${ln.dash}"` : '', a0 !== undefined && !ln.dash ? `pathLength="1" stroke-dasharray="1" ${once('draw', dur, a0, delay)}` : ''].filter(Boolean).join(' ')
    if (pcb && pcbCrossing(g, b.from, b.lane, b.spawnRow) && xL - xF > d) {
      // 跨過別條還開著的分支：橫的那段走底層（虛線、較暗），兩端打過孔，斜段仍在頂層
      lines.push(path(`M${n(xF)} ${n(ys0 + d)} H${n(xL - d)}`, 's-grid', 3.4, `stroke-dasharray="7 4"`))
      lines.push(path(`M${n(xL - d)} ${n(ys0 + d)} L${n(xL)} ${n(ys0)}`, ln.cls, ln.w, drawn(0.35, sLag, sAge)))
      marks.push(via(xF, ys0 + d), via(xL - d, ys0 + d))
    } else lines.push(path(fork, ln.cls, ln.w, drawn(0.35, sLag, sAge)))
    if (tailY < ys0) lines.push(path(`M${n(xL)} ${n(ys0)} V${n(tailY)}`, ln.cls, ln.w, drawn(0.5, 0.3 + sLag, sAge)))
    if (dims) {
      const dx = dimX(b.lane)
      const dc = st === 'running' ? `s-${paint}` : st === 'failed' ? 's-fail' : st === 'stopped' ? 's-stop' : 's-mute'
      back.push(anim(dimLine(dx, ys0, ye ?? nowY ?? ys0, dc), sAge !== undefined ? once('fade', 0.4, sAge, 0.5 + sLag) : ''))
    }
    if (ye === undefined) {
      if (nowY !== undefined) {
        // 執行中：尾端緩慢明暗；剛派出時等線長到底才出現
        const tail = runTail(t, xL, nowY, pert ? ln.cls.replace(/^s-/, '') : paint)
        const intro = sAge !== undefined ? once('fade', 0.3, sAge, 0.75 + sLag) : ''
        marks.push(`<g class="run-tail" ${working('breathe', v.now)}>${intro ? `<g ${intro}>${tail}</g>` : tail}</g>`)
      }
      continue
    }
    const eAge = ageOf(v.now, a.endedAt)
    const eLag = b.endRow !== undefined ? (lag.get(b.endRow) ?? 0) : 0
    if (st === 'completed') {
      const xI = lx(b.into)
      // 合併：分支從下面斜斜接回派它的人
      const merge = xL - xI >= d ? `M${n(xL)} ${n(ye + d)} L${n(xL - d)} ${n(ye)} H${n(xI)}` : `M${n(xL)} ${n(ye + d)} L${n(xI)} ${n(ye)}`
      if (pcb && pcbCrossing(g, b.into, b.lane, b.endRow!) && xL - xI > d) {
        // 合回時跨線：斜段在頂層，橫段走底層；合回那端由焊點接上，轉角打一個過孔
        lines.push(path(`M${n(xL)} ${n(ye + d)} L${n(xL - d)} ${n(ye)}`, ln.cls, ln.w, drawn(0.45, eLag, eAge)))
        lines.push(path(`M${n(xL - d)} ${n(ye)} H${n(xI)}`, 's-grid', 3.4, `stroke-dasharray="7 4"`))
        marks.push(via(xL - d, ye), via(xI, ye))
      } else if (pert) {
        // 要徑圖：合併最後一段停在節點圓外，端點畫指向節點的實心箭頭
        const p0 = xL - d - xI > 0.5 ? { x: xL - d, y: ye } : { x: xL, y: ye + d }
        const len = Math.hypot(xI - p0.x, ye - p0.y) || 1
        const [ux, uy] = [(xI - p0.x) / len, (ye - p0.y) / len]
        const tip = { x: xI - ux * 11, y: ye - uy * 11 }
        const bs = { x: xI - ux * 21, y: ye - uy * 21 }
        const body = xL - d - xI > 0.5 ? `M${n(xL)} ${n(ye + d)} L${n(xL - d)} ${n(ye)} H${n(bs.x)}` : `M${n(xL)} ${n(ye + d)} L${n(bs.x)} ${n(bs.y)}`
        lines.push(path(body, ln.cls, ln.w, drawn(0.45, eLag, eAge)))
        const fill = ln.cls.replace(/^s-/, 'f-')
        marks.push(anim(`<path d="M${n(tip.x)} ${n(tip.y)} L${n(bs.x - uy * 5)} ${n(bs.y + ux * 5)} L${n(bs.x + uy * 5)} ${n(bs.y - ux * 5)} Z" class="${fill}"/>`, eAge !== undefined ? once('fade', 0.3, eAge, 0.4 + eLag) : ''))
      } else lines.push(path(merge, ln.cls, ln.w, drawn(0.45, eLag, eAge)))
      if (!pert) marks.push(mergeMark(t, xI, ye, b.lane, eAge !== undefined ? once(t === 'official' ? 'stamp' : 'pop', t === 'official' ? 0.5 : 0.35, eAge, 0.4 + eLag) : '', v.lang))
    } else {
      marks.push(endMark(t, xL, ye, st === 'failed' ? 'failed' : 'stopped', eAge !== undefined ? once(t === 'official' ? 'stamp' : 'pop', 0.4, eAge, eLag) : '', v.lang))
    }
  }

  if (empty) {
    wrapLines(W.emptyNote, right - TX - 20, 13, 3).forEach((l, k) => texts.push(txt(TX + 20, originY + 30 + k * 19, l, 'f-ink2', 13)))
    lastY = originY + 30 + 2 * 19
  }
  // 要徑圖的事件圈：由最舊（最下面）往上編號 1、2、3…；要徑上的圈用要徑色
  if (pert) {
    ;[...nodes]
      .sort((p, q) => q.y - p.y)
      .forEach((nd, k) => {
        const ring = `<circle cx="${n(nd.x)}" cy="${n(nd.y)}" r="10.5" class="f-bg ${nd.crit ? 's-mark' : 's-ink'}" stroke-width="${nd.crit ? 2.2 : 1.4}"/>`
        const num = txt(nd.x, nd.y + 4.3, `${k + 1}`, nd.crit ? 'f-mark' : 'f-ink', 12, 700, 'text-anchor="middle"')
        marks.push(anim(ring + num, nd.how))
      })
    // 全部完成：要徑整條重描一次
    const doneAge = f.allDone ? ageOf(v.now, f.endAt) : undefined
    if (doneAge !== undefined) {
      for (let i = 0; i < lines.length; i++) {
        const l = lines[i]!
        if (l.includes('class="s-mark"') && !l.includes('style=') && !l.includes('stroke-dasharray')) lines[i] = l.replace(/\/>$/, ` pathLength="1" stroke-dasharray="1" ${once('draw', 1.2, doneAge)}/>`)
      }
    }
  }
  // 電路板全部完成：所有走線一起「通電」一次（描邊亮到絲印色再退回）
  const doneAge = pcb && f.allDone ? ageOf(v.now, f.endAt) : undefined
  if (doneAge !== undefined) {
    const power = `power ${ONE_SHOT}s ${EASE} ${n(-doneAge)}s both`
    for (let i = 0; i < lines.length; i++) {
      lines[i] = lines[i]!.replace(/<path ([^>]*?)\/>/g, (m, attrs: string) =>
        // 主幹上主 session 的流動亮光不是走線，不通電
        attrs.includes('main-flow') ? m : attrs.includes('style="animation: ') ? `<path ${attrs.replace('style="animation: ', `style="animation: ${power}, `)}/>` : `<path ${attrs} style="animation: ${power}"/>`,
      )
    }
  }
  // data-part 讓測試只看分支圖本身（圖例也畫了同樣的分支色記號）
  return { body: `<g data-part="graph">${back.join('') + lines.join('') + marks.join('') + texts.join('')}</g><g data-part="graph-end"/>`, h: Math.max(lastY, trunkEnd) + 22, stops: [...new Set(tops)] }
}

/** 分支圖區塊：字元圖畫字元，其他外觀畫幾何線 */
const branchBlock = (g: Graph, f: Flow, v: View, t: Theme, w: number, o: GraphOpts): Part => (t === 'gitlog' ? gitBlock(g, v, w, o) : graphBlock(g, f, v, t, w, o))

// ---------- 現況 ----------

function metaLines(meta: string, w: number, latin = LATIN_EM): string[] {
  const parts = meta.split(' · ')
  const lines: string[] = []
  for (const p of parts) {
    const cur = lines[lines.length - 1]
    if (cur !== undefined && textW(`${cur} · ${p}`, 13, latin) <= w) lines[lines.length - 1] = `${cur} · ${p}`
    else lines.push(p)
  }
  return lines.length <= 2 && lines.every(l => textW(l, 13, latin) <= w) ? lines : wrapLines(meta, w, 13, 2, latin)
}

function band(hl: Headline, f: Flow, v: View, t: Theme, w: number, narrow: boolean, wide = false): Part {
  const W = words(v.lang)
  const out: string[] = []
  let y = 0
  const finale = f.allDone
  const doneAge = finale ? ageOf(v.now, f.endAt) : undefined
  const size = finale ? 30 : 20
  // 公文的結案印放在右上角，標題讓出位置
  // 電路板：右上角寫專案名（等寬、粗），標題讓出位置
  const board = t === 'pcb' && v.place ? clip(v.place, Math.max(0, w * 0.3), 13) : ''
  // 要徑圖（只有寬版）：右側兩行，拖住這一批的是誰、要徑用時
  const side: string[] = []
  let sideW = 0
  if (t === 'pert' && wide) {
    const cr = criticalOf(v.agents, v.now)
    const room = w * 0.42
    const total = f.startAt ? elapsed(f.startAt, Math.max(f.endAt ?? v.now, f.startAt)) : ''
    const most = Math.max(0, ...cr.slack.values())
    // 要徑上還有代理在跑：瓶頸只是暫定的，照實寫明
    const live = v.agents.some(a => cr.tentative.has(a.id) && cr.latest.includes(a.description))
    const l1 = cr.latest.length ? clip(W.band.bottleneck(cr.latest.join(' → '), live), room, 13) : ''
    const l2 = finale ? W.band.totalTime(total, cr.crit.size) : total ? W.band.critTime(total, most ? elapsed(0, most) : '') : ''
    if (l1) side.push(txt(w, 18, l1, 'f-mark', 13, 700, 'text-anchor="end"'))
    if (l2) side.push(txt(w, l1 ? 40 : 18, clip(l2, room, 13), 'f-ink2', 13, 400, 'text-anchor="end"'))
    sideW = side.length ? Math.max(textW(l1, 13), textW(clip(l2, room, 13), 13)) + 24 : 0
  }
  // 結案印：方印固定佔右上角 92；橫式印放得下就在標題右邊，否則蓋在中繼資訊下面
  const closing = finale && t === 'official' && W.stamp === 'bar' ? barBox(W.closed, 44) : undefined
  // 放右邊的條件：標題一行放得下，中繼資訊也不必截斷
  const closingSide =
    !!closing && w - closing.w - 20 >= textW(hl.title, size) + 8 && !metaLines(hl.meta, w - closing.w - 20, em(t)).some(l => l.endsWith('…'))
  const sealW = finale && t === 'official' ? (closing ? (closingSide ? closing.w + 20 : 0) : 92) : board ? monoW(board, 13) + 24 : sideW
  if (board) out.push(txt(w, 18, board, 'f-ink', 13, 700, `text-anchor="end" ${mono(v.lang)}`))
  out.push(...side)
  const title = hl.live ? W.band.now(hl.title) : hl.title
  // 字元圖：標題前面是提示符 ~/專案名 $
  // 窄版只留 $ ，不讓路徑把標題擠成兩行
  const prompt = t === 'gitlog' ? (narrow ? '$ ' : `~/${v.place || 'agent-flow'} $ `) : ''
  const promptW = prompt ? mixW(prompt, size) : 0
  const tl = wrapLines(title, w - sealW - promptW, size, 2, em(t))
  const titleBody =
    (prompt ? txt(0, y + size, prompt, 'f-ink2', size, 700) : '') +
    tl.map((l, k) => txt(promptW, y + size + k * size * 1.35, l, 'f-ink', size, 700, head(t, v.lang))).join('')
  out.push(finale && doneAge !== undefined && t === 'standard' ? `<g class="tbx" ${once('grow', 0.6, doneAge)}>${titleBody}</g>` : titleBody)
  y += size + (tl.length - 1) * size * 1.35 + 8
  // 公文：簽於哪個專案，靠右寫在第一行中繼資訊的同一行
  const field = t === 'official' && !finale && v.place ? W.band.signedAt(v.place) : ''
  const fieldW = field ? textW(field, 12) + 24 : 0
  metaLines(hl.meta, w - sealW - fieldW, em(t)).forEach((l, k) => {
    out.push(txt(0, y + 15, l, 'f-ink2', 13))
    if (k === 0 && field) out.push(txt(w, y + 15, field, 'f-ink2', 12, 400, `text-anchor="end" ${head(t, v.lang)}`))
    y += 20
  })
  if (hl.alert) {
    y += 4
    const tone = hl.alert.tone
    const cls = tone === 'fail' ? 'f-fail' : 'f-stop'
    const alertChip = chip(0, y + 1, W.end.official[tone === 'fail' ? 'failed' : 'stopped'], tone, t, W.stamp, v.lang)
    const ls = wrapLines(hl.alert.text, w - 26, 13, narrow ? 2 : 1, em(t))
    out.push(
      t === 'official'
        ? alertChip.svg
        : endMark(t, 8, y + 10.5, tone === 'fail' ? 'failed' : 'stopped', '', v.lang),
    )
    const lx = t === 'official' ? alertChip.w + 8 : 24
    // 字元圖的失敗：墊 failbg（淺色紅字、深色反白）
    const rev = t === 'gitlog' && tone === 'fail'
    wrapLines(hl.alert.text, w - lx, 13, narrow ? 2 : 1, em(t)).forEach((l, k) =>
      out.push(rev ? `<rect x="${lx - 3}" y="${n(y + 1 + k * 19)}" width="${n(mixW(l, 13) + 6)}" height="18" class="f-failbg"/>${txt(lx, y + 15 + k * 19, l, 'f-failtx', 13, 700)}` : txt(lx, y + 15 + k * 19, l, cls, 13, 700)),
    )
    y += 20 + (ls.length - 1) * 19
  }
  if (finale && t === 'gitlog') {
    // 全部完成：多印一行提示符，接一個不閃的游標；只淡入一次
    const p = `${v.place || 'agent-flow'} $ `
    const line = `${txt(0, y + 16, p, 'f-ink2', 14, 700)}<rect x="${n(mixW(p, 14) + 1)}" y="${n(y + 3)}" width="9" height="17" class="f-ink"/>`
    out.push(doneAge !== undefined ? `<g ${once('fade', 0.6, doneAge, 0.3)}>${line}</g>` : line)
    y += 24
  }
  if (finale && t === 'official') {
    const how = doneAge !== undefined ? once('stamp', 0.6, doneAge, 0.1) : ''
    if (!closing) {
      out.push(stamp(t, w - 42, 40, W.closed, 'mark', 64, how, 'seal', v.lang))
      y = Math.max(y, 80)
    } else if (closingSide) {
      out.push(stamp(t, w - closing.w / 2 - 6, 22, W.closed, 'mark', 44, how, 'bar', v.lang))
      y = Math.max(y, closing.h + 16)
    } else {
      out.push(stamp(t, w - closing.w / 2 - 6, y + closing.h / 2 + 6, W.closed, 'mark', 44, how, 'bar', v.lang))
      y += closing.h + 16
    }
  }
  return { body: out.join(''), h: y }
}

// ---------- 任務清單、結果、圖例、標題欄 ----------

function tasksBlock(v: View, t: Theme, w: number, cols: number): Part {
  const W = words(v.lang)
  const st = sectionTitle(t, W.blocks[t].tasks, v.lang)
  const out: string[] = [st.body]
  if (!v.tasks.length) {
    out.push(txt(0, st.h + 14, W.tasks.empty, 'f-ink2', 13))
    return { body: out.join(''), h: st.h + 26 }
  }
  const gap = 28
  const cw = (w - gap * (cols - 1)) / cols
  const per = Math.ceil(v.tasks.length / cols)
  const colY = Array.from({ length: cols }, () => st.h)
  let focus: number | undefined
  const stops: number[] = []
  v.tasks.forEach((task, i) => {
    const c = Math.floor(i / per)
    const x = c * (cw + gap)
    const y0 = colY[c] ?? st.h
    if (focus === undefined && task.status === 'in_progress') focus = y0
    stops.push(y0)
    const num = t === 'official' ? W.listNumber(i) : t === 'pcb' ? `TP${i + 1}` : `${i + 1}`
    const nw = t === 'official' ? textW(num, 14) : t === 'pcb' ? monoW(num, 12) + 8 : t === 'pert' ? 6 : t === 'gitlog' ? monoW(num, 14) + 34 + 8 - 22 : 20
    const ls = wrapLines(task.subject, cw - 24 - nw, 14, 2, headEm(t, v.lang))
    const cls = task.status === 'in_progress' ? 'f-ink' : 'f-ink2'
    const weight = task.status === 'in_progress' ? 700 : 400
    if (t === 'gitlog') {
      out.push(txt(x, y0 + 15, task.status === 'completed' ? '[x]' : task.status === 'in_progress' ? '[>]' : '[ ]', cls, 14, weight))
      out.push(txt(x + 34, y0 + 15, num, cls, 14, weight))
    } else if (t === 'pert') {
      // 圓圈裡寫國字編號：完成實心、進行中粗框、待辦淡框
      out.push(taskDot(t, x + 9, y0 + 10, task.status, 9.5))
      out.push(txt(x + 9, y0 + 14.3, W.eventNumber(i), task.status === 'completed' ? 'f-bg' : task.status === 'in_progress' ? 'f-ink' : 'f-ink2', 12, 700, 'text-anchor="middle"'))
    } else {
      out.push(taskDot(t, x + 7, y0 + 10, task.status, 6.5))
      out.push(t === 'pcb' ? txt(x + 22, y0 + 15, num, 'f-ink2', 12, 400, mono(v.lang)) : txt(x + 22, y0 + 15, num, cls, 14, weight, head(t, v.lang)))
    }
    ls.forEach((l, k) => out.push(txt(x + 22 + nw, y0 + 15 + k * 20, l, cls, 14, weight, head(t, v.lang))))
    // 字元圖：每行 20px、項目之間空一行，對齊報表紙
    colY[c] = t === 'gitlog' ? y0 + ls.length * 20 + 20 : y0 + 10 + ls.length * 20 + 6
  })
  return { body: out.join(''), h: Math.max(...colY), focus, stops: [...new Set(stops)].sort((a, b) => a - b), items: stops }
}

function resultsBlock(f: Flow, v: View, t: Theme, w: number, maxItems: number): Part {
  const W = words(v.lang)
  const st = sectionTitle(t, W.blocks[t].results, v.lang)
  const out: string[] = [st.body, newestNote(t, w, v.lang)]
  const ended = v.agents.filter(a => a.status !== 'running').sort((a, b) => (b.endedAt ?? 0) - (a.endedAt ?? 0))
  const des = t === 'pcb' ? designators(v.agents) : undefined
  const cr = t === 'pert' ? criticalOf(v.agents, v.now) : undefined
  // 字元圖：每一行都落在 20px 的列上（標頭一行、摘要每行一列、之間空一列）
  const grid = t === 'gitlog'
  let y = st.h
  if (!ended.length) {
    wrapLines(W.results.empty, w, 13, 3, em(t)).forEach((l, k) => out.push(txt(0, y + 14 + k * 19, l, 'f-ink2', 13)))
    return { body: out.join(''), h: y + 50 }
  }
  for (const a of ended.slice(0, maxItems)) {
    const tone = a.status === 'completed' ? 'mark' : a.status === 'failed' ? 'fail' : 'stop'
    const markX = 0
    const ch = t === 'official' ? chip(markX, y, W.end.official[a.status === 'running' ? 'completed' : a.status], tone, t, W.stamp, v.lang) : undefined
    if (ch) out.push(ch.svg)
    else if (t === 'pert') void 0
    else if (t === 'gitlog') {
      const word = a.status === 'completed' ? 'ok' : a.status === 'failed' ? 'ERR' : '^C'
      out.push(a.status === 'failed' ? `<rect x="-2" y="${n(y)}" width="${n(monoW(word, 13) + 4)}" height="19" class="f-failbg"/>${txt(0, y + 14, word, 'f-failtx', 13, 700)}` : txt(0, y + 14, word, a.status === 'completed' ? 'f-ink' : 'f-ink2', 13, 700))
    }
    else if (a.status === 'completed') out.push(mergeMark(t, 8, y + 9.5, 1, '', v.lang))
    else out.push(endMark(t, 8, y + 9.5, a.status === 'failed' ? 'failed' : 'stopped', '', v.lang))
    const id = des?.get(a.id) ?? ''
    if (id) out.push(txt(24, y + 14, id, 'f-ink2', 12, 700, mono(v.lang)))
    const lx = ch ? ch.w + 10 : t === 'pert' ? 0 : t === 'gitlog' ? 34 : 24 + (id ? monoW(id, 12) + 7 : 0)
    const time = agentTime(a, v.now)
    const E = bodyEm(t, v.lang)
    const tw = textW(time, 12, E) + 10
    // 角色名太長（外掛的代理類型）也不壓到用時：說明放不下幾個字就拿掉、截短角色名
    const fit = roleAndDesc(roleName(a.type, v.lang), a.description, w - lx - tw, 13, E, E === SANS_EM ? SANS_BOLD_EM : 1)
    if (fit.role) out.push(`<text x="${lx}" y="${n(y + 14)}" class="f-ink" font-size="13"><tspan font-weight="700">${esc(fit.role)}</tspan>${fit.desc ? `<tspan class="f-ink2"> · </tspan>${esc(fit.desc)}` : ''}</text>`)
    const onPath = !!cr && (cr.crit.has(a.id) || cr.tentative.has(a.id))
    out.push(txt(w, y + 14, time, onPath ? 'f-mark' : 'f-ink2', 12, onPath ? 700 : 400, 'text-anchor="end"'))
    y += grid ? 20 : 22
    // 要徑圖沒有記號：失敗、停止寫在摘要前面
    const lead = t === 'pert' && a.status !== 'completed' ? (a.status === 'failed' ? W.results.pertFailed : W.results.pertStopped) : ''
    const why = a.summary || lead ? `${lead}${a.summary ?? ''}` : ''
    if (why) {
      const ls = wrapLines(why, w - lx, 12, a.status === 'completed' ? 3 : 2, bodyEm(t, v.lang))
      const cls = a.status === 'failed' ? 'f-fail' : a.status === 'stopped' ? 'f-stop' : 'f-ink2'
      const body = ls.map((l, k) => txt(lx, y + (grid ? 14 + k * 20 : 12 + k * 17), l, cls, 12)).join('')
      const age = ageOf(v.now, a.endedAt)
      out.push(age !== undefined ? `<g class="tbx" ${once('grow', 0.4, age, 0.6)}>${body}</g>` : body)
      y += grid ? ls.length * 20 : ls.length * 17 + 4
    }
    y += grid ? 20 : 12
  }
  if (ended.length > maxItems) {
    out.push(txt(0, y + (grid ? 14 : 10), W.results.more(ended.length - maxItems), 'f-ink2', 12))
    y += grid ? 20 : 22
  }
  void f
  return { body: out.join(''), h: y }
}

/** 藍晒圖右下角的製圖標題欄 */
function titleBlock(f: Flow, v: View, w: number): Part {
  const T = words(v.lang).titleBlock
  const failed = v.agents.filter(a => a.status === 'failed').length
  const end = f.endAt ?? v.now
  const dur = f.startAt ? elapsed(f.startAt, Math.max(end, f.startAt)) : '—'
  const W = Math.min(w, 340)
  const x0 = w - W
  const rowH = 30
  const cells: [string, string][] = [
    [T.tasks, `${f.total}`],
    [T.sent, `${v.agents.length}`],
    [T.time, dur],
    [T.failed, `${failed}`],
  ]
  const out: string[] = [
    `<rect x="${n(x0 + 0.75)}" y="0.75" width="${n(W - 1.5)}" height="${rowH * 3 - 1.5}" fill="none" class="s-ink" stroke-width="1.5"/>`,
    path(`M${n(x0)} ${rowH} H${n(w)} M${n(x0)} ${rowH * 2} H${n(w)} M${n(x0 + W / 2)} ${rowH} V${rowH * 3}`, 's-rule', 1),
    txt(x0 + 10, 20, T.project, 'f-ink2', 12),
    txt(x0 + 22 + textW(T.project, 12), 20, clip(v.place || T.local, W - 32 - textW(T.project, 12), 13), 'f-ink', 13, 700),
  ]
  cells.forEach(([k, val], i) => {
    const cx = x0 + (i % 2) * (W / 2)
    const cy = rowH * (1 + Math.floor(i / 2))
    out.push(txt(cx + 10, cy + 20, k, 'f-ink2', 12))
    out.push(txt(cx + W / 2 - 10, cy + 20, val, i === 3 && failed ? 'f-fail' : 'f-ink', 13, 700, 'text-anchor="end"'))
  })
  return { body: out.join(''), h: rowH * 3 }
}

function legend(v: View, t: Theme, w: number): Part {
  const W = words(v.lang)
  const LG = W.legend
  const L = (d: string, cls: string, wd: number, extra = '') => path(d, cls, wd, extra)
  const trunk = lineOf(t, 'l0', 'trunk')
  // 公文的印：方印佔 30 寬；橫式印依字寬
  const seal = (word: string, tone: Tone): [string, number] => {
    if (W.stamp !== 'bar') return [stamp(t, 12, 9, word, tone, 26, '', 'seal', v.lang), 30]
    const b = barBox(word, 26)
    return [stamp(t, b.w / 2 + 1, 9, word, tone, 26, '', 'bar', v.lang), b.w + 10]
  }
  const sealItem = (word: string, tone: Tone, label: string): [string, string, number] => {
    const [svg, sw] = seal(word, tone)
    return [svg, label, sw]
  }
  const items: [string, string, number?][] =
    t === 'official'
      ? [
          [L('M0 9 H18', trunk.cls, trunk.w), LG.official.trunk],
          [`${L('M0 15 L6 9 H10', 's-l1', 2.5)}${L('M12 9 H20', 's-l2', 2.5)}`, LG.official.branch],
          [taskDot(t, 9, 9, 'in_progress', 6.5), LG.official.doing],
          [taskDot(t, 9, 9, 'completed', 6.5), LG.official.done],
          [runTail(t, 9, 9, 'l1'), LG.official.running],
          sealItem(W.end.official.completed, 'mark', LG.official.seal),
          sealItem(W.end.official.failed, 'fail', LG.official.reject),
          sealItem(W.end.official.stopped, 'stop', LG.official.withdraw),
        ]
      : t === 'pert'
        ? [
            [L('M0 9 H18', 's-mark', 3.4), LG.pert.crit],
            [L('M0 9 H18', 's-ink', 1.6), LG.pert.normal],
            [L('M0 9 H18', 's-mark', 3.4, 'stroke-dasharray="6 4" stroke-linecap="butt"'), LG.pert.tentative],
            [`<circle cx="9" cy="9" r="8.5" class="f-bg s-ink" stroke-width="1.4"/>`, LG.pert.event],
            [endMark(t, 9, 9, 'failed'), LG.pert.failed],
            [endMark(t, 9, 9, 'stopped'), LG.pert.stopped],
            ['', LG.pert.float],
          ]
      : t === 'pcb'
        ? [
            [`${L('M0 9 H18', 's-l0', 7, 'stroke-linecap="butt"')}`, LG.pcb.trunk],
            [L('M0 14 H9 L14 9 H20', 's-l1', 3.4), LG.pcb.trace],
            [mergeMark(t, 9, 9, 1), LG.pcb.joint],
            [runTail(t, 9, 9, 'l1'), LG.pcb.led],
            [endMark(t, 9, 9, 'failed'), LG.pcb.open],
            [endMark(t, 9, 9, 'stopped'), LG.pcb.cold],
            [`${L('M0 9 H20', 's-grid', 3.4, 'stroke-dasharray="7 4" stroke-linecap="butt"')}`, LG.pcb.bottom],
          ]
      : t === 'blueprint'
        ? [
            [L('M0 9 H18', trunk.cls, trunk.w), LG.blueprint.trunk],
            [`${L('M0 9 H8', 's-l1', 3)}${L('M10 9 H18', 's-l2', 3)}`, LG.blueprint.colors],
            [`${L('M0 9 H12', 's-l1', 3.5)}<circle cx="13" cy="9" r="5" class="f-bg s-l1" stroke-width="2"/>${L('M5 9 H21 M13 1 V17', 's-l1', 1)}`, LG.blueprint.running],
            [`${L('M0 9 H14', 's-l1', 2, `stroke-opacity="${DONE_OPACITY}"`)}<circle cx="14" cy="9" r="4" class="f-ink s-bg" stroke-width="1.5"/>`, LG.blueprint.done],
            [`${L('M0 9 H10', 's-fail', 2)}${endMark(t, 14, 9, 'failed')}`, LG.blueprint.failed],
            [`${L('M0 9 H12', 's-stop', 2)}${endMark(t, 14, 9, 'stopped')}`, LG.blueprint.stopped],
            [dimLine(9, 1, 17, 's-mute'), LG.blueprint.dim],
            [taskDot(t, 9, 9, 'completed', 6), LG.blueprint.dot],
          ]
        : [
            [L('M0 9 H18', 's-l0', 3), LG.standard.trunk],
            [`${L('M0 9 H8', 's-l1', 3)}${L('M10 9 H18', 's-l2', 3)}`, LG.standard.colors],
            [`<circle cx="9" cy="9" r="6" class="f-ink s-bg" stroke-width="2"/>`, LG.standard.merge],
            [`<circle cx="9" cy="9" r="6.5" class="f-bg s-ink" stroke-width="2.5"/>`, LG.standard.running],
            [endMark(t, 9, 9, 'failed'), LG.standard.failed],
            [endMark(t, 9, 9, 'stopped'), LG.standard.stopped],
            [taskDot(t, 9, 9, 'completed', 6.5), LG.standard.dot],
          ]
  const out: string[] = []
  let x = 0
  let y = 0
  // 字元圖：圖例是一行註解（窄時換行），沒有記號列
  const comment: string[] = []
  if (t === 'gitlog') {
    // 只在項目之間換行，記號和說明不拆開
    for (const item of LG.gitlog) {
      const cur = comment[comment.length - 1]
      if (cur !== undefined && mixW(`${cur}${LG.gap}${item}`, 12) <= w) comment[comment.length - 1] = `${cur}${LG.gap}${item}`
      // 單項就比一行寬（翻譯較長）：截斷，不超出畫布
      else comment.push(clip(cur === undefined ? item : `# ${item}`, w, 12, MONO_EM))
    }
  }
  for (const l of comment) {
    out.push(`<text x="0" y="${y + 13}" class="f-ink2" font-size="12">${raw(l)}</text>`)
    y += 18
  }
  for (const [sym, label, symW] of comment.length ? [] : items) {
    const off = sym ? (symW ?? 30) : 0
    const iw = off + textW(label, 12) + 20
    if (x > 0 && x + iw - 20 > w) {
      x = 0
      y += t === 'official' ? 34 : 28
    }
    // 窄到一項都放不下時截斷說明，不超出畫布
    out.push(`<g transform="translate(${n(x)} ${y})">${sym}${txt(off, 13.5, clip(label, w - x - off, 12), 'f-ink2', 12)}</g>`)
    x += iw
  }
  if (!comment.length) y += 26
  const roles = roleLegend(v.agents, v.lang)
  if (roles.length) {
    const lines: string[] = [LG.roles]
    for (const r of roles) {
      const cur = lines[lines.length - 1] ?? ''
      if (textW(`${cur}${LG.gap}${r}`, 12, em(t)) > w) lines.push(r)
      else lines[lines.length - 1] = `${cur}${LG.gap}${r}`
    }
    for (const l of lines) {
      out.push(txt(0, y + 13, l, 'f-ink2', 12))
      y += 18
    }
  }
  return { body: out.join(''), h: y }
}

// ---------- 外框與底紋 ----------

function frame(t: Theme, W: number, H: number): string {
  if (t === 'official') {
    return `<rect x="8" y="8" width="${n(W - 16)}" height="${n(H - 16)}" fill="none" class="s-rule" stroke-width="2.5"/><rect x="13" y="13" width="${n(W - 26)}" height="${n(H - 26)}" fill="none" class="s-rule" stroke-width="1"/>`
  }
  if (t === 'blueprint') {
    // 格線只是底：細、淡，用一條路徑畫完，不用 pattern
    const minor: string[] = []
    const major: string[] = []
    for (let x = 20; x < W; x += 20) (x % 100 ? minor : major).push(`M${x} 0V${n(H)}`)
    for (let y = 20; y < H; y += 20) (y % 100 ? minor : major).push(`M0 ${y}H${n(W)}`)
    return `<path d="${minor.join('')}" class="s-grid" stroke-width="1" fill="none"/><path d="${major.join('')}" class="s-grid2" stroke-width="1" fill="none"/><rect x="10" y="10" width="${n(W - 20)}" height="${n(H - 20)}" fill="none" class="s-rule" stroke-width="1.2"/>`
  }
  if (t === 'gitlog') {
    // 連續報表紙：綠條每 3 列一條（60px）、左右兩排送紙孔、撕線
    const bars: string[] = []
    for (let y = 60; y < H; y += 120) bars.push(`M30 ${y}h${n(W - 60)}v${n(Math.min(60, H - y))}h${n(-(W - 60))}Z`)
    const holes: string[] = []
    for (let y = 14; y < H; y += 24) holes.push(`<circle cx="12" cy="${y}" r="4.5"/><circle cx="${n(W - 12)}" cy="${y}" r="4.5"/>`)
    return `<path d="${bars.join('')}" class="f-grid"/><g fill="none" class="s-grid2" stroke-width="1">${holes.join('')}</g><path d="M26 0V${n(H)}M${n(W - 26)} 0V${n(H)}" class="s-grid2" stroke-width="1" stroke-dasharray="2 4" fill="none"/>`
  }
  if (t === 'pcb') {
    // 四角安裝孔
    return [[15, 15], [W - 15, 15], [15, H - 15], [W - 15, H - 15]].map(([x, y]) => `<circle cx="${n(x!)}" cy="${n(y!)}" r="8" fill="none" class="s-ink2" stroke-width="1.4"/><circle cx="${n(x!)}" cy="${n(y!)}" r="5" class="f-grid2"/>`).join('')
  }
  return ''
}

// ---------- 組合與版面 ----------

export type Layout = 'wide' | 'mid' | 'narrow'
/** 各版面的最小設計寬度 */
const MIN_W: Record<Layout, number> = { wide: 1000, mid: 620, narrow: 0 }
/** 放大時設計寬度不低於這個值：窄版也要留住一行的字數 */
const CAP_W: Record<Layout, number> = { wide: 980, mid: 600, narrow: 380 }
/** 放大字的上限 */
const MAX_UP = 1.6

const themeOf = (v: View): Theme => v.theme ?? 'official'
/** 字元圖印在報表紙上：每一塊從 20px 的列開始，字才不會壓在綠條的邊上 */
const snapRow = (t: Theme, y: number) => (t === 'gitlog' ? Math.ceil(y / 20) * 20 : y)

function compose(v: View, f: Flow, W: number, layout: Layout, fold: number, fillH: number): { source: string; h: number } {
  const t = themeOf(v)
  const pad = t === 'standard' ? 20 : t === 'gitlog' ? 40 : 30
  const inner = W - pad * 2
  const parts: string[] = []
  const hl = headline(f, v)
  const narrow = layout === 'narrow'
  const b = band(hl, f, v, t, inner, narrow, layout === 'wide')
  parts.push(at(pad, pad, b.body))
  let y = pad + b.h + 16
  const ruleCls = 's-rule'
  const hrule = (yy: number) => `<path d="M${t === 'official' ? 13 : pad} ${n(yy)} H${n(t === 'official' ? W - 13 : W - pad)}" class="${ruleCls}" stroke-width="${t === 'official' ? 1.5 : 1}"/>`
  // 欄與欄之間的直線一路畫到圖例上方的橫線，整張讀成一份畫好格線的表
  const vrules: { x: number; y: number }[] = []
  const vrule = (x: number, y1: number, _y2: number) => {
    vrules.push({ x, y: y1 })
    return ''
  }
  parts.push(hrule(y))
  y = snapRow(t, y + 20)
  const g = f.graph
  const titled = (word: string, p: Part): Part => {
    const st = sectionTitle(t, word, v.lang)
    return { body: `${st.body}${at(0, st.h, p.body)}`, h: st.h + p.h }
  }
  if (narrow) {
    const gr = titled(words(v.lang).blocks[t].graph, branchBlock(g, f, v, t, inner, { inline: true, fold }))
    parts.push(at(pad, y, gr.body))
    y += gr.h + 8
    parts.push(hrule(y))
    y = snapRow(t, y + 20)
    const tb = tasksBlock(v, t, inner, 1)
    parts.push(at(pad, y, tb.body))
    y += tb.h
    if (t === 'blueprint') {
      y += 18
      const blk = titleBlock(f, v, inner)
      parts.push(at(pad, y, blk.body))
      y += blk.h
    }
  } else if (layout === 'mid') {
    const tb = tasksBlock(v, t, inner, inner >= 700 && v.tasks.length > 3 ? 2 : 1)
    parts.push(at(pad, y, tb.body))
    y += tb.h + 6
    parts.push(hrule(y))
    y = snapRow(t, y + 20)
    const gap = 40
    const gw = Math.round((inner - gap) * 0.6)
    const rw = inner - gw - gap
    const gr = titled(words(v.lang).blocks[t].graph, branchBlock(g, f, v, t, gw, { inline: false, fold }))
    const rs = resultsBlock(f, v, t, rw, 6)
    let rh = rs.h
    const blk = t === 'blueprint' ? titleBlock(f, v, rw) : undefined
    const colH = Math.max(gr.h, rh + (blk ? blk.h + 24 : 0))
    parts.push(at(pad, y, gr.body))
    parts.push(vrule(pad + gw + gap / 2, y - 20, y + colH))
    parts.push(at(pad + gw + gap, y, rs.body))
    if (blk) {
      parts.push(at(pad + gw + gap, y + colH - blk.h, blk.body))
      rh += blk.h
    }
    y += colH
  } else {
    const gap = 36
    const tw = Math.round(inner * 0.2)
    const rw = Math.round(inner * 0.28)
    const gw = inner - tw - rw - gap * 2
    const tb = tasksBlock(v, t, tw, 1)
    const gr = titled(words(v.lang).blocks[t].graph, branchBlock(g, f, v, t, gw, { inline: false, fold }))
    const rs = resultsBlock(f, v, t, rw, 8)
    const blk = t === 'blueprint' ? titleBlock(f, v, rw) : undefined
    const colH = Math.max(tb.h, gr.h, rs.h + (blk ? blk.h + 24 : 0))
    parts.push(at(pad, y, tb.body))
    parts.push(vrule(pad + tw + gap / 2, y - 20, y + colH))
    parts.push(at(pad + tw + gap, y, gr.body))
    parts.push(vrule(pad + tw + gap + gw + gap / 2, y - 20, y + colH))
    parts.push(at(pad + tw + gap * 2 + gw, y, rs.body))
    if (blk) parts.push(at(pad + tw + gap * 2 + gw, y + colH - blk.h, blk.body))
    y += colH
  }
  y += 14
  const lg = legend(v, t, inner)
  // 圖例常駐最底：面板有多的高度時貼底
  const ly = Math.max(y, fillH - pad - lg.h - 16)
  parts.push(hrule(ly))
  for (const r of vrules) parts.push(`<path d="M${n(r.x)} ${n(r.y)} V${n(ly)}" class="${ruleCls}" stroke-width="${t === 'official' ? 1.5 : 1}"/>`)
  parts.push(at(pad, ly + 16, lg.body))
  const H = Math.max(ly + 16 + lg.h + pad, fillH)
  return { source: shell(v, f, W, H, parts), h: H }
}

/** 整張畫布的外殼：色票、底、外框；藍晒圖全部完成時整張反相一次 */
function shell(v: View, f: Flow, W: number, H: number, parts: string[]): string {
  const t = themeOf(v)
  const doneAge = f.allDone ? ageOf(v.now, f.endAt) : undefined
  const flip = t === 'blueprint' && doneAge !== undefined ? ` style="animation: negative 1.6s linear ${n(-doneAge)}s both"` : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(W)} ${n(H)}" width="${n(W)}" height="${n(H)}" font-family="${t === 'gitlog' ? fontsOf(v.lang).mono : fontsOf(v.lang).body}" lang="${words(v.lang).htmlLang}"${flip}>
${style(t)}
<rect width="${n(W)}" height="${n(H)}" class="f-bg"/>
${frame(t, W, H)}
${parts.join('\n')}
</svg>`
}

// ---------- 放不下時：各區塊只顯示最新的一段 ----------

export type CropKey = 'tasks' | 'graph' | 'results'
/**
 * 一個區塊畫出的範圍（設計 px）：top 是區塊標題的頂端，y、h 是內容可用的範圍，content 是內容總高，
 * off 是從內容的哪裡開始畫、view 是實際畫出的高度；rows 是每一列的頂端（off 一定落在其中一個）；hidden 是沒顯示的列數（前面、後面）。
 */
export type Crop = { key: CropKey; x: number; top: number; y: number; w: number; h: number; content: number; off: number; view: number; rows: number[]; hidden: [number, number] }

/** 任務清單一列單行任務的高度（兩行的任務是 56） */
export const TASK_ROW = 36
/** Svg 的 source 上限是 131072 字；超過這個值就從最舊的任務段開始收合 */
const SOURCE_MAX = 120_000
/**
 * 面板越矮讓步越多：先照常（圖例在、分支圖與回報至少 90 高），再拿掉圖例，最後讓它們縮到 40 高。
 * 藍晒圖的標題欄在任何一步放不下時都先拿掉。三步都放不下，才整張往下長（仍不收合）。
 */
type Squeeze = { legend: boolean; minWin: number }
const SQUEEZE: Squeeze[] = [
  { legend: true, minWin: 90 },
  { legend: false, minWin: 90 },
  { legend: false, minWin: 40 },
]

/** 路徑最上面那一點的 y（分支圖的路徑只用 M L H V Z，小寫是相對座標） */
function pathTop(d: string): number {
  let y = 0
  let top = Infinity
  for (const [, cmd, args] of d.matchAll(/([MLHVZ])([^MLHVZ]*)/gi)) {
    const v = (args ?? '').trim().split(/[\s,]+/).filter(Boolean).map(Number)
    const rel = cmd !== cmd!.toUpperCase()
    const c = cmd!.toUpperCase()
    if (c === 'M' || c === 'L') for (let i = 1; i < v.length; i += 2) top = Math.min(top, (y = rel ? y + v[i]! : v[i]!))
    else if (c === 'V') for (const k of v) top = Math.min(top, (y = rel ? y + k : k))
    else if (c === 'H') top = Math.min(top, y)
  }
  return top
}

/**
 * 拿掉整個在 limit 以下（窗外）的葉元素：字、圓、方塊、路徑、線、多邊形。巢狀 transform 裡的元素座標是區域座標、
 * 通常很小，只會被留下，不會被誤刪；刪到只剩空殼的 <g> 一併拿掉。
 */
function trimBelow(body: string, limit: number): string {
  const num = (m: string | undefined) => (m === undefined ? -Infinity : Number(m))
  const attr = (tag: string, k: string) => tag.match(new RegExp(`\\s${k}="([^"]*)"`))?.[1]
  let out = body.replace(/<(text|circle|rect|path|line|polygon)\b[^>]*?(?:\/>|>[^<]*<\/text>)/g, el => {
    const tag = el.slice(0, el.indexOf('>') + 1)
    const kind = el.slice(1, el.search(/[\s/>]/))
    const top =
      kind === 'text' ? num(attr(tag, 'y')) - GL.row
      : kind === 'circle' ? num(attr(tag, 'cy')) - num(attr(tag, 'r'))
      : kind === 'rect' ? num(attr(tag, 'y'))
      : kind === 'path' ? pathTop(attr(tag, 'd') ?? '')
      : kind === 'line' ? Math.min(num(attr(tag, 'y1')), num(attr(tag, 'y2')))
      : Math.min(...(attr(tag, 'points') ?? '').trim().split(/[\s,]+/).map(Number).filter((_, i) => i % 2 === 1))
    return Number.isFinite(top) && top > limit ? '' : el
  })
  // 平移過的群組（公文的印、藍晒圖的尺寸字）：以平移的 y 判斷，整組在窗外就整組拿掉
  const opens = [...out.matchAll(/<g transform="translate\([-\d.]+ ([-\d.]+)\)[^"]*"[^>]*>/g)]
  for (const m of opens.reverse()) {
    if (Number(m[1]) - GL.row * 2 <= limit) continue
    let depth = 0
    let i = m.index!
    const tags = /<g\b[^>]*>|<\/g>/g
    tags.lastIndex = i
    for (let t = tags.exec(out); t; t = tags.exec(out)) {
      depth += t[0] === '</g>' ? -1 : 1
      if (depth === 0) {
        out = out.slice(0, i) + out.slice(t.index + 4)
        break
      }
    }
  }
  for (let prev = ''; prev !== out; ) [prev, out] = [out, out.replace(/<g\b[^>]*><\/g>/g, '')]
  return out
}

/** 只畫 body 從 off 起、高 h 的一段：巢狀 <svg> 會裁掉範圍外的部分（不用 clipPath、不用 url()） */
function windowed(body: string, x: number, y: number, w: number, h: number, off: number): string {
  // 左右多留一點：壓在線上的印與記號不會被切掉
  const m = 10
  return `<svg x="${n(x - m)}" y="${n(y)}" width="${n(w + m * 2)}" height="${n(h)}" viewBox="${n(-m)} ${n(off)} ${n(w + m * 2)} ${n(h)}">${body}</svg>`
}

/** 最高的一列（兩行的任務比單行高）：任務區塊至少要放得下它 */
function tallestRow(p: Part, bodyY: number): number {
  const m = [...(p.stops ?? []), p.h].map(s => s - bodyY).filter(s => s >= 0)
  let r = 0
  for (let i = 1; i < m.length; i++) r = Math.max(r, m[i]! - m[i - 1]!)
  return r || Math.max(0, p.h - bodyY)
}

/** 列的頂端（相對於內容頂端），加上內容的底 */
function rowMarks(part: Part, bodyY: number, content: number): number[] {
  const tops = [...new Set([0, ...(part.stops ?? []).map(s => s - bodyY).filter(s => s > 0 && s < content)])].sort((a, b) => a - b)
  return [...tops, content]
}

/**
 * 任務清單放不下時：以進行中的那一項為中心，從某一列的頂端開始，往下放得下幾列就畫幾列（不切半列）。
 * 回傳從哪裡畫、畫多高，以及前面、後面各有幾列沒顯示。
 */
function taskWindow(part: Part, bodyY: number, avail: number) {
  const content = Math.max(0, part.h - bodyY)
  if (content <= avail) return { content, off: 0, viewH: content, rows: rowMarks(part, bodyY, content).slice(0, -1), hidden: [0, 0] as [number, number] }
  const marks = rowMarks(part, bodyY, content)
  const tops = marks.slice(0, -1)
  // 從第 i 列開始，放得下的整列有多高；連一列都放不下時只好切掉
  const fitFrom = (i: number) => {
    let h = 0
    for (let j = i + 1; j < marks.length && marks[j]! - marks[i]! <= avail; j++) h = marks[j]! - marks[i]!
    return h || avail
  }
  const lastFit = tops.findIndex(s => content - s <= avail)
  const stops = tops.slice(0, (lastFit < 0 ? tops.length - 1 : lastFit) + 1)
  const near = (target: number) => stops.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a), stops[0]!)
  let off = 0
  if (part.focus !== undefined) {
    const focus = part.focus - bodyY
    const end = marks.find(s => s > focus) ?? content
    off = near(focus - (avail - (end - focus)) / 2)
    // 保證進行中的那一項整列都在畫面裡
    if (off > focus) off = [...stops].reverse().find(s => s <= focus) ?? 0
    while (end > off + fitFrom(tops.indexOf(off)) && stops.indexOf(off) < stops.length - 1) off = stops[stops.indexOf(off) + 1]!
  }
  const viewH = Math.min(avail, fitFrom(tops.indexOf(off)))
  // 數的是任務項數，不是列數：兩欄時一列有兩項
  const items = (part.items ?? part.stops ?? []).map(s => s - bodyY)
  const hidden: [number, number] = [items.filter(s => s < off).length, items.filter(s => s >= off + viewH).length]
  return { content, off, viewH, rows: tops, hidden }
}

/**
 * 面板放不下整張時的版面：畫布高度固定等於面板，標題列與圖例不動，
 * 任務、分支圖、回報三塊各自只畫最新的一段，較舊的不顯示。放不下最小範圍時回 undefined。
 */
function composeFramed(v: View, f: Flow, SW: number, layout: Layout, H: number, fold: number, sq: Squeeze): { source: string; crops: Crop[] } | undefined {
  const t = themeOf(v)
  const W = words(v.lang)
  const pad = t === 'standard' ? 20 : t === 'gitlog' ? 40 : 30
  const inner = SW - pad * 2
  const parts: string[] = []
  const crops: Crop[] = []
  const hl = headline(f, v)
  const narrow = layout === 'narrow'
  const b = band(hl, f, v, t, inner, narrow, layout === 'wide')
  parts.push(at(pad, pad, b.body))
  let y = pad + b.h + 16
  const ruleW = t === 'official' ? 1.5 : 1
  const hrule = (yy: number) => `<path d="M${t === 'official' ? 13 : pad} ${n(yy)} H${n(t === 'official' ? SW - 13 : SW - pad)}" class="s-rule" stroke-width="${ruleW}"/>`
  parts.push(hrule(y))
  y = snapRow(t, y + 20)
  // 面板矮的時候拿掉圖例（它只是對照表），把高度讓給三個區塊
  const lg = sq.legend ? legend(v, t, inner) : undefined
  const ly = lg ? H - pad - lg.h - 16 : H - pad + 2
  const bottom = ly - 14
  const minWin = sq.minWin
  if (bottom - y < minWin + 40) return undefined

  /** 一個區塊：標題固定，內容只畫放得下的那一段；bodyY 是內容在 part 裡開始的位置（標題以下） */
  const section = (key: CropKey, head: { body: string; h: number }, part: Part, bodyY: number, x: number, y0: number, w: number, h: number) => {
    const avail = h - head.h
    let content: number, off: number, viewH: number, hidden: [number, number], rows: number[]
    if (key === 'tasks') ({ content, off, viewH, rows, hidden } = taskWindow(part, bodyY, avail))
    else if (key === 'graph') {
      // 分支圖最新的在最上面：從頂端的「現在」往下畫到放得下的最後一整列，不切半列；下面較舊的不畫
      content = Math.max(0, part.h - bodyY)
      const marks = rowMarks(part, bodyY, content)
      rows = marks.slice(0, -1)
      off = 0
      viewH = content <= avail ? content : Math.max(0, ...marks.filter(m => m <= avail)) || avail
      hidden = [0, rows.filter(s => s >= viewH).length]
    } else {
      // 回報已經在 resultsColumn 裡減到放得下
      content = Math.max(0, part.h - bodyY)
      off = 0
      viewH = avail
      rows = [0]
      hidden = [0, 0]
    }
    crops.push({ key, x, top: y0, y: y0 + head.h, w, h: avail, content, off, view: viewH, rows, hidden })
    parts.push(at(x, y0, head.body))
    // 標題右邊註明沒顯示的部分
    const note =
      key === 'graph' && viewH < content
        ? W.graph.olderHidden
        : key === 'tasks' && (hidden[0] || hidden[1])
          ? W.graph.tasksHidden(hidden[0], hidden[1])
          : ''
    if (note) parts.push(`<g class="crop-note">${txt(x + w, y0 + 15, note, 'f-ink2', 12, 400, 'text-anchor="end"')}</g>`)
    // 分支圖只露出最上面那一段：整個落在窗外的元素不畫，長 session 的 SVG 才不會超過字數上限
    const body = key === 'graph' && viewH < content ? trimBelow(part.body, bodyY + viewH + GL.row) : part.body
    parts.push(windowed(bodyY ? `<g transform="translate(0 ${n(-bodyY)})">${body}</g>` : body, x, y0 + head.h, w, viewH, off))
  }
  const g = f.graph
  const gHead = sectionTitle(t, W.blocks[t].graph, v.lang)
  const tHead = sectionTitle(t, W.blocks[t].tasks, v.lang)
  const rHead = (rw: number) => {
    const st = sectionTitle(t, W.blocks[t].results, v.lang)
    return { body: st.body + newestNote(t, rw, v.lang), h: st.h }
  }
  const vrules: number[] = []
  /** 回報欄＋藍晒圖的標題欄：標題欄放不下時先拿掉；回報只列放得下的筆數，其餘寫「另有 n 筆較早的回報」 */
  const resultsColumn = (x: number, y0: number, rw: number, colH: number) => {
    const blk = t === 'blueprint' ? titleBlock(f, v, rw) : undefined
    const head = rHead(rw)
    const keep = blk && colH - (blk.h + 24) >= minWin + head.h
    const h = keep ? colH - (blk.h + 24) : colH
    let k = 30
    let rs = resultsBlock(f, v, t, rw, k)
    while (k > 1 && rs.h - head.h > h - head.h) rs = resultsBlock(f, v, t, rw, --k)
    section('results', head, rs, head.h, x, y0, rw, h)
    if (keep) parts.push(at(x, y0 + colH - blk.h, blk.body))
  }
  if (narrow) {
    // 窄版：分支圖分到大部分高度；任務清單最多約 5 列單行任務高、也不超過這段的 38%，但至少放得下最高的一列。
    // 整份清單不超過一半高時就整份給，不為了差一兩列而省略
    const tb = tasksBlock(v, t, inner, 1)
    const tMin = tHead.h + tallestRow(tb, tHead.h)
    let blk = t === 'blueprint' ? titleBlock(f, v, inner) : undefined
    const plan = () => {
      const room = bottom - y - 28 - (blk ? blk.h + 18 : 0)
      const th = tb.h + 6 <= room * 0.5 ? tb.h + 6 : Math.min(tb.h + 6, Math.max(tMin, Math.min(tHead.h + 5 * TASK_ROW, Math.round(room * 0.38))))
      return { th, gh: room - th }
    }
    let { th, gh } = plan()
    if (gh < minWin + gHead.h && blk) {
      blk = undefined
      ;({ th, gh } = plan())
    }
    // 字元圖：分支圖讓出零頭，任務清單才從 20px 的列開始
    if (t === 'gitlog') gh -= (y + gh + 28) % 20
    if (gh < minWin + gHead.h) return undefined
    section('graph', gHead, branchBlock(g, f, v, t, inner, { inline: true, fold }), 0, pad, y, inner, gh)
    parts.push(hrule(y + gh + 8))
    section('tasks', tHead, tb, tHead.h, pad, y + gh + 28, inner, th)
    if (blk) parts.push(at(pad, y + gh + 28 + th + 18, blk.body))
  } else if (layout === 'mid') {
    const tb = tasksBlock(v, t, inner, inner >= 700 && v.tasks.length > 3 ? 2 : 1)
    const tMin = tHead.h + tallestRow(tb, tHead.h)
    // 任務清單約佔三成高；整份不超過一半高時就整份給
    const th = tb.h + 6 <= (bottom - y) * 0.5 ? tb.h + 6 : Math.min(tb.h + 6, Math.max(tMin, Math.round((bottom - y) * 0.3), minWin >= 90 ? tHead.h + 2 * TASK_ROW : 0))
    let colH = bottom - y - th - 20
    if (colH < minWin + gHead.h) return undefined
    section('tasks', tHead, tb, tHead.h, pad, y, inner, th)
    y += th
    parts.push(hrule(y))
    const gy = snapRow(t, y + 20)
    colH -= gy - (y + 20)
    y = gy
    const gap = 40
    const gw = Math.round((inner - gap) * 0.6)
    const rw = inner - gw - gap
    section('graph', gHead, branchBlock(g, f, v, t, gw, { inline: false, fold }), 0, pad, y, gw, colH)
    vrules.push(pad + gw + gap / 2)
    resultsColumn(pad + gw + gap, y, rw, colH)
  } else {
    const gap = 36
    const tw = Math.round(inner * 0.2)
    const rw = Math.round(inner * 0.28)
    const gw = inner - tw - rw - gap * 2
    const colH = bottom - y
    const tb = tasksBlock(v, t, tw, 1)
    if (colH < Math.max(minWin + gHead.h, tHead.h + tallestRow(tb, tHead.h))) return undefined
    section('tasks', tHead, tb, tHead.h, pad, y, tw, colH)
    vrules.push(pad + tw + gap / 2)
    section('graph', gHead, branchBlock(g, f, v, t, gw, { inline: false, fold }), 0, pad + tw + gap, y, gw, colH)
    vrules.push(pad + tw + gap + gw + gap / 2)
    resultsColumn(pad + tw + gap * 2 + gw, y, rw, colH)
  }
  if (lg) parts.push(hrule(ly))
  for (const x of vrules) parts.push(`<path d="M${n(x)} ${n(y - 20)} V${n(lg ? ly : bottom)}" class="s-rule" stroke-width="${ruleW}"/>`)
  if (lg) parts.push(at(pad, ly + 16, lg.body))
  return { source: shell(v, f, SW, H, parts), crops }
}

/**
 * 一張往下長的畫布（放得下、或面板矮到連最小範圍都放不下時用）：fillH 有多的高度時貼底填滿。
 * room 是可用的設計高度，超過時從最舊的「已完成且分支都已結束」的任務開始收成一列；預設不收合。
 */
export function dashboardSvg(v: View, W: number, layout: Layout, room = Infinity, fillH = 0, flow?: Flow): { source: string; w: number; h: number } {
  const f = flow ?? buildFlow(v)
  let fold = 0
  let out = compose(v, f, W, layout, 0, 0)
  while (out.h > room && fold < f.graph.foldable.length) out = compose(v, f, W, layout, ++fold, 0)
  if (fillH > out.h) out = compose(v, f, W, layout, fold, fillH)
  return { source: out.source, w: W, h: out.h }
}

/**
 * 依面板的寬高（CSS px）挑版面：寬（三欄）→ 中（分支圖＋結果）→ 窄（單欄），都是直式。
 * 放得下而且還有空間時，先把字放大（最多 MAX_UP 倍），剩下的高度才拉長：展示時觀看者坐得遠。
 * 放不下時字級不變、不捲動：畫布固定等於面板高，任務、分支圖、回報各自只顯示最新的一段。
 * 回傳的 crops 是各區塊畫出的範圍（設計 px）；整張放得下時是空的。
 */
export function fitDashboard(v: View, slotW: number, slotH: number, z: number): { source: string; width: number; height: number; layout: Layout; scale: number; crops: Crop[] } {
  const f = buildFlow(v)
  const pick = (W: number): Layout => (W >= MIN_W.wide ? 'wide' : W >= MIN_W.mid ? 'mid' : 'narrow')
  const layout = pick(slotW / z)
  const natural = dashboardSvg(v, slotW / z, layout, Infinity, 0, f)
  if (natural.h * z <= slotH) {
    // 空間有多：先放大字，再量一次（放大後設計寬度變窄、文字可能多換行）
    let s = Math.max(z, Math.min(z * MAX_UP, slotH / natural.h, slotW / CAP_W[layout]))
    for (let i = 0; i < 4 && s > z; i++) {
      const fit = slotH / dashboardSvg(v, slotW / s, layout, Infinity, 0, f).h
      if (fit >= s) break
      s = Math.max(z, fit)
    }
    const d = dashboardSvg(v, slotW / s, layout, Infinity, slotH / s, f)
    return { source: d.source, width: slotW, height: Math.round(d.h * s), layout, scale: s, crops: [] }
  }
  // 放不下：各區塊只顯示最新的一段；面板越矮讓步越多。只有畫布字數超過上限時，才從最舊的任務段開始收合
  for (const sq of SQUEEZE) {
    let fold = 0
    let framed = composeFramed(v, f, slotW / z, layout, slotH / z, fold, sq)
    while (framed && framed.source.length > SOURCE_MAX && fold < f.graph.foldable.length) framed = composeFramed(v, f, slotW / z, layout, slotH / z, ++fold, sq)
    if (framed) return { source: framed.source, width: slotW, height: slotH, layout, scale: z, crops: framed.crops }
  }
  // 面板矮到連最小範圍都放不下：整張往下長（不收合）
  const d = dashboardSvg(v, slotW / z, layout, Infinity, 0, f)
  return { source: d.source, width: slotW, height: Math.round(d.h * z), layout, scale: z, crops: [] }
}

// ---------- 替代文字 ----------

export function altText(v: View): string {
  const A = words(v.lang).alt
  const W = words(v.lang)
  const g = buildGraph(v)
  const f = buildFlow(v, g)
  const hl = headline(f, v)
  const who = (b: Branch) => A.who(roleName(b.agent.type, v.lang), b.agent.description)
  const branches = g.branches
    .map(b => {
      const parent = b.agent.parentId ? g.byId.get(b.agent.parentId) : undefined
      const src = parent ? A.fromParent(who(parent)) : A.fromTrunk
      const end =
        b.agent.status === 'completed'
          ? A.merged(b.into === 0 ? A.trunk : parent && b.into === parent.lane ? who(parent) : A.upper)
          : b.agent.status === 'running'
            ? W.status.running
            : A.notMerged(W.status[b.agent.status])
      return A.branch(who(b), src, end)
    })
    .join(A.branchSep)
  const tasks = W.list(v.tasks.map((task: Task, i) => A.task(taskTitle(i + 1, task.subject, v.lang), W.taskStatus[task.status])))
  return A.whole({ main: v.main ? mainLabel(v.main, v.lang) : '', live: hl.live, title: hl.title, meta: hl.meta, tasks, branches, alert: hl.alert?.text ?? '' })
}
