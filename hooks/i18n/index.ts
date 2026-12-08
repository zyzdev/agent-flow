// 面板的語言：字典、語言清單與取字典的函式。
import type { Lang } from '../../types'

import zhTW from './zh-TW'
import type { Words } from './zh-TW'

export type { Words }

/** 支援的語言，依這個順序列出 */
export const LANGS: readonly Lang[] = ['zh-TW', 'en', 'es', 'fr', 'de', 'pt-BR', 'ja', 'ko']

const DICTS: Partial<Record<Lang, Words>> = { 'zh-TW': zhTW }

/** 某個語言的字典；未知或缺省回繁體中文 */
export function words(lang?: Lang): Words {
  return (lang && DICTS[lang]) || zhTW
}
