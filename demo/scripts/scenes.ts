// 截圖用的模擬資料：一次「健檢」演示的兩個時刻（執行中、全部完成），8 種語言各一份。
// 名稱照 demo/showcase.<lang>.md 的提示詞；時間固定，所以每次產生的圖都一樣。
import type { FlowAgent, Lang, Task, Theme } from '../../types'

import { toolWord } from '../../hooks/graph'
import type { View } from '../../hooks/graph'

export type ShotName = 'theme-official' | 'theme-blueprint' | 'theme-standard' | 'blocks' | 'running' | 'how-to-read' | 'layouts-compare' | 'legends-compare' | 'themes-compare'

export const SHOTS: ShotName[] = ['theme-official', 'theme-blueprint', 'theme-standard', 'blocks', 'running', 'how-to-read', 'layouts-compare', 'legends-compare', 'themes-compare']

/** 輸出 PNG 的像素（截圖時 deviceScaleFactor 2，頁面是一半） */
export const SIZE: Record<ShotName, [number, number]> = {
  'theme-official': [2400, 1840],
  'theme-blueprint': [2400, 1840],
  'theme-standard': [2400, 1840],
  blocks: [2400, 1840],
  running: [2400, 1840],
  'how-to-read': [1114, 1404],
  'layouts-compare': [2676, 1560],
  'legends-compare': [2400, 1356],
  'themes-compare': [3600, 1920],
}

type Names = {
  /** 五個任務 */
  tasks: [string, string, string, string, string]
  /** 六個代理：盤點、分析 graph.ts、分析 svg.ts、協調測試盤點、列出測試名稱（孫代理）、深掃 DESIGN.md（被停止） */
  agents: [string, string, string, string, string, string]
  /** 前五個代理的回報摘要 */
  summaries: [string, string, string, string, string]
}

