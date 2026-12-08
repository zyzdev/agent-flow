// 面板的語言：字典、語言清單、語言名稱的解析與指令參數表。
import type { Lang } from '../../types'

import de from './de'
import en from './en'
import es from './es'
import fr from './fr'
import ja from './ja'
import ko from './ko'
import ptBR from './pt-BR'
import zhTW from './zh-TW'
import type { Words } from './zh-TW'

export type { Words }

/** 支援的語言，依這個順序列出 */
export const LANGS: readonly Lang[] = ['zh-TW', 'en', 'es', 'fr', 'de', 'pt-BR', 'ja', 'ko']

const DICTS: Record<Lang, Words> = { 'zh-TW': zhTW, en, es, fr, de, 'pt-BR': ptBR, ja, ko }

/** 某個語言的字典；未知或缺省回繁體中文 */
export function words(lang?: Lang): Words {
  return (lang && DICTS[lang]) || zhTW
}

/** 每個語言用自己的話怎麼稱呼自己 */
export const LANG_NAME: Record<Lang, string> = {
  'zh-TW': '繁體中文',
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  'pt-BR': 'Português (Brasil)',
  ja: '日本語',
  ko: '한국어',
}

/** 語言的其他叫法（小寫）：英文名、不帶重音或地區的自稱 */
const ALIASES: Record<Lang, string[]> = {
  'zh-TW': ['繁體中文', 'traditional chinese'],
  en: ['english'],
  es: ['spanish', 'español', 'espanol', 'castellano'],
  fr: ['french', 'français', 'francais'],
  de: ['german', 'deutsch'],
  'pt-BR': ['portuguese', 'português', 'portugues', 'português (brasil)', 'brazilian portuguese', 'pt'],
  ja: ['japanese', '日本語', 'にほんご'],
  ko: ['korean', '한국어', '한국말'],
}

const norm = (s: string) => s.trim().toLowerCase()
const CODE = new Map(LANGS.map(l => [l.toLowerCase(), l]))

/** /agent-flow-lang 的參數：語言代碼（不分大小寫）、該語言的名稱，或 auto；認不得回 undefined */
export function parseLang(arg: string): Lang | 'auto' | undefined {
  const a = norm(arg)
  if (a === 'auto') return 'auto'
  const code = CODE.get(a)
  if (code) return code
  return LANGS.find(l => norm(LANG_NAME[l]) === a || ALIASES[l].includes(a))
}

/** 任何寫法的中文（含簡體）：8 種裡最接近的是繁體中文 */
const CHINESE = /^zh\b|chinese|mandarin|cantonese|中文|漢語|汉语|華語|华语|國語|国语|普通话|普通話|粵語|粤语|繁體|繁体|简体|簡體/

/** Claude Code 的 language 設定（自由文字）對應到 8 種語言之一；對應不到回 undefined */
export function langOfSetting(value: unknown): Lang | undefined {
  if (typeof value !== 'string') return undefined
  const a = norm(value)
  if (!a) return undefined
  if (CHINESE.test(a)) return 'zh-TW'
  const exact = parseLang(a)
  if (exact && exact !== 'auto') return exact
  // 地區寫法：ja-jp、pt_br、en-us…
  const base = parseLang(a.split(/[-_\s(]/)[0] ?? '')
  return base === 'auto' ? undefined : base
}

/** 系統語言（BCP 47，例如 zh-Hant-TW、ja-JP、pt-PT）對應到 8 種之一：任何中文都是繁體中文，pt 是 pt-BR；其他語言回 undefined */
export function langOfLocale(locale: unknown): Lang | undefined {
  if (typeof locale !== 'string') return undefined
  const base = locale.trim().toLowerCase().split(/[-_]/)[0] ?? ''
  const map: Record<string, Lang> = { zh: 'zh-TW', en: 'en', es: 'es', fr: 'fr', de: 'de', pt: 'pt-BR', ja: 'ja', ko: 'ko' }
  return map[base]
}

/**
 * 指令參數表：8 種語言的詞加上固定的英文別名，全部小寫。
 * 同一個詞指到不同目標時丟錯（翻譯時就要換詞）。
 */
export function argTable<K extends string>(pick: (w: Words) => Record<K, string[]>, english: Record<K, string[]>): Map<string, K> {
  const out = new Map<string, K>()
  const add = (word: string, k: K, from: string) => {
    const key = norm(word)
    if (!key) return
    const had = out.get(key)
    if (had !== undefined && had !== k) throw new Error(`agent-flow: argument "${key}" (${from}) maps to both ${had} and ${k}`)
    out.set(key, k)
  }
  for (const [k, list] of Object.entries(english) as [K, string[]][]) for (const word of list) add(word, k, 'en alias')
  for (const lang of LANGS) {
    const table = pick(words(lang))
    for (const [k, list] of Object.entries(table) as [K, string[]][]) for (const word of list) add(word, k, lang)
  }
  return out
}
