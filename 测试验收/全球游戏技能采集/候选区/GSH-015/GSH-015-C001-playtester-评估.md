# GSH-015-C001｜Preponderous Software Playtester 评估

## A. 任务与候选
- candidate_id: GSH-015-C001
- task_id: GSH-015
- agent_id: GPT6-GSH015-GAME-QA-20261215
- 上游仓库：https://github.com/Preponderous-Software/playtester
- 作者：Daniel McCoy Stephenson
- 固定审阅提交：`4d8ee5765dbc339ff7ec331da84930b8d5437fb8`
- 提交时间：2026-12-13
- pyproject 版本：0.3.1.dev0；GitHub Release：v0.3.0
- 核查日期：2026-12-15

## B. 解决的问题
让多个 AI Agent 并行试玩同一真实游戏构建，每个 Agent 负责不同目标、独立会话和独立证据目录；Agent 通过截图观察并按提示操控键鼠，提交结构化 `report.json`，最后将多份报告合并为 `summary.md/json`。游戏可提供可选 Probe，将状态写入 `state.json`、事件写入 `events.jsonl`，让 Agent 依据真实游戏状态执行目标、测量进度和复现问题。

## C. 与本仓库现有能力的关系
已阅读并去重：
- `game-qa`：已有测试分类、风险/严重度、测试策略和报告结构。
- `gameplay-harness`：已有确定性时钟、输入/状态回放和可复现测试框架。
- `gameplay-validation`：已有游戏实际运行、操作、状态检查和验收流程。
- `test-matrix`：已有测试矩阵和覆盖管理。
- ForgeSkills `gamedev-game-testing` / `gamedev-verification`：已有测试金字塔、回归、平衡、性能、试玩和验证门禁。
- 本候选不是替代上述技能，而是补充“多个独立 AI 试玩者并行探索 → 结构化证据 → 跨会话聚合”的调度层。

## D. 独特增量
1. 每个 Agent 使用独立 display/session/save/log/screenshot 目录，避免并行试玩互相覆盖或把输入发错游戏。
2. 一个构建，多组目标和种子；先 smoke，再并行试玩，控制资源预算。
3. 可选游戏 Probe 把游戏内部状态与事件暴露给 Agent；没有 Probe 时仍可通过截图和输入做黑盒试玩。
4. 结构化报告 schema 校验、截图存在性校验、玩家问题回答检查。
5. 聚合器按标题相似度对跨 Agent 发现做启发式分组，并生成每个 Agent 的目标回答；Ghost trails 可视化多会话移动轨迹。
6. 其 `/playtest` coordinator skill 给出从 preflight、build、smoke、spawn agents、cleanup、aggregate 到提交证据的完整流程。

## E. 版本、平台与依赖
- 目标平台：主要 Linux / WSL2；Python >=3.8。
- 系统依赖：Xvfb、xdotool、ImageMagick `import`；OpenGL 游戏需要 Mesa llvmpipe；游戏自身仍需对应构建依赖。
- Python 基础包无第三方运行依赖；实验性 screenshot automation extra 需要 Pillow、PyAutoGUI、pynput。
- 游戏接入：每款游戏需提供 JSON profile，说明 build/start/observe/control/seed/save 等；可选 Probe contract。
- Windows 游戏：可用 WSL2 Windows driver 驱动真实桌面，但一个桌面锁一次只允许一个 session，不能并行；Strata driver 需游戏本身实现相应驱动协议。
- Agent 工具：随包的 coordinator skill 安装路径为 `.claude/skills/playtest/SKILL.md`，默认流程使用 Claude Code subagents；其他 Agent 平台需自行适配，不是开箱即用的 CodeBuddy/ChatGPT 插件。
- 维护状态：项目自标 Alpha；未在 PyPI 发布，安装方式为 Git URL 或本地 checkout。

## F. 许可证
- 根 LICENSE：MIT。
- 允许复制、修改和再分发；必须保留版权与许可声明。
- 本轮未复制上游代码或原始 Skill 正文；只基于公开方法编写本仓库原创草案。

