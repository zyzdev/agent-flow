export type TaskStatus = 'pending' | 'in_progress' | 'completed'

export type Task = {
  id: string
  subject: string
  activeForm?: string
  status: TaskStatus
  /** 由哪個工具寫入：TaskCreate/TaskUpdate、TodoWrite，或 app 的計畫清單 */
  source: 'task' | 'todo' | 'plan'
  /** 由哪個代理建立；主 session 為 undefined */
  agentId?: string
  /** 完成時間（$.clock.now() 毫秒） */
  doneAt?: number
  /** 變成進行中的時間：算任務用時 */
  startedAt?: number
}

/** 畫布字級 */
export type Zoom = 'S' | 'M' | 'L' | 'XL'

/** 畫布外觀：公文會簽（預設）、藍晒圖、標準 Git 分支圖、字元圖、要徑圖、電路板 */
export type Theme = 'official' | 'blueprint' | 'standard' | 'gitlog' | 'pert' | 'pcb'

/** 面板的語言 */
export type Lang = 'zh-TW' | 'en' | 'es' | 'fr' | 'de' | 'pt-BR' | 'ja' | 'ko'
/** 面板語言的來源：/agent-flow-lang、Claude Code 的 language 設定、系統語言，或預設的英文 */
export type LangFrom = 'command' | 'setting' | 'system' | 'default'

export type AgentStatus = 'running' | 'completed' | 'failed' | 'stopped'

export type FlowAgent = {
  id: string
  description: string
  type: string
  parentId?: string
  model?: string
  status: AgentStatus
  startedAt: number
  endedAt?: number
  /** 執行中：最新進度摘要；結束後：回報的開頭 */
  summary?: string
  /** 派出時進行中的任務（keyOf(task)）；孫代理沿用父代理的。收合任務段時用 */
  taskKey?: string
}

declare module 'claude-code' {
  interface PluginState {
    'agent-flow': {
      tasks: Shaped<Task[]>
      agents: Shaped<FlowAgent[]>
      now: number
      zoom: Zoom
      theme: Theme
      /** 專案資料夾名 */
      place: string
      main: { on: boolean; tool: string; at: number }
      /** /agent-flow 關 暫停中：不記錄、不開面板（外掛儲存區另存一份，跨 session 有效） */
      paused: boolean
      /** 面板的語言（這個 session 用的；/agent-flow-lang 設定的另存在外掛儲存區） */
      lang: Lang
      /** lang 是從哪裡決定的（session 開始或 /agent-flow-lang 設定時記下） */
      langFrom: LangFrom
    }
  }
}