const NAMES: Record<Lang, Names> = {
  'zh-TW': {
    tasks: ['盤點專案結構', '平行分析三個模組', '限時深掃設計文件', '彙整健檢報告', '收尾'],
    agents: ['盤點專案結構', '分析 graph.ts', '分析 svg.ts', '協調測試盤點', '列出測試名稱', '深掃 DESIGN.md'],
    summaries: [
      '4 個 hooks 檔：register.tsx 事件與狀態、graph.ts 分支排版、svg.ts 畫布、term.ts 終端機文字版',
      '依派出時間配給分支欄位，分支結束後空出給下一條；孫代理合回父代理',
      '派出、合併、處理中、主幹流光各有動畫；一次性動畫約 1.6 秒內演完',
      '孫代理列出 32 個測試，涵蓋分支配置、外觀、版面與暫停',
      'register.test.tsx 共 32 個 test',
    ],
  },
  en: {
    tasks: ['Survey project structure', 'Analyze three modules in parallel', 'Time-boxed deep scan of design docs', 'Compile health-check report', 'Wrap up'],
    agents: ['Survey project structure', 'Analyze graph.ts', 'Analyze svg.ts', 'Coordinate test inventory', 'List test names', 'Deep scan DESIGN.md'],
    summaries: [
      '4 hooks files: register.tsx events and state, graph.ts branch layout, svg.ts canvas, term.ts terminal text version',
      'Assigns branch columns by dispatch time and frees a column when its branch ends; grandchild agents merge back into their parent',
      'Dispatch, merge, working and the trunk glow each have an animation; one-off animations finish within about 1.6 s',
      'The grandchild agent listed 32 tests covering branch layout, themes, layouts and pause',
      'register.test.tsx has 32 tests',
    ],
  },
  es: {
    tasks: ['Inventariar la estructura del proyecto', 'Analizar tres módulos en paralelo', 'Revisar docs de diseño (tiempo limitado)', 'Elaborar el informe de revisión de salud', 'Cierre'],
    agents: ['Inventariar la estructura del proyecto', 'Analizar graph.ts', 'Analizar svg.ts', 'Coordinar el inventario de tests', 'Listar los nombres de los tests', 'Análisis a fondo de DESIGN.md'],
    summaries: [
      '4 archivos de hooks: register.tsx eventos y estado, graph.ts disposición de ramas, svg.ts lienzo, term.ts versión de texto para terminal',
      'Asigna columnas a las ramas según el momento de lanzamiento y libera la columna cuando la rama termina; los agentes nietos se fusionan en su padre',
      'Lanzar, fusionar, en curso y el brillo del tronco tienen cada uno su animación; las animaciones únicas terminan en unos 1,6 s',
      'El agente nieto listó 32 tests: disposición de ramas, temas, diseños y pausa',
      'register.test.tsx tiene 32 tests',
    ],
  },
  fr: {
    tasks: ['Inventorier la structure du projet', 'Analyser trois modules en parallèle', 'Scan des docs de conception (temps limité)', 'Compiler le rapport de bilan de santé', 'Conclure'],
    agents: ['Inventorier la structure du projet', 'Analyser graph.ts', 'Analyser svg.ts', "Coordonner l'inventaire des tests", 'Lister les noms des tests', 'Scan approfondi de DESIGN.md'],
    summaries: [
      '4 fichiers hooks : register.tsx événements et état, graph.ts disposition des branches, svg.ts canevas, term.ts version texte pour terminal',
      "Attribue les colonnes de branche selon l'heure de lancement et libère la colonne quand la branche se termine ; les petits-enfants fusionnent dans leur parent",
      'Lancement, fusion, en cours et la lueur du tronc ont chacun leur animation ; les animations ponctuelles se terminent en 1,6 s environ',
      'Le petit-enfant a listé 32 tests : disposition des branches, thèmes, mises en page et pause',
      'register.test.tsx contient 32 tests',
    ],
  },
  de: {
    tasks: ['Projektstruktur erfassen', 'Drei Module parallel analysieren', 'Designdokumente zeitbegrenzt prüfen', 'Health-Check-Bericht zusammenstellen', 'Abschluss'],
    agents: ['Projektstruktur erfassen', 'graph.ts analysieren', 'svg.ts analysieren', 'Testbestand koordinieren', 'Testnamen auflisten', 'DESIGN.md gründlich prüfen'],
    summaries: [
      '4 Hook-Dateien: register.tsx Ereignisse und Zustand, graph.ts Branch-Layout, svg.ts Zeichenfläche, term.ts Textversion fürs Terminal',
      'Vergibt Branch-Spalten nach Startzeit und gibt die Spalte frei, wenn der Branch endet; Enkel-Agenten mergen in ihren Eltern-Agenten zurück',
      'Start, Merge, „läuft“ und das Leuchten am Stamm haben je eine Animation; einmalige Animationen sind nach etwa 1,6 s fertig',
      'Der Enkel-Agent hat 32 Tests aufgelistet: Branch-Layout, Designs, Layouts und Pause',
      'register.test.tsx enthält 32 Tests',
    ],
  },
  'pt-BR': {
    tasks: ['Levantar a estrutura do projeto', 'Analisar três módulos em paralelo', 'Revisar docs de design (tempo limitado)', 'Consolidar o relatório de saúde', 'Encerrar'],
    agents: ['Levantar a estrutura do projeto', 'Analisar graph.ts', 'Analisar svg.ts', 'Coordenar o levantamento de testes', 'Listar os nomes dos testes', 'Varredura profunda do DESIGN.md'],
    summaries: [
      '4 arquivos de hooks: register.tsx eventos e estado, graph.ts layout dos branches, svg.ts canvas, term.ts versão em texto para o terminal',
      'Distribui colunas de branch pela hora do disparo e libera a coluna quando o branch termina; agentes netos fazem merge no agente pai',
      'Disparo, merge, em andamento e o brilho do tronco têm cada um sua animação; as animações únicas terminam em cerca de 1,6 s',
      'O agente neto listou 32 testes: layout dos branches, temas, layouts e pausa',
      'register.test.tsx tem 32 testes',
    ],
  },
  ja: {
    tasks: ['プロジェクト構成の把握', '3 つのモジュールを並列で分析', '設計ドキュメントの時間制限付き精査', 'ヘルスチェックレポートの取りまとめ', '仕上げ'],
    agents: ['プロジェクト構成の把握', 'graph.ts を分析', 'svg.ts を分析', 'テスト一覧の取りまとめ', 'テスト名の列挙', 'DESIGN.md の精査'],
    summaries: [
      'hooks のファイルは 4 つ：register.tsx はイベントと状態、graph.ts はブランチの配置、svg.ts は描画、term.ts はターミナル用テキスト版',
      '派遣した順にブランチの列を割り当て、ブランチが終わると列を次に空ける。孫エージェントは親にマージする',
      '派遣、マージ、処理中、幹の光にそれぞれアニメーションがあり、一度きりのアニメーションは約 1.6 秒で終わる',
      '孫エージェントがテストを 32 件列挙：ブランチ配置、テーマ、レイアウト、一時停止',
      'register.test.tsx のテストは全 32 件',
    ],
  },
  ko: {
    tasks: ['프로젝트 구조 파악', '모듈 세 개 병렬 분석', '설계 문서 시간 제한 정밀 검사', '점검 보고서 정리', '마무리'],
    agents: ['프로젝트 구조 파악', 'graph.ts 분석', 'svg.ts 분석', '테스트 목록 조율', '테스트 이름 나열', 'DESIGN.md 정밀 검사'],
    summaries: [
      'hooks 파일 4개: register.tsx 이벤트와 상태, graph.ts 브랜치 배치, svg.ts 캔버스, term.ts 터미널 텍스트판',
      '보낸 시각 순으로 브랜치 열을 배정하고, 브랜치가 끝나면 열을 비워 다음에 씀. 손자 에이전트는 부모로 병합',
      '보내기, 병합, 처리 중, 줄기 빛에 각각 애니메이션이 있고, 한 번만 나오는 애니메이션은 약 1.6초 안에 끝남',
      '손자 에이전트가 테스트 32개를 나열: 브랜치 배치, 테마, 레이아웃, 일시 정지',
      'register.test.tsx에 테스트 32개',
    ],
  },
}

