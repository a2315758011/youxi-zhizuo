# C006 — UEBlueprintMCP

- **结论：REJECT**
- **质量等级：C**
- **来源：** https://github.com/lilklon/UEBlueprintMCP
- **固定版本：** commit `9d732ffcb02d4b05bc699f30142ddbb13f0717a6`（2026-02-18，main）
- **许可证：** GitHub license metadata 为 null；README 自称 MIT，但仓库未提供 LICENSE 文件/许可证全文，不能据 README 文字自行推定再分发授权。

## 1. 解决的真实问题

通过持久 TCP 连接将 AI 请求转成 Unreal Blueprint graph、节点、UMG、Material 等操作，提供节点创建/连接与图编辑工作流。

## 2. 与现有能力的最近邻

本库已有 `unreal-blueprints` Skill，且 Epic 官方 MCP 与 UEAgent 都提供 Blueprint/Editor 操作。此项目的 Blueprint DSL/TCP 桥接是增量，但没有足够证据证明其稳定性优于官方路线。

## 3. 独特增量

- Persistent TCP connection，默认端口 55558。
- Blueprint graph 节点/引脚连接操作和自动保存。
- README 声称支持 UE 5.7+。

## 4. 引擎、平台与 Agent 工具

UE 5.7+；需要 Unreal 插件与 Python/TCP 服务；Agent 通过本机 socket 调用。没有 CodeBuddy 官方配置/测试记录。

## 5. 依赖、权限、网络与费用

- 本地 TCP 服务，默认 localhost；必须确认监听地址和防火墙规则。
- README 描述每次成功操作自动保存；未见可靠 undo/rollback 或审批策略。
- Blueprint/资产写入具有破坏性；本轮未运行。

## 6. 许可证与再分发

**阻塞：** README 写有 MIT，但没有原始 LICENSE 文件，GitHub API 也未识别许可证。为避免版权风险，不复制源文件或 Skill 内容。

## 7. 实际阅读文件与引用完整性

已读 README、`docs/SKILL.md`、CLAUDE 指南、Python connection/tool 文件、C++ NodeActions 与 MCPServer 核心文件。未见测试目录或 CI workflow。

## 8. 示例、测试与证据

作者 README 示例属于作者演示；没有独立测试/CI 证据。本轮未安装插件、未运行 TCP 服务、未执行自动保存操作。

## 9. 建议

**拒绝导入。** 原因：许可证文件缺失、自动保存而缺少充分回滚证据、缺少测试/CI，且与已有 Blueprint/官方 MCP 工具层重叠。后续如作者补齐 LICENSE 并提供可复现测试，可重新评估。
