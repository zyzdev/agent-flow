// 日本語。キーと形は zh-TW.ts（Words）に合わせる。用語は翻訳用語集と demo/intro.ja.md に合わせる。
import type { AgentStatus, TaskStatus, Theme, Zoom } from '../../types'

import type { Words } from './zh-TW'

const NUMERALS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十']

export default {
  htmlLang: 'ja',
  stamp: 'seal',

  themes: { official: '公文', blueprint: '青焼き', standard: '標準 Git グラフ', gitlog: 'git log 風', pert: 'クリティカルパス', pcb: '回路基板' } as Record<Theme, string>,
  zooms: { S: '小', M: '中', L: '大', XL: '特大' } as Record<Zoom, string>,

  status: { running: '実行中', completed: '報告済み', failed: '失敗', stopped: '停止' } as Record<AgentStatus, string>,
  taskStatus: { pending: '未着手', in_progress: '進行中', completed: '完了' } as Record<TaskStatus, string>,
  end: {
    official: { completed: '報告', failed: '差戻', stopped: '取下' },
    blueprint: { completed: '報告', failed: '失敗', stopped: '停止' },
    standard: { completed: '報告', failed: '失敗', stopped: '停止' },
    gitlog: { completed: '報告', failed: '失敗', stopped: '停止' },
    pert: { completed: '返却', failed: '中断', stopped: '停止' },
    pcb: { completed: '報告', failed: '失敗', stopped: '停止' },
  },
  closed: '決裁',

  blocks: {
    official: { tasks: '処理事項', graph: '回覧の流れ', results: '回覧の意見' },
    blueprint: { tasks: 'タスク', graph: 'ブランチグラフ', results: '結果' },
    standard: { tasks: 'タスク', graph: 'ブランチ', results: '結果' },
    gitlog: { tasks: '# タスク', graph: '# ブランチ', results: '# 報告' },
    pert: { tasks: 'タスク', graph: 'ネットワーク図', results: '報告' },
    pcb: { tasks: 'タスク', graph: '配線', results: '報告' },
  },

  tools: {
    Read: 'ファイルを読み込み',
    Edit: 'ファイルを編集',
    MultiEdit: 'ファイルを編集',
    Write: 'ファイルを編集',
    NotebookEdit: 'ファイルを編集',
    Bash: 'コマンドを実行',
    Agent: 'エージェントを派遣',
    Task: 'エージェントを派遣',
    Grep: '検索',
    Glob: '検索',
    WebFetch: 'Web を閲覧',
    WebSearch: 'Web を閲覧',
    TaskCreate: 'タスクを更新',
    TaskUpdate: 'タスクを更新',
    TodoWrite: 'タスクを更新',
    mcp__ccd_turn__update_plan: 'タスクを更新',
  } as Record<string, string>,
  toolOther: 'ツールを使用',
  mainLabel: (tool: string) => `${tool || '思考'}中`,

  roles: {
    Explore: { name: '探索', note: '調べもの' },
    'general-purpose': { name: '汎用', note: '何でもこなす' },
    Plan: { name: '計画', note: '計画を立てる' },
  } as Record<string, { name: string; note: string }>,
  roleEntry: (name: string, type: string, note: string) => `${name}＝${type}（${note}）`,

  listNumber: (i: number) => `${NUMERALS[i] ?? i + 1}、`,
  eventNumber: (i: number) => NUMERALS[i] ?? `${i + 1}`,
  list: (items: string[]) => items.join('、'),

  mainName: 'メインセッション',
  now: '現在',
  emptyNote: 'メインセッションが幹です。エージェントを派遣するとブランチが分かれ、報告するとマージされます。',

  headline: {
    parallel: (n: number) => `${n} 体のエージェントが同時に実行中`,
    oneRunning: (role: string, since: string) => `「${role}」が実行中 · ${since}`,
    failedAlert: (n: number, why: string) => `${n} 体のエージェントが失敗：${why}`,
    stoppedAlert: (n: number, why: string) => `${n} 体のエージェントが停止：${why}`,
    report: (role: string, status: string, why: string) => `${role}${status ? `（${status}）` : ''}：${why}`,
    allDone: 'すべて完了',
    doneMeta: (tasks: number, agents: number, dur: string, failed: number) =>
      `タスク ${tasks} 件${agents ? ` · エージェント ${agents} 体を派遣` : ''}${dur ? ` · 所要 ${dur}` : ''}${failed ? `（うち ${failed} 体が失敗）` : ''}`,
    mainBusy: (since: string) => `メインセッションが処理中${since ? ` · ${since}` : ''}`,
    parallelTasks: (n: number, total: number) => `${n} 件のタスクを並列実行（全 ${total} 件）`,
    taskOf: (num: number, total: number) => `タスク ${num}／${total}`,
    doneOf: (done: number, total: number) => `${done}／${total} 件のタスクが完了`,
    mainSolo: 'メインセッションが単独で作業中、エージェントはまだ派遣していません',
    allEnded: (n: number) => `派遣した ${n} 体のエージェントはすべて終了`,
    nothing: 'タスクもエージェントもまだありません',
    idle: '待機中',
  },

  fold: {
    none: 'エージェントの派遣なし',
    allReported: (n: number) => (n === 1 ? '1 体のエージェントが報告済み' : `${n} 体のエージェントがすべて報告済み`),
    failed: (n: number) => `${n} 体が失敗`,
    stopped: (n: number) => `${n} 体が停止`,
    short: (n: number, bad: string) => `エージェント ${n} 体 · ${bad}`,
    long: (n: number, bad: string) => `エージェント ${n} 体を派遣（${bad}）`,
  },

  graph: {
    mergedLanes: (n: number, roles: string) => `右端のブランチに ${n} 本を集約：${roles}`,
    oneRunning: '1 体のエージェントが実行中',
    numbered: (num: number, subject: string) => `${num}、${subject}`,
    pertTitle: (num: string, subject: string) => `${num}　${subject}`,
    taskDoing: (time: string) => `進行中 ${time}`,
    agentRunning: (time: string) => `実行中 ${time}`,
    nowMark: '  ← 現在',
    merge: (who: string) => `${who} をマージ`,
    failed: (who: string, why: string) => `${who} が失敗：${why}`,
    noReason: '理由の報告なし',
    stopped: (who: string) => `^C ${who}（停止）`,
    crit: 'クリティカル',
    tentative: '暫定クリティカル',
    float: (t: string) => `フロート ${t}`,
    ends: {
      official: { completed: '報告', failed: '失敗', stopped: '停止' },
      blueprint: { completed: '報告', failed: '失敗', stopped: '停止' },
      standard: { completed: '報告', failed: '失敗', stopped: '停止' },
      gitlog: { completed: '報告', failed: '失敗', stopped: '停止' },
      pert: { completed: '返却', failed: '中断（失敗）', stopped: '停止' },
      pcb: { completed: '報告', failed: '断線（失敗）', stopped: 'はんだ不良（停止）' },
    },
    olderHidden: '古いものは省略',
    tasksHidden: (before: number, after: number) => `${[before ? `前 ${before} 件` : '', after ? `後 ${after} 件` : ''].filter(Boolean).join('、')}を省略`,
  },

  band: {
    now: (title: string) => `現在：${title}`,
    signedAt: (place: string) => `${place} にて`,
    bottleneck: (names: string, live: boolean) => `${live ? '現在' : ''}このバッチを遅らせているのは：${names}${live ? '（暫定）' : ''}`,
    totalTime: (total: string, segs: number) => `合計 ${total}${segs ? ` · クリティカルパス ${segs} 区間` : ''}`,
    critTime: (total: string, most: string) => `クリティカルパス ${total}${most ? ` · 他の作業は最大 ${most} 遅れても可` : ''}`,
  },

  tasks: { empty: 'タスク一覧はまだありません。' },

  results: {
    newestFirst: '新しい順',
    empty: 'エージェントが報告すると、要約と失敗の理由がここに表示されます。',
    more: (n: number) => `ほかに以前の報告が ${n} 件`,
    pertFailed: '中断：',
    pertStopped: '停止：',
  },

  titleBlock: { project: 'プロジェクト', local: 'ローカル', tasks: 'タスク', sent: '派遣', time: '所要', failed: '失敗' },

  legend: {
    official: { trunk: '幹＝メインセッション', branch: 'ブランチ＝派遣したエージェント、1 本ごとに 1 色', doing: '処理中のタスク', done: '処理済みのタスク', running: '実行中', seal: '朱印＝報告済み', reject: '差戻＝失敗', withdraw: '取下＝停止' },
    pert: { crit: 'クリティカルパス（バッチの終了時刻を決める。幹＝メインセッション）', normal: '通常の作業', tentative: '暫定クリティカルパス（実行中）', event: 'イベント', failed: '中断＝失敗', stopped: '停止', float: 'フロート＝バッチ全体を遅らせずに遅れてよい時間' },
    pcb: { trunk: 'U1 幹＝メインセッション', trace: '配線＝派遣したエージェント', joint: 'はんだ＝報告済み', led: 'LED＝実行中', open: '断線＝失敗', cold: 'はんだ不良＝停止', bottom: '裏面（破線）' },
    blueprint: { trunk: '幹＝メインセッション', colors: 'ブランチごとに 1 色', running: '実行中（太線）', done: '報告済み（細く薄い）', failed: '修正の赤＝失敗', stopped: '琥珀＝停止', dim: '工期の寸法線', dot: 'タスク点' },
    standard: { trunk: '幹＝メインセッション', colors: 'ブランチごとに 1 色', merge: 'マージ点＝報告済み', running: '実行中（白抜きの円）', failed: '失敗', stopped: '停止', dot: 'タスク点' },
    gitlog: ['# * 報告／マージ', '█ 実行中', '! 失敗', 'x 停止（^C）', '| 幹＝メインセッション', '/ \\ _ 派遣とマージ、ブランチごとに 1 色'],
    gap: '　',
    roles: '役割',
  },

  alt: {
    who: (role: string, desc: string) => `${role}「${desc}」`,
    fromParent: (who: string) => `${who}から分岐`,
    fromTrunk: '幹から分岐',
    merged: (into: string) => `${into}にマージ済み`,
    trunk: '幹',
    upper: '上位のブランチ',
    notMerged: (status: string) => `${status}、マージなし`,
    branch: (who: string, src: string, end: string) => `${who}は${src}、${end}`,
    branchSep: '；',
    task: (num: number, subject: string, status: string) => `${num} ${subject}（${status}）`,
    whole: (p: { main: string; live: boolean; title: string; meta: string; tasks: string; branches: string; alert: string }) =>
      `Agent Flow：${p.main ? `メインセッション：${p.main}。` : ''}${p.live ? `現在「${p.title}」` : p.title}（${p.meta}）${p.tasks ? `。タスク：${p.tasks}` : ''}${p.branches ? `。ブランチ：${p.branches}` : ''}${p.alert ? `。${p.alert}` : ''}`,
  },

  termLegend: {
    official: '新しいものが上  ╰● メインセッション（起点）  ├● 完了したタスク  ├◉ 進行中のタスク  ├─╯ エージェントを派遣（ブランチごとに 1 色）  ├─╮ 朱色＝報告（マージ）  ✗ 差戻＝失敗  ■ 取下＝停止（どちらもマージなし）',
    blueprint: '新しいものが上  ╰● メインセッション（起点）  ├● 完了したタスク  ├◉ 進行中のタスク  ├─╯ エージェントを派遣  ├─╮ 報告（マージ）  ブランチごとに 1 色：明るい線＝実行中、薄い線＝終了  ✗ 失敗  ■ 停止（マージなし）',
    standard: '新しいものが上  ╰● メインセッション（起点）  ├● 完了したタスク  ├◉ 進行中のタスク  ├─╯ エージェントを派遣  ├─╮ 報告（マージ）  ブランチごとに 1 色  ✗ 失敗  ■ 停止（マージなし）',
    gitlog: '新しいものが上  ╰● メインセッション（起点）  ├● 完了したタスク  ├◉ 進行中のタスク  ├─╯ エージェントを派遣  ├─╮ 報告（マージ）  ブランチごとに 1 色  ✗ 失敗  ■ 停止（マージなし）',
    pert: '新しいものが上  ╰● メインセッション（起点、幹がクリティカルパス）  ├● 完了したタスク  ├◉ 進行中のタスク  ├─╯ エージェントを派遣  ├─╮ 返却（マージ）  ✗ 中断＝失敗  ■ 停止（マージなし）',
    pcb: '新しいものが上  ╰● メインセッション（U1）  ├● 完了したタスク  ├◉ 進行中のタスク  ├─╯ エージェントを派遣（配線）  ├─╮ 報告（はんだ）  ✗ 失敗（断線）  ■ 停止（はんだ不良）',
  } as Record<Theme, string>,

  term: {
    now: (title: string) => `現在　${title}`,
    latest: '最新の報告　',
    roles: (list: string[]) => `役割　${list.join('　')}`,
  },

  pane: {
    pausedTitle: 'Agent Flow は一時停止中',
    pausedNote: 'タスクとエージェントを記録していません。/agent-flow で再開します。',
    busy: '処理中',
    idle: '待機中',
    main: (label: string) => `メインセッション：${label}`,
  },

  commands: {
    agentFlow: { description: 'Agent Flow パネル（タスク／エージェントの作業の流れ／進捗）を開きます。off を付けると記録を一時停止してパネルを閉じ、もう一度実行すると再開します', argumentHint: '[on|off]' },
    zoom: { description: 'Agent Flow の文字サイズを変えます：s、m、l、xl、または + / -', argumentHint: '[+|-|s|m|l|xl]' },
    reset: { description: 'Agent Flow パネルが記録したタスクとエージェントを消去します' },
    theme: { description: 'Agent Flow のテーマを切り替えます：official、blueprint、standard、gitlog、pert、pcb。引数なしなら順番に切り替わります', argumentHint: '[official|blueprint|standard|gitlog|pert|pcb]' },
    lang: { description: 'Agent Flow パネルの言語を切り替えます。auto＝Claude Code の language 設定、なければシステムの言語に従う', argumentHint: '[zh-TW|en|es|fr|de|pt-BR|ja|ko|auto]' },
  },

  replies: {
    switchUnknown: (arg: string) => `「${arg}」は認識できません。オン、オフ（または on、off）が使えます。引数なしならパネルを開きます。`,
    alreadyPaused: 'Agent Flow はすでに一時停止中です。/agent-flow で再開します。',
    paused: 'Agent Flow を一時停止しました：パネルを閉じ、タスクとエージェントの記録を止めます（新しく開いたセッションも一時停止のままです）。/agent-flow で再開します。',
    resumed: 'Agent Flow の記録を再開し、パネルを開きました。',
    opened: 'Agent Flow パネルを開きました。',
    zoom: (word: string, edge: 'max' | 'min' | '') => `Agent Flow の文字サイズ：${word}${edge === 'max' ? '（最大）' : edge === 'min' ? '（最小）' : ''}`,
    reset: 'Agent Flow を消去しました。',
    themeUnknown: (arg: string) => `「${arg}」は認識できません。公文、青焼き、標準、git log 風、クリティカルパス、回路基板（または official、blueprint、standard、gitlog、pert、pcb）が使えます。`,
    theme: (word: string) => `Agent Flow のテーマ：${word}`,
    langFrom: { command: '/agent-flow-lang で設定', setting: 'Claude Code の language 設定に従う', system: 'システムの言語に従う', default: 'デフォルト' },
    langNow: (name: string, from: string, codes: string) => `Agent Flow の言語：${name}（${from}）。使用可能：${codes}、auto（Claude Code の language 設定、なければシステムの言語に従う）。`,
    langSet: (name: string) => `Agent Flow の言語：${name}。`,
    langAuto: (name: string, from: string) => `Agent Flow の言語を自動に戻しました：${name}（${from}）。`,
    langUnknown: (arg: string, codes: string) => `「${arg}」は認識できません。${codes}、auto が使えます。`,
    langNextSession: 'コマンドの説明は次のセッションから切り替わります。',
  },

  args: {
    themes: { official: ['公文'], blueprint: ['青焼き', '青焼'], standard: ['標準'], gitlog: ['git log 風', 'gitlog 風'], pert: ['クリティカルパス'], pcb: ['回路基板', '基板'] },
    zooms: { S: ['小'], M: ['中'], L: ['大'], XL: ['特大'] },
    bigger: ['大きく'],
    smaller: ['小さく'],
    on: ['オン', '開く', '再開'],
    off: ['オフ', '一時停止', '停止'],
  },
} satisfies Words
