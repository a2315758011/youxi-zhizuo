# GSH-017-C001：GameDev MCP Server 评估

~~~yaml
candidate_id: GSH-017-C001
task_id: GSH-017
agent_id: GPT6-GSH-017-GAME-MCP-TOOLS-20261215
name: GameDev MCP Server
upstream:
  repository: IvanMurzak/GameDev-MCP-Server
  url: https://github.com/IvanMurzak/GameDev-MCP-Server
  author: Ivan Murzak
  default_branch: main
  commit_or_version: "v9.7.2 / d5f4fd71792440b1e07b1f5f96971d3d216c1710"
  checked_at: 2026-12-15T13:46:00+08:00
license:
  type: Apache-2.0
  file: LICENSE
  redistribution: ALLOWED
target:
  engines:
    - Unity（通过独立 Unity-MCP 插件）
    - Godot（通过独立 Godot-MCP 插件）
    - Unreal（通过独立 Unreal-MCP 插件）
  versions:
    - GameDev-MCP-Server 9.7.2
    - McpPlugin 9.x 兼容线
    - .NET 10
  platforms:
    - Windows
    - Linux
    - macOS
    - Docker linux/amd64、linux/arm64
  agent_tools:
    - MCP stdio 客户端
    - MCP streamable HTTP 客户端
dependencies:
  - .NET 10 runtime（直接安装/运行）
  - 与主机兼容的 McpPlugin 引擎插件；主机本身不包含引擎编辑器功能
  - Redis 可选：HTTP MCP session 跨服务重启恢复
  - OAuth 2.1 issuer/public URL 可选：HTTP 身份认证
  - Docker 可选
reviewed_files:
  - README.md
  - LICENSE
  - docs/compatibility.md
  - docs/configuration.md
  - docs/hosting.md
  - src/Program.cs
  - tests/GameDev.MCP.Server.Tests/HostAuthDefaultsTests.cs
  - tests/GameDev.MCP.Server.Tests/ToolVisibilityTests.cs
  - .github/workflows/test_pull_request.yml
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/AI-Agents-for-Unity/unity-mcp/SKILL.md
    - 外部专业技能库/DeepSeek-Harness-Plugin-Dev-Skill/SKILL.md
    - 程序开发/专业游戏技能库来源与中文调度索引.md
  overlap: PARTIAL
  unique_delta: "一个 MCP host 对接 Unity/Godot/Unreal 三类插件；提供 stdio/streamable HTTP、插件版本兼容表、认证、Origin 校验、项目路由与可选 Redis session 恢复。实际工具目录由引擎插件动态提供。"
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - "未在本 Agent 环境执行 dotnet build/test 或安装命令。"
    - "查阅上游 test-pull-request 工作流与指定 commit 的 Actions 运行结果。"
  actual_output:
    - "上游 GitHub Actions: test-pull-request — completed / success（commit d5f4fd71792440b1e07b1f5f96971d3d216c1710）。未取得逐条测试控制台日志。"
  user_project_test: NOT_RUN
proposed_path: "程序开发/专业游戏技能库来源与中文调度索引.md（跨引擎 MCP Host 登记项；仅记录链接和兼容矩阵）"
sha256_manifest: []
unverified:
  - 用户实际使用的 Unity/Godot/Unreal 插件版本尚未确认。
  - 未连接用户具体游戏工程或本机 MCP 客户端。
  - 不支持 Cocos Creator / Phaser；不能当作通用游戏编辑器 MCP。
  - HTTP 部署必须按文档配置认证、Origin 和 TLS；不得把 loopback 本地配置直接暴露到公网。
decision_reason: "Apache-2.0 许可清楚、版本新且有自动化测试；但主机本身不提供引擎工具，能力完全依赖独立插件。现有库已有 Unity MCP 操作技能和 DSH 协议桥开发技能，导入主机源码或写成通用 Skill 会重复并扩大维护面，因此只登记为可选跨引擎工具宿主。"
~~~

## 真实解决的问题

它把 AI 客户端的 MCP 请求转发给运行中的 Unity、Godot 或 Unreal 插件。README 明确说明服务端不含引擎专属代码；工具、prompt 和 resource 都由连接的插件提供。因此它解决的是“一个引擎插件生态如何以统一 MCP host 暴露给多个 Agent”，不是提供 3 个引擎的完整工具实现。

## 关键版本与依赖

- 最新 release：v9.7.2，发布时间 2026-12-15。
- 兼容文档：9.7.0+ 对应 McpPlugin 9.x（文档注明 8.x 插件协议兼容，但应以具体插件发布说明为准）。
- 运行时：.NET 10。
- 默认传输：stdio；也支持 streamable HTTP。
- 身份验证：stdio 默认 none；HTTP 在配置 issuer 与 public URL 时默认 OAuth；也支持显式共享 token。默认 bind 为 loopback。
- Redis 只在需要 HTTP session 跨重启恢复时才需要；Sentry 为可选配置。

## 与现有库的关系

- 现有 unity-mcp Skill 已覆盖 Unity Editor 状态优先操作、场景/资源/PlayMode/截图检查；本候选不替代该 Skill。
- DSH Plugin Dev Skill 已覆盖开发 MCP/协议桥的通用方法；本候选新增的是可运行的跨引擎插件 host、插件版本配对和 session/auth 机制。
- 没有发现本仓库已收录 IvanMurzak 这一相同上游来源。

## 风险与边界

- 不能只安装 host 就期待出现工具；必须另装与版本匹配的 Unity-MCP、Godot-MCP 或 Unreal-MCP 插件。
- 工具调用超时后不会自动重发；文档提醒编辑器里的工具可能仍在运行，不能盲目重复执行。
- HTTP 若使用 token，token 会在 TLS 终止前以网络传输；部署时应配置 TLS。OAuth 需要 issuer 与 public URL。
- 它不是 Cocos/Phaser 编辑器桥，不应为用户当前的 Cocos/Phaser 工程直接引入。
- 本候选只建议在来源索引登记，不复制服务端源码，不复制引擎插件。

## 阅读与验证边界

实际阅读了 README、LICENSE、兼容性、配置、认证/托管文档、Program.cs、认证默认值测试、工具可见性测试及 CI 工作流。上游 Actions 对指定 commit 显示成功；没有在本 Agent 环境执行 dotnet 命令，也没有接入用户游戏工程。B 级，不是 A 级。
