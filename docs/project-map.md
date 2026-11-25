# KISAutoTrade — 프로젝트 맵

> 이 문서는 `AGENTS.md` 에서 분리된 상세 디렉토리 맵 및 아키텍처 참조 문서입니다.

---

## 1. 전체 디렉토리 맵

아래 블록은 Git이 추적하는 파일과 `.gitignore`에 걸리지 않은 새 파일을 기준으로
자동 생성한다. `npm run project-map:update`로 갱신하고
`npm run check:project-map`으로 drift를 검사한다.

<!-- project-map:generated:start -->
<!-- 이 블록은 scripts/project-map.mjs가 생성합니다. 직접 편집하지 마세요. -->
```text
KISAutoTrade/
├── .cargo/
│   └── config.toml
├── .claude/
│   ├── skills/
│   │   ├── kisautotrade-frontend-fsd/
│   │   │   └── SKILL.md
│   │   ├── kisautotrade-kis-api/
│   │   │   └── SKILL.md
│   │   ├── kisautotrade-project/
│   │   │   └── SKILL.md
│   │   ├── kisautotrade-react/
│   │   │   └── SKILL.md
│   │   ├── kisautotrade-rust/
│   │   │   └── SKILL.md
│   │   ├── kisautotrade-toss-api/
│   │   │   └── SKILL.md
│   │   └── kisautotrade-ui/
│   │       └── SKILL.md
│   └── README.md
├── .codex/
│   ├── agents/
│   │   ├── helper_curator.toml
│   │   ├── project_mapper.toml
│   │   ├── stock_analyst.toml
│   │   ├── symbol_navigator.toml
│   │   └── ui_ux_expert.toml
│   ├── skills/
│   │   ├── kisautotrade-frontend-fsd/
│   │   │   └── SKILL.md
│   │   ├── kisautotrade-kis-api/
│   │   │   └── SKILL.md
│   │   ├── kisautotrade-project/
│   │   │   └── SKILL.md
│   │   ├── kisautotrade-react/
│   │   │   └── SKILL.md
│   │   ├── kisautotrade-rust/
│   │   │   └── SKILL.md
│   │   ├── kisautotrade-toss-api/
│   │   │   └── SKILL.md
│   │   └── kisautotrade-ui/
│   │       └── SKILL.md
│   ├── README.md
│   └── config.toml
├── .github/
│   ├── agents/
│   │   ├── helper-curator.agent.md
│   │   ├── project-map-maintainer.agent.md
│   │   └── symbol-navigator.agent.md
│   ├── skills/
│   │   ├── frontend-fsd/
│   │   │   └── SKILL.md
│   │   ├── kis-api/
│   │   │   └── SKILL.md
│   │   ├── react-best-practices/
│   │   │   └── SKILL.md
│   │   ├── rust-skills/
│   │   │   └── SKILL.md
│   │   ├── toss-api/
│   │   │   └── SKILL.md
│   │   └── ui-conventions/
│   │       └── SKILL.md
│   ├── workflows/
│   │   ├── release-gate.yml
│   │   ├── release.yml
│   │   └── security.yml
│   ├── codex-instructions.md
│   ├── copilot-instructions.md
│   └── dependabot.yml
├── .serena/
│   ├── memories/
│   │   ├── backend/
│   │   │   └── core.md
│   │   ├── frontend/
│   │   │   └── core.md
│   │   ├── conventions.md
│   │   ├── core.md
│   │   ├── memory_maintenance.md
│   │   ├── suggested_commands.md
│   │   ├── task_completion.md
│   │   └── tech_stack.md
│   ├── .gitignore
│   └── project.yml
├── .vscode/
│   ├── extensions.json
│   ├── launch.json
│   └── tasks.json
├── docs/
│   ├── research/
│   │   ├── autonomous-corrections-20261018/
│   │   │   ├── compare.py
│   │   │   ├── comparison.json
│   │   │   └── report.md
│   │   ├── consecutive-filters-20261018/
│   │   │   ├── aggregate.json
│   │   │   ├── baseline-hashes.json
│   │   │   ├── baseline_runner.rs
│   │   │   ├── continuous-results.jsonl.gz
│   │   │   ├── design.json
│   │   │   ├── long-baseline-hashes.json
│   │   │   ├── report.md
│   │   │   ├── reset-results.jsonl.gz
│   │   │   ├── run-summary.json
│   │   │   ├── runner.rs
│   │   │   ├── summary.csv
│   │   │   ├── validate.py
│   │   │   └── validation.json
│   │   ├── continuous-replay-20261018/
│   │   │   ├── aggregate.json
│   │   │   ├── baseline-hashes.json
│   │   │   ├── baseline_runner.rs
│   │   │   ├── continuous-results.jsonl.gz
│   │   │   ├── design.json
│   │   │   ├── report.md
│   │   │   ├── reset-results.jsonl.gz
│   │   │   ├── run-summary.json
│   │   │   ├── runner.rs
│   │   │   ├── summary.csv
│   │   │   ├── validate.py
│   │   │   └── validation.json
│   │   ├── deviation-policy-20261020/
│   │   │   ├── aggregate.json
│   │   │   ├── baseline-hashes.json
│   │   │   ├── baseline-run-summary.json
│   │   │   ├── baseline_runner.rs
│   │   │   ├── continuous-results.jsonl.gz
│   │   │   ├── design.json
│   │   │   ├── flat-deviation-deltas.json
│   │   │   ├── report.md
│   │   │   ├── reset-results.jsonl.gz
│   │   │   ├── run-summary.json
│   │   │   ├── runner.rs
│   │   │   ├── summary.csv
│   │   │   ├── validate.py
│   │   │   └── validation.json
│   │   ├── failed-breakout-policy-20261022/
│   │   │   ├── aggregate.json
│   │   │   ├── analyze.py
│   │   │   ├── baseline-hashes.json
│   │   │   ├── baseline-run-summary.json
│   │   │   ├── baseline-source-validation.json
│   │   │   ├── baseline_runner.rs
│   │   │   ├── continuous-results.jsonl.gz
│   │   │   ├── design.json
│   │   │   ├── flat-failed-breakout-deltas.json
│   │   │   ├── independent-audit.json
│   │   │   ├── policy-observations.json
│   │   │   ├── report.md
│   │   │   ├── reset-results.jsonl.gz
│   │   │   ├── run-summary.json
│   │   │   ├── runner.rs
│   │   │   ├── summary.csv
│   │   │   ├── validate.py
│   │   │   └── validation.json
│   │   ├── ma-cross-filters-20261020/
│   │   │   ├── aggregate.json
│   │   │   ├── baseline-hashes.json
│   │   │   ├── baseline-run-summary.json
│   │   │   ├── baseline_runner.rs
│   │   │   ├── continuous-results.jsonl.gz
│   │   │   ├── design.json
│   │   │   ├── report.md
│   │   │   ├── reset-results.jsonl.gz
│   │   │   ├── run-summary.json
│   │   │   ├── runner.rs
│   │   │   ├── summary.csv
│   │   │   ├── validate.py
│   │   │   └── validation.json
│   │   ├── mean-reversion-policy-20261020/
│   │   │   ├── aggregate.json
│   │   │   ├── baseline-hashes.json
│   │   │   ├── baseline-run-summary.json
│   │   │   ├── baseline_runner.rs
│   │   │   ├── continuous-results.jsonl.gz
│   │   │   ├── design.json
│   │   │   ├── flat-mean-reversion-deltas.json
│   │   │   ├── report.md
│   │   │   ├── reset-results.jsonl.gz
│   │   │   ├── run-summary.json
│   │   │   ├── runner.rs
│   │   │   ├── summary.csv
│   │   │   ├── validate.py
│   │   │   └── validation.json
│   │   ├── momentum-feedback-20261020/
│   │   │   ├── aggregate.json
│   │   │   ├── baseline-hashes.json
│   │   │   ├── baseline-run-summary.json
│   │   │   ├── baseline_runner.rs
│   │   │   ├── continuous-results.jsonl.gz
│   │   │   ├── design.json
│   │   │   ├── flat-momentum-deltas.json
│   │   │   ├── report.md
│   │   │   ├── reset-results.jsonl.gz
│   │   │   ├── run-summary.json
│   │   │   ├── runner.rs
│   │   │   ├── summary.csv
│   │   │   ├── validate.py
│   │   │   └── validation.json
│   │   ├── phase-walk-forward-20261029/
│   │   │   ├── aggregate.json
│   │   │   ├── design.json
│   │   │   ├── pc-compatibility-results.jsonl.gz
│   │   │   ├── report.md
│   │   │   ├── run-summary.json
│   │   │   ├── runner.rs
│   │   │   ├── summary.csv
│   │   │   ├── validate.py
│   │   │   ├── validation.json
│   │   │   └── walk-forward-results.jsonl.gz
│   │   ├── price-condition-contracts-20261029/
│   │   │   ├── aggregate.json
│   │   │   ├── continuous-results.jsonl.gz
│   │   │   ├── design.json
│   │   │   ├── report.md
│   │   │   ├── reset-results.jsonl.gz
│   │   │   ├── run-summary.json
│   │   │   ├── runner.rs
│   │   │   ├── summary.csv
│   │   │   ├── validate.py
│   │   │   └── validation.json
│   │   ├── replay-accounting-20261018/
│   │   │   ├── baseline-hashes.json
│   │   │   ├── baseline_runner.rs
│   │   │   ├── report.md
│   │   │   ├── results.json
│   │   │   ├── runner.rs
│   │   │   ├── validate.py
│   │   │   └── validation.json
│   │   ├── replay-execution-20261018/
│   │   │   ├── baseline-hashes.json
│   │   │   ├── baseline_runner.rs
│   │   │   ├── report.md
│   │   │   ├── results.json
│   │   │   ├── runner.rs
│   │   │   └── validation.json
│   │   ├── rsi-policy-20261022/
│   │   │   ├── aggregate.json
│   │   │   ├── analyze.py
│   │   │   ├── baseline-hashes.json
│   │   │   ├── baseline-run-summary.json
│   │   │   ├── baseline-source-validation.json
│   │   │   ├── baseline_runner.rs
│   │   │   ├── continuous-results.jsonl.gz
│   │   │   ├── design.json
│   │   │   ├── flat-rsi-deltas.json
│   │   │   ├── independent-audit.json
│   │   │   ├── policy-observations.json
│   │   │   ├── report.md
│   │   │   ├── reset-results.jsonl.gz
│   │   │   ├── run-summary.json
│   │   │   ├── runner.rs
│   │   │   ├── summary.csv
│   │   │   ├── validate.py
│   │   │   └── validation.json
│   │   ├── soxq-3m-20261003/
│   │   │   ├── candles.csv
│   │   │   ├── charts.html
│   │   │   ├── p1-01-cost20-results.json
│   │   │   ├── p1-01-results.json
│   │   │   ├── p1-02-results.json
│   │   │   ├── p1-03-cost20-results.json
│   │   │   ├── p1-03-results.json
│   │   │   ├── p1-04-results.json
│   │   │   ├── p1-05-results.json
│   │   │   ├── replay-input.json
│   │   │   ├── report.md
│   │   │   ├── results-cost20.json
│   │   │   ├── results.json
│   │   │   ├── runner.rs
│   │   │   └── validation.json
│   │   ├── strategy-review-20261018/
│   │   │   ├── analyze.py
│   │   │   ├── input.json
│   │   │   ├── prepare_data.py
│   │   │   ├── report.md
│   │   │   ├── results.jsonl
│   │   │   ├── runner.rs
│   │   │   ├── summary.json
│   │   │   └── validation.json
│   │   ├── strong-close-policy-20261022/
│   │   │   ├── aggregate.json
│   │   │   ├── analyze.py
│   │   │   ├── baseline-hashes.json
│   │   │   ├── baseline-run-summary.json
│   │   │   ├── baseline-source-validation.json
│   │   │   ├── baseline_runner.rs
│   │   │   ├── continuous-results.jsonl.gz
│   │   │   ├── design.json
│   │   │   ├── flat-strong-close-deltas.json
│   │   │   ├── independent-audit.json
│   │   │   ├── policy-observations.json
│   │   │   ├── report.md
│   │   │   ├── reset-results.jsonl.gz
│   │   │   ├── run-summary.json
│   │   │   ├── runner.rs
│   │   │   ├── summary.csv
│   │   │   ├── validate.py
│   │   │   └── validation.json
│   │   ├── trend-filter-policy-20261023/
│   │   │   ├── aggregate.json
│   │   │   ├── analyze.py
│   │   │   ├── baseline-hashes.json
│   │   │   ├── baseline-run-summary.json
│   │   │   ├── baseline-source-validation.json
│   │   │   ├── baseline_runner.rs
│   │   │   ├── continuous-results.jsonl.gz
│   │   │   ├── design.json
│   │   │   ├── existing-ledger-audit.json
│   │   │   ├── existing-ledger-audit.py
│   │   │   ├── flat-trend-filter-deltas.json
│   │   │   ├── independent-audit.json
│   │   │   ├── independent-audit.py
│   │   │   ├── policy-observations.json
│   │   │   ├── protocol.md
│   │   │   ├── report.md
│   │   │   ├── reset-results.jsonl.gz
│   │   │   ├── run-summary.json
│   │   │   ├── runner.rs
│   │   │   ├── summary.csv
│   │   │   ├── validate.py
│   │   │   └── validation.json
│   │   └── volatility-expansion-policy-20261022/
│   │       ├── aggregate.json
│   │       ├── analyze.py
│   │       ├── baseline-hashes.json
│   │       ├── baseline-run-summary.json
│   │       ├── baseline-source-validation.json
│   │       ├── baseline_runner.rs
│   │       ├── continuous-results.jsonl.gz
│   │       ├── design.json
│   │       ├── flat-volatility-expansion-deltas.json
│   │       ├── independent-audit.json
│   │       ├── policy-observations.json
│   │       ├── report.md
│   │       ├── reset-results.jsonl.gz
│   │       ├── run-summary.json
│   │       ├── runner.rs
│   │       ├── summary.csv
│   │       ├── validate.py
│   │       └── validation.json
│   ├── ARCHITECTURE.md
│   ├── HARNESS_MAP.md
│   ├── LICENSE
│   ├── MASTER_PLAN.html
│   ├── PROJECT_MAP.md
│   ├── agent-tooling.md
│   ├── coding-guide.md
│   ├── completed-history.md
│   ├── discord-setup-guide.md
│   ├── ipc-commands.md
│   ├── leveraged-trend-hold-parameter-guide.md
│   ├── mock-trading-e2e-checklist.md
│   ├── pending.md
│   ├── project-map.md
│   ├── release-security.md
│   ├── todo.html
│   ├── todo.md
│   ├── toss-openapi.md
│   ├── toss-readonly-small-order-checklist.md
│   └── user-guide.md
├── scripts/
│   ├── webview-smoke/
│   │   ├── bootstrap.js
│   │   ├── bootstrap.test.mjs
│   │   ├── driver.mjs
│   │   ├── fixtures.json
│   │   ├── host.rs
│   │   └── native.rs
│   ├── check-fsd-imports.mjs
│   ├── database-tls-contract.mjs
│   ├── graphify.mjs
│   ├── project-map.mjs
│   ├── release-version.mjs
│   ├── render-todo.mjs
│   ├── render-todo.test.mjs
│   ├── setup-local.sh
│   ├── sync-codex-skills.ps1
│   ├── verify-lockfiles.mjs
│   ├── verify-release-artifacts.mjs
│   └── verify-toss-openapi.mjs
├── src/
│   ├── api/
│   │   ├── accountHooks.ts
│   │   ├── backendEvents.ts
│   │   ├── brokerChartHooks.ts
│   │   ├── budgetHooks.ts
│   │   ├── budgetRecoveryHooks.ts
│   │   ├── commands.ts
│   │   ├── databaseHooks.ts
│   │   ├── historyHooks.ts
│   │   ├── hooks.ts
│   │   ├── logHooks.ts
│   │   ├── marketHooks.ts
│   │   ├── orderHooks.ts
│   │   ├── queryKeys.ts
│   │   ├── sectorDataHooks.ts
│   │   ├── sectorPortfolioHooks.ts
│   │   ├── settingsHooks.ts
│   │   ├── strategyHooks.ts
│   │   ├── tradingHooks.ts
│   │   ├── transport.ts
│   │   └── types.ts
│   ├── components/
│   │   ├── chart/
│   │   │   ├── OverseasStockChart.tsx
│   │   │   └── StockChart.tsx
│   │   ├── layout/
│   │   │   ├── AppShell.tsx
│   │   │   └── Sidebar.tsx
│   │   └── LayoutResizer.tsx
│   ├── entities/
│   │   ├── account/
│   │   │   ├── model/
│   │   │   │   └── accountStore.ts
│   │   │   └── index.ts
│   │   ├── settings/
│   │   │   ├── model/
│   │   │   │   └── settingsStore.ts
│   │   │   └── index.ts
│   │   └── trading/
│   │       ├── model/
│   │       │   └── tradingStore.ts
│   │       └── index.ts
│   ├── features/
│   │   ├── discord-notification-config/
│   │   │   └── index.ts
│   │   ├── financial-confirmation/
│   │   │   ├── index.tsx
│   │   │   └── tradingActions.ts
│   │   ├── log-filter/
│   │   │   └── index.ts
│   │   ├── strategy-configure/
│   │   │   └── index.ts
│   │   ├── strategy-toggle/
│   │   │   └── index.ts
│   │   ├── symbol-search/
│   │   │   └── index.ts
│   │   ├── trading-start-stop/
│   │   │   └── index.ts
│   │   └── README.md
│   ├── pages/
│   │   ├── dashboard/
│   │   │   ├── ui/
│   │   │   │   ├── Page.tsx
│   │   │   │   ├── orderPanels.tsx
│   │   │   │   └── tossVerificationPanel.tsx
│   │   │   └── index.ts
│   │   ├── history/
│   │   │   ├── ui/
│   │   │   │   ├── Page.tsx
│   │   │   │   └── TradeDetailsDialog.tsx
│   │   │   └── index.ts
│   │   ├── log/
│   │   │   ├── ui/
│   │   │   │   └── Page.tsx
│   │   │   └── index.ts
│   │   ├── research/
│   │   │   ├── ui/
│   │   │   │   └── ResearchPage.tsx
│   │   │   └── index.ts
│   │   ├── settings/
│   │   │   ├── ui/
│   │   │   │   ├── Page.tsx
│   │   │   │   ├── accountProfiles.tsx
│   │   │   │   ├── autoTradingBudgetSection.tsx
│   │   │   │   ├── brokerRateLimitSection.tsx
│   │   │   │   ├── budgetRecoverySection.tsx
│   │   │   │   ├── databaseManagementSection.tsx
│   │   │   │   ├── profileDialogs.tsx
│   │   │   │   ├── profileUtils.ts
│   │   │   │   ├── section.tsx
│   │   │   │   ├── settingsNavigation.tsx
│   │   │   │   └── useProfileDialogSession.ts
│   │   │   └── index.ts
│   │   ├── simulation/
│   │   │   ├── ui/
│   │   │   │   └── SimulationPage.tsx
│   │   │   └── index.ts
│   │   ├── strategy/
│   │   │   ├── model/
│   │   │   │   ├── candlePageCollector.ts
│   │   │   │   ├── experimentStore.ts
│   │   │   │   ├── sectorDataPreparation.ts
│   │   │   │   └── sectorPortfolioInput.ts
│   │   │   ├── ui/
│   │   │   │   ├── Page.tsx
│   │   │   │   ├── SectorDataPreparationPanel.tsx
│   │   │   │   ├── SectorPaperComparison.tsx
│   │   │   │   ├── SectorPortfolioPanel.tsx
│   │   │   │   ├── SectorPortfolioResults.tsx
│   │   │   │   ├── StockSearchResults.tsx
│   │   │   │   ├── StrategyUsSearch.tsx
│   │   │   │   ├── bollingerControls.tsx
│   │   │   │   ├── consecutiveEntryControls.tsx
│   │   │   │   ├── consecutiveEntryPreparation.tsx
│   │   │   │   ├── continuousReplayPanel.tsx
│   │   │   │   ├── deviationControls.tsx
│   │   │   │   ├── failedBreakoutControls.tsx
│   │   │   │   ├── failedBreakoutPreparation.tsx
│   │   │   │   ├── leveragedTrendHoldEditorPanel.tsx
│   │   │   │   ├── leveragedTrendHoldPreviewChart.tsx
│   │   │   │   ├── leveragedTrendHoldPreviewPanel.tsx
│   │   │   │   ├── leveragedTrendHoldTickerPicker.tsx
│   │   │   │   ├── lthCollectionSummaryPanel.tsx
│   │   │   │   ├── lthMinuteTimingPanel.tsx
│   │   │   │   ├── maCrossEntryControls.tsx
│   │   │   │   ├── maCrossEntryPreparation.tsx
│   │   │   │   ├── meanReversionControls.tsx
│   │   │   │   ├── momentumEntryControls.tsx
│   │   │   │   ├── priceConditionEditorPanel.tsx
│   │   │   │   ├── rsiControls.tsx
│   │   │   │   ├── strategyAccountingPanel.tsx
│   │   │   │   ├── strategyMetadata.ts
│   │   │   │   ├── strategyPhaseResults.tsx
│   │   │   │   ├── strategyPolicyControls.tsx
│   │   │   │   ├── strategyPreviewPanel.tsx
│   │   │   │   ├── strategyResearchPanel.tsx
│   │   │   │   ├── strongCloseControls.tsx
│   │   │   │   ├── strongClosePreparation.tsx
│   │   │   │   ├── trendFilterControls.tsx
│   │   │   │   ├── useLeveragedTrendHoldEditorModel.ts
│   │   │   │   ├── useLthResearchJob.ts
│   │   │   │   ├── useStrategyUsSearch.ts
│   │   │   │   ├── volatilityExpansionControls.tsx
│   │   │   │   └── volatilityExpansionPreparation.tsx
│   │   │   └── index.ts
│   │   └── trading/
│   │       ├── ui/
│   │       │   ├── Page.tsx
│   │       │   ├── kisPanels.tsx
│   │       │   ├── tossPanels.tsx
│   │       │   ├── tradingOrderForm.tsx
│   │       │   └── useTradingOrderModel.ts
│   │       └── index.ts
│   ├── router/
│   │   └── index.ts
│   ├── scheduler/
│   │   └── index.ts
│   ├── shared/
│   │   ├── api/
│   │   │   ├── brokerChartCommands.ts
│   │   │   ├── brokerChartTypes.ts
│   │   │   ├── budgetRecoveryCommands.ts
│   │   │   ├── budgetRecoveryTypes.ts
│   │   │   ├── candlePageTypes.ts
│   │   │   ├── commands.ts
│   │   │   ├── databaseCommands.ts
│   │   │   ├── databaseTypes.ts
│   │   │   ├── index.ts
│   │   │   ├── liveDailyHistoryTypes.ts
│   │   │   ├── sectorDataCommands.ts
│   │   │   ├── sectorDataTypes.ts
│   │   │   ├── sectorPortfolioCommands.ts
│   │   │   ├── sectorPortfolioTypes.ts
│   │   │   ├── strategyResearchTypes.ts
│   │   │   ├── transport.ts
│   │   │   └── types.ts
│   │   ├── config/
│   │   │   ├── scheduler/
│   │   │   │   └── index.ts
│   │   │   └── theme/
│   │   │       └── index.ts
│   │   ├── lib/
│   │   │   ├── draftMap.ts
│   │   │   ├── formatters.ts
│   │   │   ├── index.ts
│   │   │   ├── keyedRequestGate.ts
│   │   │   ├── numberDraft.ts
│   │   │   ├── pageFocusNavigation.ts
│   │   │   ├── persistentLayout.ts
│   │   │   ├── resultButtonNavigation.ts
│   │   │   └── searchKeyboard.ts
│   │   └── ui/
│   │       ├── BrokerScopeIndicator.tsx
│   │       ├── LayoutResizer.tsx
│   │       ├── LiveDailyHistoryPanel.tsx
│   │       ├── ProviderTraceChips.tsx
│   │       ├── QueryStatusSummary.tsx
│   │       ├── RowSelectionButton.tsx
│   │       ├── TradingHealthPanel.tsx
│   │       └── index.ts
│   ├── store/
│   │   ├── accountStore.ts
│   │   ├── settingsStore.ts
│   │   └── tradingStore.ts
│   ├── theme/
│   │   └── index.ts
│   ├── widgets/
│   │   ├── app-shell/
│   │   │   ├── ui/
│   │   │   │   ├── AppShell.tsx
│   │   │   │   └── SimulationOperatingStatus.tsx
│   │   │   └── index.ts
│   │   ├── sector-portfolio/
│   │   │   ├── model/
│   │   │   │   ├── backtestPeriod.ts
│   │   │   │   ├── brokerChartInput.ts
│   │   │   │   ├── sectorDataPreparation.ts
│   │   │   │   └── sectorPortfolioInput.ts
│   │   │   ├── ui/
│   │   │   │   ├── BrokerChartPortfolioPanel.tsx
│   │   │   │   ├── SectorDataPreparationPanel.tsx
│   │   │   │   ├── SectorPaperComparison.tsx
│   │   │   │   ├── SectorPortfolioHistory.tsx
│   │   │   │   ├── SectorPortfolioPanel.tsx
│   │   │   │   └── SectorPortfolioResults.tsx
│   │   │   └── index.ts
│   │   ├── sidebar/
│   │   │   ├── ui/
│   │   │   │   └── Sidebar.tsx
│   │   │   └── index.ts
│   │   └── stock-chart/
│   │       ├── ui/
│   │       │   ├── CandleDataSummary.tsx
│   │       │   ├── OverseasStockChart.tsx
│   │       │   └── StockChart.tsx
│   │       └── index.ts
│   └── main.tsx
├── src-tauri/
│   ├── examples/
│   │   ├── broker_chart_collect.rs
│   │   ├── broker_chart_price_replay.rs
│   │   ├── sector_data_prepare.rs
│   │   └── sector_portfolio_replay.rs
│   ├── icons/
│   │   ├── android/
│   │   │   ├── mipmap-anydpi-v26/
│   │   │   │   └── ic_launcher.xml
│   │   │   ├── mipmap-hdpi/
│   │   │   │   ├── ic_launcher.png
│   │   │   │   ├── ic_launcher_foreground.png
│   │   │   │   └── ic_launcher_round.png
│   │   │   ├── mipmap-mdpi/
│   │   │   │   ├── ic_launcher.png
│   │   │   │   ├── ic_launcher_foreground.png
│   │   │   │   └── ic_launcher_round.png
│   │   │   ├── mipmap-xhdpi/
│   │   │   │   ├── ic_launcher.png
│   │   │   │   ├── ic_launcher_foreground.png
│   │   │   │   └── ic_launcher_round.png
│   │   │   ├── mipmap-xxhdpi/
│   │   │   │   ├── ic_launcher.png
│   │   │   │   ├── ic_launcher_foreground.png
│   │   │   │   └── ic_launcher_round.png
│   │   │   ├── mipmap-xxxhdpi/
│   │   │   │   ├── ic_launcher.png
│   │   │   │   ├── ic_launcher_foreground.png
│   │   │   │   └── ic_launcher_round.png
│   │   │   └── values/
│   │   │       └── ic_launcher_background.xml
│   │   ├── ios/
│   │   │   ├── AppIcon-20x20@1x.png
│   │   │   ├── AppIcon-20x20@2x-1.png
│   │   │   ├── AppIcon-20x20@2x.png
│   │   │   ├── AppIcon-20x20@3x.png
│   │   │   ├── AppIcon-29x29@1x.png
│   │   │   ├── AppIcon-29x29@2x-1.png
│   │   │   ├── AppIcon-29x29@2x.png
│   │   │   ├── AppIcon-29x29@3x.png
│   │   │   ├── AppIcon-40x40@1x.png
│   │   │   ├── AppIcon-40x40@2x-1.png
│   │   │   ├── AppIcon-40x40@2x.png
│   │   │   ├── AppIcon-40x40@3x.png
│   │   │   ├── AppIcon-512@2x.png
│   │   │   ├── AppIcon-60x60@2x.png
│   │   │   ├── AppIcon-60x60@3x.png
│   │   │   ├── AppIcon-76x76@1x.png
│   │   │   ├── AppIcon-76x76@2x.png
│   │   │   └── AppIcon-83.5x83.5@2x.png
│   │   ├── 128x128.png
│   │   ├── 128x128@2x.png
│   │   ├── 32x32.png
│   │   ├── 64x64.png
│   │   ├── Square107x107Logo.png
│   │   ├── Square142x142Logo.png
│   │   ├── Square150x150Logo.png
│   │   ├── Square284x284Logo.png
│   │   ├── Square30x30Logo.png
│   │   ├── Square310x310Logo.png
│   │   ├── Square44x44Logo.png
│   │   ├── Square71x71Logo.png
│   │   ├── Square89x89Logo.png
│   │   ├── StoreLogo.png
│   │   ├── icon.icns
│   │   ├── icon.ico
│   │   ├── icon.png
│   │   └── icon.svg
│   ├── src/
│   │   ├── api/
│   │   │   ├── rest/
│   │   │   │   ├── chart.rs
│   │   │   │   ├── chart_tests.rs
│   │   │   │   ├── dependency_contract_tests.rs
│   │   │   │   ├── exchange.rs
│   │   │   │   └── types.rs
│   │   │   ├── websocket/
│   │   │   │   └── tests.rs
│   │   │   ├── detect.rs
│   │   │   ├── detect_dependency_contract_tests.rs
│   │   │   ├── mod.rs
│   │   │   ├── rest.rs
│   │   │   ├── token.rs
│   │   │   └── websocket.rs
│   │   ├── broker/
│   │   │   ├── toss/
│   │   │   │   ├── adapter.rs
│   │   │   │   ├── client.rs
│   │   │   │   ├── error.rs
│   │   │   │   ├── error_dependency_contract_tests.rs
│   │   │   │   ├── http.rs
│   │   │   │   ├── mod.rs
│   │   │   │   ├── orders.rs
│   │   │   │   ├── response_parsing_fixtures.json
│   │   │   │   ├── response_parsing_last_page.json.gz
│   │   │   │   ├── response_parsing_tests.rs
│   │   │   │   ├── support.rs
│   │   │   │   ├── tests.rs
│   │   │   │   └── types.rs
│   │   │   ├── adapter.rs
│   │   │   ├── adapter_dependency_contract_tests.rs
│   │   │   ├── candles.rs
│   │   │   ├── domain.rs
│   │   │   ├── kis.rs
│   │   │   ├── mod.rs
│   │   │   └── rate_limit.rs
│   │   ├── commands/
│   │   │   ├── candles/
│   │   │   │   ├── dependency_contract_tests.rs
│   │   │   │   └── tests.rs
│   │   │   ├── strategy_preview/
│   │   │   │   ├── lth_collection/
│   │   │   │   │   ├── provenance_tests.rs
│   │   │   │   │   └── tests.rs
│   │   │   │   ├── lth_research/
│   │   │   │   │   └── tests.rs
│   │   │   │   ├── continuous.rs
│   │   │   │   ├── continuous_tests.rs
│   │   │   │   ├── daily_event_tests.rs
│   │   │   │   ├── deviation_entry_tests.rs
│   │   │   │   ├── driver.rs
│   │   │   │   ├── entry_filter_tests.rs
│   │   │   │   ├── failed_breakout_entry_tests.rs
│   │   │   │   ├── generic.rs
│   │   │   │   ├── generic_tests.rs
│   │   │   │   ├── lth_collection.rs
│   │   │   │   ├── lth_fetch.rs
│   │   │   │   ├── lth_regular.rs
│   │   │   │   ├── lth_research.rs
│   │   │   │   ├── lth_runtime.rs
│   │   │   │   ├── ma_cross_entry_tests.rs
│   │   │   │   ├── mean_reversion_entry_tests.rs
│   │   │   │   ├── minute_timing_tests.rs
│   │   │   │   ├── momentum_entry_tests.rs
│   │   │   │   ├── pc_replay_tests.rs
│   │   │   │   ├── preparation_tests.rs
│   │   │   │   ├── rsi_entry_tests.rs
│   │   │   │   ├── strong_close_entry_tests.rs
│   │   │   │   ├── tests.rs
│   │   │   │   ├── trend_filter_tests.rs
│   │   │   │   └── volatility_entry_tests.rs
│   │   │   ├── toss/
│   │   │   │   ├── small_order/
│   │   │   │   │   └── tests.rs
│   │   │   │   ├── accounts.rs
│   │   │   │   ├── diagnostics.rs
│   │   │   │   ├── orders.rs
│   │   │   │   ├── preflight.rs
│   │   │   │   └── small_order.rs
│   │   │   ├── trading/
│   │   │   │   ├── daemon/
│   │   │   │   │   ├── fence/
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── flow/
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── fence.rs
│   │   │   │   │   └── flow.rs
│   │   │   │   ├── daily_history/
│   │   │   │   │   ├── jobs/
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── jobs.rs
│   │   │   │   │   └── tests.rs
│   │   │   │   ├── risk_restore/
│   │   │   │   │   └── tests.rs
│   │   │   │   ├── balance.rs
│   │   │   │   ├── daemon.rs
│   │   │   │   ├── daily_history.rs
│   │   │   │   ├── history.rs
│   │   │   │   ├── positions.rs
│   │   │   │   ├── risk_restore.rs
│   │   │   │   └── risk_restore_tests.rs
│   │   │   ├── accounts.rs
│   │   │   ├── archive.rs
│   │   │   ├── broker_chart.rs
│   │   │   ├── budget.rs
│   │   │   ├── candles.rs
│   │   │   ├── database.rs
│   │   │   ├── market.rs
│   │   │   ├── orders.rs
│   │   │   ├── records.rs
│   │   │   ├── risk.rs
│   │   │   ├── sector_data.rs
│   │   │   ├── sector_portfolio.rs
│   │   │   ├── settings.rs
│   │   │   ├── strategy.rs
│   │   │   ├── strategy_preview.rs
│   │   │   ├── toss.rs
│   │   │   ├── toss_market.rs
│   │   │   └── trading.rs
│   │   ├── config/
│   │   │   └── mod.rs
│   │   ├── http/
│   │   │   ├── testdata/
│   │   │   │   ├── ca.der
│   │   │   │   ├── server-key.der
│   │   │   │   └── server.der
│   │   │   └── tests.rs
│   │   ├── logging/
│   │   │   └── mod.rs
│   │   ├── market/
│   │   │   └── mod.rs
│   │   ├── notifications/
│   │   │   ├── discord.rs
│   │   │   ├── mod.rs
│   │   │   └── types.rs
│   │   ├── server/
│   │   │   ├── sector_data/
│   │   │   │   └── tests.rs
│   │   │   ├── sector_portfolio/
│   │   │   │   └── tests.rs
│   │   │   ├── budget.rs
│   │   │   ├── extractor_tests.rs
│   │   │   ├── market.rs
│   │   │   ├── mod.rs
│   │   │   ├── profiles.rs
│   │   │   ├── provider_contract_tests.rs
│   │   │   ├── records.rs
│   │   │   ├── route_cases.rs
│   │   │   ├── router.rs
│   │   │   ├── router_tests.rs
│   │   │   ├── sector_data.rs
│   │   │   ├── sector_portfolio.rs
│   │   │   ├── security.rs
│   │   │   ├── test_support.rs
│   │   │   ├── toss.rs
│   │   │   ├── trading.rs
│   │   │   └── view_contract_tests.rs
│   │   ├── storage/
│   │   │   ├── database/
│   │   │   │   ├── checksum_dependency_contract_tests.rs
│   │   │   │   ├── configuration.rs
│   │   │   │   ├── connection.rs
│   │   │   │   ├── recovery_history.rs
│   │   │   │   ├── test_support.rs
│   │   │   │   └── tests.rs
│   │   │   ├── database_contract_tests/
│   │   │   │   └── tls_restart.rs
│   │   │   ├── balance_store.rs
│   │   │   ├── database.rs
│   │   │   ├── database_archive.rs
│   │   │   ├── database_contract_tests.rs
│   │   │   ├── database_io.rs
│   │   │   ├── database_keychain.rs
│   │   │   ├── database_projection.rs
│   │   │   ├── database_schema.rs
│   │   │   ├── database_types.rs
│   │   │   ├── mod.rs
│   │   │   ├── order_store.rs
│   │   │   ├── pending_order_store.rs
│   │   │   ├── risk_store.rs
│   │   │   ├── stats_store.rs
│   │   │   ├── stock_store.rs
│   │   │   ├── strategy_store.rs
│   │   │   └── trade_store.rs
│   │   ├── trading/
│   │   │   ├── broker_chart/
│   │   │   │   ├── provider.rs
│   │   │   │   └── tests.rs
│   │   │   ├── configuration/
│   │   │   │   ├── tests/
│   │   │   │   │   ├── failed_breakout.rs
│   │   │   │   │   ├── rsi.rs
│   │   │   │   │   ├── strong_close.rs
│   │   │   │   │   ├── trend_filter.rs
│   │   │   │   │   └── volatility.rs
│   │   │   │   ├── dependency_contract_tests.rs
│   │   │   │   └── tests.rs
│   │   │   ├── guard/
│   │   │   │   ├── recovery/
│   │   │   │   │   └── tests.rs
│   │   │   │   └── recovery.rs
│   │   │   ├── order/
│   │   │   │   ├── budget/
│   │   │   │   │   ├── recovery/
│   │   │   │   │   │   ├── history.rs
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   └── recovery.rs
│   │   │   │   ├── configuration/
│   │   │   │   │   └── tests.rs
│   │   │   │   ├── feedback/
│   │   │   │   │   ├── tests/
│   │   │   │   │   │   ├── mean_reversion.rs
│   │   │   │   │   │   ├── price_condition.rs
│   │   │   │   │   │   ├── rsi.rs
│   │   │   │   │   │   └── trend_filter.rs
│   │   │   │   │   └── tests.rs
│   │   │   │   ├── fills/
│   │   │   │   │   ├── collector/
│   │   │   │   │   │   ├── notional/
│   │   │   │   │   │   │   └── tests.rs
│   │   │   │   │   │   └── notional.rs
│   │   │   │   │   ├── ownership/
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── reconciliation/
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── collector.rs
│   │   │   │   │   ├── ownership.rs
│   │   │   │   │   ├── provider_mode.rs
│   │   │   │   │   └── reconciliation.rs
│   │   │   │   ├── holdings/
│   │   │   │   │   ├── parse/
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── tests/
│   │   │   │   │   │   └── http.rs
│   │   │   │   │   ├── fetch.rs
│   │   │   │   │   ├── parse.rs
│   │   │   │   │   └── tests.rs
│   │   │   │   ├── ownership/
│   │   │   │   │   ├── runtime/
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── runtime.rs
│   │   │   │   │   └── tests.rs
│   │   │   │   ├── submission/
│   │   │   │   │   ├── owned/
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── owned.rs
│   │   │   │   │   ├── positions.rs
│   │   │   │   │   ├── prepare.rs
│   │   │   │   │   ├── provider.rs
│   │   │   │   │   ├── records.rs
│   │   │   │   │   ├── recovery.rs
│   │   │   │   │   └── run_tests.rs
│   │   │   │   ├── budget.rs
│   │   │   │   ├── configuration.rs
│   │   │   │   ├── conflicts.rs
│   │   │   │   ├── execution_run.rs
│   │   │   │   ├── execution_run_dependency_contract_tests.rs
│   │   │   │   ├── feedback.rs
│   │   │   │   ├── fills.rs
│   │   │   │   ├── health.rs
│   │   │   │   ├── holdings.rs
│   │   │   │   ├── legacy.rs
│   │   │   │   ├── ownership.rs
│   │   │   │   ├── pending.rs
│   │   │   │   ├── submission.rs
│   │   │   │   └── test_support.rs
│   │   │   ├── risk/
│   │   │   │   ├── fill_accounting/
│   │   │   │   │   ├── dependency_contract_tests.rs
│   │   │   │   │   └── tests.rs
│   │   │   │   └── fill_accounting.rs
│   │   │   ├── sector_data/
│   │   │   │   ├── collector.rs
│   │   │   │   ├── mod.rs
│   │   │   │   ├── tests.rs
│   │   │   │   ├── types.rs
│   │   │   │   └── validation.rs
│   │   │   ├── sector_portfolio/
│   │   │   │   ├── execution_contract/
│   │   │   │   │   └── tests.rs
│   │   │   │   ├── price_research/
│   │   │   │   │   ├── tests.rs
│   │   │   │   │   ├── types.rs
│   │   │   │   │   └── validation.rs
│   │   │   │   ├── execution_contract.rs
│   │   │   │   ├── planner.rs
│   │   │   │   ├── price_research.rs
│   │   │   │   ├── replay.rs
│   │   │   │   ├── tests.rs
│   │   │   │   ├── types.rs
│   │   │   │   └── validation.rs
│   │   │   ├── simulation/
│   │   │   │   ├── session/
│   │   │   │   │   ├── accounting.rs
│   │   │   │   │   └── phase_diagnostics.rs
│   │   │   │   ├── accounting.rs
│   │   │   │   ├── accounting_tests.rs
│   │   │   │   ├── assessment.rs
│   │   │   │   ├── atr.rs
│   │   │   │   ├── comparison.rs
│   │   │   │   ├── execution_tests.rs
│   │   │   │   ├── minute_time.rs
│   │   │   │   ├── minute_timing.rs
│   │   │   │   ├── minute_timing_tests.rs
│   │   │   │   ├── phase_diagnostics_tests.rs
│   │   │   │   ├── session.rs
│   │   │   │   └── tests.rs
│   │   │   ├── strategy/
│   │   │   │   ├── breakout/
│   │   │   │   │   ├── strong_close/
│   │   │   │   │   │   ├── context.rs
│   │   │   │   │   │   ├── params.rs
│   │   │   │   │   │   ├── protection.rs
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── volatility_expansion/
│   │   │   │   │   │   ├── context.rs
│   │   │   │   │   │   ├── params.rs
│   │   │   │   │   │   ├── protection.rs
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── day_event_tests.rs
│   │   │   │   │   ├── high_tests.rs
│   │   │   │   │   ├── live_feedback_tests.rs
│   │   │   │   │   ├── reconfigure_tests.rs
│   │   │   │   │   ├── strong_close.rs
│   │   │   │   │   └── volatility_expansion.rs
│   │   │   │   ├── classic/
│   │   │   │   │   ├── deviation/
│   │   │   │   │   │   ├── params.rs
│   │   │   │   │   │   ├── state.rs
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── momentum/
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── rsi/
│   │   │   │   │   │   ├── params.rs
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── deviation.rs
│   │   │   │   │   ├── live_feedback_tests.rs
│   │   │   │   │   ├── momentum.rs
│   │   │   │   │   ├── reconfigure_tests.rs
│   │   │   │   │   └── rsi.rs
│   │   │   │   ├── leveraged_trend_hold/
│   │   │   │   │   ├── bollinger.rs
│   │   │   │   │   ├── buffer_tests.rs
│   │   │   │   │   ├── exits.rs
│   │   │   │   │   ├── indicators.rs
│   │   │   │   │   ├── live.rs
│   │   │   │   │   ├── live_feedback_tests.rs
│   │   │   │   │   ├── preview.rs
│   │   │   │   │   ├── reconfigure_tests.rs
│   │   │   │   │   ├── research_session.rs
│   │   │   │   │   ├── session.rs
│   │   │   │   │   └── tests.rs
│   │   │   │   ├── ma_cross/
│   │   │   │   │   ├── context/
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── context.rs
│   │   │   │   │   ├── entry_tests.rs
│   │   │   │   │   ├── params.rs
│   │   │   │   │   └── reconfigure_tests.rs
│   │   │   │   ├── manager/
│   │   │   │   │   ├── configuration.rs
│   │   │   │   │   ├── live_feedback_tests.rs
│   │   │   │   │   ├── live_history.rs
│   │   │   │   │   ├── live_history_dependency_contract_tests.rs
│   │   │   │   │   ├── live_history_tests.rs
│   │   │   │   │   ├── strong_close_history_tests.rs
│   │   │   │   │   └── volatility_history_tests.rs
│   │   │   │   ├── mean_trend/
│   │   │   │   │   ├── mean_reversion/
│   │   │   │   │   │   ├── params.rs
│   │   │   │   │   │   ├── state.rs
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── live_feedback_tests.rs
│   │   │   │   │   ├── mean_reversion.rs
│   │   │   │   │   ├── reconfigure_tests.rs
│   │   │   │   │   ├── trend_filter_params.rs
│   │   │   │   │   ├── trend_filter_protection.rs
│   │   │   │   │   └── trend_filter_tests.rs
│   │   │   │   ├── price_condition/
│   │   │   │   │   ├── live_feedback_tests.rs
│   │   │   │   │   └── reconfigure_tests.rs
│   │   │   │   ├── sequence/
│   │   │   │   │   ├── consecutive/
│   │   │   │   │   │   ├── context.rs
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── failed_breakout/
│   │   │   │   │   │   ├── context.rs
│   │   │   │   │   │   ├── params.rs
│   │   │   │   │   │   ├── protection.rs
│   │   │   │   │   │   └── tests.rs
│   │   │   │   │   ├── consecutive.rs
│   │   │   │   │   ├── failed_breakout.rs
│   │   │   │   │   ├── live_feedback_tests.rs
│   │   │   │   │   └── reconfigure_tests.rs
│   │   │   │   ├── breakout.rs
│   │   │   │   ├── classic.rs
│   │   │   │   ├── completed_daily.rs
│   │   │   │   ├── core.rs
│   │   │   │   ├── leveraged_trend_hold.rs
│   │   │   │   ├── ma_cross.rs
│   │   │   │   ├── manager.rs
│   │   │   │   ├── mean_trend.rs
│   │   │   │   ├── observation.rs
│   │   │   │   ├── price_condition.rs
│   │   │   │   ├── sequence.rs
│   │   │   │   ├── state.rs
│   │   │   │   └── tests.rs
│   │   │   ├── broker_chart.rs
│   │   │   ├── configuration.rs
│   │   │   ├── guard.rs
│   │   │   ├── mod.rs
│   │   │   ├── order.rs
│   │   │   ├── position.rs
│   │   │   ├── preflight.rs
│   │   │   ├── risk.rs
│   │   │   ├── sector_portfolio.rs
│   │   │   ├── simulation.rs
│   │   │   ├── strategy.rs
│   │   │   └── views.rs
│   │   ├── updater/
│   │   │   └── mod.rs
│   │   ├── commands.rs
│   │   ├── http.rs
│   │   ├── lib.rs
│   │   ├── main.rs
│   │   ├── market_hours.rs
│   │   └── research.rs
│   ├── tests/
│   │   └── lth_replay_clock.rs
│   ├── Cargo.toml
│   ├── build.rs
│   ├── tauri.conf.json
│   └── tauri.research.conf.json
├── tests/
│   └── e2e/
│       ├── fixtures/
│       │   ├── brokerChartFixture.ts
│       │   ├── brokerChartHarness.html
│       │   ├── brokerChartHarness.tsx
│       │   ├── keyboardProfileFixture.ts
│       │   ├── keyboardResultsFixture.ts
│       │   ├── keyboardSearchFixture.ts
│       │   ├── keyboardSearchRaceFixture.ts
│       │   ├── keyboardSettingsFixture.ts
│       │   ├── sectorDataFixture.ts
│       │   ├── sectorDataHarness.html
│       │   ├── sectorDataHarness.tsx
│       │   ├── sectorPortfolioFixture.ts
│       │   ├── simulationAppHarness.html
│       │   ├── simulationAppHarness.tsx
│       │   ├── simulationNativeFixture.ts
│       │   ├── strategyResearchFixture.ts
│       │   └── uxReviewFixture.ts
│       ├── backtest-period.spec.ts
│       ├── balance-events.spec.ts
│       ├── broker-chart-native.spec.ts
│       ├── broker-chart-portfolio.spec.ts
│       ├── budget-recovery.spec.ts
│       ├── candle-pagination.spec.ts
│       ├── financial-confirmation.spec.ts
│       ├── keyboard-profile-dialogs.spec.ts
│       ├── keyboard-results-navigation.spec.ts
│       ├── keyboard-results-scope.spec.ts
│       ├── keyboard-search-contract.spec.ts
│       ├── keyboard-search-race.spec.ts
│       ├── keyboard-search-scope.spec.ts
│       ├── keyboard-settings-contract.spec.ts
│       ├── live-daily-history.spec.ts
│       ├── lth-minute-timing.spec.ts
│       ├── lth-research-lifecycle.spec.ts
│       ├── sector-data-native.spec.ts
│       ├── sector-data-research.spec.ts
│       ├── sector-portfolio.spec.ts
│       ├── settings-database.spec.ts
│       ├── simulation-menu.spec.ts
│       ├── simulation-native.spec.ts
│       ├── strategy-accounting.spec.ts
│       ├── strategy-atr-readiness.spec.ts
│       ├── strategy-configuration-errors.spec.ts
│       ├── strategy-consecutive-entry-filters.spec.ts
│       ├── strategy-continuous-replay.spec.ts
│       ├── strategy-deviation-policy.spec.ts
│       ├── strategy-execution-model.spec.ts
│       ├── strategy-failed-breakout-policy.spec.ts
│       ├── strategy-ma-cross-filters.spec.ts
│       ├── strategy-mean-reversion-policy.spec.ts
│       ├── strategy-momentum-entry.spec.ts
│       ├── strategy-phase-diagnostics.spec.ts
│       ├── strategy-replay-assessment.spec.ts
│       ├── strategy-rsi-policy.spec.ts
│       ├── strategy-scrollbar.spec.ts
│       ├── strategy-strong-close-policy.spec.ts
│       ├── strategy-trend-filter-policy.spec.ts
│       ├── strategy-volatility-expansion-policy.spec.ts
│       ├── toss-commission-ratio.spec.ts
│       ├── trading-form-contract.spec.ts
│       ├── ui-dependency-contract.spec.ts
│       ├── uiux-chart-accessibility.spec.ts
│       ├── uiux-history-details.spec.ts
│       ├── uiux-history-status.spec.ts
│       ├── uiux-holdings.spec.ts
│       ├── uiux-keyboard-selection.spec.ts
│       ├── uiux-log-status.spec.ts
│       ├── uiux-resizer.spec.ts
│       ├── uiux-settings-navigation.spec.ts
│       └── uiux-status.spec.ts
├── .env.example
├── .gitignore
├── .graphifyignore
├── .nvmrc
├── AGENTS.md
├── CLAUDE.md
├── Cargo.lock
├── Cargo.toml
├── README.md
├── index.html
├── package-lock.json
├── package.json
├── playwright.config.ts
├── secure_config.example.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── vite.research.config.ts
```
<!-- project-map:generated:end -->

