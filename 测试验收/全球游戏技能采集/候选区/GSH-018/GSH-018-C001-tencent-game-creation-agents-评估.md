# GSH-018-C001｜Tencent Game-Creation-Agents 评估

## A. 来源与版本
- 上游：https://github.com/Tencent/Game-Creation-Agents
- 固定审阅 commit：`ac0f18b9e3a362f4171e2b7d48c3337a0bdcf824`（2026-10-17）
- 仓库更新：2026-12-10
- 根许可证文本：Apache-2.0；GitHub API 未识别 SPDX，按 LICENSE 原文核对。
- 研究论文：https://arxiv.org/abs/2610.16776
- 目标：Phaser 4 浏览器游戏；Claude Code 子 Agent + 自定义 MCP 服务。

## B. 解决的真实问题
提供从需求、设计 bible、资产生成、场景实现到验证的端到端多 Agent 游戏制作流程。它明确区分可以并行的工作和必须串行集成的工作，避免多个 Agent 同时写同一场景或共享资源。

## C. 与现有能力的关系
本仓库已存在 `gamedev-orchestrator`，它覆盖游戏制作阶段和技能路由，但没有同等完整的 Agent 文件边界、资产/场景契约和独立视觉评审流程。已安装的 `game-director` 和 `2d-game-art-director` 是技能级编排/艺术验收能力，不等于完整的多 Agent 文件协作系统。

## D. 独特增量
1. 8 个专业 Agent 通过 dispatch contract 分工；任务上下文显式写入委派内容。
2. 资产生成可并行，场景/代码集成按依赖串行；通过 manifest 汇总产物。
3. `guard-agent-boundary.py` 和 state validator 约束 Agent 可写文件与共享状态。
4. 独立 code-blind critic 只看运行画面和用户体验，不被实现代码“说服”。
5. 修复任务回到原 owner，限制返工范围，避免 critic 直接重写实现。
6. 有 MCP 工具和结构化项目状态，便于断点恢复。

## E. 目标环境与依赖
- Phaser 4、浏览器游戏；不是通用 Cocos/Unity/Unreal 工作流。
- Claude Code subagents；未发现 Codex、Kiro 或 CodeBuddy 原生适配。
- Python 3.11、Node.js 20、Playwright/Chromium、FFmpeg。
- 需要 OpenAI API、Volcengine ARK 等外部模型/生成服务；按使用量产生费用并有数据外发。
- 资产去背景可选 RMBG2.0；默认 color-key 路径不需要该模型。

## F. 许可证与再分发
- 根 LICENSE：Apache-2.0。
- 仓库内 Phaser game skill 另有 MIT 许可。
- 可选 RMBG2.0 权重/模型使用 CC BY-NC 4.0；默认不启用。不能把可选非商业模型许可误读为整个仓库许可。
- 本次不复制任何上游源码、Agent prompt 或生成资产；仅引用方法并编写原创协调技能。

## G. 实际阅读文件
- README.md、LICENSE。
- `.claude/skills/game-pipeline/SKILL.md`、`dispatch-contract.md`。
- `.claude/agents/assets-agent.md`、`asset-integration-agent.md`、`implement-agent.md`、`verify-agent.md`、`critic-agent.md`。
- `.claude/rules/agent-boundary-sync.md`、`documentation-contracts.md`。
- `.claude/hooks/session/guard-agent-boundary.py`、`validate-state-json.py`。
- `gca-mcp/README.md`、`pyproject.toml`、Node/Python tests。
- 论文摘要及项目页面；未独立复核论文全部实验数据。

## H. 测试证据与未验证
- 仓库有 Node contract/verification tests 与 Python MCP tests。
- 当前 commit 没有 GitHub Actions workflow；本轮未安装依赖或执行测试。
- 论文摘要报告了对比评估与人类研究，但详细实验协议未完整审阅；不把摘要结论当作用户项目实测。
- 用户项目集成、非 Phaser 引擎适配、Agent 边界 hook 在实际 CodeBuddy/WorkBuddy 中的触发情况均未验证。

## I. 建议
- recommendation: PARTIAL_ADAPT
- quality_grade: B
- 建议路径：`程序开发/多Agent游戏研发协作/SKILL.md`
- 复用：任务合同、资产 manifest、并行资产/串行场景、边界 hook、独立 code-blind review 和 owner 定向返工。
- 不复用：Claude 专属命令、Phaser 4 实现细节、外部模型服务配置。

## J. 结构化登记
```yaml
candidate_id: GSH-018-C001
task_id: GSH-018
agent_id: GPT6-GSH018-MULTIAGENT-GAMEDEV-20261215
name: Tencent Game-Creation-Agents
upstream:
  repository: Tencent/Game-Creation-Agents
  url: https://github.com/Tencent/Game-Creation-Agents
  commit_or_version: ac0f18b9e3a362f4171e2b7d48c3337a0bdcf824
  checked_at: 2026-12-15
license:
  type: Apache-2.0 root; MIT Phaser skill; optional RMBG2.0 CC BY-NC 4.0
  file: LICENSE
  redistribution: CONDITIONAL
target:
  engines: [Phaser 4]
  platforms: [browser]
  agent_tools: [Claude Code subagents, custom MCP]
dependencies: [Python 3.11, Node 20, Playwright, FFmpeg, OpenAI API, Volcengine ARK]
reviewed_files: [README, LICENSE, pipeline skill, dispatch contract, five agent prompts, boundary hooks, state validator, MCP tests]
duplicate_check:
  related_existing_paths: [gamedev-orchestrator, game-director, 2d-game-art-director]
  overlap: PARTIAL
  unique_delta: asset parallelism, scene serialization, manifest handoff, boundary enforcement, code-blind critic
recommendation: PARTIAL_ADAPT
quality_grade: B
verification:
  commands: []
  actual_output: [Node and Python test suites exist; no GitHub Actions workflow at reviewed commit]
  user_project_test: NOT_RUN
proposed_path: 程序开发/多Agent游戏研发协作/SKILL.md
unverified: [non-Phaser engine adapters, external API costs/data handling, user Agent host compatibility]
```
