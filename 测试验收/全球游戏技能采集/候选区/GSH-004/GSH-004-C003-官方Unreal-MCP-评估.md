# GSH-004-C003：Epic Unreal MCP（官方 Editor MCP）评估

- 候选 ID：GSH-004-C003
- 来源：Epic Games 官方 Unreal Engine 文档
- URL：https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor
- 版本：Unreal Engine 5.9 文档，核查日期 2026-12-15
- 许可证：官方文档站点条款；本次不复制正文或源码。
- 建议：REGISTER_ONLY；等级：B（官方文档已审阅，未在用户 Editor 连接验证）。

## 解决的问题与独特增量

Epic 在 Unreal Editor 进程内部提供 MCP server，通过本地 HTTP 向兼容 MCP 客户端暴露注册的 Toolsets 和 Resources。官方列出的能力包括 Actor 编辑、Blueprint/Widget Blueprint、材质、MetaSound、PCG、Niagara、Sequencer、Slate 检查、Profiling 和自动化测试。它不是跨引擎 MCP Host，也不是独立 Skill。

## 版本、依赖和限制

- 目标：UE 5.9 文档基线；不得推断 UE 5.8.3 有相同工具集或 schema。
- 依赖：Unreal MCP、Toolset Registry、All Toolsets 或单独启用需要的 Toolset 插件。
- 客户端：官方文档列出 Claude Code、Codex、Cursor、OpenCode、Gemini CLI、VS Code GitHub Copilot、MCP Inspector 和自定义 ACP agents。
- 默认 endpoint：http://127.0.0.1:8000/mcp。
- MCP 支持 Tools 和 Resources，不支持 Prompts。
- 官方明确标记 Experimental；API 和数据格式可能变化。
- 未安装插件、未启用监听、未连接客户端、未调用工具；无用户工程测试。

## 与 GSH-017 的边界

GSH-017 已评估跨引擎 MCP host/工具路由。本候选只记录 Epic 原生、嵌入 Editor 的 Unreal 专用 server，作为 GSH-004 引擎专属工具链；不重复评估通用 host，不复制任何源码。