/** 標註文字：blocks.png 的五個區塊、layouts-compare.png 的三欄標題（用語取各語言的 intro 文件） */
export const CAPTIONS: Record<Lang, { blocks: [string, string, string, string, string]; layouts: [string, string, string] }> = {
  'zh-TW': { blocks: ['現況列', '任務', '分支圖', '結果', '圖例'], layouts: ['寬（≥ 1000px）：三欄並排', '中（620～1000px）：任務在上', '窄（< 620px）：分支圖在上'] },
  en: { blocks: ['Status bar', 'Tasks', 'Branch graph', 'Results', 'Legend'], layouts: ['Wide (≥ 1000px): three columns', 'Medium (620–1000px): tasks on top', 'Narrow (< 620px): branch graph on top'] },
  es: { blocks: ['Barra de estado', 'Tareas', 'Grafo de ramas', 'Resultados', 'Leyenda'], layouts: ['Ancho (≥ 1000px): tres columnas', 'Medio (620–1000px): tareas arriba', 'Estrecho (< 620px): grafo de ramas arriba'] },
  fr: { blocks: ["Barre d'état", 'Tâches', 'Graphe de branches', 'Résultats', 'Légende'], layouts: ['Large (≥ 1000px) : trois colonnes', 'Moyenne (620–1000px) : tâches en haut', 'Étroite (< 620px) : graphe de branches en haut'] },
  de: { blocks: ['Statusleiste', 'Aufgaben', 'Branch-Graph', 'Ergebnisse', 'Legende'], layouts: ['Breit (≥ 1000px): drei Spalten', 'Mittel (620–1000px): Aufgaben oben', 'Schmal (< 620px): Branch-Graph oben'] },
  'pt-BR': { blocks: ['Barra de status', 'Tarefas', 'Grafo de branches', 'Resultados', 'Legenda'], layouts: ['Largo (≥ 1000px): três colunas', 'Médio (620–1000px): tarefas em cima', 'Estreito (< 620px): grafo de branches em cima'] },
  ja: { blocks: ['ステータスバー', 'タスク', 'ブランチグラフ', '結果', '凡例'], layouts: ['ワイド（1000px 以上）：3 列', 'ミディアム（620～1000px）：タスクが上', 'ナロー（620px 未満）：ブランチグラフが上'] },
  ko: { blocks: ['상태 표시줄', '작업', '브랜치 그래프', '결과', '범례'], layouts: ['넓음(1000px 이상): 세 열', '중간(620~1000px): 작업이 위', '좁음(620px 미만): 브랜치 그래프가 위'] },
}

const T0 = 1_700_000_000_000
const at = (s: number) => T0 + s * 1000

/**
 * 固定時間的模擬資料。
 * running：任務 2/5 進行中、4 個代理在跑（含一個孫代理）、主 session 正在派出代理。
 * done：五個任務都完成、六個代理（一個被停止），用時 2m03s。
 */
export function demoView(lang: Lang, stage: 'running' | 'done', theme: Theme): View {
  const n = NAMES[lang]
  const running = stage === 'running'
  // 結束後 2 秒：收尾的動畫（公文結案印、藍晒圖負片閃爍，各 1.6 秒）已演完，截到的是靜止的終態
  const now = running ? 38 : 125
  // 任務的開始、完成（秒）
  const spans: [number, number][] = [[0, 18], [18, 78], [78, 93], [93, 118], [118, 123]]
  const tasks: Task[] = n.tasks.map((subject, i) => {
    const [s, e] = spans[i]!
    const status: Task['status'] = e <= now ? 'completed' : s <= now ? 'in_progress' : 'pending'
    return { id: String(i + 1), subject, status, source: 'plan', startedAt: s <= now ? at(s) : undefined, doneAt: status === 'completed' ? at(e) : undefined }
  })
  // 代理：類型、開始、結束、結束時的狀態、父代理
  const plan: [string, number, number, FlowAgent['status'], string?][] = [
    ['Explore', 2, 15, 'completed'],
    ['Explore', 20, 43, 'completed'],
    ['Explore', 20, 50, 'completed'],
    ['general-purpose', 20, 73, 'completed'],
    ['Explore', 26, 58, 'completed', 'a4'],
    ['Explore', 80, 90, 'stopped'],
  ]
  const agents: FlowAgent[] = []
  plan.forEach(([type, s, e, end, parentId], i) => {
    if (s > now) return
    const done = e <= now
    agents.push({
      id: `a${i + 1}`,
      description: n.agents[i]!,
      type,
      parentId,
      status: done ? end : 'running',
      startedAt: at(s),
      endedAt: done ? at(e) : undefined,
      summary: done && end === 'completed' ? n.summaries[i] : undefined,
    })
  })
  return { tasks, agents, now: at(now), main: running ? { tool: toolWord('Agent', lang) } : undefined, theme, place: 'agent-flow', lang }
}
