# Agent Flow

[English](README.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt-BR.md) · [日本語](README.ja.md) · **한국어**

**Claude Code의 멀티 에이전트 협업을 git 브랜치 그래프로 실시간으로 그려 줍니다.**

![실행 중인 Agent Flow 패널(공문 테마): 맨 위 상태 표시줄에 "지금: 모듈 세 개 병렬 분석", 왼쪽은 처리 사항 목록, 가운데는 에이전트 4개가 동시에 실행 중인 결재 흐름 브랜치 그래프, 오른쪽은 첫 보고가 담긴 결재 의견](demo/screenshots/ko/running.png)

① 지금 진행 중인 작업과 진행률 ② 동시에 실행 중인 에이전트 수 ③ 점선 원 = 이 에이전트는 아직 실행 중 ④ 메인 세션이 직접 하고 있는 일

메인 세션이 줄기가 되고, 에이전트를 보내면 브랜치가 갈라지며, 에이전트가 보고하면 다시 병합됩니다. 병렬로 보낸 에이전트, 서브 에이전트가 다시 보낸 손자 에이전트, 중간에 멈춘 에이전트까지 모두 대화 옆의 한 패널에 그려집니다.

- **누가 무엇을 하는지 한눈에**: 작업, 브랜치 그래프, 보고가 나란히 놓이고, 가장 최근 항목이 항상 맨 위에 옵니다.
- **실시간 애니메이션**: 에이전트를 보내면 브랜치가 그려지고, 보고하면 도장이 찍히며 병합됩니다. 멈추거나 실패한 브랜치는 병합되지 않습니다.
- **6가지 테마**: 공문(`official`, 기본값), 청사진(`blueprint`), 표준 Git 브랜치 그래프(`standard`), git log(`gitlog`), 크리티컬 패스(`pert`), 회로 기판(`pcb`). `/agent-flow-theme`으로 바꿉니다(예: `/agent-flow-theme blueprint`). 인수 없이 실행하면 다음 테마로 넘어갑니다.

![같은 데모(작업 5개, 에이전트 6개 보냄, 모두 완료)를 6가지 테마로 나란히 비교: 윗줄 공문, 청사진, 표준 Git 브랜치 그래프; 아랫줄 git log, 크리티컬 패스, 회로 기판](demo/screenshots/ko/themes-compare.png)

## 데모와 소개 자료

처음이라면 [demo/intro.ko.md](demo/intro.ko.md)부터 보세요.

| 문서 | 내용 | 보는 방법 |
|---|---|---|
| [demo/intro.ko.md](demo/intro.ko.md) | 전체 소개: 다섯 영역, 브랜치 그래프 읽는 법, 6가지 테마와 범례, 시연 흐름 | GitHub에서 바로 열면 그림까지 모두 보입니다 |
| [demo/intro.ko.html](demo/intro.ko.html) | 같은 소개의 웹 버전. 옆에 목차가 있어 발표나 공유 세션에 적합합니다 | GitHub에서는 소스만 보입니다. 저장소를 clone하거나 `demo/` 폴더 전체를 내려받은 뒤 브라우저로 `demo/intro.ko.html`을 여세요 |
| [demo/showcase.ko.md](demo/showcase.ko.md) | 라이브 시연 대본: 프롬프트 하나를 붙여 넣으면 패널이 에이전트 파견, 병렬 실행, 손자 에이전트, 중단을 차례로 보여 줍니다 | GitHub에서 바로 열 수 있습니다 |

## 설치

```sh
claude plugin marketplace add zyzdev/agent-flow
claude plugin install agent-flow@agent-flow
```

Claude Code를 다시 시작하면 적용됩니다. `/agent-flow`를 입력하면 패널이 열립니다.

### 데스크톱 앱에서 설치

입력창 옆의 + → Plugins → Add marketplace를 누르고 `zyzdev/agent-flow`를 붙여 넣은 다음, 목록에서 agent-flow를 추가하세요.

### 터미널 요구 사항

터미널에서는 아래 조건을 만족해야 패널이 대화 옆에 놓입니다. 그렇지 않으면 패널이 대화 기록과 입력창 사이에 끼어 아주 낮게 표시됩니다.

- Claude Code를 전체 화면 레이아웃으로 사용: `~/.zshrc`에 `export CLAUDE_CODE_NO_FLICKER=1`을 추가하고, tmux 안에서 실행하지 마세요
- 터미널 너비는 최소 110열, 144열 이상을 권장합니다
- macOS 기본 터미널은 처음에 80열밖에 되지 않으므로 먼저 넓혀 주세요

자세한 내용과 확인 방법은 [docs/terminal.ko.md](docs/terminal.ko.md)를 참고하세요.

### 패널 언어

패널 언어는 `/agent-flow-lang`으로 정한 값이 있으면 그것을, 없으면 Claude Code의 `language` 설정을, 그것도 없으면 시스템 언어(macOS만)를 따릅니다. 어느 것도 읽을 수 없으면 영어로 표시됩니다.

직접 고르려면 `/agent-flow-lang <코드>`를 입력하세요(코드: `zh-TW`, `en`, `es`, `fr`, `de`, `pt-BR`, `ja`, `ko`). 예: `/agent-flow-lang ko`. `/agent-flow-lang auto`를 입력하면 다시 자동(Claude Code의 설정, 그다음 시스템 언어(macOS만))으로 돌아갑니다.

## 업데이트

현재 버전: **0.2.0**

```sh
claude plugin marketplace update agent-flow
claude plugin update agent-flow@agent-flow
```

Claude Code를 다시 시작하면 적용됩니다. Claude Code는 `.claude-plugin/plugin.json`의 버전 번호로 새 버전이 있는지 판단하므로, 릴리스할 때마다 버전 번호를 올려야 합니다.
