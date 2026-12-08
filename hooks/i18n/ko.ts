// Korean. Keys and shapes follow zh-TW.ts (Words); wording follows demo/intro.ko.md and the translation glossary.
import type { AgentStatus, TaskStatus, Theme, Zoom } from '../../types'

import type { Words } from './zh-TW'

export default {
  htmlLang: 'ko',
  stamp: 'seal',

  themes: { official: '공문', blueprint: '청사진', standard: '표준 Git 브랜치 그래프', gitlog: 'git log', pert: '크리티컬 패스', pcb: '회로 기판' } as Record<Theme, string>,
  zooms: { S: '작게', M: '보통', L: '크게', XL: '아주 크게' } as Record<Zoom, string>,

  status: { running: '실행 중', completed: '보고 완료', failed: '실패', stopped: '중단됨' } as Record<AgentStatus, string>,
  taskStatus: { pending: '할 일', in_progress: '진행 중', completed: '완료' } as Record<TaskStatus, string>,
  end: {
    official: { completed: '보고', failed: '반려', stopped: '철회' },
    blueprint: { completed: '보고', failed: '실패', stopped: '중단됨' },
    standard: { completed: '보고', failed: '실패', stopped: '중단됨' },
    gitlog: { completed: '보고', failed: '실패', stopped: '중단됨' },
    pert: { completed: '반환', failed: '중단', stopped: '정지' },
    pcb: { completed: '보고', failed: '실패', stopped: '중단됨' },
  },
  closed: '종결',

  blocks: {
    official: { tasks: '처리 사항', graph: '결재 흐름', results: '결재 의견' },
    blueprint: { tasks: '작업', graph: '브랜치 그래프', results: '결과' },
    standard: { tasks: '작업', graph: '브랜치', results: '결과' },
    gitlog: { tasks: '# 작업', graph: '# 브랜치', results: '# 보고' },
    pert: { tasks: '작업', graph: '네트워크 다이어그램', results: '보고' },
    pcb: { tasks: '작업', graph: '배선', results: '보고' },
  },

  tools: {
    Read: '파일 읽는 중',
    Edit: '파일 편집 중',
    MultiEdit: '파일 편집 중',
    Write: '파일 편집 중',
    NotebookEdit: '파일 편집 중',
    Bash: '명령 실행 중',
    Agent: '에이전트 보내는 중',
    Task: '에이전트 보내는 중',
    Grep: '검색 중',
    Glob: '검색 중',
    WebFetch: '웹 찾아보는 중',
    WebSearch: '웹 찾아보는 중',
    TaskCreate: '작업 갱신 중',
    TaskUpdate: '작업 갱신 중',
    TodoWrite: '작업 갱신 중',
    mcp__ccd_turn__update_plan: '작업 갱신 중',
  } as Record<string, string>,
  toolOther: '도구 사용 중',
  mainLabel: (tool: string) => tool || '생각 중',

  roles: {
    Explore: { name: '탐색', note: '자료 찾기' },
    'general-purpose': { name: '범용', note: '무엇이든 함' },
    Plan: { name: '계획', note: '계획 세우기' },
  } as Record<string, { name: string; note: string }>,
  roleEntry: (name: string, type: string, note: string) => `${name} = ${type} (${note})`,

  listNumber: (i: number) => `${i + 1}.`,
  eventNumber: (i: number) => `${i + 1}`,
  list: (items: string[]) => items.join(', '),

  mainName: '메인 세션',
  now: '지금',
  emptyNote: '메인 세션이 줄기입니다. 에이전트를 보내면 브랜치가 하나 갈라지고, 보고하면 다시 병합됩니다.',

  headline: {
    parallel: (n: number) => `에이전트 ${n}개 동시 실행 중`,
    oneRunning: (role: string, since: string) => `${role} 실행 중 · ${since}`,
    failedAlert: (n: number, why: string) => `에이전트 ${n}개 실패: ${why}`,
    stoppedAlert: (n: number, why: string) => `에이전트 ${n}개 중단됨: ${why}`,
    report: (role: string, status: string, why: string) => `${role}${status ? ` (${status})` : ''}: ${why}`,
    allDone: '모두 완료',
    doneMeta: (tasks: number, agents: number, dur: string, failed: number) =>
      `작업 ${tasks}개${agents ? ` · 에이전트 ${agents}개 보냄` : ''}${dur ? ` · 소요 ${dur}` : ''}${failed ? ` (그중 ${failed}개 실패)` : ''}`,
    mainBusy: (since: string) => `메인 세션 처리 중${since ? ` · ${since}` : ''}`,
    parallelTasks: (n: number, total: number) => `작업 ${n}개 병렬 진행 (전체 ${total}개)`,
    taskOf: (num: number, total: number) => `작업 ${num}/${total}`,
    doneOf: (done: number, total: number) => `작업 ${done}/${total}개 완료`,
    mainSolo: '메인 세션 단독 작업 중, 보낸 에이전트 없음',
    allEnded: (n: number) => (n === 1 ? '보낸 에이전트가 끝났습니다' : `보낸 에이전트 ${n}개가 모두 끝났습니다`),
    nothing: '아직 작업도 에이전트도 없습니다',
    idle: '대기 중',
  },

  fold: {
    none: '보낸 에이전트 없음',
    allReported: (n: number) => (n === 1 ? '에이전트 1개 보고 완료' : `에이전트 ${n}개 모두 보고 완료`),
    failed: (n: number) => `${n}개 실패`,
    stopped: (n: number) => `${n}개 중단됨`,
    short: (n: number, bad: string) => `에이전트 ${n}개 · ${bad}`,
    long: (n: number, bad: string) => `에이전트 ${n}개 보냄 (${bad})`,
  },

  graph: {
    mergedLanes: (n: number, roles: string) => `맨 오른쪽 브랜치에 ${n}개 합침: ${roles}`,
    oneRunning: '에이전트 1개 실행 중',
    numbered: (num: number, subject: string) => `${num}. ${subject}`,
    pertTitle: (num: string, subject: string) => `${num} ${subject}`,
    taskDoing: (time: string) => `진행 중 ${time}`,
    agentRunning: (time: string) => `실행 중 ${time}`,
    nowMark: '  ← 지금',
    merge: (who: string) => `병합 ${who}`,
    failed: (who: string, why: string) => `${who} 실패: ${why}`,
    noReason: '사유 없음',
    stopped: (who: string) => `^C ${who} (중단됨)`,
    crit: '크리티컬',
    tentative: '잠정 크리티컬',
    float: (t: string) => `여유 ${t}`,
    ends: {
      official: { completed: '보고', failed: '실패', stopped: '중단됨' },
      blueprint: { completed: '보고', failed: '실패', stopped: '중단됨' },
      standard: { completed: '보고', failed: '실패', stopped: '중단됨' },
      gitlog: { completed: '보고', failed: '실패', stopped: '중단됨' },
      pert: { completed: '반환', failed: '중단 (실패)', stopped: '정지' },
      pcb: { completed: '보고', failed: '단선 (실패)', stopped: '냉납 (중단됨)' },
    },
    olderHidden: '이전 항목 생략',
    tasksHidden: (before: number, after: number) => `${[before ? `앞 ${before}개` : '', after ? `뒤 ${after}개` : ''].filter(Boolean).join(', ')} 생략`,
  },

  band: {
    now: (title: string) => `지금: ${title}`,
    signedAt: (place: string) => `${place}에서 결재`,
    bottleneck: (names: string, live: boolean) => `${live ? '지금 이번 묶음을 붙잡고 있는 것' : '이번 묶음을 붙잡은 것'}: ${names}${live ? ' (잠정)' : ''}`,
    totalTime: (total: string, segs: number) => `총 소요 ${total}${segs ? ` · 크리티컬 패스 ${segs}구간` : ''}`,
    critTime: (total: string, most: string) => `크리티컬 패스 ${total}${most ? ` · 나머지 작업은 최대 ${most} 늦어도 됨` : ''}`,
  },

  tasks: { empty: '아직 작업 목록이 없습니다.' },

  results: {
    newestFirst: '최신순',
    empty: '에이전트가 보고하면 요약과 실패 사유가 여기에 표시됩니다.',
    more: (n: number) => `이전 보고 ${n}건 더 있음`,
    pertFailed: '중단: ',
    pertStopped: '정지: ',
  },

  titleBlock: { project: '프로젝트', local: '로컬', tasks: '작업', sent: '보냄', time: '소요', failed: '실패' },

  legend: {
    official: { trunk: '줄기 = 메인 세션', branch: '브랜치 = 보낸 에이전트, 하나마다 한 색', doing: '진행 중인 작업', done: '완료된 작업', running: '실행 중', seal: '붉은 도장 = 보고 완료', reject: '반려 = 실패', withdraw: '철회 = 중단됨' },
    pert: { crit: '크리티컬 패스 (묶음이 끝나는 때를 결정, 줄기 = 메인 세션)', normal: '나머지 작업', tentative: '잠정 크리티컬 패스 (아직 실행 중)', event: '이벤트', failed: '중단 = 실패', stopped: '정지', float: '여유 시간 = 전체를 늦추지 않고 늦어도 되는 시간' },
    pcb: { trunk: 'U1 줄기 = 메인 세션', trace: '배선 = 보낸 에이전트', joint: '납땜 = 보고 완료', led: 'LED = 실행 중', open: '단선 = 실패', cold: '냉납 = 정지', bottom: '뒷면 배선 (점선)' },
    blueprint: { trunk: '줄기 = 메인 세션', colors: '브랜치마다 한 색', running: '실행 중 (굵게)', done: '보고 완료 (가늘고 흐리게)', failed: '수정 빨강 = 실패', stopped: '호박색 = 중단됨', dim: '소요 시간 치수선', dot: '작업 지점' },
    standard: { trunk: '줄기 = 메인 세션', colors: '브랜치마다 한 색', merge: '병합 지점 = 보고 완료', running: '실행 중 (속 빈 원)', failed: '실패', stopped: '중단됨', dot: '작업 지점' },
    gitlog: ['# * 보고 / 병합', '█ 실행 중', '! 실패', 'x 중단 (^C)', '| 줄기 = 메인 세션', '/ \\ _ 파견과 병합, 브랜치마다 한 색'],
    gap: '\u2002\u2002',
    roles: '역할:',
  },

  alt: {
    who: (role: string, desc: string) => `${role} "${desc}"`,
    fromParent: (who: string) => `${who}에서 갈라짐`,
    fromTrunk: '줄기에서 갈라짐',
    merged: (into: string) => `${into}(으)로 다시 병합됨`,
    trunk: '줄기',
    upper: '상위 브랜치',
    notMerged: (status: string) => `${status}, 병합되지 않음`,
    branch: (who: string, src: string, end: string) => `${who} ${src}, ${end}`,
    branchSep: '; ',
    task: (num: number, subject: string, status: string) => `${num} ${subject} (${status})`,
    whole: (p: { main: string; live: boolean; title: string; meta: string; tasks: string; branches: string; alert: string }) =>
      `Agent Flow: ${p.main ? `메인 세션: ${p.main}. ` : ''}${p.live ? `지금 "${p.title}"` : p.title} (${p.meta})${p.tasks ? `. 작업: ${p.tasks}` : ''}${p.branches ? `. 브랜치: ${p.branches}` : ''}${p.alert ? `. ${p.alert}` : ''}`,
  },

  termLegend: {
    official: '최신이 맨 위  ╰● 메인 세션 (시작점)  ├● 완료된 작업  ├◉ 진행 중인 작업  ├─╯ 에이전트 보냄 (브랜치마다 한 색)  ├─╮ 붉은색 = 보고 (병합)  ✗ 반려 = 실패  ■ 철회 = 중단됨 (둘 다 병합 안 됨)',
    blueprint: '최신이 맨 위  ╰● 메인 세션 (시작점)  ├● 완료된 작업  ├◉ 진행 중인 작업  ├─╯ 에이전트 보냄  ├─╮ 보고 (병합)  브랜치마다 한 색: 밝은 선 = 실행 중, 흐린 선 = 끝남  ✗ 실패  ■ 중단됨 (병합 안 됨)',
    standard: '최신이 맨 위  ╰● 메인 세션 (시작점)  ├● 완료된 작업  ├◉ 진행 중인 작업  ├─╯ 에이전트 보냄  ├─╮ 보고 (병합)  브랜치마다 한 색  ✗ 실패  ■ 중단됨 (병합 안 됨)',
    gitlog: '최신이 맨 위  ╰● 메인 세션 (시작점)  ├● 완료된 작업  ├◉ 진행 중인 작업  ├─╯ 에이전트 보냄  ├─╮ 보고 (병합)  브랜치마다 한 색  ✗ 실패  ■ 중단됨 (병합 안 됨)',
    pert: '최신이 맨 위  ╰● 메인 세션 (시작점, 줄기가 크리티컬 패스)  ├● 완료된 작업  ├◉ 진행 중인 작업  ├─╯ 에이전트 보냄  ├─╮ 반환 (병합)  ✗ 중단 = 실패  ■ 정지 (병합 안 됨)',
    pcb: '최신이 맨 위  ╰● 메인 세션 (U1)  ├● 완료된 작업  ├◉ 진행 중인 작업  ├─╯ 에이전트 보냄 (배선)  ├─╮ 보고 (납땜)  ✗ 실패 (단선)  ■ 중단됨 (냉납)',
  } as Record<Theme, string>,

  term: {
    now: (title: string) => `지금  ${title}`,
    latest: '최근 보고  ',
    roles: (list: string[]) => `역할  ${list.join('  ')}`,
  },

  pane: {
    pausedTitle: 'Agent Flow 일시 정지됨',
    pausedNote: '작업과 에이전트를 기록하지 않습니다. /agent-flow를 입력하면 재개합니다.',
    busy: '진행 중',
    idle: '대기 중',
    main: (label: string) => `메인 세션: ${label}`,
  },

  commands: {
    agentFlow: { description: 'Agent Flow 패널을 엽니다 (작업, 에이전트 작업 흐름, 진행 상황). "off"를 붙이면 기록을 일시 정지하고 패널을 닫으며, 다시 실행하면 재개합니다', argumentHint: '[on|off]' },
    zoom: { description: 'Agent Flow 글자 크기를 바꿉니다: s, m, l, xl 또는 + / -', argumentHint: '[+|-|s|m|l|xl]' },
    reset: { description: 'Agent Flow 패널에 기록된 작업과 에이전트를 지웁니다' },
    theme: { description: 'Agent Flow 테마를 바꿉니다: official, blueprint, standard, gitlog, pert, pcb. 인수 없이 실행하면 다음 테마로 넘어갑니다', argumentHint: '[official|blueprint|standard|gitlog|pert|pcb]' },
    lang: { description: 'Agent Flow 패널 언어를 바꿉니다. auto는 Claude Code의 language 설정을, 없으면 시스템 언어를 따릅니다', argumentHint: '[zh-TW|en|es|fr|de|pt-BR|ja|ko|auto]' },
  },

  replies: {
    switchUnknown: (arg: string) => `"${arg}"을(를) 알 수 없습니다. 켜기, 끄기(또는 on, off)를 쓰세요. 인수 없이 실행하면 패널이 열립니다.`,
    alreadyPaused: 'Agent Flow는 이미 일시 정지 상태입니다. /agent-flow를 입력하면 재개합니다.',
    paused: 'Agent Flow 일시 정지: 패널을 닫고 작업과 에이전트 기록을 멈췄습니다 (새로 연 세션도 일시 정지 상태를 유지합니다). /agent-flow를 입력하면 재개합니다.',
    resumed: 'Agent Flow 기록을 재개하고 패널을 열었습니다.',
    opened: 'Agent Flow 패널을 열었습니다.',
    zoom: (word: string, edge: 'max' | 'min' | '') => `Agent Flow 글자 크기: ${word}${edge === 'max' ? ' (최대)' : edge === 'min' ? ' (최소)' : ''}`,
    reset: 'Agent Flow를 비웠습니다.',
    themeUnknown: (arg: string) => `"${arg}"을(를) 알 수 없습니다. 공문, 청사진, 표준, git log, 크리티컬 패스, 회로 기판(또는 official, blueprint, standard, gitlog, pert, pcb)을 쓰세요.`,
    theme: (word: string) => `Agent Flow 테마: ${word}`,
    langFrom: { command: '/agent-flow-lang으로 설정', setting: 'Claude Code의 language 설정을 따름', system: '시스템 언어를 따름', default: '기본값' },
    langNow: (name: string, from: string, codes: string) => `Agent Flow 언어: ${name} (${from}). 사용 가능: ${codes}, auto (Claude Code의 language 설정, 없으면 시스템 언어를 따름).`,
    langSet: (name: string) => `Agent Flow 언어: ${name}.`,
    langAuto: (name: string, from: string) => `Agent Flow 언어를 자동으로 되돌렸습니다: ${name} (${from}).`,
    langUnknown: (arg: string, codes: string) => `"${arg}"을(를) 알 수 없습니다. ${codes} 또는 auto를 쓰세요.`,
    langNextSession: '명령어 설명은 다음 세션부터 바뀝니다.',
  },

  args: {
    themes: { official: ['공문'], blueprint: ['청사진'], standard: ['표준'], gitlog: ['깃로그', '깃 로그'], pert: ['크리티컬 패스', '크리티컬패스', '임계 경로'], pcb: ['회로 기판', '회로기판', '회로'] },
    zooms: { S: ['작게', '소'], M: ['보통', '중'], L: ['크게', '대'], XL: ['아주 크게', '특대'] },
    bigger: ['더 크게', '확대'],
    smaller: ['더 작게', '축소'],
    on: ['켜기', '켜', '열기', '재개'],
    off: ['끄기', '꺼', '일시 정지', '정지'],
  },
} satisfies Words
