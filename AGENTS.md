# KISAutoTrade — Codex 에이전트 가이드

> 작업 전 이 파일을 읽고 시작한다.  
> 상세 정보는 아래 링크의 문서를 참조한다.

---

## 빠른 참조

| 항목 | 경로 |
|------|------|
| 디렉토리 맵 + 아키텍처 | `docs/project-map.md` |
| 에이전트 코드 탐색 도구 운영 | `docs/agent-tooling.md` |
| 개선 백로그 | [docs/todo.md](docs/todo.md) |
| 결정·검증 대기 | [docs/pending.md](docs/pending.md) |
| 완료·경과 이력 | [docs/completed-history.md](docs/completed-history.md) |
| IPC 커맨드 목록 (35개+) | `docs/ipc-commands.md` |
| 코딩 가이드 (AppState·IPC·데몬) | `docs/coding-guide.md` |
| KIS API 스킬 | `.github/skills/kis-api/SKILL.md` |
| Toss API 스킬 | `.github/skills/toss-api/SKILL.md` |
| Rust 코딩 스킬 | `.github/skills/rust-skills/SKILL.md` |
| React/Tauri 성능 스킬 | `.github/skills/react-best-practices/SKILL.md` |
| Frontend FSD 스킬 | `.github/skills/frontend-fsd/SKILL.md` |
| UI 컨벤션 스킬 | `.github/skills/ui-conventions/SKILL.md` |
| Codex 상세 지침 | `.github/codex-instructions.md` |
| Copilot 호환 지침 | `.github/copilot-instructions.md` |
| Claude Code 지침 (AGENTS.md import) | `CLAUDE.md` |
| Codex 프로젝트 브리지 스킬 | `.codex/skills/kisautotrade-*` |
| Codex 프로젝트 서브 에이전트 | `.codex/agents/*.toml` |
| Copilot 호환 서브 에이전트 | `.github/agents/*.agent.md` |
| Claude Code 프로젝트 브리지 스킬 | `.claude/skills/kisautotrade-*` |

---

## 핵심 파일 경로

| 역할 | 파일 |
|------|------|
| Tauri IPC 커맨드 + AppState | `src-tauri/src/commands.rs` |
| 백그라운드 데몬 + Builder | `src-tauri/src/lib.rs` |
| KIS REST Client | `src-tauri/src/api/rest.rs` |
| 전략 엔진 | `src-tauri/src/trading/strategy.rs` |
| React 훅 (TanStack Query) | `src/api/hooks.ts` |
| TypeScript 타입 미러 | `src/api/types.ts` |
| invoke() 래퍼 | `src/api/commands.ts` |

---

## 빌드 / 검증

```powershell
cd src-tauri; cargo check            # Rust 빠른 검증
cd ..; npx tsc --noEmit              # TypeScript 타입 체크
npm run check:graphify               # 코드 그래프 freshness 검사
npm run check:project-map            # 파일/모듈 구조 문서 drift 검사
# UI 시각/상호작용 위험 변경: npm run test:e2e 또는 focused Playwright spec 실행
```

**경고 0개** 달성 후 완료 보고.

---

## Codex 작업 원칙