## G. 实际阅读文件
固定提交下已打开：
- README.md
- LICENSE
- pyproject.toml
- `src/playtester/data/skills/playtest/SKILL.md`
- `docs/AGENT_PLAYTESTING.md`
- `docs/PROFILES.md`
- `docs/PROBE_CONTRACT.md`
- `src/playtester/agents/aggregate.py`
- `src/playtester/agents/report.py`
- `src/playtester/harness/session.py`
- `tests/test_harness_live.py`
- `.github/workflows/build.yml`

## H. 测试证据与未验证
- GitHub Actions run #49167395031：`completed / success`。
- 原始日志：`Ran 408 tests in 58.100s`；`pt smoke --profile demo` 输出 `PASS`（Gather wood，18 秒，3 次尝试）；Ghost tests：`Ran 30 tests in 4.273s`，`OK`；CI 还执行 Ghost trails 与 automation-extra smoke。
- 这是上游项目 CI 证据，不是本仓库或用户游戏工程实测。
- 未验证：本机 WSL2/Xvfb/游戏构建兼容、Cocos/Phaser 自定义 profile、真实游戏 Probe、并行 session 的 CPU/RAM 上限、跨 Agent 供应商接入。
- 实验性自动化框架的 AI decision engine 为 mocked；不能把它宣传成通用内置 AI 玩家。其多 Agent 试玩套件与该实验框架是两条不同路径。

## I. 建议
- recommendation: PARTIAL_ADAPT
- quality_grade: B
- 建议路径：`程序开发/AI游戏并行试玩协同/SKILL.md`
- 采用方式：只采用并行试玩编排、独立会话、profile/probe 契约、报告 schema、聚合与证据提交方法；本仓库自写通用 Agent 版，不复制 Claude Code 专属指令，也不直接引入 Playtester Python 运行时。
- 理由：对现有 game QA / harness / validation 技能有明确增量；MIT 许可清晰，且上游 CI 实际运行测试与 demo smoke。当前无用户工程实测，最多 B 级。
## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-015-C001
task_id: GSH-015
agent_id: GPT6-GSH015-GAME-QA-20261215
name: Preponderous Software Playtester
upstream:
  repository: Preponderous-Software/playtester
  url: https://github.com/Preponderous-Software/playtester
  author: Daniel McCoy Stephenson
  default_branch: main
  commit_or_version: 4d8ee5765dbc339ff7ec331da84930b8d5437fb8; package 0.3.1.dev0; release v0.3.0
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED
target:
  engines: [profile-based; engine-neutral harness]
  versions: [Python >=3.8; alpha]
  platforms: [Linux; WSL2; Windows desktop driver serial only]
  agent_tools: [Claude Code coordinator native; other agents require adaptation]
dependencies: [Xvfb, xdotool, ImageMagick import, Mesa llvmpipe for OpenGL; game-specific build toolchain]
reviewed_files: [README.md, LICENSE, pyproject.toml, playtest/SKILL.md, AGENT_PLAYTESTING.md, PROFILES.md, PROBE_CONTRACT.md, aggregate.py, report.py, session.py, live tests, build workflow]
duplicate_check:
  related_existing_paths: [game-qa, gameplay-harness, gameplay-validation, test-matrix, gamedev-game-testing, gamedev-verification]
  overlap: PARTIAL
  unique_delta: parallel AI sessions with per-agent goals, probe contract, structured reports and cross-session aggregation
recommendation: PARTIAL_ADAPT
quality_grade: B
verification:
  commands: []
  actual_output: [Upstream CI 408 tests pass; demo smoke PASS; 30 ghost tests OK]
  user_project_test: NOT_RUN
proposed_path: 程序开发/AI游戏并行试玩协同/SKILL.md
sha256_manifest: [../SHA256SUMS.txt]
unverified: [Cocos/Phaser profile, WSL2 environment, parallel resource limits, non-Claude agent adapters]
decision_reason: Reuse the orchestration concept in an original generic skill; do not copy the Claude-only skill or runtime.
```
