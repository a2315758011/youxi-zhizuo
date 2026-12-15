# C002 — UEAgent Selected Skills

- **结论：IMPORT（仅导入三个 Skill，不导入插件源码）**
- **质量等级：B**
- **来源：** https://github.com/CarlxsMG/UEAgent
- **固定版本：** UEAgent 2.13.0；commit `7a438cd4c8d0e70bff5a342ecf49c1c827e0283c`（2026-11-28）
- **许可证：** MIT；原始 LICENSE 已随候选包保留。
- **引擎/平台：** UE 5.7 / 5.8，Win64 only（以 `UEAgent.uplugin` 为准）。
- **候选包：** `candidates/ueagent-skills/`

## 1. 解决的真实问题

给 Unreal Editor MCP 提供可执行的工具发现、只读项目审计和 Skill 编写流程。插件 README 声明约 1,585 个工具、57 个领域；其 Skill Builder 要求先在真实 Editor 中演练，再验证实际产物和回读结果，避免仅凭文档或作者声明写出不可执行技能。

## 2. 与现有能力的最近邻

本库已有通用 Blueprint、C++、Behavior Tree 等技能，但没有 UE 项目只读审计、MCP 工具目录路由、以及带真实演练/回读门槛的 Skill Builder。选入的三个 Skill 与现有六项没有直接重复。

## 3. 独特增量

- `ueagent-project-audit`：只读审计，输出问题分类和证据，不擅自修复或删除。
- `ueagent-skill-builder`：以实际操作、结果回读、失败样本和验证证据作为写入 Skill 的前置条件。
- `ueagent-tool-map`：将 1,585 个工具按 57 个领域分组，帮助 Agent 先发现工具再调用。
- 保留 Skill Builder 的 `template.md`。

明确排除 `ueagent-blueprint-actor`（与本地 unreal-blueprints 重叠）、`ueagent-level-lighting`（窄领域，留待单独任务）、`ueagent-contribute-fix` 与 `ueagent-report-issue`（偏插件仓库维护）。

## 4. 引擎、平台与 Agent 工具

- UE 5.7/5.8，Win64；插件 descriptor 的 EngineVersion 为 5.8。
- 插件在 Editor 内提供 Streamable HTTP MCP；README 表示任意 MCP client 可连接，并提供若干客户端配置方式。
- CodeBuddy CN 未在已列客户端中出现；通用 MCP endpoint 手工配置可能可行，但未验证。

## 5. 依赖、权限、网络与费用

- 必须安装 UEAgent Editor 插件并启动对应 MCP endpoint；候选包只包含 Skills，不包含 52MB 级插件仓库源码。
- 插件文档描述每工具前置条件、回读验证、undo 支持和串行 Editor queue；这些保障依赖插件本体，不能仅凭 Skill 文件获得。
- 不依赖付费 SaaS；本地 Editor 和 MCP 网络连接是必要条件。

## 6. 许可证与再分发

MIT，允许复制/修改/再分发；原始 LICENSE 保留。无 NOTICE 文件。

## 7. 实际阅读文件与引用完整性

已读：原始 README、LICENSE、`UEAgent.uplugin`、`ueagent-project-audit/SKILL.md`、`ueagent-skill-builder/SKILL.md`、`ueagent-skill-builder/template.md`、`ueagent-tool-map/SKILL.md`、`docs/choosing.md`、`docs/tools/README.md`、CI workflow。模板随包保留，未发现所选 Skill 的断链引用。

## 8. 示例、测试与证据

上游 CI Run `46152770055` 的 CI、Docs、CodeQL jobs 成功。CI 检查生成工具目录一致性、版权/结果声明；Docs 检查相对链接和 Agent Skills 格式；Python lint 通过。该 CI 不等同于实际启动 UE Editor 的运行时测试。本轮未安装插件或在用户工程执行，不能评为 A。

候选包复制核对：7/7 上游文件 Git blob SHA 一致；SHA-256 清单 8 项（含 SOURCE.md，不含清单自身）。

## 9. 建议与正式路径

**建议导入三个 Skill**，正式路径建议：`外部专业技能库/UEAgent Skills/`。在索引中明确依赖 UEAgent 2.13.0 + UE 5.7/5.8 Win64；未安装 UEAgent 时不得将其工具调用流程误当成可用。CodeBuddy CN 兼容性需另行实测。
