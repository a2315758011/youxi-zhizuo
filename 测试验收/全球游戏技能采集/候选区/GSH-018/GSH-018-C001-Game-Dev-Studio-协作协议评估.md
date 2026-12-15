# GSH-018-C001：Game Dev Studio 多 Agent 协作协议评估

## 候选元数据

- candidate_id：GSH-018-C001
- 来源：https://github.com/toilanguyen2910/game-dev-studio
- 作者：toilanguyen2910
- 版本：1.2.0
- 固定 commit：df8c5490149456b5ed329c7f73b61ca5ac9110aa
- commit 时间：2026-09-21T13:42:33Z
- 许可证：MIT，原始 LICENSE 已随候选包保留
- 建议：PARTIAL_ADAPT
- 评级：B（协议/角色/技能/模板已审阅；上游 CI 实测通过；未在用户游戏工程运行多 Agent 实测）

## 解决的问题与独特增量

它提供一套游戏研发团队协作语言，而不是单纯的角色提示词集合：

- 10 个职责角色：Creative Director、Art Director、Game Designer、Narrative Director、Technical Director、Producer、Lead Programmer、UI Programmer、Sound Designer、QA Lead。
- Full Team / Lean Team / Solo 等协作模式。
- Question → Options → Decision → Draft → Approval 五步协议。
- 对设计、架构、艺术方向和重大范围变更设置审批/复核。
- 角色权责、跨学科协作矩阵、升级路径和冲突解决流程。
- Session checkpoints（建议每 30–60 分钟）与结构化 handoff notes，记录已完成、进行中、阻塞、下一步、关键决策、文件和测试。
- 配套 Sprint、QA、Release Skills：故事拆分、Definition of Ready/Done、测试计划、缺陷分级、回归、试玩报告、发布与 Hotfix。

现有 gamedev-orchestrator 已提供阶段拆分、产物和验收 Gate；现有 game-experience-iteration-planning 已提供玩家体验→功能成熟度→任务→迭代。本候选的增量主要是“多角色责任、审批、冲突升级、会话交接”，不是再增加一套七阶段流程。

## 目标环境与依赖

- 游戏引擎：跨引擎方法；仓库示例覆盖 Godot 4.7.2，文档列出 Unity 6.3 LTS、Unreal Engine 5.8。
- Agent Hosts：文档列出 OpenClaw、Claude Code、Codex CLI、Gemini CLI、Cursor。
- 依赖：协作文档/角色/技能本身无运行时依赖；安装脚本会写入各 Agent 的项目配置目录，本次未执行。
- 不支持声明：未看到 WorkBuddy 或 CodeBuddy 专用配置；不能声称这些 Host 已实测兼容。
- 原始源文件 37 项已放入候选区，保留 MIT LICENSE；所有 SKILL.md 入口以 .source 后缀保存，避免计入正式技能数。

## 实际阅读文件

- README.md、CHANGELOG.md、LICENSE、AGENTS.md。
- docs/collaboration.md、docs/workflow.md、docs/multi-platform.md。
- 全部 10 个 Agent 角色定义。
- 全部 10 个 Skill 正文：start、brainstorm、game-design-doc、architecture、art-bible、prototype、setup-engine、sprint-dev、qa-test、release。
- 全部 7 个 GDD/ADR/UX 模板。
- OpenClaw、Claude Code、Codex、Gemini、Cursor 五份平台配置 README。
- scripts/validate.sh、GitHub Actions validate.yml；未执行安装/转换脚本。

## 上游真实验证证据

GitHub Actions Workflow：Validate repository；Job 106357774878，completed/success。

原始日志摘要：
- 结构与文件检查：35 passed、0 warnings、0 errors。
- 全部 10 个 Skill frontmatter 检查通过。
- 10 个 Agent 角色目录结构检查通过。
- 7 个模板目录检查通过。
- Bash 脚本语法检查通过。
- PowerShell Parser 检查通过。
- 下载 Godot 4.7.2 后执行 examples/godot/project 的 headless 启动，输出 Godot Engine v4.7.2.stable.official.ed1daf0bf，退出成功。

证据边界：这证明仓库结构、脚本语法和样例 Godot 项目通过上游 CI；不证明 10 个 Agent 已在真实团队中并行运行，也不证明 WorkBuddy/CodeBuddy 兼容。

## 主要缺口

- 没有唯一任务 ID、Agent 租约/心跳、文件级 owner、写入锁、分支隔离或同文件冲突的机器门禁。
- handoff notes 是文档协议，不是可验证的交接包/任务状态数据库。
- 角色定义是文本说明，不是实际启动/调度实现。
- 多平台文档覆盖 5 个 Host，但没有 WorkBuddy/CodeBuddy；CI 没有跨 Host 的真实 Agent 调用测试。
- docs/workflow.md 的七阶段流程与现有 gamedev-orchestrator 高度重叠，不建议整套替换。
- setup-engine Skill 仍写 Godot 4.6、Unity 7、Unreal 5.6，与 README/CHANGELOG 的 Godot 4.7.2、Unity 6.3 LTS、Unreal 5.8 不一致，不应直接导入。
- release Skill 为 510 行，超过本仓库单个 Skill 500 行门槛；若采用需拆分 references。
- 不包含资源锁、自动化多 Agent 并行调度或真实冲突回放测试。

## 建议采用方式

PARTIAL_ADAPT：只提取协作协议、10 个角色职责、Start/Sprint/QA/Release 工作流与交接模板；不导入七阶段重复流程、旧版 setup-engine、安装脚本和示例工程。

建议正式路径：外部专业技能库/game-dev-studio-collaboration/，或在现有 gamedev-orchestrator 旁增加 game-team-collaboration Skill。导入前需增加本仓库专属的 TASK-ID、owner/path scope、lease/heartbeat、branch isolation、handoff artifact、独立验收状态机。

## 未验证

- 未在用户具体游戏项目运行多 Agent 并行协作。
- 未测试不同 Host 的 Agent 启动、权限、文件隔离和交接。
- 未验证真实多人代码冲突、合并失败、上下文恢复和回滚。
- 无 A 级证据。