---

### 문서 위치와 책임

루트에는 `README.md`, `AGENTS.md`, `CLAUDE.md`를 문서 진입점으로 유지한다. 라이선스 정본은 [`docs/LICENSE`](LICENSE)에 두고 README 배지/본문에서 연결한다.
일반 운영·설계·할일 문서는 `docs/`, 바로 착수할 작업은 TODO, 결정·자료·환경이 필요한 작업은 대기 문서, 검증을 마친 작업은 완료 이력에서 같은 ID로 추적한다.
도구가 요구하는 `.github/`, `.codex/`, `.claude/`, `.serena/` 설정·스킬과
빌드 설정·앱 진입 파일·Graphify 생성 산출물은 각 기존 위치를 유지한다.

| 문서 | 책임 |
|---|---|
| `README.md` | 프로젝트 소개·실행과 운영 문서로의 루트 진입점 |
| `docs/LICENSE` | 원문을 유지한 MIT 라이선스 정본. README 배지·본문에서 연결 |
| `AGENTS.md`, `CLAUDE.md` | 에이전트 작업 규칙과 호환 진입점 |
| `docs/MASTER_PLAN.html` | 사람용 단계 계획과 금융 안전 게이트 |
| `docs/PROJECT_MAP.md` | 작업별 수정 시작점과 주요 동기화 묶음의 수동 탐색 지도 |
| `docs/project-map.md` | 이 문서: 자동 생성 전체 인벤토리와 상세 모듈 책임·데이터 흐름 |
| `docs/ARCHITECTURE.md` | 현재 구현된 런타임·주문·리스크·저장 경계 |
| `docs/HARNESS_MAP.md` | 변경 유형별 검증 명령과 완료 게이트 |
| `docs/todo.md` | 코드와 로컬 검증으로 진행할 작업의 ID·다음 단계·완료 기준 |
| `docs/pending.md` | 필요한 결정·자료·환경 및 할 일에 복귀할 조건 |
| `docs/completed-history.md` | TODO에서 이관한 완료·부분 완료·과거 연구·기각 기록. 원래 ID/날짜·검증 근거·한계 및 현재 TODO 연결을 보존 |
| `docs/todo.html` | 바로 진행할 항목을 검색하고 대기·완료 문서로 이동하는 자동 생성 문서 |
| `docs/agent-tooling.md` | 정본 소유권·신규 문서 허용 기준·간략 이력 기록 규칙 |

`docs/PROJECT_MAP.md`의 밑줄과 `docs/project-map.md`의 하이픈을 구분한다.
문서 정리는 앱 모듈·IPC·데몬·연구 데이터의 책임을 변경하지 않는다.

## 2. 파일 저장 위치 요약

| 데이터 종류 | 위치 |
|-----------|------|
| `profiles.json` | `~/Library/Application Support/com.countjung.kisautotrade/` (macOS) |
| `database_config.json` | 앱 데이터 폴더. DB password는 OS keychain에 저장하며 keychain 사용 불가 시 권한 제한 파일에 유지. IPC view에는 미반환 |
| `database_config.json.recovery` | 앱 데이터 폴더. 설정 파일·keychain 저장/게시 미완료를 나타내는 비밀 없는 내구성 표시 |
| `database_exports/` | 앱 데이터 폴더 (DB logical JSON snapshot + manifest) |
| `data/` (거래기록 등) | CWD 기준 `./data/` (레거시: app_data_dir, 자동 이전) |
| `logs/` | CWD 기준 `./logs/` |
| `secure_config.json` | 프로젝트 루트 (CWD) |
| `.env` | 프로젝트 루트 (CWD) |

---

## 3. 핵심 모듈 책임 요약

### Frontend (React 19·MUI 9)

