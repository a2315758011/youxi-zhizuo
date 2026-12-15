# C007 — soatori/unreal-mcp-skills

- **结论：REGISTER_ONLY**
- **质量等级：C**
- **来源：** https://github.com/soatori/unreal-mcp-skills
- **固定版本：** commit `14ba62a58be394999a58cc897911d4f0d897645d`（main，2026-09-15）
- **许可证：** 未提供 LICENSE，GitHub license metadata 为 null；不复制或再分发。
- **候选包：** 未复制。

## 1. 解决的真实问题

为 Unreal Engine MCP 提供配置、安装发现、客户端修复、工具集发现、Blueprint/Widget 操作与执行后验证的 runbook；包含配置脚本、验证脚本和 eval 样例。

## 2. 与现有能力的最近邻

与 Epic 官方 `unreal-mcp` Skill 的 setup/operations 高度重叠；额外贡献是跨 Codex/Cursor/Gemini/VS Code 等客户端的配置备份、dry-run、原子写入和验证脚本。

## 3. 独特增量

- 自动发现 Unreal 安装目录。
- 生成/修复客户端 MCP 配置，提供 dry-run 与已有配置保护。
- 验证 MCP server 是否启动、toolset 是否可见，并在调用后做结果回读。
- README 明确提示 MCP endpoint 默认 loopback 且没有认证层，不应暴露到非本机网络。

## 4. 引擎、平台与 Agent 工具

针对 UE 5.8+ / Epic native MCP；文档列 Codex、Cursor、Gemini CLI、VS Code、Claude 等，没有 CodeBuddy CN 明确配置。

## 5. 依赖、权限、网络与费用

需要 Unreal 原生 `ModelContextProtocol`、ToolsetRegistry 和本地 MCP endpoint；配置脚本会写客户端配置文件，虽有 dry-run/备份逻辑，仍需审查。无付费服务要求。

## 6. 许可证与再分发

没有 LICENSE/NOTICE，禁止复制/改写后入库；只登记来源 URL、功能摘要和不采用原因。

## 7. 实际阅读文件与引用完整性

已读 README、`SKILL.md`、配置/安装发现/验证脚本、references、evals 和测试文件。核心 Skill 引用的脚本均存在；没有执行脚本。

## 8. 示例、测试与证据

仓库有 tests/evals，但本轮未运行；没有验证其在 UE 5.9 或 CodeBuddy CN 中工作。安全提醒（loopback 无认证）来自上游文档，不代表已实测。

## 9. 建议

**只登记，不复制。** 若将来有许可证授权，可与 Epic 官方 Skill 比较后吸收其配置备份、dry-run、原子写入和 endpoint 验证流程；不重复导入其 MCP setup 主体。
