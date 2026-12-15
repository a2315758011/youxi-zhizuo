# C005 — EngineWire / ChiR24 Unreal MCP

- **结论：REGISTER_ONLY**
- **质量等级：B**
- **来源：** https://github.com/ChiR24/Unreal_mcp
- **固定版本：** README 标示 stable 0.6.0；当前 dev commit `541b85cf307721f0b04443c3ee68f29a13055d7f`（2026-12-12），package version `0.6.1-beta-b`。
- **许可证：** MIT。
- **引擎：** UE 5.0–5.8；不支持当前 5.9 官方 MCP 路线。
- **候选包：** 未复制。

## 1. 解决的真实问题

提供本机 Unreal Editor C++ 插件 + Node MCP server，覆盖 Blueprint、Level、UI、Materials、Effects 等操作；通过单一 MCP gateway tool 代理 400+ actions。

## 2. 与现有能力的最近邻

与 Epic native MCP、UEAgent、ue-mcp 同属编辑器自动化层；其独特增量是对 UE 5.0–5.8 的兼容、token-protected local endpoint、HTTP/stdio 两种连接方式和大量 C++ 单元测试。

## 3. 独特增量

- 默认 loopback + token 认证，支持按项目配置 endpoint。
- 单一 `unreal` gateway tool 暴露 400+ actions，减少 MCP tool list 膨胀。
- C++ 侧包含 consent ledger、write barrier、undo ledger、change journal、request queue 和多组测试源码。
- 对仍停留在 UE 5.8 的工程是可比较的安全型替代方案。

## 4. 引擎、平台与 Agent 工具

- UE 5.0–5.8；Node >=20；Windows/macOS/Linux host。
- C++ Editor plugin + MCP server，HTTP 或 stdio；CodeBuddy CN 未进行连接测试。

## 5. 依赖、权限、网络与费用

- 需要 Editor plugin 构建/安装和 Node runtime。
- 默认本地 token 保护；不要开启未经审查的 remote access。
- MIT，无付费服务为核心前提。

## 6. 许可证与再分发

MIT；原始 LICENSE 存在。未复制插件源码。

## 7. 实际阅读文件与引用完整性

已读：README、LICENSE、package.json、testing-guide、EngineWire module/compatibility、change journal、request queue、security/consent/undo 相关源码和测试文件。

## 8. 示例、测试与证据

仓库包含大量 C++ tests（例如 change journal、undo ledger、consent ledger、request queue、swarm）。当前 dev commit 对应 workflow run `48958632547` 为 cancelled；本轮没有本地编译或 Unreal runtime 测试。README 的 0.6.0 stable 与 dev package 0.6.1-beta-b 存在版本口径差异，必须固定 tag 后再试用。

## 9. 建议与正式路径

**只登记**，作为 UE 5.8 及更早版本的安全型备选。若目标引擎为 5.9，应优先评估 Epic native MCP/UE 5.9 官方工具链，不应将 EngineWire 的 5.8 兼容声明外推到 5.9。
