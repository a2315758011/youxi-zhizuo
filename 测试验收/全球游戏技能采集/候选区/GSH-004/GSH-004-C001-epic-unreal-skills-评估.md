# C001 — Epic Unreal Engine Skills for Claude Code Plugin

- **结论：PARTIAL_ADAPT**
- **质量等级：B**
- **来源：** https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin
- **固定版本：** plugin 3.1.2；commit `0e27bde2b55c5d3f6948532f4296aaa3654d8f4b`（2026-10-23）
- **许可证：** MIT；原始 LICENSE 已随候选包保留。
- **候选包：** `candidates/epic-unreal-skills/`

## 1. 解决的真实问题

把 Unreal Editor 原生 MCP 的工具发现、工具调用、编辑器/会话路由、安全操作和工具扩展变成 Agent 可执行的流程；并提供创建 MCP Toolset 与 Unreal AgentSkill 的方法。它解决的是“AI 如何可靠地操作 Unreal Editor、发现正确工具并扩展工具面”，不是一般 Blueprint 教程。

## 2. 与现有能力的最近邻

本库已有六项 Unreal 技能：`unreal-behavior-trees`、`unreal-blueprints`、`unreal-cpp-gameplay`、`unreal-enhanced-input`、`unreal-niagara`、`unreal-packaging`，正文主要针对 UE 5.8。它们没有覆盖 Epic 原生 MCP ToolsetRegistry、AgentSkillToolset、MCP 会话路由和工具扩展。因此不是对六项技能的重复导入。

## 3. 独特增量

- `unreal-mcp`：使用 `list_toolsets` / `describe_toolset` / `call_tool` 发现并调用工具；强调先保存、串行依赖调用、回读验证、多 Editor 实例路由和错误恢复。
- `create-toolset`：从 Toolset 注册、工具定义、编译、热重载到验证的完整扩展流程。
- `unreal-skill`：创建 Unreal AgentSkill UAsset 并注册到原生 AgentSkillToolset。
- 两份 references 覆盖安装配置与操作规则。

Epic UE 5.9 官方发布说明已将 Unreal MCP、AI/Editor Toolsets、Unreal Insights MCP 等列为编辑器 AI 集成方向，说明该技能对应官方产品能力，而非社区臆造。官方文档：https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-9-release-notes

## 4. 引擎、平台与 Agent 工具

- 仓库没有明确声明最低 Unreal Engine 版本；官方 5.9 发布说明确认原生 Unreal MCP 能力。应以目标 Engine build 实际是否含 `ModelContextProtocol`、`ToolsetRegistry`、`AgentSkillToolset` 为准。
- 上游包装为 Claude Code Plugin；`.claude-plugin/plugin.json` 和 SessionStart hook 属于 Claude Code 分发层。
- Skill 正文可移植到其他 MCP 客户端，但其 `call_tool` 说明依赖 Epic MCP 暴露的元工具。
- 官方配置生成器未列 CodeBuddy CN；手动配置本地 MCP endpoint 的可能性未验证。

## 5. 依赖、权限、网络与费用

- 依赖 Unreal Editor 原生 `ModelContextProtocol` 插件及相应 Toolsets；需要正在运行的 Editor。
- 使用本机 MCP endpoint；不需要付费 SaaS。
- `hooks/unreal-context.sh` 需要 Bash，Windows 原生 PowerShell/CodeBuddy 不可直接运行。该 hook 只读取工作目录上下文，但本轮只复制、不执行。
- 不应将本地 MCP 服务暴露到公网或不可信网络。

## 6. 许可证与再分发

MIT，允许复制、修改和再分发；保留原始 LICENSE。上游无 NOTICE 文件。候选包保留完整上游小型插件目录结构、README、manifest、hook、3 个 Skills 和 2 个 references。

## 7. 实际阅读文件与引用完整性

已读：`README.md`、`LICENSE`、`.claude-plugin/plugin.json`、`hooks/hooks.json`、`hooks/unreal-context.sh`、三个 Skill 正文、`references/setup.md`、`references/operations.md`。Skill 中的相对 references 均已随包保留；未发现断链。

## 8. 示例、测试与证据

上游仓库固定提交包含完整安装/操作说明，但仓库仅有 10 个文件，没有测试目录或 CI workflow。Epic 官方 5.9 文档提供产品级能力证据；没有在本机 Unreal Editor 或用户工程中实测，不能评为 A。

候选包复制核对：上游文件 10/10 Git blob SHA 一致；SHA-256 清单 11 项（含 SOURCE.md，不含清单自身）。

## 9. 建议与正式路径

**建议局部改写后导入**，正式路径建议：`外部专业技能库/Epic Unreal Engine Skills/`。保留三个 Skill 与两份 references；将 Claude Code 安装说明改为通用 MCP 客户端说明，并单独记录 CodeBuddy CN 的配置适配；不要把 Claude SessionStart hook 安装到 CodeBuddy。候选原件已完整保存在候选区。