- 사용자가 다른 언어를 명시적으로 요청하지 않으면 진행 상황·질문·최종 안내와 에이전트 간 위임·검토 메시지는 한국어로 작성한다. 코드·명령·파일/심볼명과 필요한 영어 기술 용어는 원문을 유지한다. 전송 전에 한국어·영어 외의 불필요한 자연어가 섞이지 않았는지 문장 전체를 점검한다. 검토 결과를 전달할 때도 같은 기준을 적용하며, 이미 출력했다면 해당 내용을 즉시 한국어로 다시 안내한다.
- 루트 문서는 `README.md`, `AGENTS.md`, `CLAUDE.md`를 유지하고 일반 운영·설계·할일 문서와 라이선스(`docs/LICENSE`)는 `docs/`에 둔다. 코드로 가능한 작업은 `docs/todo.md`, 결정·자료 대기는 `docs/pending.md`, 완료·중간 경과는 `docs/completed-history.md`의 같은 ID에 간략히 합친다. 도구가 요구하는 `.github/`, `.codex/`, `.claude/`, `.serena/` 진입 설정·스킬 경로는 유지한다.
- 새 문서보다 기존 정본 갱신을 우선한다. 날짜별 작업·검증·인수인계 보고서를 만들지 않는다. 새 파일은 기존 정본으로 담을 수 없는 독립 책임/수명이 있을 때만 생성 사유·소유자·진입 링크를 정하고, 종료 시 고유 결정·검증/미검증 근거를 이력으로 합친다. [문서 소유권과 기록 규칙](docs/agent-tooling.md#문서-소유권과-기록-규칙)을 따른다.
- `.env`, `secure_config.json`, `profiles.json`은 읽지 않는다.
- 코드 변경 전 현재 구현을 먼저 검색하고, 기존 패턴을 우선한다.
- 작업별 검증과 리뷰·문서 게이트가 완료되면 변경을 커밋하고 현재 브랜치를 origin에 푸시한다. 캐시·민감 파일은 제외하며 강제 푸시는 하지 않는다. (사용자 지시: 2026-10-03)
- 교차 모듈 심볼 변경은 `symbol_navigator`에게 Serena 참조 추적을 위임한다.
- 파일 추가·이동·삭제 또는 구조 변경은 `project_mapper`에게 프로젝트 맵 pass를 위임한다.
- 중복 helper 후보는 `helper_curator`에게 Graphify 후보 탐색과 Serena 참조 검증을 위임하고, 실제 동등성이 확인된 경우에만 공용 유틸로 승격한다.
- 주식 전략 연구는 `stock_analyst`에게 생산 replay 결과의 비용·손익·표본 해석을 감사하도록 위임한다. 실제 자료/fixture와 평가 불가를 구분하고 기존 TODO에 근거·완료 조건을 기록한다. 역할은 주문·자동매매 시작·민감 계정 접근을 맡지 않는다.
- UI/UX 검토는 `ui_ux_expert` (`.codex/agents/ui_ux_expert.toml`)에게 화면·흐름·접근성 감사를 위임한다. 실제 mock/offline 관측·코드 추론·미검증을 구분하고 기존 TODO의 근거·영향·완료 기준으로 합친다. 역할 설정은 UI 구현·실거래·계좌/자격증명 접근 권한을 부여하지 않는다. 사용법은 [역할 운영](docs/agent-tooling.md#uiux-전문가-사용)을 따른다.
- KIS API 동작·TR-ID·제한사항은 추측하지 말고 공식 포털 또는 `koreainvestment/open-trading-api` 샘플로 확인한다.
- 새 IPC 커맨드는 Rust command, `lib.rs` 등록, TypeScript 타입/래퍼/훅, 문서를 함께 갱신한다.
- 반복 매매·손실 방지 관련 변경은 `docs/todo.md`와 관련 스킬 문서에 남긴다.
- Copilot 호환 지침과 `.github/skills/**`의 원본 스킬은 프로젝트 브리지 스킬(`.codex/skills/kisautotrade-*`)을 통해 재사용한다. Codex 런타임이 계정 스킬만 읽는 경우 `scripts/sync-codex-skills.ps1`로 동기화한다. 원본은 저장소의 `.github/skills/**/SKILL.md`로 유지한다.
- 코드 리뷰 또는 문서 업데이트 조건이 충족되면 `.github/codex-instructions.md`의 위임 게이트를 따른다. subagent 도구가 있으면 review/documentation pass를 위임하고, 도구가 없으면 같은 체크리스트를 직접 수행한 뒤 다음 턴용 위임 프롬프트를 최종 보고에 남긴다.

---

## 최근 변경 요약

> 전체 이력은 `git log --oneline`. 여기는 최근 5건만 유지.

| 날짜 | 한줄 요약 |
|------|----------|
| 2026-11-25 | [코드 작업](docs/todo.md)과 [대기·복귀 조건](docs/pending.md) 분리, 섹터 세 계좌의 [관측가격 모의 정산](docs/completed-history.md#p2-sector-01-paper-execution) 구현 |
| 2026-11-07 | 선택 계좌 예산 저장·캐시 신뢰 복구와 모의/실전 전환 회귀 보강; Rust969/E2E41 통과·원장 모드 이관/native 미완료·[근거](docs/completed-history.md#p1-scope-01) |
| 2026-11-07 | 단일 활성 계좌·위험 동작 확인 방향과 정규장/DST·KIS/Toss 수집 후속을 TODO에 반영; 구현·실거래 미실행·[근거](docs/completed-history.md#simulation-plan-20261107) |
| 2026-11-06 | 검증형 유지·브로커 차트가격 근사/명시 시세 수집 추가; KIS20일 가격장부 실측·총수익/기업행위/native화면 미검증·[정본](docs/completed-history.md#p2-sector-01-broker-chart) |
| 2026-11-06 | Simulation 메뉴·공유3탭 통합; 운영 조회/제어와 가상USD 계산·명시 시세 수집 범위 분리·[정본](docs/user-guide.md#섹터-etf-기본방어공격-비교) |

## 운영 문서 스택

작업 전 변경 성격에 맞춰 다음 운영 문서를 함께 확인한다.

- [`docs/MASTER_PLAN.html`](docs/MASTER_PLAN.html): 사람용 단계 계획과 금융 안전 게이트
- [`docs/PROJECT_MAP.md`](docs/PROJECT_MAP.md): 작업별 시작 파일과 핵심 경로
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): React/Tauri/Axum/주문·리스크·저장 경계
- [`docs/HARNESS_MAP.md`](docs/HARNESS_MAP.md): 변경 유형별 검증 명령
- [문서 소유권과 기록 규칙](docs/agent-tooling.md#문서-소유권과-기록-규칙): 정본 선택·열린 작업·간략 이력의 기록 기준

기존 상세 자료인 `docs/project-map.md`, `docs/agent-tooling.md`, `docs/ipc-commands.md`, `docs/coding-guide.md`는 계속 유효하다. Serena는 공용 타입, IPC, 주문, 리스크의 실제 참조 범위를 확인해야 할 때만 사용하고, Graphify는 호출 계층이나 공용 helper를 바꾸는 구조 리팩터링 때만 사용한다. 금융 안전 규칙과 provider 경계는 도구 사용 여부와 관계없이 항상 우선한다.
