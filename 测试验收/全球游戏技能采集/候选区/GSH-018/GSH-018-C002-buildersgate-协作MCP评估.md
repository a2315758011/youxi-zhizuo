# GSH-018-C002｜BuildersGate 协作 MCP 评估

## A. 来源与版本
- 上游：https://github.com/Thepizzapie/BuildersGate
- 固定审阅 commit：`6e6bfa2fd2e0e53890e1fa675e213affb4294919`（2026-11-13）
- 最近 Release：v0.1.46（2026-09-12）
- 根许可证：MIT。
- 目标：Godot-first 游戏研发工作站，MCP stdio + 本地 dashboard。

## B. 解决的真实问题
将多个 Agent 作为不同 seat/role 管理，提供项目状态、任务队列、依赖、handoff、写入范围、二进制资产锁、canon 检查、QA gate 和审计记录。它是一个实际工具，不只是角色 prompt 集合。

## C. 与现有能力的关系
- 本仓库已有 `gamedev-orchestrator`，但缺少可执行的 seat/lane/queue/asset-lock 机制。
- GSH-015 的并行试玩只负责 QA 会话，不负责程序、美术、音频和场景资产的写入权。
- 本项目已有任务矩阵与资源锁规则；BuildersGate 适合作为架构参考，不应另建第二套事实源。

## D. 独特增量
1. seat role 和 write_globs 把每个 Agent 的文件写入范围显式化。
2. 二进制资产通过 asset lock 管理；文本文件 lane 可配置 warn/block，不能把 advisory 模式误认为硬锁。
3. SQLite 持久任务队列、依赖链、handoff、seat_brief、canon_check 和 QA seat。
4. 有人工批准关口；README 明确禁止 Agent 自己批准自己的美术。
5. MCP server 以 stdio 运行；支持多个 MCP 客户端配置，主要 Agent CLI dispatch 仍以 Claude/Codex 为主。
6. Godot/GDScript 与 Blender 工作流较完整；不是 Cocos 通用工具。

## E. 目标环境与依赖
- Python 3.12、Node、SQLite、MCP SDK；Godot 4.x 为主要引擎，Blender 为可选 DCC。
- MCP stdio；本地 dashboard 默认 loopback。
- 有图像/音频生成适配器，部分能力需外部 API key 和付费服务。
- 提供 `godot_run`、GDScript/OS.execute 类工具；不是只读工作站，必须隔离项目并审阅执行内容。
- README 声明无全局 spend ceiling；`runlimits.py` 也声明不再持有 money ledger。旧 `docs/design-notes.md` 和 `queue.py` 仍保留 ledger/budget 旧文字与函数，需维护者澄清实际调用路径。

## F. 许可证、供应链与安全
- 应用根许可证 MIT；各第三方依赖仍按各自许可。
- 最新 security workflow run #49443971300 的 pip-audit job 失败：`packaging/build-requirements.lock` 固定 `filelock==4.2.10`，扫描报告 30 项 advisories；该依赖位于构建依赖锁，不等于运行时 asset lock 已被攻破，但打包环境需升级并复测。
- 代码中 seat/lane/asset-lock 是协作约束，不是对不可信 Agent 的完整沙箱。
- 工具暴露 GDScript 和 OS 执行能力；不可在未审阅项目或不可信仓库中直接运行。
- 当前无 Cocos 原生 adapter；不能把 Godot MCP 工具名直接映射为 Cocos。

## G. 实际阅读文件
- README.md、LICENSE、pyproject.toml、packaging/build-requirements.lock。
- `src/bgate_core/board/seats.py`、`agentreg.py`、`queue.py`、`handoff.py`、`enforcement.py`、`canon.py`、`inflight.py`、`runlimits.py`。
- `src/bgate_core/store/assetlib.py`、`src/bgate_mcp/server.py`、`tools_agentplay.py`。
- `docs/design-notes.md`、`docs/glossary.md`、`docs/engine/README.md`。
- CI/security workflow、测试目录与 pip-audit job log。

## H. 测试证据与未验证
- README 声称约 6,500 tests；本轮未运行该测试集。
- 最新 nightly workflow 在审阅时仍在执行；security run #49443971300 的 pip-audit job 已失败。
- Windows/Godot/Blender 集成、CodeBuddy/WorkBuddy MCP 连接、真实多 Agent 并行冲突处理未在用户工程验证。
- 预算文档和代码历史残留需要维护者确认；不要假定有全局费用上限。

## I. 建议
- recommendation: REGISTER_ONLY
- quality_grade: C
- 建议路径：`程序开发/专业游戏技能库来源与中文调度索引.md#Multi-Agent-Game-Studio-Coordination`
- 理由：seat/lane/queue/asset lock/QA gate 设计有价值，但当前构建依赖安全扫描失败、费用预算文档漂移、执行工具权限较大且 Godot-first；暂不建议直接安装或接入生产工作站。

## J. 结构化登记
```yaml
candidate_id: GSH-018-C002
task_id: GSH-018
agent_id: GPT6-GSH018-MULTIAGENT-GAMEDEV-20261215
name: BuildersGate
upstream:
  repository: Thepizzapie/BuildersGate
  url: https://github.com/Thepizzapie/BuildersGate
  commit_or_version: 6e6bfa2fd2e0e53890e1fa675e213affb4294919; release v0.1.46
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: CONDITIONAL
target:
  engines: [Godot 4.x, Blender; partial web/Unity helpers]
  platforms: [Windows, Linux]
  agent_tools: [MCP stdio, Claude Code, Codex, multiple MCP clients]
dependencies: [Python 3.12, Node, SQLite, Godot, optional Blender and external generation APIs]
reviewed_files: [README, LICENSE, pyproject, build lock, board/seat/queue/handoff/enforcement/canon/runlimits, assetlib, MCP server, tests, CI/security logs]
duplicate_check:
  related_existing_paths: [gamedev-orchestrator, task matrix, resource-lock rules, game-qa]
  overlap: PARTIAL
  unique_delta: persistent seats, lanes, binary asset locks, task queue, handoff and QA gate
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands: []
  actual_output: [nightly CI observed; security pip-audit failed on packaging filelock 4.2.10]
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md#Multi-Agent-Game-Studio-Coordination
unverified: [CodeBuddy client, Cocos adapter, security dependency remediation, actual spend enforcement]
```