| 모듈 | 책임 |
|------|------|
| `main.tsx`, `index.html` | 연구 marker 또는 `researchOnly=1`을 운영 router의 동적 import와 `act-theme` 읽기 전에 판정. 연구 페이지는 light theme으로 분리하며 URL 선택 자체는 native IPC 권한 경계를 바꾸지 않음 |
| `pages/research/` | router·AppShell·계좌/설정 store를 import하지 않는 독립 연구 entry. 고유 QueryClient/theme으로 `widgets/sector-portfolio`의 파일 자료 준비·검증·USD 비교 패널만 조립 |
| `pages/simulation/` | 일반 앱 `/simulation` route. 공유 섹터 위젯의 자료 준비/세 전략 비교/모의 결과 대조3탭을 조립하며 기존 AppConfig의 현재 profile·broker·투자모드·`dataUpdateCount`/publication 상태를 수집 권한 세대로 전달. profile 변경은 수집 scope/동의를 무효화하고 입력 기반 USD 결과는 유지 |
| `vite.research.config.ts` | 공통 Vite 설정을 재사용하되 `envDir:false`, loopback127.0.0.1·strictPort1420·HMR/WS 비활성으로 연구 dev/build 설정을 한정 |
| `router/` | TanStack Router 기반 라우팅 |
| `shared/api/` | Tauri IPC/Web REST wrapper, Rust 타입 미러 (`BrokerHoldingView` 포함) |
| `shared/ui/` | 공통 UI (`LayoutResizer`, `BrokerScopeIndicator` broker/profile/account scope 표시, `ProviderTraceChips` 원본 요청 trace 표시) |
| `shared/lib/` | 공통 유틸 (`persistentLayout` localStorage 숫자 상태 저장/복원, `formatters` 숫자/decimal/money 표시, `numberDraft` decimal 초안 파싱·엄격 유한수 범위 판정, `draftMap` 제출 초안 identity에 따른 정리, `searchKeyboard` 순수 Enter·조합 판정, `keyedRequestGate` opaque ticket/epoch와 React 수명 adapter, `resultButtonNavigation` DOM 결과 focus 이동) |
| `shared/config/theme/` | 앱 테마 생성과 theme mode 타입 |
| `shared/config/scheduler/` | TanStack Query 공통 폴링 주기 |
| `entities/*/model/` | Zustand 전역 상태 (계좌, 매매, 설정) |
| `api/hooks.ts` | 기존 import를 유지하는 TanStack Query 훅 facade. 도메인별 hook 모듈과 기존 budget/database hook, `KEYS`, `useBackendEvents`를 re-export하며 훅 구현을 직접 소유하지 않음 |
| `api/accountHooks.ts` | 앱 계정 설정·설정 확인·국내/해외/broker 잔고·프로파일 CRUD/전환·거래 환경 감지·Toss 연결/계좌 조회 hook. 잔고 query key를 profile/broker/account/투자 모드로 분리하고 응답 전후 현재 scope를 검사. 계좌 전환 시 이전 query를 취소·무효화하며 이전 계좌의 placeholder/initial data를 공유하지 않음 |
| `shared/api/liveDailyHistoryTypes.ts` | `TradingStatus.dailyHistory`의 읽기 전용 준비 진단 타입. 기존 응답의 필드 누락은 준비 완료로 추정하지 않도록 optional 호환 계약 유지 |
| `shared/ui/LayoutResizer.tsx` | 이름 있는 focus 가능한 separator와 값/범위/방향·설명 표시. 방향키/Home/End/Enter는 value/min/max/defaultValue·keyboardStep(기본10)으로 명시 target을 onValueChange에 전달하고 pointer는 기존 onResize(delta)/onResizeEnd 유지. 실제 소비는 `widgets/app-shell/ui/AppShell.tsx`의 sidebar 너비와 `pages/log/ui/Page.tsx`의 Log 높이이며 clamp·상태/저장은 각 호출부가 소유. `components/LayoutResizer.tsx`의 legacy re-export 유지 |
| `shared/ui/RowSelectionButton.tsx` | label/detail·선택 callback과 optional disabled(default false)를 받는 공용 native Button 표시. 이름/코드의 명명·focus outline·click 전파 차단 후 원래 callback1회를 제공한다. 공개 index로 Trading 검색/Toss 보유·KIS 국내/해외 보유·Strategy 검색·LTH 국내 결과6개 JSX가 소비. 새 disabled는 LTH stratEnabled에 연결하고 방향키 정책은 opt-in 결과 TableBody가 소유 |
| `shared/ui/QueryStatusSummary.tsx` | hook/API를 갖지 않는 props 기반 조회 상태 표시. 미확인·최초 실패·이전 자료/재조회 실패·마지막 정상 확인과 재시도 callback을 표시하며 `shared/ui/index.ts`에서 export. Sidebar/Dashboard의 실행 상태와 Trading KIS 잔고/History 기간 조회 wrapper가 기존 query 결과·refetch를 전달하고 query/cache/금융 동작 정책은 호출부에 유지 |
| `shared/ui/LiveDailyHistoryPanel.tsx` | Dashboard/Strategy가 기존 상태 query로 공유하는 완료 일봉 준비 패널. 실행/활성 profile·broker/account 범위를 확인하고 상태·확보량·시장 날짜·출처·실패/재시도 사유 표시. 최대 512상태를 요약하고 실제 행은 3개씩 표시하며 프로파일 없는 legacy KIS 실행은 일치 계좌의 실패 진단만 허용 |
| `api/marketHooks.ts` | 국내/해외/Toss 시세·차트·검색·종목 목록 갱신·시장 일정/유의사항·환율 hook과 해외 차트 preset. 갱신 설정은 `settingsHooks.ts::useRefreshConfig`를 직접 참조. `useCandlePage`는 프로파일·broker/account·종목·간격·거래소·커서별 공통 페이지 조회 계약을 사용 |
| `api/orderHooks.ts` | 국내/해외 수동 주문·Toss 주문 전 검증/정정·소액 검증·미체결 조회 hook과 주문 후 관련 query 무효화 |
| `api/sectorDataHooks.ts`, `shared/api/sectorData{Types,Commands}.ts` | 자료 bundle·manifest·수동 확인·검증 report 타입과 명시 scope 조회/인증 시세 수집/순수 파일 검증 mutation. mount 시 조회·자동 재시도·계좌 query 무효화를 하지 않으며 수집/scope는 일반 native에서만 제공 |
| `api/brokerChartHooks.ts`, `shared/api/brokerChart{Types,Commands}.ts` | 별도 비조정 USD 일봉 input/report·수집 receipt 계약과 명시 scope/인증 수집/순수 가격근사 mutation. retry:false·gcTime:0이며 인증 scope/수집은 일반 native, 자료 계산만 연구 IPC/REST에 제공 |
| `api/sectorPortfolioHooks.ts` | 제공 자료 기반 섹터 비교의 명시적 mutation. 자동 polling·재시도·계좌 query 무효화 없이 `shared/api/sectorPortfolioCommands.ts`를 호출하고 mutation 결과 GC를 즉시 허용 |
| `shared/api/sectorPortfolio{Types,Commands}.ts` | 섹터 USD 연구 입력·계획·전체 거래/일별 원장·5개 비교 결과의 Rust 미러와 `preview_sector_portfolio` IPC/REST wrapper. 기존 타입/command facade에서 재노출 |
| `api/strategyHooks.ts` | scope별 전략 목록·수정, 기존 단기 replay·연속 replay·LTH preview mutation hook |
| `api/settingsHooks.ts` | 업데이트 확인·웹 설정·갱신 주기/상세 설정·broker rate-limit 상태·Discord 테스트 hook |
| `api/historyHooks.ts` | 당일/기간별 provider 체결·로컬 거래·통계와 거래 보관 설정/현황 hook |
| `api/tradingHooks.ts` | 자동매매 상태·시작/정지·매수 정지 해제·포지션·리스크 설정·비상정지 hook |
| `features/financial-confirmation/` | AppShell 아래 공용 확인 Dialog와 동기 잠금. 실전 시작·비상정지 해제·매수 재개 및 Trading 수동 주문의 scope 공개세대·주문 초안 유효성을 확인하고 기존 mutation hook을 호출. 정지·비상정지 발동은 확인창 안에서도 기존 mutation을 즉시 요청하며, 순수 시뮬레이션 계산에는 연결하지 않음 |
| `api/logHooks.ts` | 로그 설정·최근 로그 조회·프런트 로그 기록 hook과 `frontendLogger` |
| `api/queryKeys.ts` | TanStack Query `KEYS` 단일 원천 (`hooks.ts`에서 하위 호환 re-export) |
| `api/backendEvents.ts` | Tauri backend event 구독. 환율은 전역 캐시를 갱신하고 잔고 이벤트는 payload를 대입하지 않고 현재 계좌 query를 무효화하여 재조회. listener 등록/해제 지연과 실패 및 unmount 뒤 callback을 처리 |
| `api/budgetHooks.ts` | broker/account별 자동매매 예산 조회·폴링과 저장 후 해당 scope Query 캐시 갱신 |
| `api/budgetRecoveryHooks.ts` | 복구 목록을 broker/account/profile/투자 모드별로 조회. 창 재진입 자동 갱신 없이 명시적 재조회하고, 승인 뒤 원래 scope의 복구·예산 및 pending query를 무효화 |
| `shared/api/budgetRecovery{Types,Commands}.ts` | 복구 항목·승인 요청의 Rust 미러와 데스크톱 IPC 래퍼. 운영자 근거 대조와 실제 체결 확인을 구분하며 웹 REST 복구 경로는 제공하지 않음 |
| `api/databaseHooks.ts` | DB 설정/상태/이관 Tauri-only TanStack Query hooks |
| `widgets/app-shell/` | 전체 앱 레이아웃, ThemeProvider, responsive navigation, 좌측 사이드바 자동매매 시작/정지 전역 조작. Simulation은 데스크톱/모바일 Drawer와 모바일 상단 바로가기로 진입하며 기존 하단6개 탭은 유지. route 위치는 메모리 ref로만 복원해 reload는 기존0에서 시작. 명시 focus 알림의 routeKey·현재 route·pending route가 모두 같을 때만 pending을 취소하고 listener를 cleanup하며 기존 복원 함수/1200ms·scroll/resize는 유지 |
| `widgets/app-shell/ui/SimulationOperatingStatus.tsx` | `/simulation`에서 기존 운영 상태 cache를 표시하고 실행/정지·미확인/이전 정상 상태와 명시 재조회를 구분. 자체 polling 없이 기존 Sidebar 조회를 공유하며 주문/자동매매 시작·정지를 호출하지 않음. 메뉴에서도 앱의 기존 운영 조회/권한이 계속됨을 안내 |
| `widgets/stock-chart/` | 국내/해외/Toss canvas 차트와 동일 변환 projection을 사용하는 내부 텍스트 자료 대안. 각 toChartPoints의 기존 시각/제외/가격 변환은 유지하고 useMemo 결과를 canvas·텍스트에 공유하며 query/금융 계산을 추가하지 않음 |
| `widgets/stock-chart/ui/StockChart.tsx` | 기존 KIS 국내/Toss 조회 gate·preset·canvas lifecycle을 소유. 공개 symbol/stockName/source에 선택적 market(KR/US) 표시 문맥만 추가해 Trading이 전달. KIS 국내 가격은 KRW, Toss DTO의 통화 부재는 시장 추정 없이 미확인으로 표시 |
| `widgets/stock-chart/ui/OverseasStockChart.tsx` | 기존 symbol/exchange/stockName·해외 query/preset·canvas lifecycle과 KIS USD 가격 경계를 유지하며 동일 chartPoints를 내부 CandleDataSummary에도 전달 |
| `widgets/stock-chart/ui/CandleDataSummary.tsx` | 두 차트만 소비하는 widget 내부 표시로 index export 없음. canvas와 같은 유효 봉 projection·호출자 시각 formatter/query metadata를 받아 최신/선택 봉·확보 범위/수량·자료 상태/시각/통화와 최근 최대20봉 표를 표시. 키보드 Arrow/Home/End 봉 선택·새 projection/문맥의 선택 해제·수평 스크롤 대안을 제공하며 새 파싱/가격 환산/query 없음 |
| `pages/settings/ui/Page.tsx` | 테마, 데이터 갱신 주기, 로그/체결 보관, 웹 포트, 종목 목록, 리스크, Discord 설정 route 조립. h1·SettingsContents를 조립하며 Risk 로딩/실패에도 동일 Section ID/h2 도착점을 유지. query/save와 DB·복구 desktop 경계는 기존 소유자에 유지. local SliderWithInput은 useId의 정적 label·단위/범위/step 설명을 실제 Slider/textbox에 연결하고 공유 Enter/IME 판정으로 일반 Enter만 기존 blur commit을 호출. parser·native Slider·즉시5쌍/Risk 명시저장6쌍 정책은 caller에 유지 |
| `pages/settings/ui/autoTradingBudgetSection.tsx` | 선택 계좌의 KRW/USD 자동매매 배정액·현금·예약액·사용 가능액·차단 사유 표시와 정지 상태 예산 편집 |
| `pages/settings/ui/budgetRecoverySection.tsx` | 예산 설정 안의 응답 불명 주문 대조·복구 UI. 원래 주문·체결 누적값·보류 사유·승인 영수증을 표시하고, 명시 확인 후 pending 복원을 요청. 실행 중·재조회/조회 실패·identity 불일치·legacy/종결 기록의 승인을 막고 웹에서는 안내만 표시. 예산 Section 아래 settings-recovery h3 도착점과 목차 복귀를 제공 |
| `pages/settings/ui/databaseManagementSection.tsx` | PostgreSQL/MariaDB 연결, 고정 앱 테이블 관리, JSON↔DB 이관, backend 전환. 웹 모드에서는 보안 안내만 표시 |
| `pages/settings/ui/accountProfiles.tsx` | 활성 broker/profile 요약, KIS/Toss 프로파일 목록·연결 진단. 삭제 target 세션의 동기 guard·명명 pending·오류/명시재시도·확인/활성 경고를 조립. 실제 trigger/broker action refs와 profiles/transition onExited의 React effect로 늦은 카드 제거 뒤 조건부 focus 대안을 제공하며 사용자 이동 focus와 기존 계좌 hook publication을 유지 |
| `pages/settings/ui/profileDialogs.tsx` | KIS/Toss 추가/편집·실전/모의 감지·Toss accountSeq 조회와 secret 입력 상태를 소유. local 세션의 독립 main/detect/lookup으로 현재 ticket만 UI에 적용. pending 사용자 Cancel/Escape/backdrop과 내부 성공닫기를 분리하고 동일 명명 버튼/focus·기존 payload/계좌 선택/경고를 유지 |
| `pages/settings/ui/useProfileDialogSession.ts` | Add/Edit/Delete의 open/identity 참조 변화를 secret 없는 epoch로 구분하고 기존 useKeyedRequestGate React adapter3개를 독립 조립. closed/옛epoch begin과 동기 close/aux 무효화만 소유. 유효성·payload·API/publication·성공/오류/reset/닫기/focus는 caller에 두며 기존 adapter activate/dispose를 재사용 |
| `pages/settings/ui/profileUtils.ts` | 프로파일 에러 메시지와 broker label 공통 유틸 |
| `pages/settings/ui/settingsNavigation.tsx` | Settings page-local 목차15도착점·목차 h2·안정 ID/type·공유 focus 스타일과 목차 복귀 링크. 기본 hash 이동을 막고 대상 존재 확인→현재 route의 명시 focus 알림→focus/scroll을 수행해 URL hash/history를 유지. 설정 저장 정책이나 route 복원 상태를 소유하지 않음 |
| `pages/settings/ui/section.tsx` | Settings page-local Section의 typed 안정 ID·section/aria-labelledby·focus 가능한 h2·목차 복귀 링크 조립. Page/accountProfiles/autoTradingBudgetSection/brokerRateLimitSection/databaseManagementSection 5파일이 소비하며 중첩 복구는 별도 h3로 유지 |
| `pages/dashboard/ui/Page.tsx` | 활성 broker scope, KIS 국내/해외 잔고, 활성 Toss broker 보유 종목/평가 요약, Toss 자동매매 시작, 소액매매 검증 안내, USD/KRW 환율 출처 chip, 수익 카드, 리스크, Dashboard 라우트 조립 |
| `pages/dashboard/ui/orderPanels.tsx` | Dashboard 미체결 주문과 체결 내역 필터/정렬/페이지네이션 패널 |
| `pages/dashboard/ui/tossVerificationPanel.tsx` | 활성 Toss 프로파일의 실거래 동의 상태를 표시하고 실제 주문 검증을 수행하는 수동거래 페이지로 안내 |
| `pages/trading/ui/Page.tsx` | 기존 Trading route 공개 진입점. useTradingOrderModel을 한 번 호출하고 holdings·종목 검색·차트·broker 패널과 TradingOrderForm을 조립. 실제 입력의 비조합 Enter를 지역 검색 경로로 연결하고 명명된 검색/조회 중 설명을 표시. KR6자리 직접선택·기존 broker별 US callback·주문 조립은 유지. US 조회 중에도 동일한 명명 IconButton과 aria-disabled/busy·설명을 유지하며 실제 실행 억제는 모델 gate가 담당. 국내 결과 TableBody만 DOM focus helper로4키를 처리하고 선택/Escape의 동기 반환 guard로 외부 포커스에서 돌아올 때 재개방을 방지. 보유 목록의 기본 키 정책은 유지 |
| `pages/trading/ui/useTradingOrderModel.ts` | KIS/Toss 주문 화면의 입력 상태·시장 전환·검색/선택·조회 hook·preflight/세션·주문 payload/제출·성공/실패 초안을 소유. 기존 정책과 hook 실행 순서를 보존한 페이지 내부 모델. 국내/해외 balance query 객체를 Page에 노출해 조회 상태·마지막 정상 시각·개별 refetch를 표시하고 원래 query option은 유지. 입력/시장/선택/거래소와 public broker/profile/account/모드 key의 US 조회 gate를 소유해 동기 중복과 이전 결과/후속 탐색을 차단. Toss 즉시선택·KIS 탐색 순서·query/주문 정책은 유지 |
| `pages/trading/ui/tradingOrderForm.tsx` | 공유 TradingOrderModel을 받아 방향·유형·가격/수량·Toss 세션·preflight·제출/상태 UI를 표시. 별도 모델 인스턴스나 주문 정책을 만들지 않음 |
| `pages/trading/ui/kisPanels.tsx` | KIS 국내/해외 보유 테이블과 KIS 현재가 카드. page-local `KisHoldingsSection`이 `QueryStatusSummary`로 미확인/실패/이전 잔고와 마지막 정상 시각·재시도를 표시하고 조회 자료가 있을 때 기존 테이블을 조립. Trading Page의 국내/해외 두 곳이 소비 |
| `pages/trading/ui/tossPanels.tsx` | 활성 Toss 프로파일의 holdings/시세 snapshot/차트/종목 유의사항/장 운영 상태, 주문 전 검증, 접수 주문 목록과 정정 UI |
| `pages/strategy/ui/useStrategyUsSearch.ts` | Strategy page-local 미국 조회 hook. Page의 input/market/선택 symbol·public config/onSelect를 받아 keyed gate·오류/busy·KIS NAS/NYS/AMS/Toss safety를 연결. 현재 ticket 성공만 item으로 반환하고 입력/선택·이름 cache·전략 저장은 Page에 유지 |
| `pages/strategy/ui/StrategyUsSearch.tsx` | Strategy 내부 미국 입력/검색/오류의 좁은 표시 모듈. value/selection/searching/error와 onChange/onSearch를 받아 실제 입력 Enter·IME guard와 명명 버튼/조회 중 설명을 조립하며 입력/선택·이름 cache·전략 조립은 Page, 미국 조회/error/busy·broker 탐색은 useStrategyUsSearch가 소유. 표시 child에는 hook/API/state 없음 |
| `pages/strategy/ui/StockSearchResults.tsx` | Strategy route 내부 국내 검색 결과 JSX의 좁은 표시 추출. open/items/loading과 pointer/선택 callback으로 로딩·결과 테이블·RowSelectionButton을 조립하며 query·선택 상태/이름 캐시·전략 갱신은 Page에 유지. 국내 결과 TableBody의 modifier 없는 Arrow/Home/End만 focus helper에 연결하며 query·선택·이름 cache·복귀 callback은 기존 Page가 소유 |
| `pages/strategy/ui/Page.tsx` | Simulation 이동 안내와 기존 `StrategyAccountPanel`을 조립. 계좌 패널은 활성 broker scope, 전략별 저장 broker/account scope 표시, 전략 활성화/대상 종목/전체 너비 카드/카드별 미리보기 route 조립과 strategyPolicyControls의 정책 UI 연결. 일반·가격조건·LTH 저장 성공은 제출한 immutable 초안과 현재 초안의 identity가 같을 때만 정리하고 scope epoch가 달라진 응답은 현재 편집 상태에 적용하지 않음. 국내/미국 입력 Enter는 순수 키 판정과 지역 유효성을 사용하며 US 표시는 StrategyUsSearch, 조회 lifecycle은 useStrategyUsSearch에 위임. 입력·선택·이름 cache·전략 추가/저장은 Page가 소유 |
| `widgets/sector-portfolio/index.ts` | Simulation·독립 Research가 공유하는 섹터 비교 위젯의 공개 `SectorPortfolioPanel` 진입점. 기존 `pages/strategy`의4개 sector UI·2개 model 경로는 구현 없는 호환 re-export로 유지 |
| `widgets/sector-portfolio/model/sectorDataPreparation.ts` | 1.5MB 이하 준비 JSON의 구조/배열 상한 검사와 미확인 상태의 manifest template. 근거 export를 재입력해도 이전 report를 신뢰하지 않고 Rust 검증을 다시 요청 |
| `widgets/sector-portfolio/ui/SectorDataPreparationPanel.tsx` | 자료/근거 입력·검증 진단·hash·다운로드·비교 입력 적용. 일반 native의 명시 scope/동의 수집을 소유하며 현재 quote 세대와 요청 token을 응답 직전 대조. profile 재게시/ABA 시 수집 권한·지연 응답·수집 자료의 확인은 무효화하되 이미 적용한 가상 USD 실험은 지우지 않음 |
| `widgets/sector-portfolio/model/sectorPortfolioInput.ts` | JSON 객체·배열·크기·시계열 행의 프런트 입력 검사와 명시적으로 합성인 예제 생성. 금융·가격·거래일 달력 검증의 최종 소유자는 Rust 엔진 |
| `widgets/sector-portfolio/ui/SectorPortfolioPanel.tsx` | 검증형 비교와 차트 가격수익률 근사를 별도 상태로 조립. workspace의3개 탭과 모드 전환은 입력/결과를 유지하며 검증 입력 적용 시 비교 탭으로 focus 이동. 독립 연구는 Accordion과 파일 검증/계산만 제공하고 실제 잔고를 초기 USD로 사용하지 않음. 모의 결과 대조는 검증형의 직접 입력 요약만 사용 |
| `widgets/sector-portfolio/model/brokerChartInput.ts` | 비조정 가격 모드 JSON 구조/1.5MB·500봉 상한, 명시 합성20봉 예제와 결과 표시 전용 adapter. raw close를 표시용 signal slot에 넣어도 조정/coverage/기업행위를 확인된 것으로 승격하지 않음 |
| `widgets/sector-portfolio/ui/BrokerChartPortfolioPanel.tsx` | 별도 가격근사 입력·초기USD/비용·한계 확인·결과/receipt export. 일반 native에서만 현재 KIS/Toss scope 확인·인증 시세 동의 후20평가봉 수집. scope/요청 token·입력/수집옵션 세대로 오래된 응답을 폐기하며 알려진 기업행위를 재수집으로 지우지 않음. 기존 검증형·모의 장부와 자동 합산하지 않음 |
| `widgets/sector-portfolio/ui/SectorPortfolioResults.tsx` | 기본/방어/공격·SPY·현금의 같은 기간 USD 요약, 마지막 계획·실제 비중/보유·순위·입력 hash·출처/가정·검증 한계를 표시 |
| `widgets/sector-portfolio/ui/SectorPaperComparison.tsx` | 선택적으로 직접 입력한 모의 평가 JSON을 동일 시작일·초기 USD·비용 가정에서 날짜별 코드 재생과 대조. 모의 계좌나 원장을 조회하지 않으며 09:50 표시가격과 다음 시가 근사의 차이를 공개 |
| `pages/strategy/ui/priceConditionEditorPanel.tsx` | 가격조건 전략의 종목별 수량·매수가·익절가·익절률·손절률 편집 테이블 |
| `pages/strategy/ui/strategyMetadata.ts` | 일반 전략 파라미터 입력 메타, 전략 설명, strategy id 기반 타입 판별. FailedBreakout의 기존20/0.5와 선택 기준·ATR/거래량·수익 보호 쌍·보유 관측, Consecutive의 관측 횟수와 선택 진입3필드, Momentum 기본 level/선택 crossing·재무장 %p와 Deviation 진입 모드·장기/보유 관측 수·native 손절률, MeanReversion 청산 모드·장기/보유 관측 수와 기존 손절0, MA 교차의 기존 관측 기간과 완료 일봉 필터4개, RSI의 기존14/30/70 단순평균·진입 추세/손절/보유 관측3개와 StrongClose의 기존 기준3/손절3·이전 완료 일봉 추세/수익 보호 쌍/보유 관측4개의 단위·상한과 VolatilityExpansion의 기존10/2/3·선택 수익 보호 쌍/보유 관측3개의 단위·엄격 범위와 TrendFilter의 기존200/5/20·이탈 확인1·선택 수익 보호 쌍/보유 관측의 단위·상한 설명을 소유 |
| `pages/strategy/ui/strategyPolicyControls.tsx` | 전략별 controls·정책 필드 판별·raw 값 보존·검증 함수의 page-local 조립. 전략별 범위·관계·raw 해석은 각 controls에 남기고 Page의 저장/preview 정책을 연결 |
| `pages/strategy/ui/trendFilterControls.tsx` | MA 3기간·이탈 확인·수익 보호 쌍·보유 관측7필드의 raw/stored 초안·strict 유효성과 현재/A-B 요약. 비정렬/현재 포함/strict 경계, 실제 수량/native 원가·나이 불명·확인값 수명·관측 단위·준비 부족 보호를 안내하고 과거 엔진은 적용 미확인으로 표시 |
| `pages/strategy/ui/deviationControls.tsx` | 기본 level/선택 하향 crossing·직전 N관측 추세·보유 관측 한도·native 손절률 편집과 현재/A-B 요약. stored 타입·raw 소수 초안을 보존하며 엄격 유효성으로 저장/두 preview를 차단. live 약10초와 선택 replay 봉, live 추세 별도 준비·나이 불명 복원·보호 잔량 전량·nextOpen 갭을 안내 |
| `pages/strategy/ui/failedBreakoutControls.tsx` | 기본 이전 가격관측/선택 완료 고가와 ATR·거래량·수익 보호 쌍·보유 관측의 raw/stored 편집·엄격 검증과 현재/A-B 요약. shared decimal/유한수 helper를 재사용하고 잘못된 타입·enum·쌍을 보존해 저장/두 preview를 차단. 실제 소유·실패 기준 보존·관측 단위·일봉 전용 필터·v1 복원 미확인을 안내 |
| `pages/strategy/ui/failedBreakoutPreparation.tsx` | 현재/A-B의 이전 완료 OHLC·거래량 준비와 ATR/거래량 거부·후보 통과를 표시. 미확인 거래량·검증된0·기준 평균0·ATR0 준비를 구분하고 활성 legacy 진단 누락/미지원 형식은 미확인으로 유지. 수량 산정 ATR과 실제 체결 여부를 별도 안내 |
| `pages/strategy/ui/rsiControls.tsx` | RSI 선택 추세 관측·native 손절률·최대 보유 관측의 raw/stored 초안·엄격 유효성 및 현재/A-B 요약. 기존 단순평균14/30/70·횡보 zero-loss100, 실제 소유와 Sell잔량, 원래 교차 소비/선택 보호 재시도·live 최초 추세 seed 분리·ageunknown·관측 단위/손실 상한 한계를 안내. shared decimal/유한수 helper를 사용하며 과거 엔진 요약을 보호 적용/체결 증거로 표시하지 않음 |
| `pages/strategy/ui/strongCloseControls.tsx` | 기존 기준3/손절3과 구분한 선택 추세·수익 보호 쌍·보유 관측4필드의 raw/stored 초안·엄격 유효성 및 현재/A-B 요약. shared decimal/유한수 helper를 재사용하며 날짜별 조건·실제 수량/native 원가·손절0 활성·D-1조건/D종가/D+1시가와 live 주기 차이·관측 단위를 안내 |
| `pages/strategy/ui/strongClosePreparation.tsx` | 이전 완료 일봉 추세 준비·확보 수와 후보/미준비/추세 거부/통과를 현재/A-B에 표시. 추세 누락/0 비활성과 활성 legacy 진단 누락·미지원 형식을 구분하고 후보 통과·수량 산정 ATR·실제 체결을 분리 |
| `pages/strategy/ui/volatilityExpansionControls.tsx` | 기존10완료 일봉/2배/손절3과 선택 수익 보호 쌍·보유 관측3개를 raw/stored 초안으로 편집·엄격 검증하고 현재/A-B 설정을 요약. 범위·상승 방향의 strict 초과, 0범위 포함 평균·손절0 활성, 일봉 완성 OHLC와 live 관측 가격 범위·첫 가격 시가 대용의 차이, 실제 잔량·보호 우선순위를 안내 |
| `pages/strategy/ui/volatilityExpansionPreparation.tsx` | 전용12필드의 상태/주기·필요/확보 완료봉·평가/보유/미보유 후보·미준비/범위/방향 거부/통과를 현재/A-B에 표시. 필드 타입·정수/합계·ready 일관성을 검증하며 legacy 누락·알 수 없는 형식은 미확인으로 유지. 후보 통과를 주문/체결이나 수량 산정 ATR로 표시하지 않음 |
| `pages/strategy/ui/meanReversionControls.tsx` | 기본 upperBand/선택 middleBand, 직전 N관측 추세·최대 보유 관측의 편집·엄격 검증과 현재/A-B 요약. stored enum/null/string·숫자 raw 초안을 보존해 저장/두 preview를 차단하고 shared decimal/유한수 helper를 재사용. strict 현재 포함 밴드, 기존 손절0, 실제 소유·부분 체결, live/일봉/1분 warmup 차이·관측 단위·청산 수량과 갭 한계를 안내 |
| `pages/strategy/ui/momentumEntryControls.tsx` | 기본 level/선택 crossing과 재무장 %p 편집·현재/A-B 요약. stored enum/null/string을 원형 보존해 엄격 검증하고 crossing의 간격≤임계값을 확인. level에서는 유효 간격 초안을 보존하되 미사용을 표시하며 소수 raw state·필드 범위·crossing 관계는 local, decimal 파싱과 비강제 유한수/범위 판정은 shared helper를 사용 |
| `pages/strategy/ui/maCrossEntryControls.tsx` | 기존 관측5/20과 별도인 완료 일봉 추세·장기 MA 기울기·ATR 비율·밴드폭4개 진입 조건 편집/엄격 검증·현재/A-B 요약. raw/stored 초안과 shared decimal/유한수 helper를 사용하며 기울기 활성 long_period1..511 관계를 확인. 현재봉 제외·ATR/밴드폭0 준비·거절한 교차 비재생·일봉 전용·후보/체결 차이를 안내 |
| `pages/strategy/ui/maCrossEntryPreparation.tsx` | 기본 누락/0은 중립 비활성, 활성 필터의 legacy 진단 누락은 준비 미확인 경고로 표시. 완료 일봉/TR 수·골든크로스 후보/미준비·추세/기울기/ATR/폭 거부·통과를 수량 산정 ATR과 구분하고 선택 slope/bandwidth 누락을 정보 없음으로 유지. 현재 결과와 A/B에서 재사용 |
| `pages/strategy/ui/consecutiveEntryControls.tsx` | Consecutive 진입 필터 편집·가시 안내와 params 요약. 잘못된 stored 타입·빈칸·유한수/범위/정수 위반을 보존해 저장/preview를 차단하고, 로컬 raw state로 소수점 키보드 입력을 유지하며 유효값만 숫자로 전달 |
| `pages/strategy/ui/consecutiveEntryPreparation.tsx` | 선택 진입 준비·완료 OHLC/TR 수·후보/거부/통과 진단을 수량 산정 ATR과 별도로 표시. current/saved params가 모두0이면 중립 비활성, 활성 필터의 진단 누락은 미확인 경고로 구분하며 통과를 체결로 세지 않음 |
| `pages/strategy/ui/leveragedTrendHoldEditorPanel.tsx` | 기존 LTH 편집 공개 진입점과 hasInvalidLthEntries export 유지. 모델을 한 번 호출하고 ticker picker·진입/반등/청산 파라미터·preview panel을 조립 |
| `pages/strategy/ui/useLeveragedTrendHoldEditorModel.ts` | LTH 대상 초안·검색/추가/삭제·파라미터 변경·Toss preview 입력과 기존 호환 요청을 소유하며 US1m 비동기 작업/결과 수명은 useLthResearchJob에 위임. 1분/일봉·50/100/200봉, 계좌/profile와 직렬화 입력의 generation 무효화·늦은 응답 차단을 보존. preview generation과 별도의 picker key gate로 중복/이전 US 조회·fallback 적용을 제어하고 현재 선택 전 ticket을 종료. stratEnabled·ticker validation·직접선택 fallback과 추가/저장 정책은 유지 |
| `pages/strategy/ui/useLthResearchJob.ts` | US1m 연구 작업의 reserve → run(await) / cancel과 입력·scope·UI generation 무효화, 늦은 응답 차단을 소유. 실제 서버 owner/deadline과 금융 원장 ABA는 별개 |
| `pages/strategy/ui/lthCollectionSummaryPanel.tsx` | 성공 collectionSummary의 구조 검증·표시. 요청/관측/채택·출처/raw/typed hash·상한을 구분하고 수치 재계산·coverage 인증·실패 상세 복원을 하지 않음 |
| `pages/strategy/ui/leveragedTrendHoldTickerPicker.tsx` | 공유 LTH 모델의 국내/미국 ticker 검색·선택·수량·대상 목록 UI. 기존 입력/중복 대상·편집 상태와 이벤트를 모델에 위임. KR/US 실제 입력의 비조합 Enter를 기존 지역 읽기 callback과 연결하고 조회 중 설명을 표시. 기존 stratEnabled·미국 티커 유효성·선택과 별도 대상추가 책임은 유지. 조회 중 명명 버튼의 aria-disabled/busy를 표시하고 동기 중복 억제는 모델 gate가 소유. KR 결과에 native RowSelectionButton과 stratEnabled 버튼/행 guard를 적용. region/input/반환 ref로 내부 focus를 유지하고 영역 밖180ms 닫기·Escape/선택 뒤 input 복귀를 소유. 실제 선택·250ms조회·US gate/fallback·추가/저장은 모델에 유지 |
| `pages/strategy/ui/leveragedTrendHoldPreviewPanel.tsx` | 공유 LTH 모델의 종목·봉 간격/수·회계 가정·preview 요청/차트·연구 결과 UI. 평가불가/표본·계좌 범위와 저장 A/B 경계는 기존 공통 연구 컴포넌트에 연결. 성공 collectionSummary는 lthCollectionSummaryPanel로 전달 |
| `pages/strategy/ui/strategyPreviewPanel.tsx` | 일반/가격조건 전략 카드에서 `candlePageCollector`로 KIS 일/주/월봉 또는 Toss 1분/일봉을 순차 조회하고 요청 평가봉과 그 이전 사전자료를 나눠 편집값·비용 가정과 함께 `preview_strategy`에 전달. 실제 페이지 수·종료 사유·미완료/무효/중복 제외 수와 확보한 사전자료를 표시한다. 강한 종가·변동성 확장은 일봉 선택만 제공하고 날짜 이벤트와 선택한 연구 체결 모델의 가정을 안내한다. 실제 평가 기간·사전자료 수·준비 상태·평가 불가/조건 불충족/무체결을 표시하고 티커/봉/구간/파라미터/수량/broker/account/가정 변경 시 결과 무효화. 연속 일봉은 별도 수집/preview_strategy_continuous를 사용하고 응답 청크·평가/사전자료 수를 검증하며 가정·날짜·계좌 변경 또는 취소 뒤 오래된 결과를 게시하지 않는다. FailedBreakout 완료 고가/ATR/거래량·Consecutive ATR/MA 또는 MA 교차4필터 활성 비일봉과 잘못된 진입 필터 draft는 계산을 차단하며 entryFilterPreparation과 변동성 확장 전용 volatilityExpansionPreparation을 공통 결과에 전달 |
| `pages/strategy/ui/continuousReplayPanel.tsx` | 단기/연속 날짜 범위 선택·기본 최근 3년 요청과 자료 수집 진행/보류·실제 범위·누락 한계 표시. 연속 API가 반환한 청크별 시작/종료 수량·대기 신호를 공급 경계로 표시하며 분기 리셋·독립 실험으로 해석하지 않음 |
| `pages/strategy/ui/strategyResearchPanel.tsx` | 초기자본·수수료·세금·슬리피지·환율·리스크·앞 구간 관측 비율 입력, 수익률/MDD/승률/손익비/turnover/exposure, 원시 신호와 주문 가능/체결 구분, equity curve, 거래 목록, 동일 장부 앞/뒤 구간 관측, A/B 비교 UI. 구간 표·진단은 strategyPhaseResults에 위임한다. LTH assessment에 따라 일봉·관측 부족·과거 평가 정보 없는 결과의 성과 표시와 저장/비교를 차단하고, 분봉은 기간 전체 성과와 구분한 표본으로 안내. 연구 전용 ATR 수량 산정 토글·위험 예산·손절 배수 입력과 전략 지표 준비와 별도인 ATR 준비/미준비·과거 응답의 미확인 상태를 표시. sameClose/nextOpen, 봉 내부 미검증/손절 우선, 연구 손절·익절 가정과 신호 공개/체결 단계·미체결·동시 도달 진단을 표시한다. 이전 응답의 누락 정보는 미확인으로 유지하고 A/B에 엔진·가정 차이를 안내하며 운용 설정을 변경하지 않음. Consecutive 선택 진입 진단과 params를 A/B에 보존하고 진입 조건 차이·활성 legacy 진단 누락을 표시. Momentum은 두 진입 params와 모드/간격 요약·조건 차이를 현재 결과/A-B에 보존하고 표시. Deviation은 진입·추세·보유 관측·손절 params와 요약·조건 차이를 현재 결과/A-B에 보존하고 표시. MeanReversion은 청산 모드·추세·보유 관측·기존 손절 params 요약과 A/B 조건 차이를 표시. MA 교차는 params·선택 진입 준비/거부 진단·조건 차이를 현재 결과/A-B에 보존하고 표시. RSI는 기존 core·선택3params를 현재/A-B에 요약하고 조건 차이를 경고한다. FailedBreakout은 기준·선택5숫자 params와 준비/거부 진단을 현재/A-B에 보존하고 조건 차이를 경고한다. StrongClose는 기존 core·선택4params·완료 일봉 추세 준비/거부 진단을 현재/A-B에 보존하고 조건 차이·과거 엔진 적용 미확인을 안내한다. VolatilityExpansion의 기존/선택 params와 전용 준비 진단을 현재/A-B에 보존하고 조건·관측 주기 차이·과거 진단 미확인을 표시한다. TrendFilter의7params와 현재/A-B 요약·조건 차이·v22 이전/미확인 엔진의 보호 적용 미확인을 표시한다. 전용 LTH1분의 선택 minuteTiming을 현재/A-B에 표시하고 버전·봉 표기·시간대·검증 가정 차이를 경고하며 기존 assessment 성과 gate는 유지 |
| `pages/strategy/ui/strategyPhaseResults.tsx` | flat/LTH/continuous 및 저장 A/B 공통 구간 결과. 동일 장부·보유 관측 비율·완료 매도 표본·경계 보유/pending·손익 귀속을 표시하며 누락/미지원/손상 진단은 미확인 처리. legacy 경고를 새 진단으로 추정하지 않고 축약 저장 거래로 재계산하지 않음 |
| `pages/strategy/ui/lthMinuteTimingPanel.tsx` | LTH1분 라벨의 공급/선택/실행/가격 제외·bounded 진단 수, UTC/현지 시각·DST offset·정규 시간창/주말/미완료·같은 날짜 내부 미관측 슬롯을 표시. 날짜8개·예시6개·A/B compact2일로 제한하고 legacy 누락/미지원 버전을 미확인으로 유지. 진단 비교 key는 별도 버전·봉 표기·시간대·legacy 시계/검증 가정을 사용하며 성과·달력/coverage 인증으로 승격하지 않음 |
| `pages/strategy/ui/strategyAccountingPanel.tsx` | 일반·LTH 공통 연구 비용/현금흐름 입력과 결과 표시. 방향별·최소 수수료와 수동 출처, bounded 환율·배당 JSON·배당 가격 조정 선언을 검증하고 오류 초안은 실행을 차단하며 이전 성과를 무효화. 실현/잔여·가격/환율·배당·종료 가상 청산·관측 봉말 투자 비중·동일 요청 수량 보유/기록 비용 환급 비교와 한계를 표시. 과거 응답의 누락 회계를 0으로 추정하지 않음 |
| `shared/api/strategyResearchTypes.ts` | 일반/LTH replay의 가정·회계/비교 DTO와 typed 연속 chunk/input/continuity 계약. A/B의 calculationMode/continuity와 과거 저장 결과의 새 회계 필드는 optional로 유지하며 누락을 미확인으로 표시. VolatilityExpansionPreparation 전용12필드를 미러하고 preview/A-B 보관 필드는 optional로 유지해 과거 누락을 보존한다. 단기/연속 공통 EntryFilterPreparation과 A/B 보관 필드는 선택적이며 비활성 기본값과 활성 필터의 진단 누락을 구분. FailedBreakout의 volumeRejections/breakoutBasis/priorVolumeRatio/priorAtr도 optional로 미확인·검증된0을 보존한다. MA 전용 slopeRejections/bandwidthRejections는 optional이며 Consecutive 응답의 생략과 과거 누락을 보존. ReplayAssessment.minuteTiming은 선택 LthMinuteTiming DTO로 시각/세션/관측 슬롯·출처 수·상한·미검증 플래그를 미러하며 과거 응답 누락은 정보 없음. BacktestPhase의 선택 diagnostics v1/sameLedgerObservationSplit과 관측·경계·손익 필드를 미러하며 이전 결과의 누락을 허용. Rust 단일 Summary의 LthCollectionSummary와 preview의 optional collectionSummary를 미러하며 실패 상세는 만들지 않음 |
| `shared/lib/numberDraft.ts` | `parseDecimalDraft(raw)`는 명시 decimal 문법과 finite 숫자 변환을 소유하고 빈칸·문법 불일치·비유한 입력은 원문 문자열로 반환. `isFiniteNumberInRange`는 타입을 변환하지 않고 유한수·상하한·선택 정수 조건만 판정. public export를 통해 Consecutive/Momentum/Deviation/MeanReversion/MA 교차/RSI/FailedBreakout/StrongClose/VolatilityExpansion/TrendFilter가 재사용하며 필드별 범위·기본값·오류 문구·crossing 관계와 raw state는 local에 유지 |
| `shared/lib/keyedRequestGate.ts` | opaque key/epoch/ticket identity의 동기 begin·current/finish·무효화/정리를 제공하는 controller factory와 React lifetime/revision adapter. 공개 index로 Trading 모델·Strategy US local hook·LTH 모델과 Settings local session hook이 소비하며 key 조립·유효성·network·선택/오류·broker fallback·금융 동작은 caller에 유지. 실제 transport abort는 추가하지 않음 |
| `shared/lib/resultButtonNavigation.ts` | focusResultButton은 opt-in boundary 안의 현재 활성 native 버튼을 DOM 순서로 찾아 ArrowUp/Down·Home/End focus를 이동한다. disabled/aria-disabled는 제외하고 경계 clamp. Trading/Strategy/LTH 국내 결과 TableBody3곳만 소비하며 modifier·event 취소·선택/query/callback/timer는 caller에 유지. DOM focus 부작용이 있어 순수 계산 helper나 전역 목록 키 정책은 아님 |
| `shared/lib/searchKeyboard.ts` | isSearchEnter는 Enter와 direct/native isComposing·229만 판정하는 순수 helper. shared/lib index 공개 export로 Trading Page·Strategy Page/StrategyUsSearch·LTH picker와 Settings SliderWithInput이 소비하며 target·validity·broker callback·state·focus/timer·금융 동작은 caller에 유지 |
| `shared/lib/pageFocusNavigation.ts` | 명시적인 페이지 내부 focus 이동을 알리는 routeKey 포함 동기 CustomEvent와 상수의 좁은 브라우저 helper. shared/lib index export를 통해 Settings focus 직전에 호출하고 AppShell이 같은 route의 pending 복원만 취소하며 API/query/저장 상태를 추가하지 않음 |
| `shared/lib/draftMap.ts` | `removeDraftIfUnchanged`는 저장 당시 초안과 현재 항목이 Object.is로 같을 때만 immutable map에서 제거. 이후 편집을 보존하는 순수 helper이며 broker scope epoch와 저장 성공 정책은 Page가 소유 |
| `shared/lib/formatters.ts` | 공통 숫자·금액 표시. 연구 화면의 `fmtRoundedKrw(number)`는 기존 Math.round→ko-KR→원 순서를 보존하며 일반/회계 패널이 alias로 재사용한다. BrokerMoneyView의 통화·누락·decimal 문자열 처리를 하는 `fmtBrokerMoney`와 음수 절반 반올림 의미가 달라 별도 유지 |
| `pages/strategy/model/candlePageCollector.ts` | 단기 모드는 최대 8회 요청·500봉을 유지하고 평가 50/100/200봉과 이전 최대 252봉을 나눈다. 별도 연속 일봉 수집은 명시 날짜 범위·최대 48회 요청·4608봉 보관·평가 4096봉·엄격한 이전 252봉을 요구하고 준비 실패 시 계산을 보류한다. scope/asOf/source 검증·중복/커서 무진전·provider 오류와 첫 성공 이전 KIS 거래소 fallback을 공유한다. 연속 모드의 시작/종료 차이·관측 간격 7달력일 제한은 보수적 앱 경계이며 coverageVerified=false를 유지한다 |
| `shared/api/candlePageTypes.ts` | desktop IPC와 Web GET에 공통인 `CandlePageInput`/`CandlePageView` 계약과 scope·커서·완료 정책·제외 수 타입. 기존 Vec 차트 계약과 구분 |
| `pages/strategy/model/experimentStore.ts` | credential을 저장하지 않고 broker/account/strategy/symbol scope별 A/B 결과·전략 버전·파라미터·데이터 범위/source·비용 가정·생성 시각을 localStorage에 최대 2개 저장; 연속 결과의 실제 calculationMode/continuity를 함께 보존하고 과거 누락 모드는 추정하지 않음 |
| `pages/strategy/ui/bollingerControls.tsx` | 레버리지 추세 보유 전략의 선택적 볼린저 보강 활성화와 기간·배수·스퀴즈·ATR 설정 입력 |
| `pages/strategy/ui/leveragedTrendHoldPreviewChart.tsx` | 레버리지/일반 전략 미리보기의 캔들·종가선·signal marker, 모바일 가로 패닝·핀치 확대/축소와 버튼식 줌 표시. offset 포함 시각은 실제 instant로 파싱하고 compact 분봉은 기존 KST 규칙으로 해석 |
| `pages/history/ui/Page.tsx` | 활성 broker scope, 자동매매 체결 기록과 기간별 통계 조회, provider 원본 trace 표시. 기존 두 query 호출/option을 유지하며 page-local `HistoryQueryStatus`가 조회 전·적용 기간·최초 실패/이전 자료·마지막 정상 시각과 통계/체결의 독립 refetch를 표시. 날짜 초안과 적용 query를 구분하고 통계 미확인을 정상0으로 표시하지 않음. 거래 상세의 선택 id+적용 기간은 Page가 소유하고 기존 거래/통화·수량·슬리피지 formatter와 trace 결과를 Dialog에 전달. 현재 레코드가 사라지면 UI 선택만 폐기해 같은 ID 재등장 시 자동 재개방 방지 |
| `pages/history/ui/TradeDetailsDialog.tsx` | History page-local 읽기 전용 상세 표시. 선택된 기존 TradeRecord와 Page가 만든 가격/금액/수수료/슬리피지/수량/통화 문자열·trace 객체·닫기 callback을 받아 접근 가능한 Dialog·스크롤 가능한 상세 필드·ProviderTraceChips를 조립. hook/API/query·금액 재계산·공용 helper 승격 없음 |
| `pages/log/ui/Page.tsx` | 로그 레벨/이름 있는 검색·필터 초기화와 provider trace chip 표시. query의 placeholder[]를 실제 성공과 구분해 최초 미확인/실패·이전 자료/정상 시각·원본0/필터0·읽기 refetch를 표시하고 정상 polling의 live 상태 문구를 안정적으로 유지. 기존 useRecentLogs(300)·5초 polling·logger/query metadata·row와 사용자가 위로 읽는 위치/하단 추적을 보존. LayoutResizer 키보드 target의 clamp·상태/localStorage와 mouse delta/end·반응형 노출 유지. 설정/ARIA 높이와 flex 가용 공간의 실제 높이 한계는 [작업 기록](completed-history.md#task-uiux-improvements-20261030)을 따름 |

### Backend (Rust)

| 모듈 | 책임 |
|------|------|
| `main.rs`, `research.rs`, `tauri.research.conf.json` | Cargo `research-only` 분기에서 별도 identifier·incognito 연구 window와 제한 Builder를 실행. `lib.rs::app_context()`의 공통 context 생성만 재사용하며 운영 setup·AppState·profile/config 로더·storage·plugin·HTTP 서버·데몬은 시작하지 않음. 연구 handler는 순수 자료 검증/비교만 등록 |
| `lib.rs` | Tauri Builder + window-state 플러그인 + 6개 백그라운드 데몬 spawn + `on_window_event` (종료 안전 처리) |
| `commands.rs` | AppState + IPC command facade, 공통 helper |
| `commands/accounts.rs` | 계좌 프로파일 CRUD/활성화, KIS 국내·해외 잔고, broker holdings view. KIS 잔고는 공통 holdings fetch/publish 서비스를 사용하고 broker holdings 읽기 응답은 ReadOnly identity gate로 검증. 프로파일 적용 전 실행을 무효화하고 자료 로드 뒤 manager → OrderManager 잠금에서 scope·client 교체·tracker 초기화·전략 복원을 함께 게시 |
| `commands/archive.rs` | 거래 파일 보관 설정, 보관 통계, 오래된 trade/log 파일 purge IPC |
| `commands/budget.rs` | 활성 broker/account 검증, 자동매매 전용 예산 조회·변경과 데스크톱 복구 조회·승인 IPC. 변경은 자동매매 정지와 저장소/프로파일 변경 잠금 경계에서 수행하며 복구는 인증 없는 LAN REST에 노출하지 않음 |
| `commands/database.rs` | 인증 없는 REST에는 노출하지 않는 Tauri-only DB 관리/이관 IPC |
| `commands/market.rs` | KIS 국내/해외 시세, 차트, 종목 검색, 해외 주문 사전 검증 IPC |
| `commands/candles.rs` | 공통 읽기 전용 페이지 IPC와 Web 공유 서비스. 활성 profile/broker/account와 KIS client 일치, 커서의 scope/asOf/provider를 검증한다. OHLCV·통화를 검증하고 서울/뉴욕 현재 시장 기간보다 이전인 일/주/월봉 또는 asOf 이하 종료 시각의 분봉만 정렬·중복 제거해 반환한다. 완료 정책과 미완료/무효 제외 수를 노출하며 기존 Vec 차트 IPC는 유지 |
| `commands/candles/tests.rs` | 시장 날짜·주/월 경계, DST 날짜와 분봉 offset instant, 미완료/무효/중복 제거, 고정 asOf 커서 및 profile/account/broker 불일치의 fail-closed fixture |
| `commands/orders.rs` | 수동 주문 제출 IPC |
| `commands/records.rs` | 체결/거래/통계 조회, Discord config 저장, frontend log 저장 IPC |
| `commands/settings.rs` | app config/check_config, refresh interval, log/web 설정, USD/KRW 환율 IPC |
| `commands/strategy_preview.rs` | 기존 단기 generic과 새 continuous 공개 surface/IPC를 re-export하고 공통 변환·현금흐름 가정 검증 및 Toss LTH preview를 유지한다. LTH는 활성 profile/account·분봉 시작 이전 완료 일봉 맥락을 검증하고 일봉 합성 장중 관측을 실행하지 않는다. 분봉 Open/Signal/Close를 ReplaySession에 연결하며 assessment의 진단/표본/시각·세션 미검증 경계를 유지한다. provider I/O 전 referenceAsOf를 고정하고 조회는 lth_fetch, US1m bounded 수집은 lth_collection, 채택은 lth_regular에 NY 정규장 admission·동일 채택봉 실행/차트·executionClock 조립을 위임한다. KR/legacy lexical tail과 pure minuteTiming 일반 평일창 진단은 구분 |
| `commands/strategy_preview/lth_fetch.rs` | 실제 preview의 adapter 주입 자료 연결·성공 summary 운반과 KR/일봉 tuple 호환 projection. 실패 partial Summary는 공개하지 않으며 fixed-before full-pipeline oracle를 포함 |
| `commands/strategy_preview/lth_collection.rs` | US1m bounded 페이지/deadline·cursor/중복·단일 cutoff와 source/provenance·versioned typed hash·단일 Summary owner. 테스트는 lth_collection/tests.rs·provenance_tests.rs로 분리 |
| `commands/strategy_preview/lth_research.rs` / `lth_runtime.rs` | 공통 IPC/REST 작업의 검증된 요청 소유권·예약 deadline·취소/terminal 수명을 소유. 실제 계좌 원장 mode/legacy/server ABA 해결과 별개 |
| `commands/strategy_preview/lth_regular.rs` | US1m 원본 instant 정렬·모호한 중복 전체 제외·계획 정규장 전체 봉/단일 cutoff·유효가격·tail 채택 및 이전 NY 거래일 일봉 context를 준비한다. 동일 인덱스 Open/Signal/Close→Replay 실행, 원본 라벨/OHLCV 차트와 bounded 실행 근거·실제 제외 집계를 조립. provider I/O 없음 |
| `commands/strategy_preview/generic.rs` | 기존 단기 입력 DTO·신호/준비 view와 선택 volatilityExpansionPreparation 응답 및 공통 OHLC/시각 정규화. history+평가 합계 500봉, legacy warmupCount와 strictly-prior history 경계를 보존한 뒤 공통 driver에 한 청크로 위임한다. 기존 flat 입력 정렬은 유지하고 연속 입력에는 별도 엄격 시간순 정규화를 제공한다. generic LTH 및 강한 종가/변동성 확장의 비일봉 거부 유지. 분봉 RFC3339/compact KST 구문 해석만 minute_time::parse_minute_instant에 위임하고 기존 고정 정밀도 UTC 정규화 출력은 유지 |
| `commands/strategy_preview/driver.rs` | 단기/연속이 공유하는 생산 전략 driver. 과거 warmup·ReplaySession을 한 번 만들고 모든 청크를 시간순으로 공급해 전략 지표·실제 포지션 피드백·guard/risk·pending·ATR을 보존하며 끝에서 한 번만 finish/비교한다. 정규화 현금흐름 검증·전역 준비/분할 지표·결과 조립과 mode를 포함하고 청크 분할은 제외한 입력 hash를 소유. factory 전에 FailedBreakout/Consecutive/Momentum/Deviation/MeanReversion/MA 교차/RSI/StrongClose/VolatilityExpansion 새 params와 FailedBreakout 완료 고가/ATR/거래량·Consecutive ATR/MA·MA 교차4필터의 일봉 간격을 검증하고 평가 후 선택 진입 준비/후보 진단을 최상위 응답에 추가. CompletedDailyBar로 history와 판단 후 완료봉의 OHLC·선택 거래량을 전달하고 FailedBreakout/StrongClose/VolatilityExpansion에 실제 pending을 피드백. StrongClose/VolatilityExpansion의 기존 일봉 전용 gate를 유지하며 실제 체결 포지션 피드백 뒤 현재 완료봉을 게시한다. VolatilityExpansion 전용 준비/관측 진단도 최상위 응답에 추가. 거래량 필터 활성 hash는 원문 거래량 미확인과 검증된0을 구분. Momentum/Deviation/MeanReversion 옵션은 기존 params로 전송하며 새 응답 DTO를 만들지 않음 |
| `commands/strategy_preview/failed_breakout_entry_tests.rs` | 두 preview의 엄격 params/비일봉 거부·nextOpen 원래 기준 승계, 청크/미래 suffix 인과성·현재 OHLC/거래량 배제·미확인/0 hash, 실제 guard 거절 후 cap/수익 보호 재후보와 공통 ATR 수량 산정/잔량 Sell 회귀 |
| `commands/strategy_preview/continuous.rs` | 공급 자료만 사용하는 단일 요청 연속 API. 1~16청크·각 1~500봉·평가 총4096봉·history 최대512봉을 제한하고 청크 안/사이의 시간 역전·중복과 평가/history 겹침을 실행 전에 거부한다. 서버 세션 저장 없이 공통 driver 한 인스턴스를 사용하며 기존 preview JSON에 continuity ledger를 함께 반환 |
| `commands/strategy_preview/minute_timing_tests.rs` | 합성 BrokerCandle로 US 생산 admission/차트/실행 근거의 동일 채택 순서·실제 제외/가격 수·cutoff·일봉 경계, nonaligned 마감 투영과 legacy 진단/빈1분/일봉 생략·parser 호환을 검증 |
| `commands/strategy_preview/rsi_entry_tests.rs` | 실제 단기/연속 preview의 optional strict 거부, nextOpen 실제 체결 원가/손절·체결 뒤 보유 나이/청크 경계, 분할 일치·미래 suffix 인과성, 거절 교차 비재생·flatSell/heldBuy 제거와 최소수익 guard 거부 뒤 cap 재후보를 합성 입력으로 검증 |
| `commands/strategy_preview/strong_close_entry_tests.rs` | 단기/연속의 엄격 선택 params·일봉 전용, nextOpen 실제 평균가·guard 거절 후 cap/수익 보호 재후보·잔량 Sell, 분할/미래 suffix 인과성·현재 고가/거래량 배제·공통 ATR 수량 산정을 합성 입력으로 검증 |
| `commands/strategy_preview/volatility_entry_tests.rs` | 단기/연속의 엄격6필드 검증·일봉 전용, nextOpen 실제 평균가와 guard 거절 후 cap/수익 보호 재후보·실제 잔량, 청크/미래 suffix 인과성·전용 준비 진단과 공통 ATR 조정 수량 회귀를 합성 입력으로 검증 |
| `commands/strategy_preview/ma_cross_entry_tests.rs` | 생산 단기/연속4옵션 strict 검증·활성 비일봉 거부/기본 분봉 호환, integer-float 활성·자료 부족 중 Sell 유지, 현재 OHLC 제외·분할 불변/미래 prefix 인과성·guard 거절 뒤 교차 비재생을 합성 입력으로 확인 |
| `commands/strategy_preview/mean_reversion_entry_tests.rs` | 실제 생산 단기/연속 driver의 새 params 엄격 거부, sameClose/nextOpen 청크 불변·미래 suffix 인과성, guard 차단/동일0 pending 재시도·실제 체결 뒤 보유 나이·손절 우선순위/native 원가와 다음 시가 체결을 합성 가격으로 검증 |
| `commands/strategy_preview/deviation_entry_tests.rs` | 합성 가격으로 단기/연속 strict 검증, 실제 생산 전략의 sameClose/nextOpen·분할 불변/미래 prefix, guard 거절/동일0 피드백 재시도와 실제 체결 뒤 나이·손절 우선순위를 검증 |
| `commands/strategy_preview/momentum_entry_tests.rs` | 생산 short/continuous 양쪽의 새 params strict 거부, 기본 level/crossing/간격의 같은 장부 분할 일치·미래 prefix 불변, guard 차단과 nextOpen 동일0 피드백 뒤 미체결 재시도 회귀 |
| `commands/strategy_preview/entry_filter_tests.rs` | 생산 preview의 신규 params·간격 거부와 정수값 float 표현 유지, 기본 진단 생략·조건/준비/후보 구분, 현재 후보 OHLC 배제와 동결 SPY 비용별 매도 경로 회귀 |
| `commands/strategy_preview/continuous_tests.rs` | 실제 생산 전략의 500봉 초과 단일/분할 공급 일치, 매수·매도 pending 경계, cooldown·일일 손실/시장 날짜·연속 손실 차단 보존, 미래 prefix 불변·strict 순서/상한·FX/최소수수료/ATR·모드 hash·중립 구간 경고 회귀 |
| `docs/research/continuous-replay-20261018/{design.json,baseline_runner.rs,runner.rs}` | 사전 고정한 3년 연속 창·이전 warmup과 분기 리셋을 같은 생산 12전략/수량/비용으로 별도 실행. 직전 flat 기준과 전체 report/typed 신호 호환을 확인하고 연속 공급 partition 비교·리셋 결과를 분리 보관하며 분기 수익을 연속 수익으로 합성하지 않음 |
| `docs/research/continuous-replay-20261018/validate.py` | 기록 fill·원본 OHLC로 현금·부분 원가·매봉 equity·관측 비중·terminal·실제 수량/보유구간 시장손익·chunk ledger를 독립 대사한다. 연속/초기화 JSONL을 손실 없는 .gz로 보관하고 평문은 Git 제외 프로젝트 .cache로 이동하며 summary.csv·aggregate.json·validation.json에 집계/압축 전후 SHA·소스 hash를 기록 |
| `commands/strategy_preview/generic_tests.rs` | generic 분봉의 UTC/offset 시각 정렬·동일 instant 중복·사전자료 겹침 거부와 실제 관측 간격 보존 회귀 fixture |
| `commands/strategy_preview/tests.rs` | 일봉 정보 공개 시점, session 경계, 미래 봉 변경이 이전 신호에 영향을 주지 않는 deterministic fixture |
| `commands/strategy_preview/preparation_tests.rs` | 동일 평가 기간, 사전자료 겹침·중복 입력 거부, 지표 준비 상태·실제 조건 평가봉 수와 사전자료 부족 fixture. generic LTH의 기본/접미 ID·간격·history 조합과 malformed 입력의 factory 이전 명시 거부 검증 |
| `commands/strategy_preview/daily_event_tests.rs` | generic 일봉의 전일 조건·이전 범위, 실행 차단 피드백, 평가 중 준비, 미래 봉 변경 불변과 비일봉 거부 회귀 검증 |
| `commands/toss.rs` | accounts/diagnostics/preflight/orders/small_order 구현을 재노출하는 Toss IPC facade. 기존 공개 타입·함수 경로와 IPC 등록/REST 호출 계약 유지 |
| `commands/toss/accounts.rs` | accountSeq 선택용 계좌 view·계좌번호 마스킹·입력 및 저장 프로파일 기반 계좌 목록 조회 |
| `commands/toss/diagnostics.rs` | Toss 연결 단계/결과 DTO와 OpenAPI·토큰·계좌·보유·매수가능금액·수수료·매도가능수량의 순차 준비 진단 |
| `commands/toss/preflight.rs` | 주문 전 입력/view, 방향·시장·수수료 선택과 프로파일 고정 사전검증. 기존 유동성·안전성·제출 가능 판정을 유지 |
| `commands/toss/orders.rs` | 접수 주문 목록·정정 입력/view와 프로파일 고정 구현. 기존 주문 상태·scope·pending·provider 호출 경계를 유지 |
| `commands/toss/small_order.rs` | 호환용 Toss 1주 소액매매 검증 endpoint. 실거래 동의/최종 확인/최대 허용금액/preflight/open-order scan 후 시장가 매수 제출. 즉시 체결은 원 주문 ID·종목·BUY·통화·정수 1주·명시 체결대금과 체결일자(미제공 시 주문일)를 확인해 일반 fill 경계에 전달하고 미확정 자료는 대조 대상으로 유지. 현재 UI는 일반 수동주문 경로를 사용 |
| `commands/toss/small_order/tests.rs` | 원 주문과 다른 응답의 ID·종목·방향·통화·수량 거부, 금액 누락/실제 0수량 보류 및 주문가·평균가로 체결대금을 만들지 않는 회귀 fixture |
| `commands/toss_market.rs` | Toss 시세 snapshot, 종목 유의사항, market-calendar override, candles chart command |
| `commands/trading.rs` | 자동매매 상태/시작/정지·매수 정지 해제의 4개 IPC와 시작 순서·scope 검증을 조립하는 facade. daemon·잔고·위험 복원·히스토리 initializer의 기존 공개/내부 re-export 경로를 유지. 시작 준비 뒤 검증한 profile/client와 revision으로 실행 epoch를 게시하고 실행 플래그를 켠다. 정지는 실행과 일봉 generation을 무효화하며 예약·pending 추적은 보존. 상태에 완료 일봉 진단 포함 |
| `commands/trading/positions.rs` | 활성 broker의 KIS/Toss 전체 잔고를 고정 holdings query로 조회·파싱하고 manager → OrderManager 아래 KR/US tracker에 게시. 전략 복원은 같은 gate에서 소유 원장의 exact 전략별 수량·metadata로 수행하며 계좌 총보유를 전체 전략에 broadcast하지 않음 |
| `commands/trading/balance.rs` | KIS 국내/해외 및 Toss 계좌의 현금·평가잔고를 조회해 리스크 기준 총잔고를 KRW로 환산 |
| `commands/trading/risk_restore.rs` | 실행 broker/account·투자 모드를 검증한 당일 체결·주문 ledger로 리스크 후보를 만들고 저장 성공 후 공개. 당일 체결 이벤트 영수증도 같은 durable trade 원본에서 재구성해 pending 재시도의 손익 중복 반영을 방지. KIS 모드 출처 불명·조회·저장 실패를 호출자에게 전달 |
| `commands/trading/risk_restore/tests.rs` | 리스크 복원의 계좌·실전/모의 출처 격리, 실패 전후 기존 상태 보존과 이벤트 영수증 경계의 합성 회귀 fixture |
| `commands/trading/history.rs` | 활성 전략의 broker별 과거 OHLC 조회·통화 단위 변환과 일봉/분봉 warmup dispatch. live 초기화용 `calculate_atr`를 소유하며 replay 전용 ATR 준비 모듈과 구분. 52주 전용 종목은 legacy seed를 생략하고 공유 종목의 다른 전략은 기존 seed를 받는다. Consecutive의 legacy 종가 seed는 방향 관측에만 사용하고 검증된 완료 일봉 context로 승격하지 않는다. Toss 실행 scope의 프로파일이 없으면 KIS로 대체하지 않고 초기화를 중단 |
| `commands/trading/daemon.rs` | 영구 `run_trading_daemon`과 시세 polling 사이클, KIS/Toss 가격 소스·세션 판단·장 종료 대기·해외 거래소 조회 helper를 소유. 실행에 고정한 provider로 조회하고 fence로 오래된 잔고·quote·종목명·포지션 결과와 전략 복원을 폐기한다. 시장 대기 전 일봉 작업을 관리하고 tick 직전 시장 날짜 변경 재확인. facade의 기존 export를 통해 `lib.rs`에서 실행 |
| `commands/trading/daemon/fence.rs` | running → StrategyManager → OrderManager 잠금 순서의 실행 snapshot 캡처·현재 context 검사. provider await는 잠금 밖에서 수행하고 전략 tick/복원은 현재 epoch·revision일 때만 적용. 잔고 동기화 상태·일 초기화도 실행 범위 검증 후 반영 |
| `commands/trading/daemon/fence/tests.rs` | quote·종목명·포지션 대기, 설정 변경·정지/재시작과 stale 전략 상태 복원 경계의 합성 회귀 검증 |
| `commands/trading/daemon/flow.rs` | 설정 편집 대기와 실제 시장 종료를 구분하고, 장 종료로 제출하지 않은 신호 묶음의 실제 포지션 복원·현재 revision 정산을 연결. 설정 저장 대기는 짧게 재확인하여 장 종료의 긴 대기로 바꾸지 않음 |
| `commands/trading/daily_history.rs` | 공통 완료 페이지로 live 52주 및 opt-in Consecutive/MA 교차/FailedBreakout 확인용 일봉 사전자료 수집. 작업당 최대 8회 요청·512봉 유지, 이전 시장 날짜·OHLC·scope/asOf/source 검증과 거래소 fallback·중복·커서 무진전·부분 오류 종료. CompletedDailyBar에 OHLC·엄격 파싱한 Option 거래량을 함께 보존하고 마지막 완료봉을 다시 제외하지 않으며 preview의 500봉 상한과 분리 |
| `commands/trading/daily_history/jobs.rs` | 실행 프로파일에 고정한 background scheduler. 같은 profile/종목의 여러 설정을 최대 요구량 1회 조회로 공유하고 동시 2작업만 실행. 완료 handle만 수거해 apply_daily_history_with_volume에 전달하며 제거/새 generation/config/scope/시장 날짜의 과거 작업 취소. 실패/부족은 30~900초 backoff, 정지/drop 시 작업 중단 |
| `commands/trading/daily_history/{tests.rs,jobs/tests.rs}` | 합성 DTO/fetch로 실제 252/512봉·중복/미완료/오류·scope drift·수집 상한, 공유 조회·동시 2작업·backoff·대기 중 손절·정지/재시작 결과 폐기 검증 |
| `commands/strategy.rs` | 포지션 조회, 전략 목록/수정 IPC. 공통 `trading/configuration.rs`에 검증·저장·보유 상태 보존과 revision 게시를 위임하며 전략 view는 `trading/views.rs::build_strategy_view()` 재사용 |
| `commands/sector_data.rs` | 일반 native의 명시 KIS scope 확인·동의 기반 시세 수집과 AppState 없는 순수 검증을 구분. 수집은 profile ID/client Arc identity를 매 provider await 전후와 최종 반환 전에 대조해 scope 변경/ABA를 거부하며 인증정보/응답 원문을 반환하지 않음 |
| `commands/broker_chart.rs` | 일반 native의 KIS/Toss 명시 scope·동의 수집과 AppState 없는 순수 근사 preview를 분리. profile 내용/client witness identity를 provider await 전후·최종 반환 전에 대조하며 수집180초·계산 input2MiB 한도를 적용. 인증 scope/수집은 연구 runtime/REST에 등록하지 않음 |
| `commands/sector_portfolio.rs` | AppState 없는 제공 자료 전용 `preview_sector_portfolio` IPC. `spawn_blocking`에서 공통 연구 엔진을 호출하고 입력/계산 실패를 CmdError로 반환 |
| `commands/risk.rs` | 리스크 설정/비상정지 IPC와 pending 주문 view |
| `trading/strategy.rs` | 전략 facade. 공개 import 경로를 유지하면서 하위 전략 모듈을 re-export |
| `trading/strategy/classic.rs` | 분리된 RSI·Momentum·Deviation 타입/검증의 공개 re-export facade. 기존 import 경로와 historical/reconfigure/live feedback 회귀 진입을 유지 |
| `trading/strategy/classic/rsi.rs` | 기존 period 변화의 단순평균 RSI·zero-loss100·매 관측 prevRSI 교차 갱신과 실제 owned 수량/native 평균가·보유 나이/진입 origin을 분리. flat Buy/held Sell만 허용하며 손절→보유 한도→원래70하향 교차 순서로 실제 잔량 전량을 요청. 선택 추세는 current 제외 이전 입력가격이며 live 첫 seed만 분리. exact kind=rsi metadata·warmup/재구성 보유 보존·reset 전체 clear를 연결 |
| `trading/strategy/classic/rsi/params.rs` | custom 기존 period/oversold/overbought를 유지하는 기본0 선택 추세0..512정수·손절0..99.9유한수·보유0..1000000정수 파싱/검증. optional 손상으로 legacy 설정이나 유효 보유 보호를 덮지 않고 runtime 신규 Buy만 차단. 공통 정수 helper를 재사용 |
| `trading/strategy/classic/rsi/tests.rs` | 단순평균/횡보100·교차 경계/소비, 실제소유/잔량·동일0/부분/거절·live추세 seed와 bounded 버퍼, stop0off·우선순위/준비 부족·known/unknown age·strict metadata·warmup/설정/범위/reset 보호를 합성 fixture로 검증 |
| `trading/strategy/classic/momentum.rs` | bounded 가격 관측·이전 모멘텀·무장/미체결 후보와 실제 owned_quantity를 분리. 기본 inclusive level과 선택 entry crossing/%p 재무장, 같은0 피드백 재시도·부분 청산 뒤 보유 매도를 유지. warmup은 가상 후보를 만들지 않고 동일 params 재구성은 상태 보존, params 변경은 소유/잔존 가격을 남겨 진입 관측을 재seed |
| `trading/strategy/classic/momentum/tests.rs` | inclusive 경계·동일0/실제 양수 피드백·후보 취소와1%p 재무장 분리, warmup/부분 청산·거절 뒤 보유 매도·잘못된 optional 설정/legacy값, 동일/변경 설정 재구성과 live pending 관측·bounded/미래 prefix 불변 회귀 |
| `trading/strategy/classic/deviation.rs` | 실제 owner 수량·native 평균가·보유 관측 나이를 가격/진입 후보와 분리. flat Buy/held Sell, 선택 하향 교차 재시도와 손절→관측 한도→고이격 청산을 평가하고 보호 후보는 잔량 전량 요청. exact metadata로 나이/진입 후보를 복원하며 같은 수량·부분 매도·warmup·설정 변경으로 나이를 초기화하지 않음 |
| `trading/strategy/classic/deviation/params.rs` | 기본 legacy MA/임계값을 보존하는 optional 진입 모드·장기 관측·최대 보유·손절률 파싱/검증. 손상된 optional 값으로 유효 legacy 청산을 덮지 않고 runtime 신규 진입은 차단 |
| `trading/strategy/classic/deviation/state.rs` | bounded 현재 포함 MA 가격열과 이전 이격도/하향 교차 후보를 관리. 장기 추세는 현재 제외 직전 N관측 평균을 사용하고 live 전용 provenance·512개 추세 버퍼를 별도 유지 |
| `trading/strategy/classic/deviation/tests.rs` | 실제 수량/평균가 피드백·inclusive 경계·교차 재시도/취소, live 추세 seed 격리·bounded 관측, 체결 후 나이와 부분 매도·재구성, 청산 우선순위·unknown age·metadata 검증·잘못된 optional 값/legacy 청산 회귀 |
| `trading/strategy/mean_trend.rs` | 현재 포함 MA 200/5/20·엄격 비교와 세 MA 준비 뒤 장기 이탈 계약을 유지하는 TrendFilter. exact 소유 수량/native 평균·pending·보유 관측/최고가/수익 무장·선택 이탈 확인/수익 되밀림/보유 한도를 관리하고 실제 잔량 전량 후보를 반환. MeanReversion 공개 타입·검증은 하위 모듈 re-export |
| `trading/strategy/mean_trend/trend_filter_params.rs` | TrendFilter MA 기간·이탈 확인·수익 보호 쌍·보유 한도의 raw 검증과 필드별 파싱. 비정렬 기간을 허용하고 저장·단기/연속 preview에 동일 strict 범위를 적용 |
| `trading/strategy/mean_trend/trend_filter_protection.rs` | 양수 보유면 나이 불명도 반환하는 strict v1 7필드 checkpoint. 전체 검증 뒤 원자적으로 복원하고 이탈 연속값은 새 MA 문맥에서 다시 관측 |
| `trading/strategy/mean_trend/trend_filter_tests.rs` | 기본 strict/current 포함·overflow, 거절/부분/동량/pending, warmup·재설정·reset, 준비 부족 보호·native 평균/관측 최고가와 strict checkpoint 원자성 fixture |
| `trading/order/feedback/tests/trend_filter.rs` | 실제 OrderManager caller에서 cold restore·unknown age와 반복 소유/부분 체결 피드백의 이탈 연속값·checkpoint 보존 fixture |
| `trading/configuration/tests/trend_filter.rs` | 실제 설정 저장 경계의 strict 거부·비영속화와 선택 옵션 저장/재조회 fixture |
| `commands/strategy_preview/trend_filter_tests.rs` | 생산 단기/연속 preview의 strict 검증·분봉 지원, 실제 guard 거절 뒤 잔량 보호 재시도·native 평균, 미래 suffix·분할 불변과 회복 뒤 확인값 초기화 fixture |
| `trading/strategy/mean_trend/mean_reversion.rs` | 현재 포함 모집단 분산 Bollinger 밴드의 strict 하단 진입·기본 상단/선택 중심선 청산. 실제 수량/native 평균가만 피드백으로 갱신하며 손절→최대 보유→밴드 순으로 평가. 손절/밴드는 설정 수량, 보유 한도는 실제 잔량을 요청. metadata·same/changed params 재구성·legacy reset 가격 보존·분봉 initializer no-op을 연결 |
| `trading/strategy/mean_trend/mean_reversion/params.rs` | 기존 period/std_dev/stop_loss_pct를 보존하는 청산 모드·장기 관측0..512·보유 관측0..1000000 파싱/엄격 검증. optional 손상은 runtime 신규 진입만 차단하고 유효 legacy 밴드/손절을 덮지 않음 |
| `trading/strategy/mean_trend/mean_reversion/state.rs` | bounded 가격열과 실제 owner 수량/native 평균가, 보유 나이/진입 origin 후보, live 전용 이전 관측 추세를 분리. 공통 observation helper에 추세 산술/버퍼 동작만 위임 |
| `trading/strategy/mean_trend/mean_reversion/tests.rs` | strict 밴드·기존 손절0·청산 우선순위와 수량, actual/부분/동일0 피드백·나이 불명/metadata·재시작/재구성/reset 가격 보존, live seed 격리·512추세 상한과 513관측 준비·손상 optional/legacy 청산 회귀 |
| `trading/strategy/observation.rs` | Deviation/MeanReversion/RSI가 공유하고 FailedBreakout이 선택 정수·보유 나이 기계를 재사용하는 pub(super) helper8개: optional 정수 범위 판정, 보유 나이 증가/동기화, kind를 검증하는 v1 metadata encode/decode, 직전 N추세 판정·512개 버퍼 갱신·최초 live seed 정리. 전략별 밴드/손절·후보 취소·reset·1분 warmup 정책은 소유하지 않으며 kind가 다른 checkpoint를 거부 |
| `trading/strategy/core.rs` | `Signal`, `StrategySignal`, `BrokerPositionSnapshot`, `StrategyConfig`, `HistoryReadiness`, `EntryFilterPreparation`, `VolatilityExpansionPreparation`, `Strategy` trait와 live/preview 공통 warmup. `CompletedDailyBar`와 엄격 거래량 파서는 OHLC와 Option 거래량을 보존하고 initialize/apply/on_completed_daily_bar 기본 훅은 기존 OHLC 훅에 한 번 위임한다. `apply_completed_daily_bars_for_market_day`는 검증된 시장일을 전달하며 기본 구현은 기존 apply 훅에 한 번 위임한다. `initialize_strategy_warmup_with_daily_bars`는 거래량을 보존하며 기존 warmup은 거래량 None으로 연결한다. live의 관측 평가·확인된 소유 수량·pending·미제출 신호 폐기·보호 metadata 훅을 replay와 구분한다. 일봉 OHLC 초기화 기본 훅은 종가를 historical initializer에 전달한다. replay 날짜 시작·완료봉 훅은 기본 no-op, 종가 평가 훅은 기존 `on_tick()` 위임이다. 준비·평가 가능 상태와 내부 보유 여부의 미지원 값은 `None`이다. 기본 false인 `reconfigure_preserving_position` opt-in으로 같은 ID/broker/account 설정 변경의 보유 상태 보존 계약 제공. opt-in required/apply/invalidate/readiness 완료 일봉 훅으로 검증된 live context를 legacy initializer와 구분 |
| `trading/strategy/manager.rs` | `StrategyManager`, `build_strategy()`, config 적용과 live warmup dispatch. live 관측·pending 신호 억제와 exact 전략/scope/시장 소유 피드백·metadata 훅을 연결한다. legacy warmup의 최신 1봉 제외는 유지하되 새 52주 live 실행은 완료 페이지 경계로 준비. config 변경·복원·reset은 일봉 generation 무효화. Consecutive legacy warmup은 방향 관측만 준비하며 늦게 도착해도 완료 일봉 검증 상태를 무효화해 새 scoped 수집을 요구한다. 13개 전략은 같은 ID/scope 설정 변경 시 opt-in 훅으로 보유 상태와 유효한 관측을 보존한다. 프로파일 게시 경로는 같은 계좌 문자열이어도 새 인스턴스를 구성 |
| `trading/strategy/manager/configuration.rs` | 설정 편집 Weak 예약의 활성 여부 관리, 현재 revision의 미완료 신호 확인·정산과 미제출 신호 복원. 전략 내부 보유 보호 중인 대상 제거·시장 변경을 저장 전에 거부 |
| `trading/configuration.rs` | IPC/Web 공통 설정 변경 서비스. 작업 소유 task와 `strategy_update_lock`으로 호출자 취소와 동시 저장을 제어한다. 생산 constructor로 대상 정규화 후 manager → OrderManager에서 편집 예약을 만들고 잠금 밖에서 저장. 성공 후 identity 재검증·보유 상태 보존·revision 게시, 사후 검증 실패 시 원본 저장값 복구와 복구 실패의 영속화 차단. Consecutive/Momentum/Deviation/MeanReversion/MA 교차/RSI/FailedBreakout/StrongClose/VolatilityExpansion 신규 params 오류를 저장 전에 명시 거부 |
| `trading/configuration/tests/rsi.rs` | 실제 manager/store와 합성 소유 fixture로 RSI optional 검증의 저장 전 거부/정수float roundtrip, 교체 후 저장 실패 rollback의 실제 원가·나이 보존, 보유 대상 제거 거부와 성공 편집의 나이 보존을 검증 |
| `trading/configuration/tests/failed_breakout.rs` | 실제 설정 저장 경계에서 선택 파라미터 엄격 검증·legacy 사용자 값과 보유 보호·저장 실패 원자성 회귀 |
| `trading/configuration/tests/strong_close.rs` | 실제 설정 저장 경계에서 선택4필드 타입·범위·정수·수익 보호 쌍의 저장 전 엄격 거부와 유효한 기존 core·선택값의 정상 저장/재조회 일치를 검증 |
| `trading/configuration/tests/volatility.rs` | 저장 전 기존3/선택3필드의 타입·유한수·정수/범위·수익 보호 쌍을 엄격 거부하고 유효 core/선택값의 저장·재조회 일치를 검증 |
| `trading/configuration/tests.rs` | 실제 manager/store와 합성 주문 fixture로 저장 실패·지연·호출자 취소·보유 대상 제거·프로파일 변경·사후 복구 경계를 검증 |
| `trading/strategy/{classic,breakout,mean_trend,sequence,ma_cross,price_condition,leveraged_trend_hold}/reconfigure_tests.rs` | 전략별 설정 변경의 보유·손절·관측 보존, 파라미터 재해석과 다른 ID/scope 상태 격리를 검증 |
| `trading/strategy/{classic,breakout,mean_trend,sequence,price_condition,leveraged_trend_hold,manager}/live_feedback_tests.rs` | live 평가가 확인된 보유를 미리 변경하지 않는 경계, exact 전략 피드백·미제출/부분 체결·pending 보호와 LTH 상태 metadata 회귀 fixture |
| `trading/strategy/manager/live_history.rs` | run generation·전체 config fingerprint·profile/broker/account·종목·서울/뉴욕 시장 날짜 ticket 검증과 opt-in 전략별 CompletedDailyBar와 ticket 시장일 적용(52주 고가·Consecutive/MA 교차/FailedBreakout/StrongClose/VolatilityExpansion 별도 진입 context). 기존 apply_daily_history는 거래량 None으로 연결하고 새 apply_daily_history_with_volume는 미확인과 검증된0을 보존. 실제 대상 511개+초과 진단 1행 상한, 준비 무효화·실패/부족/재시도 상태 및 최신 완료봉의 1~10일 freshness 관리. 보유 청산을 유지하고 Consecutive/MA 교차/FailedBreakout의 가격 관측열·확정 보호를 지우지 않으며 LTH 분봉 initializer 미호출 |
| `trading/strategy/manager/live_history_tests.rs` | 마지막 완료 high/close·다음날 고가 만료·252/512봉·대상 cap·재시작/config ABA·scope/profile 변경·quote 중 자정·DST·실패 중 손절·동일 scope 설정/rollback 보유 보존·무관 전략 불변 fixture. Consecutive context 갱신/무효화·15/512봉 요구량·이전 tick 관측과 기존 청산 보존도 검증 |
| `trading/strategy/manager/strong_close_history_tests.rs` | StrongClose의 새 시장일 seed/같은 날 소비 보존·실패/무효화/늦은 legacy 초기화·profile/scope/generation 지연 결과 거부·추세200/보유 청산과 다른 전략의 dated 기본 훅 단일 위임을 검증 |
| `trading/strategy/manager/volatility_history_tests.rs` | 같은 시장일 재조회·실패·늦은 legacy 초기화의 당일 관측 범위 보존, 미확인 pending의 나이 오확정 방지·기존 진입 증거 유지, scope/generation 거부와 자료 부족 중 실제 보유 청산을 검증 |
| `trading/sector_data/{mod,types}.rs` | 공급 자료 준비 facade와 manifest·12종목별 raw/adjusted 가격·페이지 receipt·수동 근거·검증 report DTO. collector는 주입된 source를 사용하고 validator는 계좌/provider/저장 capability를 받지 않음 |
| `trading/sector_data/collector.rs` | 종목별 MODP0 원시 시가/종가와 MODP1 조정 종가를 순차 수집. 고정 종료일·페이지 이전일 anchor·최대12종목×2모드×16페이지·재시도 없음, 정확한 선언 거래일 coverage와 중복/미진전/누락을 확인하고 부분 bundle을 반환하지 않음 |
| `trading/sector_data/validation.rs` | 달력·EXCD 근거·이전 완료일·paired 가격·수동 조정/기업행위 확인을 검증. 합계23..500거래일을 사전22봉/평가 나머지로 나누어 기존 순수 엔진 입력 검증을 재사용. 실패는 ready:false/input:null 진단이며 hash는 canonical DTO 재현성 값으로 출처 진위 인증과 구분 |
| `trading/sector_data/tests.rs` | 합성 paired 자료/주입 quote source로 기초가격 분리·수동 확인·기업행위/누락 거부·순차/anchor/페이지 상한·오류 정제를 검증하며 실제 KIS 요청을 하지 않음 |
| `examples/sector_data_prepare.rs` | AppState·인증·provider 초기화 없는2MiB 이하 파일/stdin 검증 CLI. 전체 검증 report와 원본 바이트 SHA-256을 분리 출력하며 준비 완료를 성과 계산과 구분 |
| `trading/sector_portfolio.rs` | 고정11개 비레버리지 섹터 ETF와 SPY의 연구 facade. 독립 USD 원장·플래너를 공개하며 기존 단일 종목 KRW ReplaySession·전략 manager 등록·AppState·provider·주문·저장과 분리 |
| `trading/sector_portfolio/types.rs` | 공급 자료/출처·달력·조정/비조정 가격, 전략/방어 상태·목표 계획·보유/거래/일별 원장·전체 비교 report의 camelCase DTO |
| `trading/sector_portfolio/validation.rs` | 매일12종목 완전성·유한 양수 가격·날짜/준비/평가 분리·최소22개 사전봉·합계500봉·명시 거래일 목록/출처/완료일 검증. 기업행위 입력은 미지원 오류로 전체 평가를 거부하며 공급원·공식 달력의 자동 인증을 하지 않음 |
| `trading/sector_portfolio/planner.rs` | 완료된 이전 종가의 5/20일 SPY 상대강도·평균 백분위 순위/적격성·동률 순서를 계산. 기본/방어/공격 및 SPY/현금의 선택·방어 상태·재배분 판단과 이전 평가액 USD 예산을 만들며 당일 실행가격은 받지 않음 |
| `trading/broker_chart.rs` | 주입 quote source의 bounded 순차 수집과 input/receipt 생성. SPY의 최근22+평가1..120개 관측 날짜를 고정하고 다른11종목 누락을 교집합으로 숨기지 않음. 종목/route당 최대16페이지·동일 overlap 허용/충돌 거부·cursor 무진전 거부, KIS 무매핑 probe는 빈 결과에만 다음 route를 시도하며 인증/HTTP/제한 오류에 route를 바꾸지 않음. optional 원문 출처를 page→receipt→기존 collection/export로 운반하며 경제 입력/rowsHash와 구분 |
| `trading/broker_chart/provider.rs` | KIS MODP0와 Toss adjusted=false의 quote-only transport. KIS 이전일 anchor와 Toss before/cursor·명시USD·뉴욕 자정 일봉 label/DST를 검증하고 추가1.1초 pacing을 적용. Toss는 get_candles_with_source의 동일 성공 tuple을 OHLCV/원문 출처로 운반하고 KIS 출처는 None. 내부 합성 wire 회귀가 종목/페이지별 출처 binding을 검사하며 요청 플래그나 원문 지문을 경제적 원시가격/배당총수익/PIT 인증으로 해석하지 않음 |
| `trading/broker_chart/tests.rs` | 합성 source로 SPY관측42봉·종목 누락·overlap/충돌·cursor/16페이지·OHLCV/미완료·route fallback과 수동 mapping 경계, None의 고정 before JSON/collectionHash·Some의 metadata-only collectionHash 영향을 검증 |
| `trading/sector_portfolio/price_research.rs` | 비조정 종가 신호의 별도 공개 validator/preview. 검증형 preview를 호출하지 않고 검증된 입력만 private USD 회계 core로 전달. mode/signalBasis 포함 hash와 배당/경제적 수익 미검증 wrapper를 반환하며 coverage/기업행위 flags를 false로 유지 |
| `trading/sector_portfolio/price_research/{types,validation,tests}.rs` | 별도 typed mode input/report, 중복 ticker·12종목·USD 일봉 OHLCV·이전22봉/평가·정확한 날짜·알려진 기업행위 전체거부·가격한계 동의 검사. 합성 회귀로 strict거부 보존·완전 입력hash·미래 prefix·정수주/현금/비용 대사를 검증 |
| `examples/broker_chart_price_replay.rs` | AppState·provider 초기화 없는2MiB 이하 파일/stdin 가격근사 CLI. 같은 순수 엔진의 wrapper report를 stdout, 원본 bytes SHA-256을 stderr로 분리 |
| `examples/broker_chart_collect.rs` | 명시 인자를 요구하는 기존 KIS profile 기반 인증 시세 probe. profile파일 digest/수정시각을 매 요청 전후 대조하고 새 출력 디렉터리에 시장자료만 보관. 계좌/잔고/주문/설정 저장·앱 기동을 하지 않지만 자격증명을 사용하는 도구이며 순수 offline CLI와 구분. 별도 Toss 인증은 거부 |
| `trading/sector_portfolio/execution_contract.rs` | 고정된 장전 계획과 세 계좌의 공통 정규장 관측 시세를 검증한다. `simulate_paper_execution`은 replay의 정산 함수를 사용해 한 번의 모의 실행 결과를 메모리에 반환한다. |
| `trading/sector_portfolio/replay.rs` | 모드별 공개 validator 뒤의 private 공통 core로 독립5개 USD 장부를 계산. 이전 완료 자료로 계획 후 당일 원시 시가에 정수주 매도→매수·현금/비용 반영, 원시 종가 평가·일별/거래 원장을 반환. 검증형 preview는 기존 strict 검증과 경고를 유지하며 가격근사 경로와 출처 인증을 혼합하지 않음 |
| `trading/sector_portfolio/tests.rs` | 합성 자료로 순위/적격/동률·방어 상태·정수주/현금/비용/대사·미래 suffix 불변·누락 가격/달력/준비·기업행위 미지원과 입력 경계를 검증 |
| `examples/sector_portfolio_replay.rs` | 앱 초기화·설정/자격증명 로드 없는 파일 입력 CLI. 같은 엔진의 전체 report를 stdout JSON으로, 원본 바이트 SHA-256을 stderr로 출력하며 입력은2MiB 이내 |
| `trading/simulation.rs` | deterministic simulated portfolio, 공통 TradeGuard/RiskManager 기반 주문 가능 판정, 비용·환율·equity·MDD·turnover·exposure·고정 chronological 앞/뒤 구간 관측 지표. v23은 같은 장부 구간 진단 v1을 선택 필드로 추가하고 후반 보합/손실을 구분하며 누적수익 절반 조건의 과최적화 판정을 제거한다. `run_backtest`/`run_backtest_with_history`는 ReplaySession을 구동하는 batch facade다. 동일 주기 과거 관측으로 위험 지표만 준비하고 주문·equity는 평가 구간에서만 만든다. ATR 미준비·변동폭 0 또는 거래당 위험 예산 0이면 선택적 ATR 수량 산정의 신규 매수를 차단하고 보유분 매도는 유지한다. preview command가 engine/strategy/source/scope/params/가정/warmup 경계와 실제 replay OHLCV fingerprint를 hash한다. v9 replay 시각은 RFC3339 offset의 실제 instant를 우선 사용한다. |
| `trading/simulation/session.rs` | 공통 ReplaySession 회계·리스크·포지션·보류 신호 상태. begin_bar에서 해당 봉 FX와 직전 보유 수량의 배당을 적용한 후 전일 손실 상태 갱신·이전 신호 시가 체결·연구 보호 청산을 처리하고 process_close에서 ATR·종가 신호·mark/equity·관측 투자 비중을 반영. native 평균 체결가와 진입 KRW 원가를 분리하고 sameClose/nextOpen, 원시 신호·보호 주문·마지막 미체결을 구분 |
| `trading/simulation/accounting.rs` | 비용 출처/방향별·최소 수수료, 최대 64개 FX·배당 시나리오 DTO와 평가 봉 라벨·중복·수치·배당 조정 가격 중복 계상 검증. 공통 fee 계산과 회계 결과 DTO를 소유 |
| `trading/simulation/session/phase_diagnostics.rs` | 두 구간의 bounded 관측 snapshot과 PhaseDiagnosticsView v1. 봉 FX/배당/시가 체결 전 경계와 종가 후 상태에서 관측·보유봉 비율, 경계 수량/pending, 실현·잔여·배당·자산 증감을 기록. 기존 장부·신호·체결·원시 구간값을 초기화하거나 재계산하지 않음 |
| `trading/simulation/phase_diagnostics_tests.rs` | 70/30 길이 차이·보합/손실·빈/단일/무거래 구간·FX/배당/부분청산·경계 pending·원가 귀속·camelCase optional과 기존 phase 필드 보존 회귀 |
| `trading/simulation/session/accounting.rs` | 실현·잔여·가격/환율·배당 귀속, 실제 수량의 매도 projection과 최소수수료 기대순익 gate, 종료 가상 청산·투자 비중·표본/출처 한계 생성. 종료 청산은 실제 거래·리스크를 변경하지 않고, 최소수수료 모드의 일반 이익 매도만 실제 비용 순익을 검사하며 손절·native 손실 청산을 보존 |
| `trading/simulation/accounting_tests.rs` | 부분 매도·잔여 매수 비용·현금흐름 대사, 미래 FX 차단·native 진입가 불변, 배당 권리/원천징수·가격 조정 중복 거부, 가상 청산 비변이·노출/부호 경고, 최소수수료·실제 수량/환율 순익과 손절 예외 회귀 |
| `trading/simulation/comparison.rs` | 같은 입력 수량의 첫 평가 종가 보유 지시를 같은 ReplaySession으로 계산해 실제 수량·봉말 투자 비중 차이를 공개. 실제 체결 경로를 고정한 발생 시점 KRW 비용 환급 산술 참조를 제공하고 독립 무비용 전략 재실행과 구분 |
| `trading/simulation/execution_tests.rs` | 다음 관측 봉 시가·마지막 미체결·갭 수량/리스크·미래 ATR 차단·실제 체결 원가 보호/부분 매도·동시 도달 정책·chunk/batch 회계 일치·기본 sameClose 수치 호환 합성 회귀 |
| `trading/simulation/assessment.rs` | optional `ReplayAssessmentView`로 LTH의 dailyDiagnostic/notEvaluable과 intradaySample/sampleOnly를 구분한다. 분봉 관측0개도 notEvaluable이며 일봉 맥락·장중 봉 수와 미검증 시각/세션·모델 한계를 제공. 선택 minuteTiming은1분 전용 진단이며 timestampStatus/sessionStatus·lookAheadSafe·성과 적합성은 바꾸지 않음 |
| `trading/simulation/minute_time.rs` | pub(crate) 순수 분봉 구문 parser. RFC3339 offset을 UTC 실제 순간으로 변환하고 compact12/14는 기존 KST 가정으로 해석. naive local ISO/date-only를 추측하지 않으며 generic wrapper와 시각 진단이 재사용. 세션/봉 완료·호스트 시간대·전략 시계를 소유하지 않음 |
| `trading/simulation/minute_timing.rs` | 별도 lth-minute-timing-v1 진단과 camelCase DTO. barClose/barStart/unknown·US NY/KR Seoul·명시 asOf로 라벨의 시작/종가 공개 가능 시각, 중복/역순/비분정렬·일반 평일 정규창·주말/미완료·동일 관측일 내부 슬롯 공백을 계산. 입력512·라벨64byte·날짜8·예시6 상한과 산술 gap으로 bounded 유지. pure 진단은 실행 라벨을 정렬/추가/제거하지 않음. 선택 executionClock DTO는 US 생산 admission의 별도 투영이며 일반 평일창 진단과 구분. 달력/coverage/실제 발행 검증 flag는 false |
| `trading/simulation/minute_timing_tests.rs` | 합성 시각의 DST 전후/중복 현지시간·offset 동일 순간/역순·KST 자정 날짜, 봉 시작/종료/unknown·시장 일반창 경계·초/소수초·asOf·내부gap/앞뒤창·야간/주말/휴장 미인증·입력/날짜/예시 상한과 parser byte 호환을 검증 |
| `trading/simulation/atr.rs` | 이전 종가를 포함한 True Range 14개를 bounded ring에 보관하고 단순 평균 ATR을 계산한다. 같은 주기 관측 15봉을 요구하며 갭을 보존하고 누락 봉을 보간하지 않는다. `AtrPreparationView`로 사전 관측 수·시작/종료 준비·최초 준비 시각·미준비 평가봉 수를 제공 |
| `trading/simulation/tests.rs` | 비용·리스크·실행 차단, 날짜별 손실 상태, ATR 준비·위험 예산·실제 포지션과 동일 replay/report/hash 회귀 fixture |
| `trading/strategy/state.rs` | per-symbol 전략 버퍼 상한 helper. user-param 기반 `VecDeque` OOM 방지 |
| `trading/strategy/completed_daily.rs` | 검증된 완료 일봉의 OHLC 유효성·u128 종가 평균·이전 종가를 포함한 TR14 산술평균의 순수 함수4개만 pub(super)로 제공. 0을 포함한 mean_true_range14와 양수만 허용하는 기존 atr14 계약을 분리해 FailedBreakout/Consecutive/MA 교차가 공유하고 verified/lifecycle/counter·ATR0 준비 정책은 각 context가 소유 |
| `trading/strategy/{classic,breakout,mean_trend}.rs` | 분리된 RSI/모멘텀/이격도 공개 경로, 돌파 계열, 평균회귀/추세필터 전략 구현. `breakout.rs`의 52주 신고가는 완료 일봉 고가의 bounded ring에서 이전 기간 최고가를 구하며 날짜 경계 뒤 완료봉 1개만 적재해 오래된 고가를 만료한다. 반복 tick·분봉 초기화로 일봉을 전진시키지 않고, 강한 종가는 `breakout/strong_close.rs` 공개 경로로 분리해 완료일 조건·실제 소유·선택 진입/보호를 관리하며 변동성 확장은 `breakout/volatility_expansion.rs` 공개 경로로 분리해 실제 소유·날짜별 관측 범위와 이전 N개 완료 범위(0 포함)의 bounded ring을 구분한다. `mean_trend.rs`는 추세필터와 분리된 평균회귀 공개 경로를 유지하며 각 일봉 historical initializer는 기본 훅이 전달한 종가로 초기화한다. 평균회귀의 legacy 분봉 initializer no-op은 별도 유지한다. |
| `trading/strategy/breakout/high_tests.rs` | 52주 고가의 전체 준비 창·오래된 최고가 만료·신규 완료 고가·미래 참조 방지·반복 tick/분봉 초기화 불변·종목별 경계·보유 손절 보존 회귀 검증 |
| `trading/strategy/breakout/day_event_tests.rs` | 강한 종가·변동성 확장 event 훅의 날짜별 독립 상태, 차단 피드백·실제 보유 손절, 범위 ring 상한과 flat-day 회귀 검증 |
| `trading/strategy/breakout/strong_close.rs` | 전일 (고가−종가)/고가 조건과 실제 소유 q/native 평균가를 분리. 항상 완료 일봉 max(1,N)을 요구하며 검증된 새 시장일만 조건을 seed하고 같은 날 재조회는 context만 교체. 원래 손절→수익 보호→보유 관측 cap 순으로 실제 잔량 Sell 후보를 내며 무효화/실패/같은 scope 설정·부분 체결에서 알려진 보호를 보존 |
| `trading/strategy/breakout/strong_close/params.rs` | 기존 기준3/손절3과 선택 추세·수익 보호 쌍·보유 관측4필드의 파싱/엄격 검증. 손상 선택 params는 신규 진입을 차단하되 유효한 기존 사용자 core와 보유 보호를 유지 |
| `trading/strategy/breakout/strong_close/context.rs` | 최대512개 이전 완료 OHLC·검증 상태와 추세 준비/후보 진단. 현재 후보 가격을 이전 N종가 평균과 strict 비교하고 현재 완료봉은 판단/체결 피드백 뒤 게시 |
| `trading/strategy/breakout/strong_close/protection.rs` | v1 kind=strongClose의 알려진/미확인 나이·첫 체결 후보 증거·보유 관측 최고가·수익 무장을 엄격 검증 후 원자 복원. 평균가/과거 고가로 미확인 보호를 만들어내지 않음 |
| `trading/strategy/breakout/strong_close/tests.rs` | 원래 고가/종가 경계·평탄봉/손절0, 실제 소유·부분 체결·native 평균가·거절 재후보, 이전 완료 추세·현재봉 배제·보유 최고가/무장/나이 우선순위·재설정·metadata 원자 복원을 검증 |
| `trading/strategy/breakout/volatility_expansion.rs` | 기존 당일 범위 > 이전 N완료 범위 평균×배수 및 현재가 > 당일 시가 조건과 실제 q/native 평균가·pending을 분리. 이전 완료 N봉을 항상 요구하고 검증된 새 시장일만 당일 관측을 초기화. 원래 손절→보유 중 관측 최고가 수익 보호→보유 관측 cap 순으로 실제 잔량 Sell 후보를 유지 |
| `trading/strategy/breakout/volatility_expansion/params.rs` | 기존10/2/3과 선택 수익 보호 쌍·보유 관측 파싱/엄격 검증. 이전 완료 기간1..512·배수/손절의0 활성 의미를 유지하고 손상 선택 params는 신규 진입을 차단하며 유효 기존 core·보유 보호를 유지 |
| `trading/strategy/breakout/volatility_expansion/context.rs` | 최대512개 이전 완료 고저 범위와 0 포함 산술평균, 당일 관측 가격 범위를 분리. 전용12필드 준비·주기/평가·보유·미보유 후보/미준비·범위·방향 거부/통과를 집계하며 후보 거부를 중복 분류하지 않음 |
| `trading/strategy/breakout/volatility_expansion/protection.rs` | strict v1 kind=volatilityExpansion의 알려진/미확인 나이·첫 체결 후보 증거·보유 관측 최고가·수익 무장을 원자 복원. 잘못된 kind/조합은 거부하며 날짜·미확인 나이/고점을 추정하지 않음 |
| `trading/strategy/breakout/volatility_expansion/tests.rs` | strict 범위·상승 경계/0·큰 수 평균, 현재봉 판단 후 게시·진단 합계·실제 소유/부분 체결/거절 재후보·보호 우선순위/원자 복원, 같은 시장일 재조회·실패·새 시장일·설정/늦은 warmup의 관측·보유 보호 보존과 bounded context를 검증 |
| `trading/strategy/ma_cross.rs` | 기존 관측 MA 교차·매 관측 prevMA 갱신/데드크로스 Sell을 유지하고 골든크로스 Buy에만 완료 일봉4필터 AND를 적용. 거절 교차는 소비하며 나중에 되살리지 않음. historical/native intraday seed와 검증된 일봉 apply/invalidate/readiness를 분리하고 context 재조회로 교차열을 초기화하지 않음 |
| `trading/strategy/ma_cross/params.rs` | legacy short5/long20 custom 기간을 보존하는 기본0 optional4필터 파싱/엄격 검증과 준비봉 요구량. 추세0..512 정수·기울기/ATR0..100·폭0..1000, 활성 기울기의 long_period1..511 관계를 검사하며 optional 손상은 신규 Buy만 차단 |
| `trading/strategy/ma_cross/context.rs` | 현재 제외 완료 일봉 OHLC 최대512개와 verified/seen/awaiting·후보 집계. 추세 엄격 현재>이전N평균·장기MA 1일변화율·ATR14/이전종가·20종가2σ밴드폭을 AND 판정. 충분자료 ATR/폭0은 ready 후 양수 임계값에서 거부하며 현재봉은 판단 뒤 게시 |
| `trading/strategy/ma_cross/context/tests.rs` | 완료 일봉의 범위/갭·분수 계산·strict 추세/기울기·현재봉 제외·ATR/폭0 준비 정책·준비/후보 집계와 잘못된 OHLC 거부 회귀 |
| `trading/strategy/ma_cross/entry_tests.rs` | 기본0/legacy 기간·잘못된 optional Buy 차단/Sell 보존, 거절 교차 소비·warmup/설정 재구성과 검증 일봉 context·native 관측 분리를 합성 가격으로 검증 |
| `trading/strategy/sequence.rs` | 분리된 Consecutive/FailedBreakout 모듈의 공개 타입·검증 facade. 사전 초기화에서 가상 매매를 만들지 않는 기존 계약을 유지 |
| `trading/strategy/sequence/consecutive.rs` | 연속 가격관측 방향·확정 보유와 기존 buy_days/sell_days를 유지하며 선택3필터를 신규 진입에만 AND 적용. 설정 재해석·보유 피드백·별도 완료 일봉 훅과 관측 후 완료봉 게시를 연결하고 손상된 새 params는 진입만 차단 |
| `trading/strategy/sequence/consecutive/context.rs` | 유한수/범위/정수 params 검증, bounded 이전 완료 OHLC의 ATR14·종가 MA와 준비·후보/거부/통과 카운터. 가격 tick을 일봉으로 합성하지 않고 context 무효화와 가격 방향/확정 보유를 분리 |
| `trading/strategy/sequence/consecutive/tests.rs` | 기본0·legacy 사용자 횟수, 누적/ATR/MA 경계, 가격-only·현재 OHLC 배제와 준비 부족, 손상 params·보유 청산·재설정/재구성·live 완료 context 보존 회귀 |
| `trading/strategy/sequence/failed_breakout.rs` | 이전 N가격관측/선택 완료 고가의 돌파 후보와 실제 소유·pending 진입 기준을 분리. 실제 체결 뒤 기준을 확정하고 실패→수익 보호→보유 관측 한도 순으로 실제 잔량 Sell 후보를 유지. 같은 scope 설정·부분 체결·완료 자료 재조회는 확정 기준과 알려진 보호 상태를 보존 |
| `trading/strategy/sequence/failed_breakout/params.rs` | 기본20/0.5와 선택 basis·ATR/거래량·수익 보호 쌍·관측 cap 파싱/엄격 검증. 완료 고가 lookback·ATR15봉·거래량21봉 중 최대 완료 자료 요구량을 산정하고 손상 선택 params의 신규 진입 차단을 지원 |
| `trading/strategy/sequence/failed_breakout/context.rs` | 이전 완료 OHLC·Option 거래량 최대512개와 검증/날짜 lifecycle·준비/후보 집계. 이전 고가·TR14와 % 문턱의 큰 폭·직전 완료량/그 이전20봉 평균을 판정. 미확인·검증된0·기준 평균0을 구분하고 현재봉은 판단 후 한 번 게시 |
| `trading/strategy/sequence/failed_breakout/protection.rs` | failedBreakout v2의 확정/후보 기준·나이·관측 최고가·수익 무장 metadata를 검증 후 원자 복원. v1 기준은 읽되 나이/최고가/무장을 추정하지 않으며 잘못된 kind/버전/조합은 상태 변경 전 거부 |
| `trading/strategy/sequence/failed_breakout/tests.rs` | 기본 floor 문턱·실패 strict 경계, 현재봉/거래량 배제·ATR0/갭·거래량 결측/0/평균0, 실제 소유/거절/부분 체결·보호 우선순위·재설정·v1/v2 원자 복원 회귀 |
| `trading/strategy/leveraged_trend_hold.rs` | 레버리지 전략 공개 타입·config·상태와 bounded buffer 상한을 소유하는 facade. 일봉 맥락과 분봉 지표/반등·실제 보유 상태를 분리하고 하위 모듈의 live/timed 구현을 연결 |
| `trading/strategy/price_condition.rs` | 종목별 가격 조건 전략 구현 |
| `commands/strategy_preview/pc_replay_tests.rs` | 생산 preview의 PC 합성 회귀9개. nextOpen native 평균가/FX·손절 임계값·마지막 pending·시장일/UTC/DST cooldown·실제/설정 수량·native/overlay·두 비용·청크 분할 불변을 검증. 실제 장중 효능이나 거래소 session/coverage를 인증하지 않음 |
| `trading/order/feedback/tests/price_condition.rs` | 실제 StrategyManager→공유 제출→loopback 응답→누적 체결→exact owner의 PC 합성 회귀6개. 거절/미체결·부분수량·평균가·체결 재적용·scope guard를 검증하며 live 일일 매도 제한과 잔량 보존을 청산 성공으로 해석하지 않음 |
| `trading/strategy/leveraged_trend_hold/live.rs` | `Strategy` 구현과 live tick/소유 포지션 동기화. 확인된 보유와 신호 후보·pending을 구분하고 high-water/보유 관측 수를 metadata로 checkpoint/복원한다. 일봉 초기화는 별도 bounded 맥락 ring만 교체하고, 분봉 초기화는 분봉·반등·볼린저 snapshot을 교체하며 실제 보유 포지션은 유지 |
| `trading/strategy/leveraged_trend_hold/preview.rs` | 입력 timestamp 기반 timed replay와 Open/Signal/Close driver callback으로 공통 session의 체결 포지션을 피드백. 실제 잔여 수량·평균 체결가 snapshot을 사용한다. 부분 청산 뒤 잔량과 가격 기준을 보존하며 bool callback 호환 경로도 유지한다. EMA/RSI/ADX·반등·볼린저는 실제 장중 관측만 적재하고 일봉 맥락으로 분봉 준비 상태를 만들지 않음 |
| `trading/strategy/leveraged_trend_hold/indicators.rs` | 장중 버퍼 기반 EMA/RSI/ADX와 진입·단계/급반등 조건 계산 |
| `trading/strategy/leveraged_trend_hold/exits.rs` | 최소 보유 관측·초기 위험·수익 보호·진입 실패 청산 조건과 포지션 정리 |
| `trading/strategy/leveraged_trend_hold/research_session.rs` | US timed 연구 전용 NY/DST 거래일·종료 표기 봉 전체 구간·2023–2028 계획 휴장/조기마감+알려진 Carter 예외, horizon unknown과 legacy Seoul blackout 분 변환을 소유. provider 완료/cutoff는 상위 prepare가 검사하며 전체 특별휴장/자료 coverage 인증은 아님 |
| `trading/strategy/leveraged_trend_hold/session.rs` | 기존 live 세션·blackout·시각 파싱과 KR/legacy 고정 KST 모델. US timed 연구의 정규장 판정은 research_session으로 분리하며 live 설정/blackout 벽시각을 임의 재해석하지 않음 |
| `trading/strategy/leveraged_trend_hold/{tests,buffer_tests}.rs` | 기존 진입·청산 회귀와 일봉/분봉 독립 상한·재초기화·보유/실행 피드백 불변, 부분 수량과 평균 체결가 동기화 fixture |
| `trading/strategy/leveraged_trend_hold/bollinger.rs` | 레버리지 전략의 볼린저 스퀴즈·추세 돌파 진입 확인과 중심선/ATR 청산 조건. 마지막 미확정 봉을 제외하고 종목별 캔들 버퍼를 512개로 제한 |
| `tests/lth_replay_clock.rs` | `cfg(test)` live clock 대역 없이 production library의 LTH timed replay를 검증하는 통합 테스트. 입력 시각 기반 세션·blackout·장마감, 비어 있지 않은 반복 신호/체결과 미래 봉 변경 불변 fixture |
| `api/detect.rs` | KIS 토큰 응답 기반 실전/모의 앱키 자동 감지 |
| `http.rs` | 공통 reqwest0.13 HTTP client/client_builder. 번들 Mozilla webpki roots와 client별 ring·TLS1.2/1.3·HTTP/1.1 ALPN을 지정해 기존 HTTP 신뢰 경계를 유지. OS 인증서 저장소나 전역 crypto provider는 변경하지 않고 timeout·쿠키·proxy·헤더·redirect·retry는 호출자에 남김 |
| `http/tests.rs` | loopback HTTP/TLS 합성 계약: query·헤더·JSON/OAuth form, 쿠키·redirect/교차 origin 민감 헤더, 오류·timeout·proxy, TLS1.2/1.3·SNI·ALPN·미신뢰 CA/hostname 거부, 응답 단절 후 인증/주문 POST 재전송 부재와 기존 WS 기본 ring builder 호환 확인 |
| `http/testdata/{ca.der,server.der,server-key.der}` | localhost TLS 계약 전용 합성 CA·서버 인증서·시험 개인키 fixture. 운영 인증서나 계좌 credential이 아니며 테스트의 별도 trust store에만 사용 |
| `api/rest.rs` | KIS REST client facade. rate-limit group을 거쳐 잔고/주문/체결/시세/차트 요청 수행. HTTP redirect를 따라가지 않음. KIS 자동 해외 요청은 인증/header·rate wait 후 send 호출 직전 세션을 재검사하며 실제 network write 시각 보장은 아님 |
| `api/rest/chart.rs` | 기존 KIS 국내/해외 일·주·월봉 request/response 처리와 공통 인증·rate limit·timeout·응답 크기 제한. 검증형 섹터 준비는 MODP0/1의 날짜/시가/종가, 가격근사 수집은 MODP0 전체 OHLCV를 정제. 가격근사 오류는 고정 코드로 반환하며 빈 결과만 route probe의 다음 후보를 허용 |
| `api/rest/chart_tests.rs` | 합성 인증값으로 production 차트 request/response recipe, Unicode 오류와 HTTP body cap을 검증하는 build-only/localhost fixture. 실제 provider 응답 검증과 구분 |
| `api/rest/types.rs` | KIS REST 타입, `OrderSide`/`OrderType`, 국내/해외 잔고·체결·시세 응답, 해외 주문 사전 검증 |
| `api/rest/exchange.rs` | 공개 USD/KRW 환율 fallback fetcher (`fetch_usd_krw_rate`) |
| `broker/` | 다중 증권사 공통 타입(`BrokerScope` 포함), adapter trait, `RateLimitScheduler`. KIS 기존 REST 호출을 점진 래핑하고 Toss token/accounts/holdings/market-data/market-info/order client를 수용 |
| `broker/candles.rs` | provider별 typed cursor와 `CandlePageRequest`/`BrokerCandlePage`, KR/US 시장 날짜의 공통 `candle_market_date` 변환. KIS 날짜 anchor와 Toss inclusive timestamp 커서를 구분하고 커서 무진전을 감지한다. `BrokerAdapter::get_candle_page`로 KIS/Toss를 공통 호출하되 기존 `get_candles`는 유지 |
| `broker/toss/mod.rs` | Toss 공개 surface re-export. 내부 DTO/helper는 외부로 직접 노출하지 않음 |
| `broker/toss/adapter.rs` | `TossBrokerAdapter` 구현과 broker 공통 타입 매핑 |
| `broker/toss/client.rs` | OAuth2 token, accounts/holdings/market/order REST 호출과401 1회 재시도. 캔들 GET에만 안전한 JSON/본문 단계 진단을 연결하고 다른 GET/POST/token의 legacy 오류·재시도 계약을 유지 |
| `broker/toss/http.rs` | 공통 http::client_builder를 쓰는 Toss 전용 identity 협상·15초 timeout·4MiB streaming cap·URL/query encoding과 redirect 차단. 캔들만 전체 content-coding 검사/안전 metadata를 적용하고 나머지 reader의 legacy 동작은 유지 |
| `broker/toss/response_parsing_tests.rs` | client.rs의 cfg(test) 등록. 신규14개와 공개 JSON/gzip fixture2개로 loopback 직접client/DTO·오류/encoding·한도·401/재시도/비재전송을 검증한다. 실제 adapter 시장/scope나 사용자 인증응답 원인 확정과 구분하며 [수정 기록](completed-history.md#task-toss-simulation-response-parsing-20261031)을 따른다 |
| `broker/toss/error.rs` | Toss error envelope와 provider request id/error snippet formatting |
| `broker/toss/support.rs` | rate-limit group, currency/market 변환, 주문 입력 validation/clientOrderId helper |
| `broker/toss/types.rs` | Toss read-only/account/market DTO와 broker domain 변환 |
| `broker/toss/orders.rs` | Toss 주문 생성/목록/상세/정정/취소 DTO와 주문 validation |
| `api/token.rs` | KIS Access Token 자동 갱신. 인증 POST의 redirect를 따라가지 않으며 합성307/308 loopback에서 목적지 body 비전송을 검증 |
| `api/websocket.rs` | tokio-tungstenite0.30 KIS 시세 구독. private connect_stream/websocket_config는 native roots와4096-byte 읽기 버퍼를 유지하고 start_subscription/send_subscription/publish_status가 승인·구독 JSON, 수신 broadcast와 연결 flag/event를 연결. Close 응답을 최대2초 flush하고 구독 전송 실패에도 disconnected를 게시하며 자동 재연결은 추가하지 않음 |
| `api/websocket/tests.rs` | 합성 WS/WSS14개: 승인/구독 순서·시세 파싱, Ping/Pong·Close·전송 실패·EOF·UTF-8·handshake·명시적 재구독과 버퍼/메시지 한도 구분. 기존 http/testdata DER3개를 재사용해 시험용 trust store의 TLS1.2/1.3 성공·미신뢰 거부를 확인하며 실제 KIS/native roots 운용 검증과 구분 |
| `trading/mod.rs` | 전략 루프 실행, 장 시간 감지 |
| `trading/views.rs` | `StrategyConfig` → camelCase `StrategyView` 공용 builder. IPC/REST가 같은 view를 사용하며 종목명 조회 전 manager lock을 해제 |
| `trading/guard/recovery.rs` | 복구 예약 ID별 최대256개 멱등 기록으로 원래 제출 시각의 동일 방향 cooldown·손절일·유효 whipsaw 관측을 복원. live Local 달력 정책과 최신 보호값을 보존하고 승인 시각으로 보호 창을 연장하거나 만료 관측을 되살리지 않음 |
| `trading/guard/recovery/tests.rs` | 원래 손절일/다음 날 cooldown, 재승인 시각 불변·whipsaw 중복 방지, 과거 주문 복원 시 최신 보호 유지, Local 달력·ID 충돌·상한 검증 |
| `trading/order.rs` | OrderManager facade와 공유 상태·provider trace. health·pending·legacy·execution_run·configuration·holdings·ownership·feedback·submission·fills의 하위 책임을 연결 |
| `trading/order/ownership.rs` | profile/투자 모드/broker/account/소유 전략/시장/종목 key의 확인된 수량·원가와 주문별 누적 체결 영수증. 고정 세대·상한·엄격한 역직렬화·동일 intent 검증, 부분 매도 원가·손익 계산과 보호 metadata 보관 |
| `trading/order/ownership/runtime.rs` | managed storage의 `position_ownership.json`과 generation manifest를 읽고 세대 연속성 검증·저장. manifest가 남은 원장 유실, 오염·세대 교체·저장 실패를 persistence block으로 전달 |
| `trading/order/feedback.rs` | 체결 대조 후 manager → OrderManager 순서로 현재 identity의 exact 소유 전략에 수량·평균가·pending과 metadata 전달. live 관측 뒤 보호 checkpoint를 저장하고 체결로 무효화한 계좌 전체 잔고는 provider에서 재조회 |
| `trading/order/feedback/tests/rsi.rs` | 실제 OrderManager exact owner·durable checkpoint 게시 경로의 pending origin/동일0/warmup·실제 원장 양수 체결·부분 매도·재시작 복원 나이를 합성 fixture로 검증. 계좌 총보유를 전략 소유로 복사하지 않는 경계를 유지 |
| `trading/order/feedback/tests/mean_reversion.rs` | 실제 OrderManager exact owner 게시·durable checkpoint 경로를 합성 fixture로 검증. 동일0 pending·warmup 뒤 진입 origin, 원장 양수 체결 뒤 나이·부분 매도·재시작 복원과 계정 총보유를 전략 소유로 대입하지 않는 경계를 확인 |
| `trading/order/feedback/tests.rs` | 다른 전략·수동 보유·계좌/프로파일/모드 격리, 재시작 metadata·부분 수량 변경·stale checkpoint와 이전 계좌 실패 응답의 health 오염 방지 fixture |
| `trading/order/execution_run.rs` | 비민감 `ExecutionRunContext`(epoch/revision/scope/profile)와 시작 검증에 사용한 client/profile snapshot. 시작·정지·scope 변경은 실행을 무효화하고 설정 revision 갱신은 이전 예약 후보를 폐기. pending·submitting·예산을 지우지 않음. 설정 편집과 holdings가 공유하는 비공개 profile 인증·모드 fingerprint 소유 |
| `trading/order/holdings.rs` | `HoldingsQuery`의 scope/epoch/client/profile/설정 편집 예약과 시장별 조회 버전을 캡처하고 게시 직전 검증하는 공통 gate. KR/US 버전을 모두 검사한 뒤 해당 시장만 교체하며 ReadOnly 응답은 tracker를 바꾸지 않음. 해외 주문 거래소 코드 정규화 helper 소유 |
| `trading/order/holdings/fetch.rs` | 공통 잔고 refresh 서비스와 체결 후 KIS/Toss 계좌 전체 재조회. 응답 변환은 `holdings/parse.rs`에 위임. provider await는 잠금 밖에서 수행하고 성공한 게시와 callback 이벤트는 같은 OrderManager gate에서 순서대로 처리 |
| `trading/order/holdings/parse.rs` | 일반 갱신·시작 복원·수동 주문이 공유하는 KIS/Toss→tracker 입력 변환과 엄격한 수량/가격 범위·종목 검증. Toss broker/account·시장/통화·시장별 중복을 확인하고 소수 잔량을 정수 주식으로 올리지 않음 |
| `trading/order/holdings/parse/tests.rs` | Toss 소수 잔량·가격 단위·부동소수 경계·오염 응답 격리, dirty KIS 시장만 갱신과 잘못된 수동 잔고의 tracker 게시·주문 전송 금지 fixture |
| `trading/order/holdings/{tests.rs,tests/http.rs}` | 조회 역순 완료·실제 0수량/빈 목록·양 시장 원자 게시·체결/포지션 변경·재시작·계좌/인증/모드·설정 lease 경합, localhost 지연 HTTP와 게시 전 성공 이벤트 금지 검증 |
| `trading/position.rs` | 국내 원화·해외 USD cents 포지션 tracker와 시세 평가. 고정 크기 UUID로 최신 조회와 체결/교체/초기화 변경 버전을 관리하여 이전 잔고 응답의 덮어쓰기를 차단하며 시세 갱신은 보유 변경 버전을 바꾸지 않음 |
| `trading/order/configuration.rs` | 설정 편집 예약의 profile/client/scope identity와 실제 KR/US tracker 보유·pending/submitting/modifying 충돌 검증. 편집 대상의 주문 예약과 같은 scope 수동 holdings 교체를 보류하며 Weak 예약 종료 시 자동 해제 |
| `trading/order/configuration/tests.rs` | 설정 편집 중 주문·holdings 차단, 예약 해제·identity 변경, 실제 보유 대상 제거·시장 변경의 합성 검증 |
| `trading/order/health.rs` | 매수 정지·계좌/체결 동기화·영속화 장애 상태, health view와 일 초기화 |
| `trading/order/pending.rs` | pending 복원·영속화·종료 상태와 취소/수정 예약, 종료 시 예산 정산 |
| `trading/order/legacy.rs` | 기존 단일 manager의 매수/매도 처리와 KIS 재시도 호환 경로. daemon의 shared 제출 경로와 구분 |
| `trading/order/submission.rs` | 수동·자동 주문 제출 조정. 자동 주문의 필수 실행 context를 준비 후·예약 전에 같은 OrderManager 잠금에서 검증하고 stale은 guard·submitting·예산 변경 전에 폐기. 예약 후 provider 응답·pending 처리는 원래 scope로 계속 추적 |
| `trading/order/submission/positions.rs` | 제출용 실제 포지션 snapshot과 수동 주문 전 holdings 갱신. 요청에 고정한 profile/client/scope로 공통 holdings query를 예약하고 provider await 후 같은 게시 gate로 tracker를 갱신 |
| `trading/order/submission/owned.rs` | 주문 전 소유 원장 세대와 exact 전략 key 고정. 자동 매도는 실제 관측 수량과 해당 전략 소유 수량으로 제한하고 수동 매도는 다른 전략·예산 소유분을 제외. 매도 원가 snapshot을 저장 주문에 연결 |
| `trading/order/submission/owned/tests.rs` | 실제 shared 제출의 owner별 자동/수동 매도 수량 제한, 준비 후 소유 수량 변경의 예약 재검증과 전체 잔고 선반영 fixture |
| `trading/order/submission/prepare.rs` | 위험·보유수량·주문 유형과 가격 검증, provider별 준비 요청 생성 |
| `trading/order/submission/provider.rs` | 준비 요청 전송. 고정 client/profile을 유지하고 KIS 자동 해외 세션을 최종 요청/재시도에 재확인. 공용 retry는 최초 불확실 오류를 보존하며 확정 미전송만 별도 분류 |
| `trading/order/submission/records.rs` | 접수·실패 주문과 pending record 생성, provider trace·원래 broker scope 보존 |
| `trading/order/submission/run_tests.rs`, `trading/order/test_support.rs` | 합성 profile·캐시 토큰·localhost provider로 실행 context, 준비/예약 경합, 예약 후 client 고정과 pending 추적 검증. 실제 계좌/provider 검증과 분리 |
| `trading/order/budget.rs` | broker/account와 KRW/USD별 전용 현금·자동매매 소유수량·주문 예약 원장. 주문 전 예약 저장, 접수/체결/종료 반영, 미확인 주문·저장 실패 시 차단. load/save에서 종결 영수증까지 TradeGuard 보호를 복원하며 복원 오류도 영속화 차단으로 전달 |
| `trading/order/budget/recovery.rs` | 원래 주문 snapshot·승인 영수증과 bounded 복구 view. 계좌/profile/모드·revision·client ID·소유 세대·pending 충돌을 검증하고 승인 intent 저장 뒤 pending을 복원. 주문 재제출·공급자 사실 확인·체결 합성·직접 예산 해제는 수행하지 않음 |
| `trading/order/budget/recovery/history.rs` | 보관된 모든 primary 주문·체결 이력에서 scope/provider ID 재사용과 이미 반영된 기록을 검사. scope 출처가 불명확한 legacy도 보수적으로 대조하며 broker 사실 확인으로 해석하지 않음 |
| `trading/order/budget/recovery/tests.rs` | 합성 주문 fixture의 제출 전 snapshot, 중복 승인·재시작·부분/역순/종결·legacy·불일치·저장 실패·view/영수증 상한을 검증 |
| `trading/order/submission/recovery.rs` | 준비된 자동 주문에서 원래 scope·소유 key/세대·전략 metadata·provider trace를 비민감 pending snapshot으로 구성. 제출 경로가 예산 예약 뒤, provider 호출 전에 영속화 |
| `trading/order/fills.rs` | 누적 체결 intent와 소유 원장·예산·리스크·통계·TradeStore의 반영 순서 조정. 실제 계좌 tracker에는 delta를 더하지 않고 조회 버전 무효화와 재조회 필요 상태를 남김 |
| `trading/order/fills/ownership.rs` | 저장 주문의 소유 key·세대·누적 영수증 검증과 확인 체결의 원가/손익 준비. 재시도 시 기존 손익 영수증을 재사용하고 초기 보유 metadata를 보존하며 종료된 소유 영수증 정리를 담당 |
| `trading/order/{ownership/tests.rs,ownership/runtime/tests.rs,fills/ownership/tests.rs}` | 원장 입력·상한·세대·저장 오류, 누적/부분 체결·재시도·소유 격리·확인된 원가와 보호 metadata 경계의 회귀 fixture |
| `trading/order/fills/collector.rs` | 고정 KIS client/Toss profile의 주문번호·종목·날짜 조회 결과를 공통 누적 체결/종료 상태로 정규화 |
| `trading/order/fills/collector/notional.rs` | 체결 수량·일자와 decimal 누적 금액 파싱. native 총액을 KRW 원/USD cents로 한 번 반올림하고 Toss 명시 금액 우선·누락 시 실제 평균가×수량 대체·명시 0/통화 오류를 구분 |
| `trading/order/fills/collector/notional/tests.rs` | decimal 반올림·범위, KIS 3주/301원 같은 원본 총액 보존, Toss 명시 총액 우선·명시 0과 누락 대체 계산의 회귀 fixture |
| `trading/order/fills/provider_mode.rs` | 저장된 KIS 주문 TR-ID 8종으로 실전/모의 출처를 확인하고 현재 client 모드와 비교. 반대 모드·누락/미상 출처의 pending 조회 후보·직접 체결·체결 조회의 종료 상태 및 예산 반영을 보류 |
| `trading/order/fills/reconciliation.rs` | 현재 scope의 pending 후보와 provider snapshot을 캡처하고 OrderManager 잠금 밖에서 조회. 적용 전 scope·profile·인증/모드를 재검증하며 다른 계좌 응답과 zero-fill 종료 처리를 보류. 같은 계좌·인증의 실제 체결은 전략 epoch 변경과 독립적으로 반영 |
| `trading/order/fills/reconciliation/tests.rs` | localhost 체결 조회 중 계좌·profile 변경의 결과 보류, 동일 계좌 실행 변경 후 실제 체결 반영, 저장 TR-ID의 실전/모의·미상 출처 및 직접 체결/종료 보류 회귀 검증 |
| `trading/order/conflicts.rs` | 실행 `BrokerScope` 기준 같은 방향/반대 방향 pending 주문 충돌 판정과 provider trace 기반 pending provider 판정 |
| `trading/risk.rs` | 일일 손실 한도, 비상 정지, `record_pnl` |
| `trading/risk/fill_accounting.rs` | 당일 체결 이벤트별 손익·전략 손실 보호를 한 번만 반영하는 bounded 영수증과 runtime 저장/복원. 다른 날짜 체결과 변경된 이벤트 payload를 구분 |
| `trading/risk/fill_accounting/tests.rs` | 체결 손익 중복·이벤트 변경·날짜·산술 상한과 runtime 복원 경계의 회귀 fixture |
| `tests/e2e/toss-commission-ratio.spec.ts` | 실제 Toss preflight 패널의 소수 비율→퍼센트 표시와 수수료 포함 필요 현금·잔고 부족 표시를 합성 자료로 검증 |
| `market_hours.rs` | 시장 개장 여부: 국내 기존 KST 유지, US 기본은 NY 계획 정규장/DST·2023–2028 휴장/조기종료·unknown 차단. Toss 명시 달력 세션은 유지하고 누락 차단 |
| `server/mod.rs` | 웹 서버 상태·환경 조립과 socket 바인딩, 공통 handler 및 SPA/정적 파일 fallback 처리. route 조립은 `router::build_router()`에 위임 |
| `server/router.rs` | 생산 route table·SPA fallback·상태·자체 보안 middleware 조립. 앱 기동·환경 로드·socket 바인딩과 분리하며 테스트도 동일 `build_router()` 사용 |
| `server/security.rs` | Origin/Host 일치와 변경 요청의 Bearer token 검사, LAN 바인딩 정책. `CorsLayer` 없이 자체 정책을 적용 |
| `server/route_cases.rs` | 공개 경로의 고정 테스트 계약: broker-chart preview를 포함한77개 method/route binding·73개 URL·13개 capture 경로 |
| `server/router_tests.rs` | 생산 route 매칭, token/Origin 거절·무부작용, HEAD/OPTIONS·405/Allow, SPA/정적 파일과 격리 socket 계약 |
| `server/extractor_tests.rs` | 생산 JSON/Query/Path 입력 거절과 본문 한도, percent decoding·경로 세그먼트·trailing JSON의 handler 이전 거절 계약 |
| `server/view_contract_tests.rs` | 실제 IPC view builder·제공 캔들 preview 계산과 REST 응답 대조, casing/타입·민감 token 비노출·오류 status/envelope 계약 |
| `server/provider_contract_tests.rs` | loopback 합성 KIS의 capture/query/header·응답 mapping/오류 envelope와 Toss·제어 route의 안전 오류 계약. 실제 provider 접속·엔진 시작과 구분 |
| `server/test_support.rs` | `cfg(test)` 생산 router fixture·요청/본문 helper. 임시 JSON 저장소·loopback 합성 provider·명시적 보안값을 조립하며 앱/환경/설정 로드·keychain·전역 DB 설치를 하지 않음 |
| `server/sector_data.rs`, `server/sector_data/tests.rs` | `POST /api/strategy/sector-data/validate`는 IPC와 같은 순수 검증·기존 Origin/token/본문 제한을 사용. REST/IPC 일치·ready:false·무부작용을 검증하며 수집/scope route는 제공하지 않음 |
| `server/sector_portfolio.rs` | strict `POST /api/strategy/sector-portfolio/preview`와 가격근사 `POST /api/strategy/broker-chart/preview`를 각 순수 IPC 계산 함수로 전달. 기존 Origin/token·본문 제한을 유지하고 인증 scope/수집 route를 제공하지 않음 |
| `server/sector_portfolio/tests.rs` | 합성 요청의 REST/IPC 결과 일치·가격 누락 오류·본문 한도와 계좌/주문/저장 무부작용 경계를 생산 router로 확인 |
| `server/budget.rs` | `/api/auto-trading-budget` GET/POST. IPC와 같은 scope 검증·정지 조건·예산 view를 사용 |
| `server/market.rs` | 웹 REST KIS 잔고/해외잔고, broker holdings, 현재가, 주문, 차트, 종목 검색/갱신. 잔고 읽기 응답은 공통 holdings ReadOnly identity gate를 거쳐 반환하며 tracker 게시를 만들지 않음. 공통 캔들 페이지 GET은 `commands/candles.rs`의 동일 서비스와 camelCase view를 재사용 |
| `server/records.rs` | 웹 REST 포지션, 통계/체결 조회, pending 주문, 로그 설정/최근 로그, 체결 보관 설정/통계, 프론트엔드 로그. REST 보관 설정 변경도 IPC와 같이 즉시 purge를 예약 |
| `server/profiles.rs` | 웹 REST 프로파일 CRUD/활성 전환/실전·모의 감지/Toss accountSeq·diagnostic. 적용 전 실행을 무효화하고 manager → OrderManager에서 scope·client·tracker·전략 설정을 함께 게시. 프로파일 view는 IPC `profile_to_view()`를 재사용 |
| `server/toss.rs` | 웹 REST Toss 시세 snapshot, 종목 유의사항, 주문 전 preflight, 호환용 1주 소액매매 검증 endpoint, 접수 주문 조회·정정, market-calendar, candles |
| `server/trading.rs` | 웹 REST 자동매매 상태/시작/정지, 전략 목록/수정. 웹 start는 broker별 설정 검증과 공통 holdings gate를 통한 KR/US 게시·exact 전략 소유 원장 복원 뒤 profile/client 고정 실행 epoch를 게시. stop은 실행을 무효화하고 전략 수정은 IPC와 같은 `trading/configuration.rs` 서비스를 사용. status는 실제 identity와 camelCase `dailyHistory` 제공. 제공 자료 기반 단기/연속 preview REST도 같은 생산 command 함수를 호출하고 연속 경로는 POST /api/strategy/preview/continuous로 연결 |
| `storage/trade_store.rs` | `data/trades/YYYY/MM/DD/trades.json` (`provider_*` 원본 요청 trace 포함) |
| `storage/order_store.rs` | `data/orders/YYYY/MM/DD/orders.json` (`provider_*` 원본 주문 trace 포함) |
| `storage/stats_store.rs` | `data/stats/YYYY/MM/daily_stats.json` |
| `storage/strategy_store.rs` | `data/strategies/{profile_id}/strategies.json` (`StrategyConfig`에 broker/account scope 저장) |
| `storage/database.rs` | DatabaseManager facade, PostgreSQL/MariaDB 문서 계층, schema v2 projection, transaction import/retention, JSON export와 fail-closed backend 전환. 상태는 같은 설정/pool snapshot으로 생성 |
| `storage/database/recovery_history.rs` | OrderStore/TradeStore의 복구 전용 읽기. 활성 JSON/DB의 보관된 orders/trades 일별 primary 문서만 strict 경로로 조회하며 category별2,048문서·총16MiB·50,000행과 로컬20,000항목/깊이 한도를 검사. symlink·손상·유실·한도 초과는 오류로 반환하고 backup/JSON fallback이나 민감 설정 탐색을 하지 않음 |
| `storage/database/configuration.rs` | 설정 로드·검증·파일/OS keychain 저장·원복과 메모리 게시. 내구성 recovery 표시와 manager의 runtime latch로 취소·불확실 복구 시 다음 저장/연결을 차단 |
| `storage/database/connection.rs` | provider별 TLS 옵션과 관리자 DB 생성, pool 생성 직렬화와 fingerprint 재검증. 늦게 완료된 이전 설정의 pool을 닫고 현재 설정/pool snapshot을 반환 |
| `storage/database/tests.rs` | 문서/export 경로·inventory·비밀 없는 view와 합성 keychain 저장·이전 회귀. 설정 복구/경합 회귀는 해당 configuration/connection 모듈에도 포함 |
| `storage/database/test_support.rs` | `cfg(test)`의 `DatabaseManager::isolated_json_for_tests()` 제공. 설정 로드·keychain 접근·전역 설치 없이 기본 JSON backend와 빈 pool을 가진 격리 manager 조립 |
| `storage/database_contract_tests/tls_restart.rs` | 독립 테스트 프로세스에서 합성 PostgreSQL 인증서/hostname 검증, 실제 pool 경합·socket 종료·서버 강제 종료/재시작, managed store 오류와 commit 자료 보존 계약 |
| `notifications/discord.rs` | Discord Bot 알림 |
| `config/mod.rs` | `secure_config.json` + `.env` 로드 |

---

### Rust 의존성의 hash·오류 계약

직접 의존성 `sha2 0.11.1`의 digest는 `hex 0.4.3`의 `hex::encode()`로
소문자 문자열을 만든다. 생산 적용은 `storage/database.rs`의 import/export checksum,
`trading/risk/fill_accounting.rs`의 event key/payload, `commands/candles.rs`의 cursor scope,
`trading/strategy/manager/live_history.rs`의 StrategyConfig fingerprint 6표현이다.
각 도메인의 입력·serde·순서와 함수 signature를 유지하고,
`trading/order/execution_run.rs`의 프로파일 fingerprint는 `[u8; 32]` 출력을 유지한다.
`thiserror 2.0.21` 전환은 기존 오류 타입의 Display/From/source·typed identity 계약을 따른다.

아래 10개 leaf는 `cfg(test)` 등록으로 14개 합성 계약 테스트를 구성한다.
경로는 `src-tauri/src/` 기준이며 실행 성공 여부를 이 표만으로 판정하지 않는다.

| 계약 leaf | 등록부 | 책임 |
|---|---|---|
| `api/detect_dependency_contract_tests.rs` | `api/detect.rs` | 감지 오류의 고정 Display·로컬 builder 오류 From/source |
| `api/rest/dependency_contract_tests.rs` | `api/rest.rs` | KIS 주문 거절의 메시지·typed anyhow identity와 chain |
| `broker/adapter_dependency_contract_tests.rs` | `broker/adapter.rs` | named/tuple/transparent adapter 오류의 Display·From/source·chain |
| `broker/toss/error_dependency_contract_tests.rs` | `broker/toss/error.rs` | structured/fallback 오류 literal·typed rejection의 기존 HTTP status 경계 |
| `commands/candles/dependency_contract_tests.rs` | `commands/candles/tests.rs` | cursor scope의 고정 JSON/hex와 count 기본·포함/제외 identity 필드 |
| `storage/database/checksum_dependency_contract_tests.rs` | `storage/database/tests.rs` | scanner의 key 정렬·원본 payload와 checksum loop 입력, SHA 고정 vector·split update. DB roundtrip은 실행하지 않음 |
| `trading/configuration/dependency_contract_tests.rs` | `trading/configuration.rs` | 전략 설정 오류의 code/message·Display·typed anyhow identity |
| `trading/order/execution_run_dependency_contract_tests.rs` | `trading/order/execution_run.rs` | 프로파일 UTF-8 길이 prefix·flag·고정 raw32byte와 identity 필드 경계 |
| `trading/risk/fill_accounting/dependency_contract_tests.rs` | `trading/risk/fill_accounting/tests.rs` | 영속 리스크 영수증의 고정 key/payload와 복원 후 중복·내용 변경 거절 |
| `trading/strategy/manager/live_history_dependency_contract_tests.rs` | `trading/strategy/manager/live_history_tests.rs` | 캔들 내용과 구분한 StrategyConfig의 exact JSON·fingerprint·설정 변경 |

고정 입력/hash 수와 구버전→hex 호환→sha2→thiserror 단계별 결과,
keyring/RGL 유지·미삭제 판단은 [9회차 기록](completed-history.md#task-immediate-backlog-20261029)을 따른다.
명령과 full DB·실계좌·실제 keychain 접근을 포함하지 않는 검증 경계는
[검증 지도](HARNESS_MAP.md)와 해당 회차 기록에서 확인한다.

---

### 문서 생성과 연구 회귀

| 경로 | 책임 |
|---|---|
| `docs/completed-history.md#task-keyboard-improvements-20261031` | 승인된 키보드5개의 고정 순서·red/green·회차별 검증/리뷰·커밋/원격·CI/미검증 경계의 정본 |
| `tests/e2e/keyboard-search-race.spec.ts` | production mock에서 US 조회의 중복·같은 버튼 focus·stale 성공/오류/선택·입력/ABA·시장/SPA 이탈·실패/재시도와 broker별 기존 fallback을 대조. 이미 전송한 요청 취소나 실제 계좌 검증으로 해석하지 않음 |
| `tests/e2e/keyboard-search-scope.spec.ts` | source harness가 실제 main/router/QueryClient를 유지하고 합성 공개 설정을 다시 읽게 해 broker/profile/account/paper 독립 경계와 scope ABA를 대조. 제품 global/export를 추가하거나 reload로 경합을 대체하지 않음 |
| `tests/e2e/fixtures/keyboardSearchRaceFixture.ts` | 정확한 loopback 읽기·동적 합성 scope·지연 ticket과 response.finished 관측을 제공. Toss open-orders POST 읽기는 현재 합성 broker=Toss일 때만 예외이며 외부/금융 쓰기/unknown을 차단. 실제 broker/계좌·취소를 사용하지 않음 |
| `tests/e2e/keyboard-profile-dialogs.spec.ts` | 합성 프로필 Dialog의 main pending 닫기·동기 중복·publication/reconcile·오류/재시도와 aux 세션·입력 revision·닫힘/재진입·삭제 후 조건부 focus를 대조. 실제 계좌/자격증명/프로필 파일 성공과 구분 |
| `tests/e2e/fixtures/keyboardProfileFixture.ts` | mockUx 기반의 정확 fake 프로필 payload·지연 ticket/body 완료·합성 publication/목록 갱신과 제목 해시 증거를 제공. 명시 mock profile mutation과 aux POST 읽기를 구분하고 외부/WS/unknown·실제 계좌/파일 동작을 차단 |
| `tests/e2e/keyboard-settings-contract.spec.ts` | Settings11쌍의 이름/단위·실제 입력 Enter/IME·native Slider와 기존 blur/저장 계약을 합성 브리지로 대조. 실제 OS IME·Tauri 설정/파일/위험엔진 검증과 구분 |
| `tests/e2e/fixtures/keyboardSettingsFixture.ts` | browser-only Tauri 표식의 명시 read/이벤트·설정 mock write 및 안전 기록을 제공. unknown·외부/API/WS·금융/운영 변이는 거부하며 임의 null 성공으로 묵인하지 않음 |
| `tests/e2e/keyboard-results-navigation.spec.ts` | production mock의 KIS/Toss3검색 결과에서 native 선택/Tab·focus-only방향키·입력caret·blur/Escape/복귀·긴목록geometry/scroll·상태/포인터를 대조. callback 내부 횟수 spy와 native click·최종 상태 근거를 구분 |
| `tests/e2e/keyboard-results-scope.spec.ts` | 실제 main/router/QueryClient를 유지한03 전용 source bridge로 동일 query 결과교체·LTH 합성GET 잠금과 선택 차단을 대조. 실제 전략 toggle/start/save·계좌 검증은 수행하지 않음 |
| `tests/e2e/fixtures/keyboardResultsFixture.ts` | 합성 국내 결과·정확한 읽기 ticket/body 완료·focus/geometry/안전 기록과03 전용 source 제어를 제공. 외부/금융·설정 쓰기/unknown을 거부하고 Toss open-orders의 정확한 읽기POST만 분리 |
| `tests/e2e/keyboard-search-contract.spec.ts` | 합성 KIS/Toss Trading/Strategy/LTH KR·US의 Enter·IME/229·지역 유효성·1자US·기존6자리 경로·명명 버튼/native 키·외부/쓰기 경계를 대조. frozen clock으로 국내 Enter와 자동 debounce를 분리하며 실제 OS IME 검증과 구분 |
| `tests/e2e/fixtures/keyboardSearchFixture.ts` | mockUx를 재사용하는 검색 spec 전용 합성 fixture. loopback 읽기·US 논리조회 보류/해제·가짜clock·감사 자료를 제공하며 실제 계좌/provider를 사용하지 않음 |
| `docs/completed-history.md#task-uiux-improvements-20261030` | 승인된 UI/UX 개선9개의 고정 순서·회차별 범위·격리 검증/리뷰·게시 근거. UI 표시/접근성과 금융 동작·사용자 판단/실자료 제외를 구분 |
| `tests/e2e/fixtures/uxReviewFixture.ts` | 기존 strategyResearchFixture를 재사용하는 browser-only 합성 fixture. 알려진 GET/응답 override·요청 집계와 외부 요청/WebSocket·API 쓰기/알 수 없는 경로 차단을 제공 |
| `tests/e2e/uiux-chart-accessibility.spec.ts` | 합성 KIS KRW/해외 USD·Toss 시장/통화 미확인과 기존 정규화 시각·제외/가격·거래량을 canvas/최신/선택/최대20행 표로 대조. 키보드·로딩/실패/빈/이전 자료·문맥 변경/선택 해제·테마/좁은 resize/재마운트 회귀와 외부/쓰기 요청 경계를 확인 |
| `tests/e2e/uiux-settings-navigation.spec.ts` | 합성 Settings의 desktop/좁은 다크 목차15도착점·h2/중첩 h3·키보드 focus/scroll/복귀·hash/history 유지와 지연/실패 Risk heading 회귀. 미저장 예산·기존 저장/desktop 경계, routeback 위치 복원/reload0, 지연 복원 중 명시 focus 우선·다른 route 알림 격리를 대조 |
| `tests/e2e/uiux-log-status.spec.ts` | 합성 Log의 placeholder 지연/첫 실패·성공한 원본0/필터0·이전 빈/행 자료와 정상 시각·키보드 읽기 재시도/필터 초기화·검색 접근성 회귀. 원래 tail300/5초 polling·위쪽 읽기/하단 추적·정상 live 안내 안정성과 외부/쓰기/알 수 없는 요청·page 오류 경계를 대조 |
| `tests/e2e/uiux-resizer.spec.ts` | 합성 sidebar/Log separator의 접근 가능한 이름·방향/범위/현재값·설명/focus, 키보드 증감/상하한/기본값과 새 target 저장·route/reload 복원, 기존 mouse delta/end 저장·반응형 노출 회귀. Log End의 설정값과 실제 geometry를 별도 관측하며 전체 layout 변경/실환경 검증으로 확대하지 않음 |
| `tests/e2e/uiux-keyboard-selection.spec.ts` | 합성 Trading/Strategy 국내 검색 결과의 Tab/Enter·focus 표시·내부 blur/외부 닫힘·Escape/선택 후 입력 focus와 포인터 회귀. KIS/Toss KR/US 보유 선택의 기존 시장/종목/수량 계약을 주문 제출 없이 대조 |
| `tests/e2e/uiux-history-details.spec.ts` | 합성 History 375/1280px 거래 상세의 기존 KRW/USD·명시/legacy/누락 값·긴 식별자·원본 trace, 키보드 열기/닫기/focus 복귀·선택 lifecycle 회귀. 별도 임시 Chromium 프로필의 실제 탭 zoom200%와 CSS reflow를 확인하며 추가 조회·API 쓰기·외부 요청 경계를 대조 |
| `tests/e2e/uiux-history-status.spec.ts` | 합성 History 통계/체결의 조회 전·최초 지연/독립 실패·정상0/빈 목록·이전 자료와 시각 보존/개별 키보드 재시도 회귀. 좁은 다크 화면의 날짜 초안/적용 query·기존 통계 산술/KRW·USD/provider trace를 확인하며 API 쓰기·외부/알 수 없는 요청·page 오류를 대조 |
| `tests/e2e/uiux-holdings.spec.ts` | 합성 KIS 국내/해외 잔고의 최초 지연/실패·정상 빈 목록·이전 보유/빈 자료·정상 시각 보존/갱신·개별 키보드 재시도와 기존 선택→폼 매핑 회귀. Toss 표시/수량·KIS 조회 비활성 경계도 확인하며 기존 Toss POST 조회는 별도 read-only fixture로만 허용 |
| `tests/e2e/uiux-status.spec.ts` | Sidebar/Dashboard 실행 상태의 미확인·최초 조회 실패·실행/정지 이전 상태의 재조회 실패와 키보드/반복 재시도 회귀. API 쓰기·외부 요청·page 오류가 없는 합성 경계를 확인 |
| `tests/e2e/financial-confirmation.spec.ts` | production router·QueryClient를 유지하는 source HTTP mock의 위험 행동 확인 회귀. 최종 확인/취소·키보드·공개세대·주문 초안 변경·pending/오류 재시도를 검증하며 실제 Rust IPC·provider 주문 실행과 구분 |
| `docs/completed-history.md#task-immediate-backlog-20261029` | 즉시 작업의 고정 ID·순서·회차별 범위와 검증·커밋 근거. P1-RECOVERY-01의 로컬 복구와 P1-PROVIDER-01 실제 운용, SOXQ-P2-13의 합성 계약·고정 일봉 재현과 실제 장중 효능 미완료를 구분 |
| `docs/research/price-condition-contracts-20261029/{design.json,runner.rs}` | 기존 PC 고정 기준가·수량·2023~2025 일봉·두 비용·nextOpen 설계를 당시 v22 생산 API로6연속/6대체분할/72별도분기 재현. 선언은 이번 실행 전 고정이며 이미 관측한 자료의 재현으로, baselineCommit의 별도 빌드나 새 OOS가 아님 |
| `docs/research/price-condition-contracts-20261029/validate.py` | 동결 입력 hash와 기록 fill의 현금·원가·비용·손익·노출·기말·가격경로를 독립 산술 대사하고 보관 PC78원장과 현재78원장 backtest/signals/preparation을 비교. 전략 신호를 다시 생성하지 않음 |
| `docs/research/price-condition-contracts-20261029/{report.md,run-summary.json,summary.csv,aggregate.json,validation.json,continuous-results.jsonl.gz,reset-results.jsonl.gz}` | 생산 실행수·분할 hash·78개 원장·비용별 요약/독립 대사와 한계 보관. 무손실 압축 원장은 연속6개와 별도분기72개를 구분하며 손절 미발동·희소노출을 실제 장중 재진입/손실 제한 효능으로 확대하지 않음 |
| `tests/e2e/strategy-phase-diagnostics.spec.ts` | mock 구간 관측·귀속·작은/무완료 표본, 저장 A/B 축약·재조회와 legacy 혼합, 빈 결과와375px 표 스크롤 검증 |
| `docs/research/phase-walk-forward-20261029/{design.json,runner.rs}` | 기존 관측된 동결 일봉의12개 고정 전략·별도 장부 fold를 생산 API로 평가하는 사전 설계와 실행기. 같은 장부70/30 진단과 분리하며 새 OOS·파라미터 선택/학습·독립 표본의 증거로 해석하지 않음. 실행 완료/검증은 해당 연구의 최종 산출물로 별도 확인 |
| `scripts/webview-smoke/driver.mjs` | dist hash snapshot·독립 임시 workspace·의존성 격리 확인과 offline build-only. `/tmp/kis-webview-smoke-8-*`에 준비·빌드 근거를 남기며 앱을 기동하지 않음 |
| `scripts/webview-smoke/host.rs` | 생산 앱을 링크하지 않는 Wry/Tao 창과 고정 asset protocol·관측 ledger·자체 WebView snapshot. 실제 조작은 승인된 CUA에서 수행하며 IPC handler를 등록하지 않음 |
| `scripts/webview-smoke/native.rs` | macOS WK store의 비영속 확인, 자체 임시 content-rule store와 asset 로드 전 규칙 설치, 해당 WebView만 snapshot |
| `scripts/webview-smoke/bootstrap.js` | document-start 고정 합성 transport, 허용 GET/순수 preview 응답과 외부·금융 변경 요청 차단, bounded 화면·오류·ephemeral marker 관측 |
| `scripts/webview-smoke/fixtures.json` | 격리 smoke용 고정 합성 응답·전략·캔들·신호. 실제 provider 자료나 전체 REST 기능을 나타내지 않음 |
| `scripts/webview-smoke/bootstrap.test.mjs` | Node VM의 source-level 합성 transport·차단·상한·관측 계약 4개. 실제 WKWebView GUI/lifecycle 검증과 구분 |
| `tests/e2e/ui-dependency-contract.spec.ts` | mock API 기반 React/MUI UI 계약. 프로파일 Dialog의 데스크톱/좁은 화면·focus trap/Escape 복귀, Settings Select의 키보드 저장·취소, Dashboard 페이지 크기와 focus, 차트의 라이트/다크·좁은 폭·SPA 재진입 후 실제 canvas 렌더링을 확인. console/page 오류·외부 요청도 검사하며 실계좌/실제 provider 검증과 구분 |
| `tests/e2e/trading-form-contract.spec.ts` | mock KIS 국내 지정가/시장가·미국 거래소/모의 매도 제한, Toss preflight·명시 세션 차단/자동 payload, 실패 초안 보존·성공 초기화·시장 전환·좁은 화면의 주문 폼 계약 회귀 |
| `tests/e2e/budget-recovery.spec.ts` | mock 데스크톱 복구의 근거 대조·명시 확인·저장 실패/재시도·legacy/종결·실행 중·모바일과 웹 복구 요청 부재를 검증 |
| `docs/research/trend-filter-policy-20261023/design.json` | 기존200/5/20·현재 포함 MA와 legacy/owned/exit2/profit5trail3/hold63, 고정 입력 hash·자료·비용·30연속/30대체 분할/360별도 분기 계획의 사전 선언. 원본 declaredNotRun을 보존하고 실제 실행 여부는 run-summary·압축 원장·validation으로 확인 |
| `docs/research/trend-filter-policy-20261023/{protocol.md,report.md}` | 사전 상태·시점·준비/체결·노출·출처·완료 조건과 실제 생산 실행·감사 근거/후보 판단. 기존 v12 원장 감사·v21 기준 실행·v22 후보를 구분하고 상관된3ETF/겹침·분기 초기화를 독립 OOS로 해석하지 않음 |
| `docs/research/trend-filter-policy-20261023/{baseline_runner,runner}.rs` | 고정81fa00d/v21 생산 라이브러리 기준과 당시 v22 생산 단기/연속 API 실행. 비대상1122건 전체 report·signal 호환/TrendFilter102건 변화, 5종30연속·30대체분할·360별도분기를 기록하며 별도 전략이나 운영 계정·주문을 사용하지 않음 |
| `docs/research/trend-filter-policy-20261023/{continuous-results,reset-results}.jsonl.gz` | legacy/owned/단독 옵션의 생산 결과를 무손실 압축한 원장. 연속 상태와 별도 분기 초기화 결과를 나눠 실제 수량/체결·노출·비용·비교 보유의 독립 대사 입력으로 사용 |
| `docs/research/trend-filter-policy-20261023/{validate.py,analyze.py,independent-audit.py}` | 기록 fill·원본 OHLC의 비용/현금/원가/실현·잔여/매봉 자산·MDD·노출·회전·같은 요청 수량 보유 비교와 source/hash·고정 설계 대사 및 요약·감사 산출물 생성. 전략 신호를 재구현하지 않으며 미발동·미평가를0% 효능으로 바꾸지 않음 |
| `tests/e2e/strategy-trend-filter-policy.spec.ts` | mock transport에서7필드 raw·범위·저장/재조회·실패 재시도·지연 저장 초안 보존·단기/연속 payload·현재/A-B·legacy 미확인·stale 응답·모바일/활성 잠금을 검증 |
| `docs/research/trend-filter-policy-20261023/existing-ledger-audit.py` | 기존 v12 추세 필터 연속6개·별도 분기72개의 기록 fill과 원본 OHLC를 Decimal로 재정산해 현금·원가·비용·매봉 자산/MDD·실현/잔여·기말·노출·갭/장중 경로를 대사하고 JSON 감사 결과를 생성. 전략·guard 판단이나 생산 harness를 재실행하지 않으며 대체 분할은 저장 요약/inputHash 연결만 확인 |
| `docs/research/trend-filter-policy-20261023/existing-ledger-audit.json` | 기존 기록 원장의 식별·출처 hash·행별 독립 정산·검사 수/오류·한계를 담는 감사 산출물. 통과 여부는 파일의 status/errorCount로 확인하며 새 후보 실행·수익 보호 구현이나 당시 v12 실행 바이너리 재현 증거로 확대하지 않음 |
| `scripts/database-tls-contract.mjs` | 로컬 Docker socket의 실행별 PostgreSQL16 TLS/비TLS fixture·임시 CA를 생성하고 일반 계약 3개와 독립 TLS/복구 계약 2개를 실행. 생성물은 Git 제외 `.cache/database-tls-contract/<UUID>/`에만 두며 소유 라벨 확인 후 컨테이너/볼륨·개인키를 정리 |
| `scripts/render-todo.mjs` | `docs/todo.md`에서 착수 가능한 최상위 항목을 읽어 검색 가능한 `docs/todo.html`을 생성한다. 대기 상태와 중복 ID를 감지하며 빈 목록도 지원한다. `npm run check:todo`는 원본과 생성물의 동기화를 검사 |
| `scripts/render-todo.test.mjs` | 빈 목록·대기 상태/중복 ID 거부·escaping·원본 동기화·대기/완료 문서 링크와 Chromium 모바일 검색·JavaScript 없는 읽기를 검증 |
| `scripts/verify-toss-openapi.mjs` | 공식 Toss OpenAPI의 예상 경로 목록을 검사하며 sector 목록·순위·상세·주식·ETF 경로도 포함. 이 목록의 확인을 앱 adapter 구현 또는 장기 분봉 자료 확보와 혼동하지 않음 |
| `tests/e2e/live-daily-history.spec.ts` | 기존 상태 polling의 pending→ready, 부족/실패/legacy/mismatch와 계좌 범위, 512항목 요약·3행 페이지·모바일 표시를 mock 상태로 검증. 주문·자동매매 시작/정지 요청 없이 UI 검사 |
| `tests/e2e/candle-pagination.spec.ts` | 페이지 중복·종료·무진전·상한·계좌 scope 변경·오류, 평가 200봉+이전 252봉 분리와 Web query cursor encoding을 mock provider/page 응답으로 검증 |
| `tests/e2e/strategy-failed-breakout-policy.spec.ts` | mock transport로 기본/legacy params·선택 설정의 scope 저장/재조회·실패 재시도·raw/strict/쌍 검증, 두 preview params/일봉 gate·준비 상태/거래량0·A/B 보존·stale 응답·활성 잠금·모바일 폭을 검증 |
| `tests/e2e/lth-minute-timing.spec.ts` | mock LTH1분의 봉 종료/DST offset·공급/가격 제외/미관측 진단과 A/B 저장/재조회·봉 표기 차이, legacy 누락/미지원 버전·빈1분 평가불가/일봉 미노출·모바일 상한 표시를 검증. 실제 provider 시각/coverage 또는 주문 실행 검증과 구분 |
| `tests/e2e/strategy-rsi-policy.spec.ts` | 기존 custom14/30/70·누락/0, optional strict stored/raw·숫자 키보드/상한·scope 저장/재조회/실패·활성 잠금·지연 저장 초안/응답·모바일, 단기/연속 params와 A/B 요약/차이·과거 설정의 적용 미확인을 mock transport로 검증 |
| `tests/e2e/strategy-volatility-expansion-policy.spec.ts` | mock transport로 기존/선택6필드 raw/stored·strict/쌍 검증과 scope 저장/재조회·실패/지연 초안·활성 잠금, 단기/연속 일봉 params·전용12필드 진단/누락·손상·A/B 보존/주기 차이·오래된 응답·모바일 폭을 검증 |
| `tests/e2e/strategy-strong-close-policy.spec.ts` | mock transport로 기존 custom/누락/0과 선택4필드 저장/재조회·실패·raw/stored 엄격 검증·수익 보호 쌍·활성 잠금·지연 저장/preview·취소·모바일, 단기/연속 params·일봉 gate·현재/A-B 준비/요약/legacy 미확인을 검증 |
| `docs/research/strong-close-policy-20261022/{design.json,baseline_runner.rs,runner.rs}` | 고정 ac9d7d0/v19 baseline 원문과 v20 실제 소유/단독 추세200·수익5/되밀림3·보유63을 생산 replay로 비교. 비StrongClose1122 전체 report/signals 호환과 StrongClose102 delta, 30연속/30분할/360별도분기를 구분 보관하며 live 날짜 교정 fixture를 연구 수익 검증으로 확대하지 않음 |
| `docs/research/strong-close-policy-20261022/validate.py` | 생산 기록 fill·원본 OHLC로 cash/원가/비용·매봉 equity/MDD·실현/잔여/기말·노출·실제 보유 경로를 독립 산술 대사. summary/aggregate/validation·원본/실행 hash와 연속/분기 원장의 무손실 gzip2개를 보관하며 신호를 재구현하거나 분기 계좌 수익을 연속 성과로 합성하지 않음 |
| `docs/research/strong-close-policy-20261022/analyze.py` | 기록된 원장·summary만으로 실제 소유/flatSell·heldBuy·수익 보호/cap 후보·관측 나이와 비용별 부호 변화를 집계. 후보 감소를 수익 개선으로 추정하거나 실제 live/provider 검증으로 해석하지 않음 |
| `docs/research/strong-close-policy-20261022/independent-audit.json` | 별도 stock_analyst가 기록390원장과 원본 OHLC로 현금·원가·비용·매봉 equity/MDD·실현/잔여·노출·기말·갭/장중 시장 경로를 독립 재정산한 감사 산출물. 기본 owned/legacy78경로 동등성과 소스 hash를 확인하되 분할30개는 생산 assertion·입력 hash 연결만 확인하며 미저장 대체 원장을 독립 재실행/정산했다고 주장하지 않음 |
| `docs/research/volatility-expansion-policy-20261022/{design.json,baseline_runner.rs,runner.rs}` | 고정47fc10b/v20 baseline과 v21 실제 소유·단독 기간20/배수1.5·수익5/되밀림3·보유63 후보의 생산 replay를 실행. 비대상1122 전체 report/signals 호환·대상102 원래 창과 기본 owned/legacy78원장 동등성, 36연속/36분할/432별도분기를 구분 보관. 이미 본 일봉 연구를 live 관측 범위·장중 최초 발동/실제 체결 증거로 확대하지 않음 |
| `docs/research/volatility-expansion-policy-20261022/validate.py` | 기록468원장의 실제 체결·원본 OHLC로 cash/원가/비용·매봉 equity/MDD·실현/잔여/기말·노출·인과적 시장 경로를 대사. 무손실 gzip2개·summary/aggregate/validation과 입력/실행 hash를 보관하며 전략 신호를 재구현하거나 별도 분기를 연속 성과로 합성하지 않음 |
| `docs/research/volatility-expansion-policy-20261022/analyze.py` | 저장된 원장·summary에서 소유 상태/실현·잔여·보호 후보·보유 나이와 비용별 부호 변화를 집계. 전용 진단·미발동·거절·미체결을 구분하고 후보 통과·기본 경로 동등성을 수익 개선이나 장중 실행 가능성으로 추정하지 않음 |
| `docs/research/volatility-expansion-policy-20261022/independent-audit.json` | 별도 stock_analyst가 기록468원장·390전용 진단과 원본 OHLC를 독립 대조한 감사 산출물(249412검사). 기록 체결의 현금/원가/손익·시장 경로/benchmark·nextOpen·기본78경로/원래102창 동등성과 고정 source/hash를 확인. 분할36개는 생산 assertion과 저장 원장 hash 연결이며 미저장 대체 원장 독립 재정산·실제 장중 최초 발동/체결 검증은 하지 않음 |
| `docs/research/rsi-policy-20261022/{design.json,baseline_runner.rs,runner.rs}` | 고정978640c/v17 baseline 원본·주요 소스 byte 대사와 v18 실제 소유/단독 추세200·손절3·보유63 생산 비교를 실행. 비RSI1122 전체 backtest/signals 호환·RSI102 finalEquity/accounting 동일과100개 raw/report 변화를 구분하고30연속/30분할/360별도분기(390원장)를 보관. owned78개의 실제 경제 경로는 legacy와 같으며 부적합 신호 감소를 수익 개선으로 표현하지 않음. 추세/손절 단독 후보는 기본 채택 기각, hold63은 미발동·효능 미평가로 구분하고14/30/70·옵션0을 유지 |
| `docs/research/rsi-policy-20261022/independent-audit.json` | 별도 stock_analyst의 기록 원장·flat delta·정책 관측·원본/실행 hash 검증 산출물. 직접 대조한 기본78개 경제 경로와 생산 runner의 비RSI1122 해시 호환 증거를 구분하며 검사 수·오류/소스 고정·허용 오차는 이 파일과 작업 기록에서 확인. 독립 감사가 생산 분할/기본 전체를 새로 실행했다는 주장으로 확대하지 않음 |
| `docs/research/rsi-policy-20261022/analyze.py` | 압축 생산 결과와 summary.csv의 기록만으로 준비/무신호·미완료/잔여·stop/cap 원시 후보/부적합 후보, 체결 뒤 최장 보유 관측·hold63 전체 일치·비용별 부호 변화를 policy-observations.json에 집계. RSI 판단·누락 보간/달력을 재구현하지 않고 연속/독립 분기의 기계적 건수를 수익률이나 독립 표본으로 합성하지 않음 |
| `docs/research/rsi-policy-20261022/validate.py` | 생산 기록 fill·원본 OHLC로 cash/원가/비용·equity/MDD/실현잔여·노출/기말/실제 보유 경로를 대사하는 연구 도구. flat RSI 신호/회계 delta와 단독 옵션 비교·원본/실행 소스 hash를 보관하며 신호를 재구현하거나 raw 감소를 비용·수익 개선으로 추정하지 않음 |
| `tests/e2e/strategy-ma-cross-filters.spec.ts` | MA 선택4조건의 stored/raw 입력·scope 저장/재조회/실패·legacy custom·활성잠금/모바일, 일봉 전용 두 preview payload·이전 응답/준비 진단·A/B 보존을 mock transport로 확인하는 회귀 |
| `docs/research/ma-cross-filters-20261020/{design.json,baseline_runner.rs,runner.rs}` | 고정327739a/v16 baseline과 v17 기본0·단독 추세200/기울기0.1/ATR0.5/폭2의 Stage A36연속/36분할/432분기를 실행. ATR0.5/폭2 미선택성을 확인한 뒤 23:03:28 KST에 사후 고정한 ATR2/폭10 스트레스를 추가해 최종48연속/48분할/576별도분기(624원장)를 보관. 기본1224개 backtest/signals·unfiltered78원장 호환과 원래36대조군 hash를 대조하며 사후 탐색·완료 일봉/관측 교차·독립 분기 계좌를 구분 |
| `docs/research/ma-cross-filters-20261020/validate.py` | 생산 기록 fill·원본 OHLC의 cash/원가/비용·equity/MDD/노출·실현/잔여·기말청산·실제 보유 경로와 archived 골든크로스의 이전 완료 일봉 predicate를 대사. 최종624원장의 무손실 gzip2개·summary/aggregate/validation·source/산출물 hash를 보관하고 평문은 ignored .cache로 이동. 신호 재구현·provider 주문이나 독립 감사의 재실행 범위를 대신 주장하지 않음 |
| `tests/e2e/strategy-mean-reversion-policy.spec.ts` | legacy custom/기본 upperBand·strict stored/raw 입력·scoped 저장/재조회/실패 재시도·저장 중 새 초안, 두 preview params/A-B·stale 응답·활성 잠금·모바일을 mock transport로 검증. current-inclusive strict 밴드·기존 손절0·실제 소유·분봉 warmup/관측 단위 안내도 확인 |
| `docs/research/mean-reversion-policy-20261020/{design.json,baseline_runner.rs,runner.rs}` | 고정 474aa06 생산 v15 baseline과 현재 v16 실제 소유 기반 upperBand/중심선/추세200/보유63 단독 후보를 실행. Stage A30연속/30분할/360분기 뒤 사후 maxHold21을 추가한 최종36연속/36분할/432분기(468원장)를 구분한다. 비평균회귀1122회 전체 report/signals 호환·평균회귀102회 delta와 독립 정산을 보관. 일봉 연구를 live 기간·unseen OOS로 해석하지 않음 |
| `docs/research/mean-reversion-policy-20261020/validate.py` | 기록 fill·원본 OHLC 기반 cash/원가/비용·각봉 equity/MDD/노출·실현/잔여·기말 가상 청산·보유 gap/장중 손익의 독립 산술 대사. summary/aggregate/validation과 무손실 gzip2개·source/산출물 hash를 유지하고 평문 JSONL은 ignored .cache로 이동. 신호 재생성이나 후보 성과의 운용 채택을 맡지 않음 |
| `tests/e2e/strategy-deviation-policy.spec.ts` | legacy custom/기본 비활성·scoped 저장 재조회/실패 재시도·strict stored/raw 입력·두 preview/A-B·지연 응답/활성 잠금/모바일을 mock transport로 검증. 일반·가격조건·LTH 지연 저장 뒤 새 초안을 보존하는 회귀도 포함 |
| `docs/research/deviation-policy-20261020/{design.json,baseline_runner.rs,runner.rs}` | 고정 bca6601 생산 baseline과 현재 exact 소유 기반 level/하향 crossing·추세200/보유63/손절5 단독 후보를 실행. 비이격도 전체 report/signals 호환과 이격도 raw/accepted/회계 차이를 분리하고 연속 장부·대체 청크·독립 분기 계좌를 보관. 약10초 live와 일봉 연구를 같은 기간으로 해석하지 않음 |
| `docs/research/deviation-policy-20261020/validate.py` | 기록 fill·원본 OHLC로 현금/원가/수수료/슬리피지·각봉 equity/MDD/노출·실현/잔여·기말 가상 청산·보유 gap/장중 손익을 독립 대사. summary/aggregate/validation과 무손실 압축 JSONL·source/산출물 hash를 유지하며 신호를 재생성하거나 선택 후보의 수익 개선을 보장하지 않음 |
| `tests/e2e/strategy-momentum-entry.spec.ts` | legacy 비교 기간/임계값·기본 level, scoped 저장/재조회·실패 재시도, short/continuous params·A/B 모드/%p 차이, level 미사용 초안과 crossing 상한, stored/raw 오류·소수 키 입력·stale 응답·모바일/활성 잠금을 mock API로 검증 |
| `docs/research/momentum-feedback-20261020/{design.json,baseline_runner.rs,runner.rs}` | 고정 생산 baseline과 현재 exact 소유 기반 level/crossing/1%p를 실행. 비모멘텀 전체 report/signals 호환과 Momentum raw/차단 변화·실제 경제 경로 대조를 분리하고 연속 장부/대체 청크/별도 분기 계좌를 보관. 새 운용 기본 채택·provider 주문 부하/수익 개선을 raw 감소에서 추정하지 않음 |
| `docs/research/momentum-feedback-20261020/validate.py` | 기록 fill·원본 OHLC로 cash/원가/비용·각봉 equity/실현·잔여/노출·기말 가상 청산과 실제 보유 gap/장중 손익을 독립 대사. legacy/confirmedLevel의 기록 경제 경로와 동일 accepted 경로 비용 환급을 대조하고 summary/aggregate/validation·무손실 gzip과 source/산출물 hash를 유지하며 신호를 재생성하지 않음 |
| `tests/e2e/strategy-consecutive-entry-filters.spec.ts` | 기본 비활성·legacy 횟수·strict/raw 소수 입력과 저장 재조회/실패 재시도, short/continuous params·stale 응답·A/B 진단 보존, 별도 entry/sizing ATR·활성 legacy unknown·모바일/활성 입력 잠금을 mock transport로 검증 |
| `docs/research/consecutive-filters-20261018/{design.json,baseline_runner.rs,runner.rs}` | 사전 고정 단독 누적/ATR/MA 후보를 생산 replay로 실행하고 기본0의 직전 단기/장기 전체 report·signals 호환과 분할 무관 결과를 대조. 관측 단위 reason 두 템플릿만 정확히 치환하며 종료 suffix는 보존. 실제 연속 장부와 분기별 독립 초기화 계좌를 분리 보관하고 운영 계정·주문을 호출하지 않음 |
| `docs/research/consecutive-filters-20261018/validate.py` | 기록 fill·OHLC 기반 현금/원가/실현·잔여·기말 가상 청산/노출·후보 진단과 같은 실제 보유 경로의 비용 환급을 독립 대사. summary/aggregate/validation·무손실 압축 JSONL과 파일/source hash를 남기며 후보 신호를 재구현하거나 독립 OOS 성과를 주장하지 않음 |
| `tests/e2e/strategy-execution-model.spec.ts` | 연구 전용 체결/보호 가정 전달, 신호 공개·체결 단계·미체결/동시 도달 표시, A/B 엔진·가정 차이와 legacy 미확인, 좁은 폭·LTH preview 경계를 mock transport로 검증 |
| `tests/e2e/strategy-accounting.spec.ts` | 일반/LTH 공통 비용·FX/배당 입력 전달·잘못된 초안 실행 차단·이전 결과 무효화, 실현/잔여·종료 청산·투자 비중·비교·legacy 미확인과 좁은 화면을 mock transport로 검증 |
| `tests/e2e/strategy-continuous-replay.spec.ts` | 기존 8페이지를 넘는 수집과 bounded 청크 단일 전송, 엄격한 이전 자료 부족·부분 오류·scope 변경·취소 뒤 늦은 응답 차단, A/B의 실제 계산 모드/연속 경계·legacy 누락과 좁은 화면을 mock transport로 검증 |
| `docs/research/replay-accounting-20261018/{baseline_runner,runner}.rs` | `baseline_runner.rs`는 직전 1192673 생산 라이브러리의 동결 입력 report·신호 hash를 생성하고 `runner.rs`는 현재 생산 preview로 새 회계 metadata를 제외한 전체 호환을 대조한다. 실제 관측 가격의 회계·동일 요청 보유와 합성 FX/배당/수수료 가정을 분리한 결과를 저장. 별도 `.cache/` harness manifest의 재현 경로는 같은 디렉터리 report.md를 따르며 사용자 계정·주문 API와 분리 |
| `docs/research/replay-accounting-20261018/validate.py` | 원본 봉과 기록된 생산 fill로 현금·부분 원가·비용·FX/배당 권리·매봉 자산·관측 투자 비중·종료 청산·비용 환급을 독립 대사하고 소스/산출물 SHA-256을 validation.json에 기록. 전략 신호를 재구현하지 않음 |
| `docs/research/replay-execution-20261018/baseline_runner.rs` | 작업 시작 HEAD의 생산 preview로 동결 자료를 실행하여 신호·보고 hash와 summary를 baseline-hashes.json에 보관하는 오프라인 기준 생성기 |
| `docs/research/replay-execution-20261018/runner.rs` | 기존 동결 input/results를 실제 preview/회계 엔진에 전달해 작업 시작 HEAD baseline과 sameClose 신호·보고 hash를 비교하고 과거 연구 summary 차이는 별도 집계. QQQ 일부 전략·비용별 sameClose/nextOpen 및 같은 모델 단순보유 비교를 results.json에 저장하며 운영 계정·provider·주문 API를 사용하지 않음 |
| `tests/e2e/strategy-atr-readiness.spec.ts` | ATR 토글 기본값·연구 요청 가정·자료 부족/평가 중 준비·과거 응답 미확인·비활성 상태와 LTH 평가 불가 우선 표시를 mock replay로 검증 |
| `docs/research/autonomous-corrections-20261018/compare.py` | 기존 동결 입력의 수정 전후 생산 replay trace를 비교하고 trace hash·변화 행·기술 통계를 `comparison.json`에 보관. 원래 연구 JSON/CSV는 변경하지 않으며 전체 trace는 `.cache/`에 유지 |

격리 Wry smoke는 source VM 검사, driver의 build-only, 승인 후 실제 Wry UI·종료/재실행
검증을 구분한다. 실제 실행 범위·미검증 기능과 근거는 [8회차 기록](completed-history.md#task-immediate-backlog-20261029),
명령·실행 경계는 [검증 지도](HARNESS_MAP.md)를 따른다. 원래 Tauri 앱 startup/IPC나
Windows·최소 OS·보안 차단 전체를 이 smoke 결과로 검증했다고 판단하지 않는다.

`docs/todo.md`를 수정한 뒤 `npm run todo:render`로 HTML을 갱신한다.
생성 HTML은 원본을 대신 편집하는 위치가 아니며, 앱 화면·자동매매 실행과
독립적인 문서다. 상세 검증 명령은 `docs/HARNESS_MAP.md`를 따른다.

## 4. 백그라운드 데몬 목록 (lib.rs spawn 순서)

| 번호 | 역할 | 제어 방식 |
|------|------|----------|
| 1 | KRX 종목 목록 로드 | 1회성 |
| 2 | 자동매매 폴링 (`commands/trading/daemon.rs::run_trading_daemon`) | `is_trading: Arc<Mutex<bool>>`; `commands/trading.rs` re-export를 통해 spawn |
| 3 | axum 웹 서버 | 영구 실행 |
| 4 | 환율 갱신 (USD/KRW) | `watch::Receiver` — Toss 우선/공개 환율/fallback 캐시 정책 + interval 변경 즉시 반영 |
| 5 | 로그/체결기록 일일 정리 | 24h 주기 |
| 6 | 잔고 갱신 + 이벤트 발행 | `watch::Receiver` — interval 변경 즉시 반영, 활성 broker가 KIS일 때 공통 holdings refresh로 조회·게시 검증 후 이벤트 발행 |

---

## 5. 데이터 흐름

### 공통 HTTP 생성과 TLS 신뢰 경계

`http.rs`는 reqwest0.13의 HTTP client 생성만 공유한다. KIS REST·token,
공개 환율, Toss HTTP, Settings 업데이트/투자 모드 감지, 종목 조회4경로,
Discord와 Web profile 감지의 기존14개 생성점이 이 helper를 사용한다.
각 호출자는 기존 timeout·쿠키·헤더·proxy·redirect·재시도 정책을 유지한다.
HTTP는 번들 Mozilla roots와 client별 ring·TLS1.2/1.3·HTTP/1.1 ALPN을
명시하며 OS 인증서 저장소와 프로세스 전역 crypto provider를 바꾸지 않는다.
`http/tests.rs`는 합성 DER fixture와 loopback 서버로 wire/TLS·실패 계약을
확인한다. HTTP의 번들 roots 정책과 현재 tokio-tungstenite0.30 WebSocket의
native roots 정책은 별도 경계이며 실제 provider 검증을 완료한 것으로 해석하지 않는다.

### WebSocket 연결·구독·종료

`api/websocket.rs`의 subscribe는 기존 URL/토큰 경로 뒤 private connect_stream과
websocket_config를 거쳐 구독을 시작한다. tokio-tungstenite0.30의 native roots와
resolved ring을 유지하며 read_buffer_size만4096으로 명시한다. 이는 eager 읽기
버퍼 설정이고 frame/message 크기 제한을 축소하는 설정이 아니다.
start_subscription은 publish_status로 flag와 ws-status 이벤트를 게시하고
send_subscription의 기존 승인/종목별 JSON을 Utf8Bytes Text로 보낸다. 전송 실패는
disconnected로 복원하며 수신 Close 응답은 최대2초 flush 후 종료한다. 수신 오류·
EOF도 같은 종료 상태로 게시하고, 다음 구독은 새 명시 요청으로만 시작한다.
이 두 종료 보완은0.24에서도 재현된 결함의 최소 교정이며 자동 재연결 정책 추가가
아니다. 합성 WSS는 기존 HTTP DER fixture와 시험용 connector/trust store를
사용하며 운영 endpoint나 OS 신뢰 저장소를 바꾸지 않는다.

### DB 설정 게시·연결·단절 복구

`database/configuration.rs`는 저장 시작 전에 runtime latch와 비밀 없는
`database_config.json.recovery` 표시를 세우고, blocking 작업에서 설정 파일과
OS keychain을 함께 저장한다. 쓰기 오류는 rename 이후에도 발생할 수 있으므로
이전 파일 내용·keychain을 모두 복원하고 검증한다. 성공은 설정과 pool 무효화를
같은 잠금 구간에서 게시한 뒤 표시와 latch를 해제한다. 취소·복원 불확실·표시 제거
실패는 연결/다음 저장을 차단하며, 디스크 표시가 남으면 앱 초기 로드도 실패한다.
`lib.rs`는 초기 로드와 활성 DB 연결 오류를 전파해 JSON으로 우회하지 않는다.

`database/connection.rs`는 별도 생성 mutex로 cold pool 생성을 직렬화한다.
네트워크 연결 뒤 현재 설정 fingerprint를 다시 검사하여 이전 대상의 늦은 pool은
닫고, 현재 설정/pool snapshot만 게시한다. `database.rs`의 상태 조회도 이
snapshot을 사용한다. 서버 단절은 managed store에 오류로 전달되고 로컬 JSON
정상본/백업을 대체하지 않는다. 서버 복구 뒤 기존 SQLx pool의 새 연결 취득으로
회복하며, 완료 여부가 불명확한 쓰기를 애플리케이션이 자동 재실행하지 않는다.

검증 실행기·테스트 책임은 위 표와 [DB TLS 작업 기록](completed-history.md#task-database-tls-reconnect-20261018),
실행 환경·명령은 [Harness 지도](HARNESS_MAP.md)를 따른다. 임시 인증서·개인키·결과는
프로젝트 `.cache/`에서만 생성하고 Git에서 제외한다.

### 공통 캔들 페이지와 일반 preview 자료 수집

```text
strategyPreviewPanel.tsx → candlePageCollector.ts (최대 8요청 / 유지 500봉)
    ↓ getCandlePage / useCandlePage 계약
Tauri get_candle_page / Web GET /api/candles/page
    ↓ commands/candles.rs: 활성 profile/account + scope/asOf 커서 검증
BrokerAdapter::get_candle_page
    ├ KIS: rest/chart.rs 날짜 anchor
    └ Toss: inclusive nextBefore 그대로 다음 요청에 전달
    ↓ OHLCV·통화 검증 / 미완료 제외 / 정렬·중복 제거
CandlePageView: 고정 scope/asOf + nextCursor + 완료 정책·제외 수
    ↓ UI scope 재검증 / 커서 반복·무진전·상한·일부 오류에서 종료
최근 요청 평가봉 + 그 이전 최대 252봉 → preview_strategy
```

일·주·월봉은 서울/뉴욕 현재 시장 기간을 보수적으로 제외하고, 분봉은
제공된 종료 시각이 고정 asOf 이하인 관측만 사용한다. 완료 정책은 provider의
거래소 달력·조기폐장 검증이나 장기 보유 기간 보장을 뜻하지 않는다. 페이지
부족을 합성 봉으로 채우지 않고 실제 확보 범위와 종료 사유를 표시한다.
기존 Vec 차트 API와 전용 LTH 자료 조회는 유지되며 이 수집기는 live 완료
일봉 갱신을 제공하지 않는다.

### Live 완료 일봉 갱신(52주·Consecutive/MA 교차/FailedBreakout/StrongClose/VolatilityExpansion 진입 확인)

```text
IPC/Web start 준비 완료 → manager generation + 실행 identity → 실행 플래그
    ↓ daemon: 시장 대기 전 DailyHistoryJobs::maintain
prepare_daily_history_targets: config/profile/scope/종목/시장 날짜 ticket
    ↓ 같은 종목 설정 공유 / 동시 2작업 / 작업당 8회 요청·512봉 유지
공통 완료 일봉 페이지 → 종료 사유·CompletedDailyBar (OHLC + Option 거래량)
    ↓ 완료 handle 수거 / 현재 ticket 재검증
manager/live_history.rs → apply_daily_history_with_volume → apply_completed_daily_bars_for_market_day (ticket 시장일·마지막 완료봉 포함)
    ├ 52주: 완료 고가/준비 버퍼
    ├ Consecutive: 별도 진입 OHLC context (가격 관측열·확정 보유 유지)
    ├ MA 교차: 별도 진입 OHLC context (기존 관측 교차열·Sell 유지)
    ├ FailedBreakout: 별도 고가/ATR/거래량 context (가격 관측·확정 기준·보호 유지)
    ├ StrongClose: 새 시장일 전일 조건 seed / 같은 날 context 갱신 (소비·실제 소유 보호 유지)
    └ VolatilityExpansion: 이전 완료 범위 갱신 / 새 시장일만 당일 관측 초기화 (실제 소유 보호 유지)
    ↓ dailyHistory 상태 (대상 511 + 초과 진단 1)
TradingStatus IPC/Web → Dashboard/Strategy LiveDailyHistoryPanel (3행씩)
```

새 시장 날짜·설정 변경·정지/재시작은 이전 준비와 비동기 결과를 무효화한다.
quote 중 자정을 넘으면 tick 직전 manager lock에서 다시 준비를 비운다.
부족·실패·상한 초과 대상은 새 매수를 보류하고 보유 손절은 유지하며,
실패/부족은 30·60·120·240·480·900초 간격으로 재시도한다. 최신 완료봉은
현재 시장 날짜보다 1~10일 이전이어야 한다. 긴 휴장도 보류하는 보수적 기준이며
거래소 휴장 달력 확인을 대신하지 않는다.

동일 ID/broker/account의 설정 변경은 52주를 포함한 13개 전략의 보유 보호를
유지하며, 저장 실패는 기존 인스턴스와 revision을 그대로 둔다. 완료 일봉 준비는
성공한 설정 게시의 generation 변경에 따라 다시 수집한다. quote 이후 주문 예약
경합은 아래 실행 context와 설정 편집 예약 경계에서 보호한다.
LTH initializer나 sampled tick은 완료 일봉 자료로 사용하지 않는다.

### Consecutive 선택 진입 필터와 관측 경계

```text
strategyMetadata.ts → consecutiveEntryControls.tsx: 0 비활성·숫자 범위·raw draft
    ├ scoped update_strategy → trading/configuration.rs: 검증·저장·보유 보존 게시
    └ short/continuous preview → driver.rs: params·일봉 필요 간격 검증
        ↓ 한 전략의 가격관측 방향 + 이전 완료 OHLC context
sequence/consecutive.rs → context.rs: 미보유 연속 상승 후보의 활성 필터 AND 확인
        ↓ raw 매수 → ReplaySession guard/risk·체결/차단 → 실제 보유 피드백
현재 일봉 OHLC → on_completed_candle → 다음 후보의 완료 context
        ↓ 선택 entryFilterPreparation (수량 산정 atrPreparation과 별도)
공통 연구 결과 / A-B: params·서버 후보 진단 보존
```

실시간의 약10초 가격 관측과 replay의 선택 봉 종가는 일수와 다르다.
ATR/장기 MA는 검증된 이전 완료 일봉을 별도로 사용하고 활성화된 비일봉
replay는 거부한다. live 일봉 재조회·실패·시장 날짜 변경은 그 context만
교체/무효화하며 기존 가격 관측열·보유 청산을 초기화하지 않는다.
누적 변화·ATR 하한은 이상, MA 비교는 엄격히 큼이며 미준비는 신규 진입만
보류한다. 후보 거부 수는 중복될 수 있고 통과는 실제 체결 수가 아니다.
모든 새 필터가0인 요청/저장값은 진단 생략을 중립 비활성으로 표시하며,
활성 필터의 이전 응답에 진단이 없을 때만 준비 미확인 경고를 표시한다.
상세 계약은 [IPC v13](ipc-commands.md), 사전 고정 후보·비용/노출 해석은
[연구 보고서](research/consecutive-filters-20261018/report.md)를 따른다.

### MA 교차의 가격 관측과 이전 완료 일봉4필터

```text
maCrossEntryControls.tsx → local4필드/raw/기울기-기존 long_period 관계 검증
    ├ scoped 저장 → configuration.rs strict 검증·기존 설정 게시
    └ short/continuous preview → driver.rs strict 검증·활성 필터 비일봉 거부
ma_cross.rs: 기존5/20 native 관측 MA·이전 MA → 골든크로스 후보
    ↓ ma_cross/context.rs: 검증된 이전 완료 일봉4조건 AND
    ↓ 통과 Buy → 기존 공통 guard/실제 소유 검사·risk·pending·체결
현재 일봉 판단/피드백 뒤 on_completed_candle → 다음 후보의 완료 context
    ↓ entryFilterPreparation (+ 선택 slopeRejections/bandwidthRejections)
maCrossEntryPreparation.tsx / 현재 연구·A/B: 단위·준비·후보/거부/통과 표시
```

기본 short5/long20은 입력 가격 관측 수이며 live 약10초 관측과 선택 replay
봉 종가는 기간이 다르다. 기존 교차·Sell·매 관측 prevMA 갱신은 유지하며
거절한 골든크로스는 소비하고 다음 관측에 되살리지 않는다. 후보는 기존
공통 guard의 실제 보유 검사 전이고 준비/필터 통과를 미보유나 체결로 세지
않는다. 잘못된 optional runtime 값은 custom 기존 기간·Sell을 보존하고
신규 Buy를 차단한다. 네 필터 모두 누락/0이면 새 진단을 생략한다.

새 추세·기울기·ATR·밴드폭은 모두 현재를 제외한 완료 일봉 OHLC만 쓴다.
추세는 후보 현재가>이전 N종가 평균이며 기울기는 이전 long_period 평균과
그 한 일봉 전 평균의 변화율 하한이다. ATR은15봉의 TR14 산술평균/직전
종가, 밴드폭은20종가의4σ/평균 비율이다. 준비 요구는 활성 조건의
N/long_period+1/15/20 중 최대이고 기울기 활성 long_period는1..511이다.
완료 context는 최대512개다. 충분자료의 ATR0/폭0은 MA에서 준비 완료 후
양수 임계값 미달이고 Consecutive의 기존 zeroAtr 미준비 정책과 구분한다.

live coordinator는 기존 scope·generation·시장 날짜 gate로 검증 일봉을
apply/invalidate한다. 재조회/실패로 기존 교차 관측열·Sell을 지우지 않는다.
historical 가격-only 초기화는 일봉 인증을 무효화하고 native 분봉 seed는
교차만 준비하며 별도 검증 일봉 context를 보존한다. 재구성은 기존 교차
가격을 재해석한 뒤 기존 context를 넘겨 진단 카운터를 재설정하고 실제
설정 게시의 generation 변경은 별도 일봉 재검증을 요구한다.

공통 completed_daily4함수는 순수 계산만 소유하고 각 전략의 lifecycle과
후보 정책을 합치지 않는다. 선택 slope/bandwidth 거부 필드는 MA에서만
직렬화하고 Consecutive는 생략한다. UI는 과거 누락을0으로 추정하지 않고
비활성/활성 진단 미확인을 구분하며 수량 산정 ATR과 분리한다. 계약은
[IPC v17](ipc-commands.md), 사전 설계와 실제 실행 상태·한계는
[연구 보고서](research/ma-cross-filters-20261020/report.md)를 따른다.

### FailedBreakout의 이전 완료 자료와 실제 소유 보호

```text
strategyMetadata.ts → failedBreakoutControls.tsx: 기준·선택5숫자·raw/수익 보호 쌍 검증
    ├ configuration.rs: 같은 scope 설정 검증·저장/게시·보유 보호 보존
    └ short/continuous → driver.rs: 엄격 params·완료 고가/ATR/거래량 일봉 gate
history CompletedDailyBar → initialize_daily_bars: 가격 seed와 별도 완료 context
    ↓ on_tick: 이전 가격관측/완료 고가 + ATR/거래량 진입 확인
ReplaySession 실제 소유·pending / live exact 소유 피드백 → 후보 기준 확정
    ↓ 실패 → 관측 최고가 수익 보호 → 보유 관측 한도: 실제 잔량 Sell 후보
판단·체결 피드백 뒤 on_completed_daily_bar → 다음 판단의 완료 context
    ↓ entryFilterPreparation
strategyResearchPanel.tsx → failedBreakoutPreparation.tsx / current·A/B 요약
```

기본20/0.5의 이전 가격관측 최대값과 floor 문턱·포함 비교를 유지한다.
선택 완료 고가는 이전 N완료 일봉 고가이며, ATR은 이전15봉의 TR14 평균과
기존 % 문턱 중 큰 폭을 적용한다. 충분한 자료의 ATR0은 준비 완료다.
거래량은 직전 완료량/그 이전20봉 평균으로 이전21봉이 필요하며 현재 봉의
고가·저가·거래량과 실시간 누적량을 자신의 진입 확인에 쓰지 않는다.
엄격 파서가 보존한 `None`은 검증된0과 다르며 평균0은 별도 미준비다.

가격 관측·실제 소유·pending 후보·완료 자료는 별도 상태다. live 조회 실패나
시장 날짜 변경은 완료 context를 무효화하고 보유 청산을 유지한다. 같은 scope
재구성은 확정 기준·나이·관측 최고가·무장을 보존하며 완전 청산 때 보호 상태를
비운다. `protection.rs`의 v2 checkpoint는 이 상태를 원자 복원하고 v1의
미확인 나이/고점/무장을 꾸미지 않는다. 보유 관측 cap 활성 상태에서 나이를
모르면 다음 보유 관측에 보수적 Sell 후보를 낸다.

현재 공통 driver의 engine은 v23이다. 거래량 필터가 활성일 때 원문 거래량의
미확인/검증된0을 event fingerprint에 추가한다. 기존 전략/비활성 입력의
event fingerprint 구성은 유지하며 최종 inputHash에는 현재 v23도 포함한다.
controls와 preparation은 진입 준비 ATR·수량 산정 ATR·후보 통과·실제 체결을
구분하며 저장 결과에 진단이 없거나 지원하지 않는 형식이면 미확인으로 표시한다.
일봉 연구의 관측 수와 live 입력 관측 수를 같은 보유시간으로 해석하지 않는다.

### VolatilityExpansion의 이전 완료 범위·시장일 관측과 실제 보유 보호

```text
volatilityExpansionControls.tsx → Page.tsx: 기존3/선택3필드 raw·stored/수익 보호 쌍 검증
    ├ configuration.rs: strict 저장·같은 scope 보유 보존 게시
    └ short/continuous → driver.rs: strict params·기존 일봉 전용·현재 engine v23
live daily ticket → manager/live_history → dated apply 훅
    ↓ 검증된 이전 N완료 일봉 고저 범위 / 새 시장일만 당일 관측 초기화
breakout.rs 공개 facade → volatility_expansion.rs + params/context/protection
    ↓ 미보유: 당일 범위 > 이전 평균×배수 AND 현재가 > 당일 시가
ReplaySession/live exact 소유·pending → 실제 q/native 평균가·v1 보호 metadata
    ↓ 보유: 원래 손절 → 보유 관측 최고가 수익 보호 → 보유 관측 cap
판단/실제 체결 피드백 뒤 현재 완료 범위 게시 → 다음 판단의 context
    ↓ volatilityExpansionPreparation (전용12필드)
TS 미러 → strategyPreviewPanel → strategyResearchPanel → 현재/A-B 준비·설정 요약
```

이전 범위는 최대512개의 완료 고저 차이며 0범위도 평균 일수에 포함한다.
당일 범위·상승 방향은 모두 엄격한 초과다. 배수0도 양의 당일 범위가 필요하고
원래 손절0은 평균가 이하 청산이다. 새 수익 보호 쌍/보유 관측3개만 누락/0 비활성이다.
일봉 replay는 D의 완성 OHLC로 D종가 신호를 판단하고 nextOpen이면 다음 관측
시가에 체결한다. 현재 완성 범위는 판단 뒤 이전 범위 ring에 게시하며 봉 내부
최초 발동·고저 순서·실제 장중 체결을 증명하지 않는다.

live는 검증된 ticket 시장일의 첫 관측 가격을 시가 대용으로 쓰고 이후 관측 가격의
고저만 추적한다. 거래소 시가·당일 전체 고저를 가정하지 않는다. 같은 날 완료 자료
재조회는 이전 범위만 교체하며 당일 관측을 지우지 않고, 검증된 새 시장일의 충분한
자료만 당일 관측을 초기화한다. 무효화·실패·늦은 legacy warmup은 보유 보호와
이미 관측한 당일 범위를 보존하되 신규 매수를 보류한다.

실제 양수 체결의 후보 증거로만 나이를0으로 확정하고, 이후 보유 관측부터 센다.
물리적 pending에 원래 증거가 없다면 억제된 신호로 새 나이를 만들지 않는다.
최고가는 실제 보유 중 관측 가격만 쓰며 거절·부분 체결·같은 scope 재설정에도
알려진 나이/고점/무장을 보존한다. 나이 미확인·cap 활성은 다음 보유 관측에
보수적 잔량 Sell 후보를 낸다. 공통 guard/risk·수량 clamp는 그대로 적용된다.

전용 진단의 평가 관측은 보유+미보유 후보로 나뉘며 미보유 후보는 준비 보류→범위
거부→방향 거부→통과로 중복 없이 집계한다. 후보 통과·실제 체결·수량 산정 ATR은
별개다. UI는 진단 누락/손상·지원하지 않는 분류를0이나 준비 완료로 대신하지 않는다.
[연구 보고서](research/volatility-expansion-policy-20261022/report.md)와
[작업 기록](completed-history.md#task-volatility-expansion-policy-20261022)은 실제 검증 범위를 별도로 기록한다.
생산36연속/432별도분기 기록468원장과 그중 v21의390전용 진단은 독립 감사 대상이며,
분할36개는 생산 assertion·저장 원장 hash 연결이다. 대체 원장을 독립 재실행/정산한
것으로 세지 않는다. P2-09의 자동 구현·일봉 연구와 실제 장중 최초 발동/체결 자료
게이트를 구분하며 후자는 미완료다.

### StrongClose의 검증된 시장일·완료 일봉과 실제 보유 보호

```text
strongCloseControls.tsx → Page.tsx: raw/stored 선택4필드·수익 보호 쌍 검증
    ├ configuration.rs: strict 저장/게시·같은 scope 보유 보호 보존
    └ short/continuous → driver.rs: strict params·기존 일봉 전용·현재 engine v23
live daily ticket → manager/live_history → dated apply 훅
    ↓ StrongClose: max(1,추세N) 완료 자료 / 검증된 새 시장일 조건 seed
breakout.rs 공개 facade → strong_close.rs + params/context/protection
    ↓ 미보유 전일 조건 + 현재가 > 이전 N완료 종가 평균 (선택)
ReplaySession/live exact 소유·pending → 실제 q/native 평균가·보호 metadata
    ↓ 보유: 원래 손절 → 관측 최고가 수익 보호 → 보유 관측 cap
판단/실제 체결 피드백 뒤 현재 완료봉 게시 → 다음 판단의 context
    ↓ entryFilterPreparation → strongClosePreparation.tsx / current·A/B 요약
```

기존 기준3/손절3과 유효 평탄봉 통과를 유지한다. 손절0도 실제 평균가 이하
청산이며 새 네 옵션의 누락/0만 비활성이다. 추세 context는 최대512개 이전
완료 일봉이며 현재 관측 고가·종가를 미리 넣지 않는다. generic 일봉 replay는
D-1조건→D종가 신호→D+1관측 시가(nextOpen)이며 live 첫 적격 관측과 다르다.

StrongClose는 옵션0이어도 완료 일봉 coordinator에 참여한다. manager가 기존
profile/scope/config/generation/시장 날짜·OHLC/freshness를 확인한 뒤 ticket의
시장일을 전달한다. dated 기본 훅은 기존 apply에 한 번 위임하며 StrongClose와
VolatilityExpansion은 각각 이 훅을 override한다. StrongClose는 전일 조건 seed/소비를,
VolatilityExpansion은 새 시장일 당일 관측 open/high/low 초기화와 같은 날 범위 보존을 소유한다.
새 시장일의 유효 자료만 전일 조건을 seed하며 같은 날 재조회는 소비한 조건을
재무장하지 않는다. 무효화·실패·늦은 legacy 초기화에도 날짜 소비와 실제 보유
보호를 유지한다. 날짜를 OHLC hash나 호스트 날짜로 추정하지 않으며 flat 재시작
제한이나 날짜별 주문 quota를 추가하지 않는다.

매수 후보·주문 pending은 실제 소유와 별개다. 최초 실제 양수 체결 뒤에만 보유
나이를0으로 만들고 다음 보유 관측부터 센다. 관측 최고가는 실제 보유 중 가격만
사용하며 평균가 대비 무장 뒤 되밀림을 검사한다. 거절·부분 체결·같은 scope
재설정은 알려진 나이/고점/무장을 보존하고 조건이 유지되면 실제 잔량으로 다시
Sell 후보를 낸다. strict v1 kind=strongClose checkpoint는 미확인 보호를 추정하지
않으며 나이 미확인·cap 활성은 다음 보유 관측에 보수적으로 청산을 제안한다.

기록 정산·연속/별도 분기 연구는 [연구 보고서](research/strong-close-policy-20261022/report.md),
실제 검증 범위는 [작업 기록](completed-history.md#task-strong-close-policy-20261022)을 따른다.
완료 일봉 live 교정의 fixture와 이미 본 과거 자료의 후보 성과를 구분한다.

### RSI 실제 소유·선택 추세와 보유 보호

```text
rsiControls.tsx → shared decimal/유한수 helper + local3필드 타입/범위/raw 검증
    ↓ Page.tsx optional 원형 보존·저장/두 preview 차단
    ├ configuration.rs → strict 검증·기존 보유 보존 저장/게시
    └ driver.rs → strict 검증·동일 ReplaySession (현재 engine v23)
classic.rs 공개 facade → classic/rsi.rs + params
    ↓ 기존 simple RSI/prevRSI 매 관측 갱신·이전 입력가격 추세
    ↓ flat30상향 Buy / held stop → cap → 원래70하향 Sell (실제 잔량 전량)
기존 guard/risk·소유 clamp·pending·체결 → exact q/native avg + kind=rsi metadata
    ↓ 기존 params/report → 현재/A-B 설정 요약·옵션/기존 엔진 차이 안내
```

기본14/30/70과 period 변화의 상승/하락 단순평균을 유지하며 Wilder 방식으로
바꾸지 않는다. 하락평균0은 횡보도100이다. Buy는 prev<=oversold/current>
oversold, 원래 Sell은 prev>=overbought/current<overbought이고 기존 Buy
분기의 우선순위를 유지한다. 매 관측 prevRSI를 갱신하므로 소유·필터·guard
거절 뒤 옛 교차를 재시도하지 않는다. 신호는 보유/원가를 만들지 않는다.

실제 소유 수량/native 평균가만 feedback으로 갱신하고 모든 held Sell은
실제 잔량을 요청한다. 설정 수량과 다른 ATR 수량/부분 체결을 고려한 명시적
계약이며 공통 clamp/guard/risk는 유지한다. 손절과 보유 cap은 조건이 지속되고
잔량이 있으면 재후보를 만들지만 원래 RSI 하락 교차에는 같은 latch를 추가하지
않는다. stop→cap→cross 우선이며 RSI/추세 미준비·손상 optional의 신규 진입
차단은 유효 보유 보호를 막지 않는다. RSI stop0은 비활성이다.

선택 추세는 current 제외 이전 N입력가격이다. 일봉/분봉 native RSI warmup은
기존대로 유지하며 live 최초 관측은 추세 seed만 비우고 실제 Nquote를 모은다.
약10초 live N관측과 선택 replay N봉은 기간이 다르고 완료 일봉 검증 context와
구분한다. readiness는 max(period+1,N+1), 추세 ring은512개까지다. 실제 양수
체결에 age0을 만들고 다음 보유 관측부터1로 누적하며 off/sameqty/partial/
warmup/reconfigure로 줄이지 않는다. 근거 없는 복원 보유는 unknown, 활성 cap은
다음 관측 보수적 매도 후보다. v1 kind=rsi origin/known metadata를 검증하고
다른 kind를 거부한다.

같은 scope 설정은 보유·원가·age/origin·live 추세를 보존하며 RSI period가
바뀔 때만 잔존 가격에서 이전 RSI를 재계산한다. reset은 전체 종목 상태를
지운다. 기존 observation8함수의 기계 동작만 재사용하며 RSI 계산/교차·보호
정책은 전략에 남긴다. 새 endpoint/DTO 없이 기존 params·report/A-B를 사용하고
종가 신호/다음 시가 갭·차단·부분 체결 때문에 손실/실보유시간 상한을 보장하지
않는다. 계약은 [IPC v18](ipc-commands.md), 실행 상태와 비용/표본 한계는
[연구 보고서](research/rsi-policy-20261022/report.md)를 따른다.

### Momentum 소유 피드백과 선택 진입 교차

```text
momentumEntryControls.tsx → shared/lib::parseDecimalDraft / isFiniteNumberInRange
    ↓ local enum/범위/crossing 간격≤threshold 검증 + raw 소수 초안 유지
Page.tsx: 두 새 params의 원형 보존
    ├ scoped update_strategy → configuration.rs: strict 검증·보유 보존 게시
    └ short/continuous preview → 공통 driver: strict 검증·기존 ReplaySession
classic/momentum.rs: 가격 관측/이전m/armed/retry_candidate ≠ 실제 owned_quantity
    ↓ flat level/crossing 매수 후보 또는 보유 negative level 매도
공통 guard/risk·pending·체결 → exact 소유 수량 피드백 → 잔여 보유 판단
    ↓ 기존 report + params → 현재 연구 결과/A-B의 mode·%p·조건 차이
```

기존 level은 `m>=T`/`m<=−T`를 유지한다. crossing은 이전 `m<T`에서
현재 `m>=T`가 될 때 후보를 만들며, `m<T`에서 취소하고 `m<=T−간격`에서
재무장한다. T5·간격1%p에서 `4<m<5` 관측은 취소만 하며 새 무장을 만들지 않는다.
미체결 후보는 조건 유지 중 재시도할 수 있지만 동일0 수량/nextOpen 대기를
체결로 세지 않는다. 실제 양수 수량으로 후보를 소모하고 부분 매도 뒤 잔량도
음의 level 청산을 계속 평가한다. provider 매도 수량 제한은 기존 공통 경계다.
동일 params는 후보를 보존하고 params 변경은 보유/유효 가격을 남긴 채
이전 모멘텀·무장을 재seed해 옛 후보를 해제한다. live 약10초 quote와 선택
replay 봉 종가의 관측 단위는 같지 않으며 level의 유효 간격은 미사용이다.
새 IPC/응답 DTO 없이 기존 params 저장·미리보기/A-B 경로를 사용한다.
상세 계약은 [IPC v14](ipc-commands.md), 실제 경로/후보 비교와 한계는
[연구 보고서](research/momentum-feedback-20261020/report.md)를 따른다.

### Deviation 소유 피드백·진입 조건·보유 보호

```text
deviationControls.tsx → shared/lib::parseDecimalDraft / isFiniteNumberInRange
    ↓ local 모드·필드 범위/기본값·raw 초안 검증
Page.tsx: 네 optional params 원형 보존
    ├ scoped 저장 → configuration.rs: strict 검증·보유 보존 게시
    │   └ 성공 → 같은 scope epoch + 제출 초안 identity일 때만 편집 map 정리
    └ short/continuous preview → 공통 driver: strict 검증·ReplaySession
classic/deviation.rs + params/state: 관측/교차 후보 ≠ 실제 owned_quantity/native avg/보유 나이
    ↓ flat level/하향 crossing + 선택 직전 N관측 추세 진입
    ↓ held 손절 → 최대 보유 관측 → 고이격 level 청산
공통 guard/risk·pending·owner clamp → exact 수량/native avg + 보호 metadata 피드백
    ↓ 기존 report/params → 현재 결과·A/B의 진입/추세/보유 관측/손절 요약
```

기존 이격도 MA는 현재 가격을 포함하고 inclusive 매수/매도 임계값을 유지한다.
하향 crossing은 이전d>buyT·현재d<=buyT에서만 새 후보를 만들며,
조건이 유지된 동일0/pending/거절은 실제 체결이 아니므로 재시도할 수 있다.
상회하면 취소하고 실제 양수 체결로 후보를 소모한다. strict 준비 자료는
관측만 seed하며 가상 체결·진입 후보·보유 나이를 만들지 않는다.

선택 장기 추세는 현재 제외 직전 N가격이다. replay는 엄격한 이전 봉으로
준비하지만 live 최초 관측은 별도 추세 버퍼를 비우고 실제 N관측을 모은다.
일봉/1분봉 warmup을 약10초 live cadence로 인증하지 않으며 검증된 완료 일봉
context와도 구분한다. 기존 이격도 MA warmup은 유지한다.

보유 나이는 첫 실제 양수 체결 뒤 평가부터 옵션 비활성 중에도 누적한다.
같은 수량·부분 매도·warmup·설정 변경으로 초기화하지 않으며 exact owner
metadata로 복원한다. 근거 없이 복원된 양수 보유는 나이 불명이고 최대 보유가
활성이면 다음 관측에 보수적 매도 후보를 만든다. 손절/관측 한도는 실제 잔량
전량을 요청하지만 기존 고이격 level은 설정 수량을 유지하고 공통 제한을 따른다.
손절은 native 평균가 대비 현재 관측 조건이며 nextOpen 갭·비용·FX·미체결을
포함하는 손실 상한이나 체결 보장이 아니다. 새 IPC/응답 DTO는 없다.
상세 계약은 [IPC v15](ipc-commands.md), 고정 후보와 비용·표본 한계는
[연구 보고서](research/deviation-policy-20261020/report.md)를 따른다.

### MeanReversion 실제 소유·선택 청산·관측 보호

```text
meanReversionControls.tsx → shared decimal/유한수 helper + local 모드/정수 범위/raw 검증
    ↓ Page.tsx: optional3개 타입 보존·저장/두 preview 실행 차단
    ├ scoped 저장 → configuration.rs: strict 검증·실제 보유 보존 게시
    └ short/continuous preview → driver.rs: strict 검증·단일 ReplaySession
mean_trend.rs 공개 facade → mean_reversion.rs + params/state
    ↓ 미보유: strict price<현재 포함 lower + 선택 price>이전 N평균
    ↓ 실제 보유: native 손절 → 보유 관측 한도 → strict price>상단/중심선
기존 guard/risk·pending·owner clamp → exact 수량/native avg + v1 보호 metadata
    ↓ 기존 report/params → 현재 결과·A/B의 청산/추세/보유 관측/기존 손절 요약
```

밴드는 현재 관측을 포함한 최근 period의 평균·모집단 분산을 사용한다.
기본 period20/std_dev2/stop5와 strict 매매 경계를 유지하며 선택 중심선도
같은 현재 포함 평균을 엄격히 상회해야 한다. 기존 손절0은 비활성이 아니라
native 원가 이하 조건이고 설정 수량을 요청한다. 최대 보유만 실제 잔량
전량을 요청하며 밴드 청산은 설정 수량이다. 관측 조건은 nextOpen 갭·비용·FX나
pending을 포함한 손실 상한 또는 체결 보장이 아니다.

보유는 신호로 바꾸지 않고 exact 실제 수량/평균가 피드백으로 갱신한다.
진입 origin 뒤 실제 양수 체결은 나이0을 만들며 다음 보유 관측부터 증가한다.
옵션 off 중에도 누적하고 같은 수량·부분 매도·warmup·설정 변경으로 지우지
않는다. origin/유효 metadata 없는 복원 보유는 나이 불명이며 활성 상한은
다음 관측에 보수적 매도 후보를 만든다. 동일 params는 후보를 보존하고
params 변경은 보유·나이·live 추세를 남겨 가격열을 새 period로 제한하며
미체결 진입 후보를 해제한다. reset은 기존 가격/추세 버퍼를 유지하며 보유
수량·평균가·나이·진입 후보를 정리한다.

추세는 현재를 제외한 이전 N관측이다. live 첫 관측은 추세 seed만 비우고
실제 N개 quote를 모아 다음 관측부터 확인한다. 일봉 historical seed와
실시간 약10초 cadence를 섞지 않는다. 기존 분봉 initializer는 no-op이므로
1분 preview는 사전 분봉을 밴드·추세 준비로 인증하지 않고 평가 관측부터
준비한다. readiness는 max(bounded period, N+1)를 요구하며 N512일 때
추세 버퍼512개와 누적513관측 준비를 구분한다. period 기본20·N0은
20관측 준비다. 일봉63봉·live63관측·분봉63관측은 같은 기간이 아니다.

Deviation/MeanReversion의 공통 observation helper는 정수·나이·codec·추세
기계 동작만 재사용한다. 전략 kind·손절0 의미·밴드/후보·reset·분봉 warmup은
각 전략이 소유하며 서로 다른 checkpoint는 복원하지 않는다. 새 IPC/응답 DTO
없이 기존 params와 준비 수치/연속 ledger를 사용한다. 상세 계약은
[IPC v16](ipc-commands.md), 사전 후보·원장·표본 한계는
[연구 보고서](research/mean-reversion-policy-20261020/report.md)를 따른다.

### TrendFilter의 현재 포함 MA와 실제 소유 보호

```text
configuration strict 검증 → mean_trend::TrendFilterStrategy
    ↑ exact 소유 원장 → OrderManager::apply_strategy_ownership
    │ sync actual 수량/native 평균 → pending → cold metadata restore
    ↓ 현재 포함 가격 MA와 보유 관측/관측 최고가·수익 무장
장기 이탈 확인 → 수익 되밀림 → 보유 한도 → 실제 잔량 Sell 후보
    ↓ 공통 guard/risk·생산 replay 체결 → 실제 소유 피드백
```

현재 포함200/5/20과 strict 진입, 세 MA 준비 뒤 장기 이탈을 유지한다.
선택 수익/보유 보호는 MA 준비 부족에도 평가한다. warmup은 지표만 준비하며
소유·나이·최고가·무장을 만들지 않는다. reset은 가격 버퍼를 보존하고 실제 소유를
초기화한다. 재시작/과거 재적재/핵심 MA 기간 변경은 이탈 연속값을0으로 만든다.
동일 프로세스 청크·동량/부분 매도는 연속값과 보호 증거를 보존한다. strict v1
checkpoint는7필드를 원자적으로 검증하며 양수 보유·나이 불명도 Some을 반환해
반복 feedback이 cold restore를 다시 적용하지 않게 한다.

`strategyPolicyControls.tsx`는 페이지 정책 조립을, `trendFilterControls.tsx`는
7필드 raw/stored 초안·범위·수익 보호 쌍·단위·legacy 미확인을 소유한다. 저장과
단기/연속 preview의 strict 계약, 현재/A-B params와 지연 응답 초안 보존을 함께
유지한다. 후보 신호는 공통 guard나 실제 체결을 보장하지 않는다.

### 자동 주문 실행과 계좌 게시 경계

```text
IPC/Web start 준비 → manager generation/revision + OrderManager 실행 epoch
    ↓ 검증한 profile·scope·client snapshot 고정 → running=true
daemon/fence::capture_cycle (running → manager → OrderManager)
    ↓ 고정 provider 조회 (잠금 밖) → 현재 context 재검증
전략 tick → 종목명/실제 포지션 조회 → context 포함 submit_signal_shared
    ↓ 준비 후 OrderManager 잠금에서 epoch/revision/scope/profile 재검증
guard/submitting 예약 → 예산 예약 저장 → 고정 provider 전송·재시도
    ↓ 정지/재시작 뒤에도 원래 scope의 접수·pending·예산 추적 유지
주문번호 체결 조회 (고정 snapshot, 잠금 밖)
    ↓ 현재 scope/profile/인증 + 저장 주문 TR-ID의 투자 모드 재검증
실제 체결·종료 반영 (출처 불명·모드 불일치는 보류 + health 진단)
```

성공한 설정 저장은 manager → OrderManager 잠금에서 새 revision을 게시한다.
저장 실패에는 revision을 바꾸거나 기존 인스턴스를 재빌드하지 않는다.
정지·같은 scope 재시작도 epoch를 바꾸므로 이전 quote·신호·전략 상태
복원은 새 실행에 적용하지 않는다. 예약 전 폐기는 guard·예산을 소비하지 않으며,
이미 예약한 요청은 정지로 취소되었다고 간주하지 않는다.

프로파일 적용은 먼저 실행을 무효화하고 자료 로드 후 같은 manager → OrderManager
경계에서 scope/client 교체·tracker 초기화·전략 설정을 게시한다. 일반·수동 holdings는
아래 공통 게시 경계로 최초 요청의 identity와 포지션 버전을 재검증한다. 체결 조회는
전략 epoch보다 실제 계좌·인증의 연속성을 확인하므로 같은 계좌의 실제 체결을
재시작만으로 버리지 않으며, 다른 계좌의 지연 응답은 적용을 보류한다.
KIS pending은 저장 TR-ID로 확인한 실전/모의 출처가 현재 client와 같아야 한다.
출처가 없거나 알려지지 않았거나 모드가 다르면 조회 후보에서 제외하고 직접
체결과 체결 조회의 종료 상태 반영도 보류하여 포지션·예산을 보존하고 체결 동기화
health에 남긴다.

### 잔고 조회와 tracker 게시

```text
IPC 일반 잔고 / lib.rs 갱신 / IPC·Web 시작 복원 / 수동 주문 준비
    ↓ OrderManager::begin_holdings_query[_for_snapshot]
scope·epoch·client/profile·설정 lease + 시장별 최신 조회/변경 UUID 캡처
    ↓ 잠금 밖 provider await → 수량·가격 파싱
OrderManager::publish_holdings: 현재 identity·lease·조회/변경 버전 재검증
    ↓ KR/US 동시 응답은 양쪽 검증 완료 후 함께 교체 (실제 빈 목록/0수량 포함)
tracker 게시 → 시작 경로의 전략 복원 또는 background 성공 이벤트
```

조회 중 계좌 A→B→A, 정지/재시작, 인증·투자 모드 변경, 설정 저장,
더 최신 조회 또는 체결·포지션 교체가 발생하면 이전 응답을 버린다. 시세만
바뀌는 것은 보유 변경으로 보지 않는다. 게시용 요청과 별도인 ReadOnly gate는
IPC broker holdings와 Web 잔고 응답의 identity를 검증하며 tracker나 최신 게시
조회 번호를 바꾸지 않는다. 계좌 전체 tracker는 증권사의 관측값으로 유지하며
확인된 체결 delta를 다시 더하지 않는다. 소유 전략의 수량과 원가는 별도 원장으로
관리하고 체결 뒤에는 전체 잔고를 재조회한다.

### 전략 설정 저장과 보유 상태 보존

```text
IPC/Web 전략 수정 → trading/configuration.rs의 작업 소유 task
    ↓ strategy_update_lock / 생산 constructor로 유효 대상 정규화
manager → OrderManager: 미완료 신호·보유 대상·예약 주문·계좌 identity 검증
    ↓ Weak 편집 예약: scope의 전략 tick / 대상 주문 예약 / 수동 holdings 교체 보류
잠금 밖 StrategyStore 저장 (기존 전략 인스턴스·revision 유지)
    ↓ manager → OrderManager: profile/client/scope·실제 보유 재검증
같은 ID/scope 전략 설정 갱신 → 기존 보유 보호·유효 관측 보존 → 새 revision 게시
    ↓ 작업 종료·Weak 예약 해제 → daemon 짧은 대기 후 재개
```

저장 전 또는 저장 자체의 실패는 기존 runtime을 유지한다. 첫 저장 오류도 교체 후
오류일 수 있으므로 저장 후 검증 실패와 함께 원래 저장값을 복구한다. 복구까지
실패하면 영속화 장애로 주문을 차단한다.
IPC/HTTP 호출자의 대기 취소가 저장과 게시 사이를 끊지 않도록 독립 task가 끝까지
처리한다. 내부 보유 보호 또는 실제 tracker 보유가 있는 대상 제거·국내외 시장
변경은 저장 전에 거부하고, 다른 전략·신규 대상에 공용 tracker 보유를 복사하지
않는다. 프로파일 게시는 동일 계좌 문자열이어도 새 전략 인스턴스를 구성한다.

### 일반 전략 일봉 replay

```text
strategyPreviewPanel.tsx → preview_strategy → strategy_preview/generic.rs → driver.rs
    ↓ historyCandles 초기화 / 평가 candles 별도 검증
ReplaySession::begin_bar — 이전 종가 신호의 시가 체결·연구 보호 청산
    ↓ sync_position — 체결된 수량·평균가 피드백
Strategy::on_trading_day_start(symbol, open) — 시가만 공개
    ↓ Strategy::on_daily_close_tick(symbol, completed OHLC, volume) — 종가 평가
ReplaySession::process_close — 종가 체결 또는 nextOpen 보류·mark/equity
    ↓ sync_position — 미체결/차단 뒤에도 실제 보유 snapshot 피드백
Strategy::on_completed_candle — 다음 평가일의 과거 상태 준비
    ↓
preparation / atrPreparation / raw 신호 / backtest / 재현 메타데이터 → 연구 UI
```

검증된 동일 주기 사전자료는 전략 초기화와 별도로 위험 지표 ATR 준비에
사용한다. 사전자료는 주문·평가 수익률에 포함하지 않으며 ATR 준비 진단은
전략 지표 준비와 구분한다. 선택적 ATR 수량 산정이 꺼져 있으면 준비 부족으로
신규 매수를 추가 차단하지 않는다.

`D`/`1d` cadence는 `dailyCloseWithDayBoundary`다. 강한 종가와 변동성 확장은
이 간격만 지원하며 날짜 전환에 보유 포지션을 reset하지 않는다. 완료일 조건을
다음 평가일에 사용하는 강한 종가도 선택한 sameClose 또는 다음 관측 봉 nextOpen 가정을 따른다.
nextOpen 주문 수량은 실행 시가와 이전 완료봉 ATR로 검증하고, 마지막 신호는 미체결로 남긴다.
연구 보호 청산은 전략 원시 신호와 별도이며, 원가 기준 손절·익절의 시가 갭 또는
선택한 stopFirst 봉 내부 근사를 사용한다. OHLC만으로 실제 체결 시각·순서를 검증하지 않는다.
live 현재가 polling과 전용 LTH replay는 이 generic 완료봉 흐름을 사용하지 않는다.
Generic LTH는 기본/접미 ID 모두 factory 실행 전에 명시 거부한다. 입력 시각 기반
전용 LTH 커맨드의 provider/profile 계약을 안내하며 제공봉 입력을 네트워크
조회로 자동 전환하지 않는다. SOXQ 연구 `runner.rs`는 지원 24실행과 LTH의
예상 거부 2건(`rejectedRuns`)을 분리하고 다른 오류에서는 전체 실행을 실패시킨다.

### LTH 분봉 표본과 일봉 진단

```text
leveragedTrendHoldEditorPanel.tsx → useLeveragedTrendHoldEditorModel.ts
    ↓ leveragedTrendHoldPreviewPanel.tsx / US1m useLthResearchJob.ts
    ↓ US1m lth_research + lth_runtime (reserve → run(await) / cancel) / KR·day 호환 preview
    ↓ strategy_preview.rs → lth_fetch.rs (profile/account·자료 연결)
    ↓ US1m lth_collection.rs → lth_regular.rs / KR·day 기존 조회
    └ 성공 collectionSummary → lthCollectionSummaryPanel.tsx (실패 상세 미공개)
1d → 가격 차트 진단 (합성 장중 tick·전략 실행 없음)
1m → 이전 완료 일봉 맥락 / 실제 분봉 관측 분리
    ↓ leveraged_trend_hold/preview.rs의 Open/Signal/Close driver
ReplaySession begin_bar → 포지션 피드백 → timed 전략 신호 → process_close/mark
    ↓ 실제 잔여 수량·평균 체결가 snapshot 피드백
replay.assessment → strategyResearchPanel.tsx
    ↓ dailyDiagnostic 또는 notEvaluable / 과거 assessment 누락
성과 표시·A/B 저장 및 비교 차단
```

일봉 맥락은 `dailyContextBars`, 장중 관측은 `intradayBars`로 구분하고
LTH `warmupCount`는 0이다. 유효한 분봉 표본은 `sampleOnly`이며 기간 전체
성과 검증을 뜻하지 않는다. 현재 시각·세션은 `unverified`, `lookAheadSafe`는
false다. SOXQ 2026-07-06~10-02의 실제 분봉과 거래소 시간대/DST·세션 검증은
P1-05의 미완료 항목으로 남아 있다.

P2-14의 직전 코드 기본 모드 호환과 QQQ 체결 모델 비교는
[연구 보고서](research/replay-execution-20261018/report.md), 구현·검증 범위는
[작업 기록](completed-history.md#task-replay-execution-model-20261018)을 따른다. 이 비교를
장중 경로·실제 체결 또는 장기 연속 운용 검증으로 확대하지 않는다.

### LTH 분봉의 별도 시각·관측 슬롯 진단

```text
preview_leveraged_trend_hold_for_profile: provider I/O 전 referenceAsOf 고정
    ↓ 기존 profile/account·1m count 유지
US1m lth_regular::prepare → instant/중복·NY 계획 정규장 전체봉·cutoff·가격·tail 채택
    ↓ 동일 채택 cohort → Open/지표/LTH/Replay 및 원본 라벨/OHLCV 차트
실행용 timed 라벨 + 공급/채택 수 → lth_regular::assessment / lth_preview_assessment (1m만)
    ↓ minute_time::parse_minute_instant (generic 정규화와 구문만 공유)
minute_timing::diagnose_minute_timing → assessment.minuteTiming (선택)
    ↓ US 실행 근거는 선택 executionClock, pure 일반 평일창 진단은 실행과 독립
strategyResearchPanel → LthMinuteTimingPanel 현재/A-B·legacy 누락/버전 차이
```

진단은 준비 label만 최대512개 읽으며 replay 관측을 바꾸지 않는다. US 연구의
채택 상한200·원본 준비 cohort·실제 가격 제외·실행·진단 수를 구분한다.
RFC3339는 실제 순간, compact12/14는 기존 KST 가정이다. generic wrapper의
nanosecond UTC/정렬·중복 계약은 유지한다. US 연구만 NY 계획 정규장 시계를
적용하고 KR/일봉·live·legacy KST blackout은 보존한다.

생산 Toss1분은 barClose로 label−60초 시작·label 종가 공개 가능 시각을
계산한다. 명시 barStart fixture는 label/+60초이며 unknown은 시각 해석만
하고 세션/공개 가능 시각/슬롯 판정을 생략한다. 이 시각은 표기 해석이고
실제 발행/수신 시각 검증이 아니다. asOf보다 뒤인 종가는 미완료 후보 수로
표시하며 진단 때문에 관측을 제거하지 않는다.

일반 평일 정규 시간창의 분 경계 고유 관측만 날짜별 슬롯으로 계산한다.
공백 합계는 관측된 같은 날짜 내부만 포함하며 앞/뒤 시간창·관측 없는 날짜·
야간·주말을 실제 누락 자료로 합산하지 않는다. 휴장/조기마감·거래정지·
무거래봉 생략 원인은 판단하지 않고 calendar/providerCoverage/
requestedPeriodCoverage/actualPublicationVerified는 false다. 입력512·
라벨64byte·날짜8개·예시6개로 제한하고 긴 기간의 minute 배열을 만들지 않는다.

UI는 현재 및 저장된 A/B/reload에서 진단 버전·봉 표기·시간대와 실제 실행
정책/채택 identity·unknown 차이를 알린다. 같은 정책/채택봉의 asOf 밀리초만
다르면 다른 모델로 보지 않는다. 선택 executionClock의 날짜/마감은 적용된
계획 달력 근거이며 위 일반 평일창 슬롯이나 완전성 인증이 아니다. 누락된 과거 응답이나 지원하지 않는 버전을
정상 진단으로 추정하지 않는다. 기존 sampleOnly/notEvaluable·미검증
시각/세션·lookAheadSafe=false를 유지하며 실제3개월 분봉 검증과
P1-05/P2-12는 별도 과제다. 범위·검증 기록은
[작업 기록](completed-history.md#task-lth-minute-timing-20261022)을 따른다.

### 연속 replay 공급과 상태 경계

```text
strategyPreviewPanel.tsx → 연속 일봉 날짜 범위 선택
    ↓ collectContinuousCandles: 공통 완료 페이지/동일 scope·asOf, 이전252봉+평가 구간
continuousReplayPanel.tsx: 준비/보류·요청/실제 범위·수집 한계 표시
    ↓ usePreviewStrategyContinuous → previewStrategyContinuous → desktop IPC / Web REST
preview_strategy_continuous → continuous.rs: 모든 청크/이전 history·현금흐름 검증
    ↓ driver.rs: strategy·warmup·ReplaySession 한 번 생성
청크 순차 공급: begin_bar → 전략 포지션 피드백 → 종가 평가/process_close → 피드백
    ↓ 한 번 finish → 기존 preview + continuity 수량/pending ledger
연구 UI/A-B: 실제 모드·구간 경계 보존, 분기 리셋·독립 학습/검증과 구분
```

기존 단기 API의 500봉 제한과 초기화 정책은 유지한다. 새 연속 요청은 최대16청크,
각500봉·평가4096봉·엄격한 이전 history512봉을 지원하며 서버의 장기 세션 저장이나
append IPC를 만들지 않는다. 청크마다 전략·현금·포지션·쿨다운·일일/연속 손실·
대기 신호·ATR을 다시 만들지 않는다. 경제 입력 hash는 계산 모드를 구분하되 청크
분할 형태에는 의존하지 않는다. 시간 역전을 전역 정렬로 감추거나 누락 봉을
합성하지 않는다. ReplaySession의 이전 rounded-equity 최고점은 증분으로 보존한다.

UI의 연속 일봉 수집은 최대48페이지·4608봉을 유지하고 엄격히 이전252봉과 요청
범위 경계를 확보한 후500봉씩 묶는다. 시작/종료 차이 및 관측 간격의 보수적
7달력일 상한을 넘으면 계산을 보류하며 실제 거래소 휴장/자료 coverage 검증과
구분한다. 실제 수집 기간은 요청한3년과 함께 표시하고 coverageVerified=false를
유지한다. 공급 경계는 분기별 리셋이 아니며 두 결과를 더해 연속 성과로 만들지 않는다.

사전 고정한 연속/별도 분기 초기화 실행과 재현 manifest는
[연구 보고서](research/continuous-replay-20261018/report.md)에 기록한다.
연구 폴더의12파일은 설계·baseline/현재 runner와 hash·run summary·두 압축
전체 원장·집계/CSV·검증기/검증 metadata·보고서로 구성한다.
`continuous-results.jsonl.gz`와 `reset-results.jsonl.gz`는 손실 없는 전체 기록이고,
생성 평문은 `.cache/continuous-research-output/`에 두어 인벤토리/커밋에서 제외한다.
검증기는 두 기록 형식을 모두 읽으며 전략 신호를 재구현하지 않는다. 구현·검증의
범위와 잔여 한계는 [작업 기록](completed-history.md#task-continuous-replay-20261018)을 따른다.

### Replay 회계 귀속과 비교

`simulation/accounting.rs`는 비용 출처와 방향별/최소 수수료, 최대 64개 환율·배당
시나리오를 검증한다. generic/LTH facade는 정규화한 평가 봉과 시나리오 시각을
대조한 뒤 실행하며 사전자료에는 현금흐름을 적용하지 않는다. 해당 봉의 환율을
먼저 적용하고 이전 봉부터 보유한 수량에 배당을 귀속한 뒤 대기 시가 주문을
처리한다. 배당 조정 가격과 현금 배당의 명시적 중복 조합은 거부한다.

원가 장부는 native 평균 체결가와 역사적 KRW 원가를 따로 유지한다. 각 거래·배당은
당시 환율로 KRW 현금에 반영하며 유휴 현금은 USD 자산으로 재평가하지 않는다.
`session/accounting.rs`가 실현 순손익 + 잔여 순평가 손익 + 세후 배당을 총자산
증감과 대사하고 가격/환율 귀속·남은 매수 비용을 표시한다. 종료 청산은 마지막
종가에서 추가 매도 비용만 차감한 projection이며 거래 수·리스크 상태를 바꾸지
않는다. 평균/최대 투자 비중은 관측 봉말 평가금액 기준이며 보유 봉 비율과 다르다.
최소수수료가 있는 일반 이익 매도는 동일 매도 projection으로 요청/보유 수량과
비례 매수 비용·현재 환율의 비용을 검사하며 손절·native 손실 매도는 보존한다.

`comparison.rs`는 같은 요청 수량의 단순 보유와 실제 수량·노출 차이를 공개하고,
실제 체결 경로의 발생 시점 KRW 비용 환급을 별도 산술 참조로 제공한다. 이를
독립 무비용 전략 성과로 표시하지 않는다. 공통 `strategyAccountingPanel.tsx`가
이 결과와 가정을 일반/LTH 연구 UI에 표시하며 과거 응답의 누락 정보는 미확인으로
유지한다. 재현 입력·생산 실행기는 `docs/research/replay-accounting-20261018/`에 두며
[연구 보고서](research/replay-accounting-20261018/report.md)에 직전/현재 harness
manifest와 실행 순서를 기록한다. `validate.py`는 생산 fill을 독립 대사하고
소스/산출물 hash를 보관한다. 구현·검증 범위는
[작업 기록](completed-history.md#task-replay-accounting-20261018)을 따른다.

### 연구 전용 실행과 섹터 자료 준비

```text
main.rs: feature=research-only → research.rs 제한 Builder
    ↓ 별도 앱 ID/연구 marker, 운영 setup 실행 없음
index.html / main.tsx: 운영 theme/store/router 평가 전 연구 entry 선택
    ↓ pages/research → widgets/sector-portfolio::SectorPortfolioPanel(researchOnly)
SectorDataPreparationPanel → 파일 bundle+manifest+수동 근거
    ↓ validate_sector_data (연구/일반 IPC 또는 보호 REST)
sector_data::validate_sector_bundle → ready/input 또는 보류 진단
    ↓ 명시 적용
기존 sector_portfolio 비교 엔진

일반 native만: 사용자 scope 확인·동의 → collect_sector_data
    ↓ profile/client identity 검사 → 주입 quote source
KIS dailyprice MODP0/1 순차 조회 → paired bundle → 위 순수 검증
```

연구 native는 `preview_sector_portfolio`·`validate_sector_data`·
`preview_broker_chart_portfolio`의 순수 자료 검증/계산3개 IPC만 등록한다.
`?researchOnly=1`은 브라우저 표시 entry 선택이며 native capability 제한은 별도
Builder가 소유한다. 연구 Vite 설정은 `.env` 로드를 비활성화하고 dev server를
loopback으로 제한한다. 운영 계좌·설정 store·AppShell·backend event·자동 갱신을
독립 연구 entry에서 평가하지 않는다.

KIS 수집은 일반 데스크톱 앱의 활성 KIS profile을 사용한 인증 시세 요청이며,
자동 mount·REST·연구 native에서 제공하지 않는다. 자료의 달력/EXCD·조정 의미·평가창
기업행위 부재는 수동 근거로 유지한다. 수집 receipt/hash는 HTTP 원문·공급원 진위나
배당 총수익을 인증하지 않으며 검증 실패는 수익률0%가 아닌 비교 입력 미생성이다.
순수 CLI [sector_data_prepare.rs](../src-tauri/examples/sector_data_prepare.rs)도 동일
검증기를 호출한다.

[독립 연구 UI 회귀](../tests/e2e/sector-data-research.spec.ts)는 운영 entry와 분리된
요청 경계·검증 보류·재입력/오래된 응답 폐기·download를 합성 자료로 확인한다.
[일반 native source harness](../tests/e2e/sector-data-native.spec.ts)는
`fixtures/sectorDataHarness.{html,tsx}`에서 명시 scope·동의·수집 후 확인 초기화를
검증하며 CI의 `chromium-source-harness`에만 배정한다. 두 spec은
`fixtures/sectorDataFixture.ts`의 합성 입력/검증 응답·네트워크 guard·준비 패널
진입 helper를 공유하고, 비교 응답은 `sectorPortfolioFixture.ts`에서 재사용한다.
실제 인증 KIS 접근·실제 계좌·운영 실행 검증과 구분한다.

### 제공 자료 기반 섹터 ETF USD 비교

```text
Simulation route → widgets/sector-portfolio::SectorPortfolioPanel(workspace)
    ↑ Strategy 안내 / Sidebar·Drawer / 모바일 상단 바로가기
    ↑ 독립 Research도 같은 공개 widget을 researchOnly로 사용
    ↓ sectorPortfolioInput: JSON 입력 검사·합성 예제 구분
sectorPortfolioHooks → sectorPortfolioCommands → transport
    ↓ IPC preview_sector_portfolio / POST /api/strategy/sector-portfolio/preview
commands/sector_portfolio.rs::calculate_sector_portfolio (AppState 없음)
    ↓ spawn_blocking
trading/sector_portfolio: validation → planner → replay → 전체 report
    ↑ examples/sector_portfolio_replay.rs (파일 입력·같은 공개 엔진)
    ↓ SectorPortfolioResults / 입력·결과 JSON 다운로드
SectorPaperComparison: 직접 입력한 모의 평가와 동일 날짜 대조
```

`/simulation`은 기존 운영 AppShell 내부의 별도 화면이다. 자료 준비·세 전략 비교·
모의 결과 대조를3개 탭으로 제공하고 탭 이동 시 입력/결과를 유지한다. 가상 USD
초기자금은 입력 자료에서 정하며 계좌 잔고나 예수금으로 채우지 않는다. 화면은
AppConfig의 현재 profile/broker/투자모드와 `dataUpdateCount`/게시 상태로 수집 동의의
세대를 구분한다. 수집 scope 재확인은 요구하되 이미 적용한 가상 실험을 계좌 전환으로
지우지 않는다. 같은 ID·같은 시각의 재게시도 별도 세대로 처리하며 지연 수집 응답은
현재 QueryClient 상태를 응답 직전 다시 확인한다.

`SimulationOperatingStatus`는 기존 운영 상태 query cache의 실행/정지·불확실성을
안내한다. 메뉴 진입/비교 버튼은 주문이나 운영 시작·정지를 호출하지 않지만,
일반 앱의 기존 전역 query·daemon과 운영 권한은 계속된다. 이는 운영 AppShell을
평가하지 않는 위 독립 연구 entry와 구분한다. 이 통합은 기존 API/백엔드 계약을
추가하지 않으며 모바일 하단6개 항목을 유지하고 Drawer와 상단 바로가기를 사용한다.

이 경로는 기존 단일 종목 KRW `ReplaySession`과 별도의 USD 연구 원장을 사용한다.
사용자가 제공한 SPY·11개 섹터의 최소22개 이전 완료봉과 평가 구간을 분리하고,
12종목의 같은 관측 가격을 모든 비교 장부가 공유한다. 누락 가격/날짜·선언 거래일
불일치·지원하지 않는 기업행위는 비교 전체를 오류로 반환한다. 출처와 조정 기준,
거래일 coverage 및 평가창 기업행위 부재는 입력자 선언이며 자동 인증이 아니다.

플래너는 평가일보다 이전인 조정종가로 선정·방어 상태·USD 예산을 고정한다.
재생기는 당일 비조정 시가의 정수주 매도 후 매수와 편도10/20bp 비용, 종가 평가를
각각 적용한다. 기본/방어/공격과 SPY/현금의5개 결과는 같은 기간·초기 USD·가격·비용을
사용한다. 실제 원장의 뉴욕09:50 조회 표시가격과 일봉 nextOpen 체결 근사를 구분한다.
이 비교 엔진은 계좌·provider·AppState·주문 manager·저장소·자동매매 등록을 사용하지 않으며,
`experimentStore`의 축약/정리 경로에도 결과를 저장하지 않는다.

[브라우저 회귀](../tests/e2e/sector-portfolio.spec.ts)는 계좌 API 실패에도 연구
패널의 입력·계산·오류·결과 다운로드·모의 평가 대조와 반응형 표시를 합성 응답으로
확인한다. 실제 데이터 확보·공식 달력/기업행위 검증과 계좌 모의투자의 실측 검증은
이 구조 계약과 별도다.

[Simulation 메뉴 회귀](../tests/e2e/simulation-menu.spec.ts)는 실제 route의 메뉴·
Strategy 바로가기·3단계 상태/키보드·운영 상태 실패·계정 설정 실패 경계를 합성 REST로
확인한다. [native 동작 회귀](../tests/e2e/simulation-native.spec.ts)는
`fixtures/simulationAppHarness.{html,tsx}`가 실제 router·AppShell·SimulationPage를
브라우저에 렌더링하고 `simulationNativeFixture.ts`의 합성 Tauri allowlist를 사용해
명시 scope/동의·A→B→A·동일시각 재게시·가상 장부 보존을 확인한다. 후자는 CI
`chromium-source-harness` 대상이며 실제 native 운영 앱 실행이나 계좌 접근 검증이 아니다.

### 브로커 차트 가격수익률 근사

```text
공유 SectorPortfolioPanel: 검증형 / 차트 가격수익률 근사 모드 선택
    ↓ BrokerChartPortfolioPanel (별도 입력·결과·한계 확인)
파일 BrokerChartInput → brokerChartInput 구조 검사
    ↓ brokerChartHooks → brokerChartCommands → transport
preview_broker_chart_portfolio (일반/연구 IPC 또는 보호 REST)
    ↓ price_research::validate_broker_chart_input
    ↓ mode별 검증 완료 후 replay::replay_validated private USD 회계 core
BrokerChartReport: mode/signalBasis/hash/warnings + 전체5개 가격 장부

일반 native만: 명시 scope 확인·시세 동의 → collect_broker_chart_data
    ↓ 현재 profile/client witness 검사 → broker_chart::collect_broker_chart
    ↓ provider: KIS MODP0 / Toss adjusted=false, SPY 관측 날짜 고정
    ↓ Toss 동일 성공 tuple의 원문 출처 → page → receipt.responseSource (KIS None)
12종목 OHLCV input + 페이지 receipts + 한계 진단 → 기존 collection/JSON export
    (가격한계 동의는 false, 원문 출처는 경제 입력/rowsHash/계산 결과와 별개)
```

검증형은 조정 신호종가·수동 coverage/기업행위 확인을 계속 요구한다. 가격근사는
별도 비조정 종가 신호를 사용하고 `acknowledgedPriceOnly`를 요구하며 알려진
분할/배당이 하나라도 있으면 전체 비교를 거부한다. 미확인 사건을 허용했다는 것은
사건 부재나 경제적 수익 검증이 아니다. KIS/Toss의 비조정 요청 플래그도 반환값의
완전한 원시가격 의미를 자동 인증하지 않는다. SPY 관측 날짜의 일치 검사는 공식
거래일 달력의 완전성을 대신하지 않는다.

두 모드는 입력·결과 상태와 hash를 구분한다. 근사 report는 mode/signalBasis와
`dividendReturnIncluded:false`·`economicReturnVerified:false`를 포함하며 중첩 결과의
coverage/기업행위 확인도 false다. 기존 결과 표 adapter는 표시만 공유하고 검증형
입력으로 자동 승격하거나 기존 모의 원장과 합산하지 않는다. 모드 전환과 profile
변경은 독립 가상 결과를 보존하며 수집 권한은 현재 세대로 다시 확인한다.

[가격근사 UI 회귀](../tests/e2e/broker-chart-portfolio.spec.ts)는 합성 응답으로
모드 분리·한계 동의·20bp·export·375px·오류/재시도·오래된 계산 응답을 확인한다.
[native source harness](../tests/e2e/broker-chart-native.spec.ts)는
`fixtures/brokerChartHarness.{html,tsx}`와 `brokerChartFixture.ts`의 합성 Tauri
allowlist로 명시 시세 동의·ABA 지연 응답과 독립 결과 보존을 확인하며 CI의
`chromium-source-harness`에 배정한다. 실제 운영 native 실행·계좌 접근 증거가 아니다.

CLI도 [인증 시세 probe](../src-tauri/examples/broker_chart_collect.rs)와
[순수 파일 가격 재생](../src-tauri/examples/broker_chart_price_replay.rs)을 분리한다.
probe는 기존 KIS profile과 별도 명시 인자를 사용하며 자동 실행·설정 탐색·주문을
하지 않는다. 순수 재생 CLI는 파일/stdin만 사용하고 원본 bytes hash와 mode DTO
hash를 구분한다.

### 오프라인 전략 전수 연구

```text
공개 시세 원본 (.cache/research/strategy-review-20261018/)
    ↓ prepare_data.py: 정규화·hash·준비/평가 구간 선언
docs/research/strategy-review-20261018/input.json
    ↓ runner.rs → 생산 preview_strategy_from_candles / run_backtest
전체 실행 trace (.cache/) / 전용 LTH 실제 분봉 표본 진단
    ↓ analyze.py
results.jsonl (실행별 compact 결과) / summary.json
    ↓ stock_analyst의 입력·결과·해석 감사
report.md / validation.json → docs/todo.md의 근거·우선순위·완료 조건
```

연구 실행기는 별도 전략을 재구현하지 않고 생산 Rust 라이브러리를 사용한다.
일봉 지원 전략, generic LTH 거부, 실제 분봉 LTH 진단과 benchmark를 구분한다.
분기별 포지션 초기화 결과와 겹치는 최근 기간은 따로 집계하며, 분봉 표본을
3개월 시장 검증으로 승격하지 않는다. 이 흐름은 앱 IPC·UI·데몬 경로를 변경하지
않고 주문 실행이나 사용자 계정 설정 변경 없이 연구 파일과 TODO를 남긴다.

P2-11의 진입점은 `research/trend-filter-policy-20261023/`다.
사전 `design.json`/`protocol.md`는 고정 입력·후보·비용·분할 계획을 보존한다.
`baseline_runner.rs`는81fa00d/v21 생산 기준을, `runner.rs`는 당시 v22 생산 API의
owned/exit2/profit5trail3/hold63을 실행해 legacy와 함께 압축 원장에 보관한다.
`validate.py`·`analyze.py`와 별도 `independent-audit.py`는 기록 체결·원본 봉을
재정산한다. 기존 v12의 `existing-ledger-audit.py`와 새 실행 증거를 구분한다.
30연속/30대체 분할/360별도 분기는 같은 자료의 상태/초기화 비교이며 독립 OOS가
아니다. 실행·감사·후보 채택 여부는 `report.md`와 작업 기록에서 확인한다.

### 확인된 체결과 전략 소유권 피드백

```text
submission.rs / submission/owned.rs → exact 소유 key + 원장 세대 + 신호 시점 보호 metadata
    ↓ provider 접수 → PendingOrder 영속화
fills/reconciliation.rs → 고정 provider의 주문번호별 누적 체결·종료 조회
    ↓ fills/ownership.rs: key·세대·누적 수량/금액과 원가·손익 영수증 검증
fills.rs: 적용 intent → position_ownership.json → 예산·risk·stats·TradeStore
    ↓ 계좌 전체 tracker는 조회 무효화·재조회 표시 (체결 delta 재가산 없음)
feedback.rs: manager → OrderManager → 해당 소유 전략의 수량·pending·metadata
    ↓ holdings/fetch.rs: KIS/Toss 전체 잔고 재조회 → 공통 게시 gate
```

소유 원장은 profile·투자 모드·broker/account·strategy·market·symbol로 나누며
주문별 누적 수량·금액과 원가·손익 영수증으로 부분 체결과 재시도를 처리한다.
계좌 총보유나 다른 전략·수동 주문의 수량을 새 전략에 배정하지 않는다. 시작
경로도 전체 잔고 broadcast 대신 현재 identity의 소유 원장을 복원한다.

live 신호는 관측을 진행하되 확인된 소유 수량을 미리 바꾸지 않으며 pending과
미제출 신호 정리를 별도 훅으로 처리한다. LTH의 high-water·보유 관측 수는
평균가로 다시 만들지 않고 보호 metadata로 checkpoint/복원한다. 소유 원장이나
영수증의 유실·세대 불일치·저장 실패는 persistence block으로 전달한다. 계좌
전체 관측과 소유 원장은 역할이 다르므로 증권사의 체결 반영 지연과 실제 운용
검증까지 이 구조만으로 완료했다고 판단하지 않는다.

일반 잔고 갱신·시작·수동 주문은 `holdings/parse.rs`의 동일 검증을 사용한다.
오염된 수량·가격이나 Toss 응답 범위/통화·중복 종목을 정상 0수량으로 바꾸지
않으며, 정수 주식 경로에서 소수 잔량을 1주로 올리지 않는다. 리스크 복원도
KIS 체결/주문 투자 모드를 확인한 후보를 저장한 뒤 공개한다. 상세 구현·검증
범위는 [전략 체결 소유권 작업 기록](completed-history.md#task-strategy-fill-ownership-20261018)에 남긴다.

provider 누적 체결금액은 `fills/collector/notional.rs`에서 정수 원·cents로
변환한다. Toss 명시 `filledAmount`를 우선하고 누락에만 실제 평균가×수량을
총액으로 계산한 뒤 한 번 반올림한다. 명시 0이나 잘못된 통화를 누락과 섞지
않는다. 소액 검증 즉시 체결은 원 주문·종목·방향·통화·1주와 명시 체결대금을
추가 확인하며 미확정 자료는 정상 체결로 처리하지 않는다.

### 자동매매 전용 예산

```text
Settings → api/budgetHooks.ts → commands/budget.rs 또는 server/budget.rs
    ↓ 활성 broker/account 검증 (변경은 자동매매 정지 상태)
OrderManager → trading/order/budget.rs
    ↓ storage::read_json_or_default / write_json
data/orders/auto_trading_budget.json (JSON 또는 DB document)

자동 주문 → submission.rs → 전용 현금/소유수량 확인과 예약 영속화
    ↓ submission/recovery.rs → 원래 주문 snapshot 영속화
    ↓ provider 접수 → pending 저장 및 예약 접수 상태 반영
fills.rs → 누적 체결을 원장 현금·소유수량·잔여 예약에 반영
    ↓ 주문 완료 → 잔여 예약 해제
```

원장은 broker/account와 KRW/USD를 분리한다. 자동매도는 원장에 기록된
자동매매 소유수량으로 제한하고, 수동매도는 해당 수량을 제외한다.
접수 여부가 불명확한 예약은 예산 사용을 차단하며, 원장 저장 실패는
OrderManager의 영속화 오류 차단 경계로 전달한다.

응답 불명 주문의 복구는 `budgetRecoverySection.tsx` →
`budgetRecoveryHooks.ts` → 데스크톱 IPC `commands/budget.rs` →
`budget/recovery.rs`로 이어진다. 운영자가 원래 주문 식별자와 비민감 근거를
대조한 뒤 명시 승인하면, `budget/recovery/history.rs`가 OrderStore/TradeStore와
`storage/database/recovery_history.rs`를 통해 보관된 모든 primary 주문·체결
이력을 읽어 scope/provider ID 충돌을 확인한다. 이후 원장에 승인 intent를
먼저 저장하고 원래 snapshot의
pending을 복원·영속화한다. 같은 승인 재시도는 기존 영수증과 일치해야 하며
자동매매·제출·정정 중, scope/profile/모드·revision·소유 세대 불일치,
증거 없는 legacy나 부분 반영 후 pending 유실은 보류한다.

`budget/recovery.rs::restore_budget_guards`는 예산 load/save에서 종결된 승인
영수증도 포함해 `trading/guard/recovery.rs`로 원래 제출 시각·방향·손절 사유를
복원한다. 공통 주문 제출은 `submission.rs` → `budget_owned` → `load_budget`의
간접 경로로 보호를 먼저 읽고 `reserve_submission`의 TradeGuard 평가를 수행한다.
복구 ID별 멱등 기록은 날짜 초기화 뒤에도 유지하며 같은 승인 재시도가 cooldown이나
whipsaw 관측을 중복 연장하지 않는다. 오래된 기록은 최신 방향별 시각·손절일을
덮어쓰지 않고, live Local 날짜 정책을 유지한다. 체결·리스크·포지션 수량은 이
제출 보호 복원에서 변경하지 않는다.

승인은 주문 재제출이나 체결·종결 확정, 직접 예산 해제가 아니다. 복원한
pending은 기존 체결 대조·정산 경계를 따르며 저장 실패의 차단을 자동 해제하지
않는다. 조회는 최대100개 항목과 전체 개수를 반환하고 승인 영수증은 최대256개로
제한한다. 이력 읽기는 orders/trades 각 category의2,048문서·총16MiB·50,000행과
로컬 디렉터리20,000항목/깊이 한도를 검사한다. JSON/DB의 strict primary 읽기
오류를 과거 backup이나 JSON fallback으로 숨기지 않는다. 실제 provider 사례 대조는 별도 P1-PROVIDER-01로 남긴다. 구현과
검증 기록은 [즉시 작업 기록](completed-history.md#task-immediate-backlog-20261029)을 따른다.

### 실시간 데이터 Push (백그라운드 데몬 → 프론트)

```
lib.rs daemon 4/6 → app_handle.emit("exchange-rate-updated" / "exchange-rate-status-updated" / "balance-updated" / "overseas-balance-updated")
    ↓
AppShell.tsx — useBackendEvents() listen()
    ↓
환율 → setQueryData() / 잔고 → invalidateQueries() (이벤트 payload는 사용하지 않음)
    ↓ 잔고는 현재 profile/broker/account/모드 query key로 다시 조회
accountHooks.ts — 응답 전후 현재 scope 검사, 이전 계좌 data 이어받기 금지
    ↓
관련 컴포넌트 리렌더
```

---

## 6. 설정 파일 레퍼런스

### `.env` (git ignore)

```
KIS_APP_KEY=실전투자_앱키
KIS_APP_SECRET=실전투자_앱시크릿
KIS_ACCOUNT_NO=12345678-01
KIS_IS_PAPER_TRADING=false
WEB_PORT=7474
REFRESH_INTERVAL_SEC=30
```

> `WEB_PORT` / `REFRESH_INTERVAL_SEC` 는 Settings UI에서도 수정 가능 (`.env` 자동 갱신)

### `secure_config.json` (git ignore)

`secure_config.example.json` 참고. Discord 봇 토큰, 모의/실전 듀얼 키 포함.

> **우선순위**: `secure_config.json` > `.env` 환경변수 > 기본값

---

## 7. 외부 의존 서비스

| 서비스 | 용도 | 참고 |
|--------|------|------|
| 한국투자증권 Open API | REST + WebSocket 주식 거래 | [apiportal.koreainvestment.com](https://apiportal.koreainvestment.com) |
| 토스증권 Open API | REST 기반 시세·계좌·주문 확장 후보 | [developers.tossinvest.com](https://developers.tossinvest.com/docs) |
| Discord Bot API | 알림 전송 | `docs/discord-setup-guide.md` |

---

## 8. Codex 프로젝트 브리지 스킬

GitHub Copilot 호환용으로 유지하던 `.github/skills/**/SKILL.md` 원본 스킬은 Codex에서도 자동 트리거될 수 있도록 프로젝트 루트 `.codex/skills/kisautotrade-*`에 얇은 브리지로 연결되어 있다. 브리지는 절대 경로를 저장하지 않고, 현재 작업 저장소에서 `AGENTS.md`와 `.github/skills/**`를 찾아 원본을 읽는다.

| Codex 프로젝트 스킬 | 저장소 원본 |
|-----------------|-------------|
| `.codex/skills/kisautotrade-project` | `AGENTS.md`, `.github/codex-instructions.md` |
| `.codex/skills/kisautotrade-kis-api` | `.github/skills/kis-api/SKILL.md` |
| `.codex/skills/kisautotrade-toss-api` | `.github/skills/toss-api/SKILL.md` |
| `.codex/skills/kisautotrade-rust` | `.github/skills/rust-skills/SKILL.md` |
| `.codex/skills/kisautotrade-react` | `.github/skills/react-best-practices/SKILL.md` |
| `.codex/skills/kisautotrade-frontend-fsd` | `.github/skills/frontend-fsd/SKILL.md` |
| `.codex/skills/kisautotrade-ui` | `.github/skills/ui-conventions/SKILL.md` |

규칙 변경 시 브리지 파일이 아니라 저장소 원본을 수정한다. 프로젝트 위치나 폴더명이 바뀌어도 `AGENTS.md`와 `.github/skills/**` 구조가 유지되면 브리지는 그대로 동작한다. Codex 런타임이 프로젝트 스킬을 직접 읽지 못하는 경우 `scripts/sync-codex-skills.ps1`로 계정 홈에 동기화한 뒤 새 세션을 시작한다.

---

## 9. 프로젝트 맵 유지보수 워크플로

| 목적 | 명령 |
|------|------|
| 전체 저장소 인벤토리 갱신 | `npm run project-map:update` |
| 생성 결과 drift 검사 | `npm run check:project-map` |

소스·설정·문서 파일을 추가, 이동, 삭제한 작업은 완료 전에
`.github/agents/project-map-maintainer.agent.md` 역할로 문서 pass를 위임한다. 이
에이전트는 자동 생성 블록을 갱신한 뒤 현재 diff와 모듈 책임 표, 데몬 목록,
데이터 흐름을 비교한다. 자동 블록 밖의 설명은 실제 코드 책임이 바뀐 경우에만
수정한다.

자동 생성기는 Git 추적 파일과 `.gitignore`에 걸리지 않은 작업 트리 파일을
수집하되 Serena 런타임 로그와 Graphify 생성물은 제외한다. 따라서
`node_modules`, Cargo `target`, 빌드 산출물, 로컬 데이터, 민감 설정은
프로젝트 맵에 포함하지 않는다.

공통 `.cargo/config.toml`은 상대 `target-dir = "target"` 설정으로 추적한다.
Cargo 빌드 산출물은 프로젝트 루트 `target/`, 일회성 검증·연구 harness는
`.cache/`에 두며 둘 다 Git에서 제외한다. `scripts/setup-local.sh`는 로컬
도구·의존성을 확인하고 공통 Cargo 설정을 외부 절대 경로로 덮어쓰지 않는다.

---

## 10. 에이전트 역할

| 역할 | 프로젝트 파일 | 책임 |
|---|---|---|
| `project_mapper` | `.codex/agents/project_mapper.toml` | 전체 파일 인벤토리와 구조 설명 동기화 |
| `symbol_navigator` | `.codex/agents/symbol_navigator.toml` | Serena 기반 정의·참조·영향 범위 추적 |
| `helper_curator` | `.codex/agents/helper_curator.toml` | Graphify 후보 탐색과 Serena 동등성 검증 후 공용화 |
| `stock_analyst` | `.codex/agents/stock_analyst.toml` | 생산 엔진 기반 주식 전략 연구의 입력·결과·재무 해석 감사와 근거 있는 개선 TODO 제안 |
| `ui_ux_expert` | `.codex/agents/ui_ux_expert.toml` | 거래 UI 흐름·상태 가시성·접근성·반응형을 읽기 전용으로 감사하고, 근거/미검증 경계·우선순위·객관적 검증 기준을 갖춘 TODO 후보 제안 |

Serena 설정과 공유 메모리는 `.serena/`, Graphify 코드 그래프는
`graphify-out/`에 둔다. Graphify의 캐시·로컬 경로·분석 중간 산출물은
Git에서 제외하고, 공유 그래프·보고서·manifest·source-hashes를 유지한다. 각 역할의 위임
조건, 민감 파일 제외, 갱신·검증 명령은 `docs/agent-tooling.md`를 따른다.

`stock_analyst`는 읽기 전용 연구를 기본으로 하며 실행기는 부모가 생산
라이브러리에 연결해 실행한다. 연구 산출물 편집은 부모가 할당한 경로에서만
수행하고 주문 실행·자동매매 시작·민감 계정 파일 접근은 맡지 않는다.
