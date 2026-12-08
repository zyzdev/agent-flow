// 繁體中文：面板上所有固定文字的來源。其他語言的字典以這個物件的型別（Words）為準。
// 帶數字或名稱的句子寫成函式，各語言自己決定語序。
import type { AgentStatus, TaskStatus, Theme, Zoom } from '../../types'

type Ends = Record<Exclude<AgentStatus, 'running'>, string>
type Cmd = { description: string; argumentHint?: string }
type CmdKey = 'agentFlow' | 'zoom' | 'reset' | 'theme' | 'lang'
type From = 'command' | 'setting' | 'system' | 'default'

const NUMERALS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十']

const zhTW = {
  /** SVG 根元素的 lang */
  htmlLang: 'zh-Hant-TW',
  /** 公文外觀的印：seal＝兩字直排方印，bar＝橫式橡皮章 */
  stamp: 'seal' as 'seal' | 'bar',

  themes: { official: '公文會簽', blueprint: '藍晒圖', standard: '標準 Git 分支圖', gitlog: '字元圖', pert: '要徑圖', pcb: '電路板' } as Record<Theme, string>,
  zooms: { S: '小', M: '中', L: '大', XL: '特大' } as Record<Zoom, string>,

  status: { running: '執行中', completed: '已回報', failed: '失敗', stopped: '已停止' } as Record<AgentStatus, string>,
  taskStatus: { pending: '待辦', in_progress: '進行中', completed: '完成' } as Record<TaskStatus, string>,
  /** 每套外觀結束時的用語（終端機文字版、公文的印） */
  end: {
    official: { completed: '回報', failed: '退件', stopped: '撤回' },
    blueprint: { completed: '回報', failed: '失敗', stopped: '已停止' },
    standard: { completed: '回報', failed: '失敗', stopped: '已停止' },
    gitlog: { completed: '回報', failed: '失敗', stopped: '已停止' },
    pert: { completed: '交回', failed: '中斷', stopped: '停止' },
    pcb: { completed: '回報', failed: '失敗', stopped: '已停止' },
  } as Record<Theme, Ends>,
  /** 公文全部完成時蓋的印 */
  closed: '結案',

  /** 三個區塊的標題 */
  blocks: {
    official: { tasks: '辦理事項', graph: '會簽流程', results: '會簽意見' },
    blueprint: { tasks: '任務', graph: '分支圖', results: '結果' },
    standard: { tasks: '任務', graph: '分支', results: '結果' },
    gitlog: { tasks: '# 任務', graph: '# 分支', results: '# 回報' },
    pert: { tasks: '任務', graph: '網路圖', results: '回報' },
    pcb: { tasks: '任務', graph: '線路', results: '回報' },
  } as Record<Theme, { tasks: string; graph: string; results: string }>,

  /** 工具名翻成白話（動詞片語） */
  tools: {
    Read: '讀檔',
    Edit: '編輯檔案',
    MultiEdit: '編輯檔案',
    Write: '編輯檔案',
    NotebookEdit: '編輯檔案',
    Bash: '執行指令',
    Agent: '派出代理',
    Task: '派出代理',
    Grep: '搜尋',
    Glob: '搜尋',
    WebFetch: '查網頁',
    WebSearch: '查網頁',
    TaskCreate: '更新任務',
    TaskUpdate: '更新任務',
    TodoWrite: '更新任務',
    mcp__ccd_turn__update_plan: '更新任務',
  } as Record<string, string>,
  toolOther: '使用工具',
  /** 主 session 正在做什麼；tool 空字串＝思考 */
  mainLabel: (tool: string) => `正在${tool || '思考'}`,

  /** 角色友善名與圖例的說明 */
  roles: {
    Explore: { name: '探索', note: '查找資料' },
    'general-purpose': { name: '通用', note: '什麼都能做' },
    Plan: { name: '規劃', note: '擬定計畫' },
  } as Record<string, { name: string; note: string }>,
  roleEntry: (name: string, type: string, note: string) => `${name}＝${type}（${note}）`,

  /** 公文任務清單的編號（i 從 0 起算） */
  listNumber: (i: number) => `${NUMERALS[i] ?? i + 1}、`,
  /** 要徑圖任務的事件圈編號（i 從 0 起算） */
  eventNumber: (i: number) => NUMERALS[i] ?? `${i + 1}`,
  /** 把幾個名稱串成一句 */
  list: (items: string[]) => items.join('、'),

  mainName: '主 session',
  now: '現在',
  emptyNote: '主 session 是主幹；派出代理就分出一條分支，回報時合併回來。',

  headline: {
    parallel: (n: number) => `${n} 個代理同時在跑`,
    oneRunning: (role: string, since: string) => `「${role}」在跑 · ${since}`,
    failedAlert: (n: number, why: string) => `有 ${n} 個代理失敗：${why}`,
    stoppedAlert: (n: number, why: string) => `有 ${n} 個代理已停止：${why}`,
    /** 最新一筆回報；status 是失敗或停止時的狀態字（完成時空字串） */
    report: (role: string, status: string, why: string) => `${role}${status ? `（${status}）` : ''}：${why}`,
    allDone: '全部完成',
    doneMeta: (tasks: number, agents: number, dur: string, failed: number) =>
      `${tasks} 個任務${agents ? ` · 派出 ${agents} 個代理` : ''}${dur ? ` · 用時 ${dur}` : ''}${failed ? `（其中 ${failed} 個失敗）` : ''}`,
    mainBusy: (since: string) => `主 session 正在處理${since ? ` · ${since}` : ''}`,
    parallelTasks: (n: number, total: number) => `並行 ${n} 個任務（共 ${total} 個）`,
    taskOf: (num: number, total: number) => `任務 ${num}／${total}`,
    doneOf: (done: number, total: number) => `已完成 ${done}／${total} 個任務`,
    mainSolo: '主 session 自己在做，還沒派出代理',
    allEnded: (n: number) => `派出的 ${n} 個代理都已結束`,
    nothing: '還沒有任務，也還沒派出代理',
    idle: '待命',
  },

  /** 收成一列的任務段 */
  fold: {
    none: '沒有派出代理',
    allReported: (n: number) => (n === 1 ? '1 個代理已回報' : `${n} 個代理都已回報`),
    failed: (n: number) => `${n} 個失敗`,
    stopped: (n: number) => `${n} 個已停止`,
    short: (n: number, bad: string) => `${n} 個代理 · ${bad}`,
    long: (n: number, bad: string) => `派出 ${n} 個代理（${bad}）`,
  },

  /** 分支圖與終端機文字版 */
  graph: {
    mergedLanes: (n: number, roles: string) => `最右一條分支併了 ${n} 條：${roles}`,
    oneRunning: '1 個代理在跑',
    /** 分支圖上的任務（字元圖、收合的任務段）：編號＋名稱 */
    numbered: (num: number, subject: string) => `${num}、${subject}`,
    /** 要徑圖分支圖上的任務標題：事件圈編號＋名稱 */
    pertTitle: (num: string, subject: string) => `${num}　${subject}`,
    taskDoing: (time: string) => `進行中 ${time}`,
    agentRunning: (time: string) => `執行中 ${time}`,
    nowMark: '  ← 現在',
    merge: (who: string) => `合併 ${who}`,
    failed: (who: string, why: string) => `${who} 失敗：${why}`,
    noReason: '沒有回報原因',
    stopped: (who: string) => `^C ${who}（已停止）`,
    crit: '要徑',
    tentative: '暫定要徑',
    float: (t: string) => `浮時 ${t}`,
    /** 分支圖結束那一列的字 */
    ends: {
      official: { completed: '回報', failed: '失敗', stopped: '已停止' },
      blueprint: { completed: '回報', failed: '失敗', stopped: '已停止' },
      standard: { completed: '回報', failed: '失敗', stopped: '已停止' },
      gitlog: { completed: '回報', failed: '失敗', stopped: '已停止' },
      pert: { completed: '交回', failed: '中斷（失敗）', stopped: '停止' },
      pcb: { completed: '回報', failed: '斷路（失敗）', stopped: '空焊（已停止）' },
    } as Record<Theme, Ends>,
    /** 放不下時區塊標題右邊的註記 */
    olderHidden: '較早的未顯示',
    tasksHidden: (before: number, after: number) => `${[before ? `前 ${before} 項` : '', after ? `後 ${after} 項` : ''].filter(Boolean).join('、')}未顯示`,
  },

  /** 現況列 */
  band: {
    now: (title: string) => `現在：${title}`,
    signedAt: (place: string) => `簽於 ${place}`,
    bottleneck: (names: string, live: boolean) => `${live ? '目前' : ''}拖住這一批的是：${names}${live ? '（暫定）' : ''}`,
    totalTime: (total: string, segs: number) => `總用時 ${total}${segs ? ` · 要徑 ${segs} 段` : ''}`,
    critTime: (total: string, most: string) => `要徑 ${total}${most ? ` · 一般活動最多還能晚 ${most}` : ''}`,
  },

  tasks: { empty: '還沒有任務清單。' },

  results: {
    newestFirst: '最新在前',
    empty: '代理回報後，摘要與失敗原因會列在這裡。',
    more: (n: number) => `另有 ${n} 筆較早的回報`,
    pertFailed: '中斷：',
    pertStopped: '停止：',
  },

  /** 藍晒圖的標題欄 */
  titleBlock: { project: '專案', local: '本機', tasks: '任務', sent: '派出', time: '用時', failed: '失敗' },

  legend: {
    official: { trunk: '主幹＝主 session', branch: '分支＝派出的代理，每條一色', doing: '辦理中的任務', done: '已辦的任務', running: '執行中', seal: '朱印＝已回報', reject: '退件＝失敗', withdraw: '撤回＝已停止' },
    pert: { crit: '要徑（決定這批何時結束；主幹＝主 session）', normal: '一般活動', tentative: '暫定要徑（還在跑）', event: '事件', failed: '中斷＝失敗', stopped: '停止', float: '浮時＝還能晚多久而不拖到整批' },
    pcb: { trunk: 'U1 主幹＝主 session', trace: '走線＝派出的代理', joint: '焊點＝已回報', led: 'LED＝執行中', open: '斷路＝失敗', cold: '空焊＝停止', bottom: '底層（虛線）' },
    blueprint: { trunk: '主幹＝主 session', colors: '每條分支一種顏色', running: '執行中（粗）', done: '已回報（細、淡）', failed: '修訂紅＝失敗', stopped: '琥珀＝已停止', dim: '工期尺寸線', dot: '任務點' },
    standard: { trunk: '主幹＝主 session', colors: '每條分支一種顏色', merge: '合併點＝已回報', running: '執行中（空心圈）', failed: '失敗', stopped: '已停止', dot: '任務點' },
    /** 字元圖的圖例是一行註解：第一項以「# 」開頭，換行時新的一行也補上「# 」 */
    gitlog: ['# * 回報／合併', '█ 執行中', '! 失敗', 'x 停止（^C）', '| 主幹＝主 session', '/ \\ _ 派出與合併，每條分支一色'],
    /** 圖例項目之間的間隔 */
    gap: '　',
    roles: '角色',
  },

  /** 替代文字 */
  alt: {
    who: (role: string, desc: string) => `${role}「${desc}」`,
    fromParent: (who: string) => `從${who}分出`,
    fromTrunk: '從主幹分出',
    merged: (into: string) => `已合併回${into}`,
    trunk: '主幹',
    upper: '上層',
    notMerged: (status: string) => `${status}，沒有合回`,
    branch: (who: string, src: string, end: string) => `${who}${src}，${end}`,
    branchSep: '；',
    task: (num: number, subject: string, status: string) => `${num} ${subject}（${status}）`,
    whole: (p: { main: string; live: boolean; title: string; meta: string; tasks: string; branches: string; alert: string }) =>
      `Agent Flow：${p.main ? `主 session：${p.main}。` : ''}${p.live ? `現在「${p.title}」` : p.title}（${p.meta}）${p.tasks ? `。任務：${p.tasks}` : ''}${p.branches ? `。分支：${p.branches}` : ''}${p.alert ? `。${p.alert}` : ''}`,
  },

  /** 終端機文字版的圖例 */
  termLegend: {
    official: '最新的在最上面  ╰● 主 session（起點）  ├● 完成的任務  ├◉ 進行中的任務  ├─╯ 派出代理（每條分支一種顏色）  ├─╮ 朱紅＝回報（合併）  ✗ 退件＝失敗  ■ 撤回＝已停止（都不合回）',
    blueprint: '最新的在最上面  ╰● 主 session（起點）  ├● 完成的任務  ├◉ 進行中的任務  ├─╯ 派出代理  ├─╮ 回報（合併）  每條分支一種顏色：亮線＝還在跑、淡線＝已結束  ✗ 失敗  ■ 已停止（不合回）',
    standard: '最新的在最上面  ╰● 主 session（起點）  ├● 完成的任務  ├◉ 進行中的任務  ├─╯ 派出代理  ├─╮ 回報（合併）  每條分支一種顏色  ✗ 失敗  ■ 已停止（不合回）',
    gitlog: '最新的在最上面  ╰● 主 session（起點）  ├● 完成的任務  ├◉ 進行中的任務  ├─╯ 派出代理  ├─╮ 回報（合併）  每條分支一種顏色  ✗ 失敗  ■ 已停止（不合回）',
    pert: '最新的在最上面  ╰● 主 session（起點，主幹是要徑）  ├● 完成的任務  ├◉ 進行中的任務  ├─╯ 派出代理  ├─╮ 交回（合併）  ✗ 中斷＝失敗  ■ 停止（不合回）',
    pcb: '最新的在最上面  ╰● 主 session（U1）  ├● 完成的任務  ├◉ 進行中的任務  ├─╯ 派出代理（走線）  ├─╮ 回報（焊點）  ✗ 失敗（斷路）  ■ 已停止（空焊）',
  } as Record<Theme, string>,

  /** 終端機文字版其他的字 */
  term: {
    now: (title: string) => `現在　${title}`,
    latest: '最新回報　',
    roles: (list: string[]) => `角色　${list.join('　')}`,
  },

  /** 面板本身：暫停畫面、widget、狀態 */
  pane: {
    pausedTitle: 'Agent Flow 已暫停',
    pausedNote: '不記錄任務與代理。輸入 /agent-flow 恢復。',
    busy: '進行中',
    idle: '待命',
    main: (label: string) => `主 session：${label}`,
  },

  commands: {
    agentFlow: { description: '打開 Agent Flow 面板（任務／代理工作流程／進度）；帶「關」暫停記錄並收起面板，再輸入一次就恢復', argumentHint: '[開|關]' },
    zoom: { description: '調整 Agent Flow 的字級：大、中、小、特大，或 + / -', argumentHint: '[+|-|小|中|大|特大]' },
    reset: { description: '清空 Agent Flow 面板記錄的任務與代理' },
    theme: { description: '切換 Agent Flow 的外觀：公文、藍晒圖、標準、字元圖、要徑圖、電路板；不帶參數就依序換', argumentHint: '[公文|藍晒圖|標準|字元圖|要徑圖|電路板]' },
    lang: { description: '切換 Agent Flow 面板的語言；auto＝跟隨 Claude Code 的 language 設定，沒有再跟系統語言', argumentHint: '[zh-TW|en|es|fr|de|pt-BR|ja|ko|auto]' },
  } as Record<CmdKey, Cmd>,

  replies: {
    switchUnknown: (arg: string) => `認不得「${arg}」。可以用：開、關（或 on、off）；不帶參數就是打開。`,
    alreadyPaused: 'Agent Flow 本來就暫停中。輸入 /agent-flow 恢復。',
    paused: 'Agent Flow 已暫停：面板收起，不再記錄任務與代理（新開的 session 也維持暫停）。輸入 /agent-flow 恢復。',
    resumed: 'Agent Flow 已恢復記錄，面板已打開。',
    opened: 'Agent Flow 面板已打開。',
    zoom: (word: string, edge: 'max' | 'min' | '') => `Agent Flow 字級：${word}${edge === 'max' ? '（最大）' : edge === 'min' ? '（最小）' : ''}`,
    reset: 'Agent Flow 已清空。',
    themeUnknown: (arg: string) => `認不得「${arg}」。可以用：公文、藍晒圖、標準、字元圖、要徑圖、電路板（或 official、blueprint、standard、gitlog、pert、pcb）。`,
    theme: (word: string) => `Agent Flow 外觀：${word}`,
    /** 語言從哪裡來 */
    langFrom: { command: '用 /agent-flow-lang 設定', setting: '跟隨 Claude Code 的 language 設定', system: '跟隨系統語言', default: '預設' } as Record<From, string>,
    langNow: (name: string, from: string, codes: string) => `Agent Flow 語言：${name}（${from}）。可用：${codes}、auto（跟隨 Claude Code 的 language 設定，沒有再跟系統語言）。`,
    langSet: (name: string) => `Agent Flow 語言：${name}。`,
    langAuto: (name: string, from: string) => `Agent Flow 語言改回自動：${name}（${from}）。`,
    langUnknown: (arg: string, codes: string) => `認不得「${arg}」。可以用：${codes}、auto。`,
    /** 換語言後指令說明要到下次 session 才換 */
    langNextSession: '指令說明下次 session 生效。',
  },

  /** 該語言的指令參數（英文別名固定由解析函式加入，不放這裡） */
  args: {
    themes: { official: ['公文', '公文會簽'], blueprint: ['藍晒圖', '藍曬圖'], standard: ['標準'], gitlog: ['字元圖'], pert: ['要徑圖'], pcb: ['電路板'] } as Record<Theme, string[]>,
    zooms: { S: ['小'], M: ['中'], L: ['大'], XL: ['特大'] } as Record<Zoom, string[]>,
    bigger: ['大一點'] as string[],
    smaller: ['小一點'] as string[],
    on: ['開', '打開', '恢復'] as string[],
    off: ['關', '關閉', '暫停'] as string[],
  },
}

export type Words = typeof zhTW
export default zhTW
