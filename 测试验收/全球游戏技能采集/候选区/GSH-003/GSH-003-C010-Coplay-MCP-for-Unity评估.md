# GSH-003-C010：Coplay MCP for Unity 评估

~~~yaml
candidate_id: GSH-003-C010
task_id: GSH-003
agent_id: chatgpt-gpt6-gsh-003-unity-20261215
name: MCP for Unity
upstream:
  repository: CoplayDev/unity-mcp
  url: https://github.com/CoplayDev/unity-mcp
  author: CoplayDev
  default_branch: beta
  commit_or_version: v10.3.0 (release 2026-10-04); UPM and Python server both 10.3.0
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED_WITH_NOTICE
target:
  engines: [Unity]
  versions: [Unity 2021.3 LTS through Unity 6.x]
  platforms: [Windows, macOS, Linux]
  agent_tools: [Any MCP-compatible client; Claude, Codex, Cursor, VS Code, Windsurf, Cline, Gemini CLI]
dependencies:
  - Unity UPM package com.coplaydev.unity-mcp 10.3.0
  - Python >=3.10 and uv/uvx
  - Server dependencies fastmcp, mcp, pydantic, httpx, fastapi, uvicorn, click
reviewed_files:
  - README.md
  - LICENSE
  - SECURITY.md
  - MCPForUnity/package.json
  - MCPForUnity/Editor/Tools/ExecuteCode.cs
  - Server/README.md
  - Server/pyproject.toml
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/AI-Agents-for-Unity/unity-mcp/SKILL.md
    - FunplayAI/funplay-unity-mcp (本任务 C009)
  overlap: HIGH
  unique_delta: 50 个专用 MCP tool entrypoints；成熟的 Unity 2021.3 LTS 起步兼容范围；独立 Python/uvx MCP server、Docker/stdio/HTTP 传输和可选 remote-hosted API-key authentication。相较 Funplay 的优势主要是更早 Unity 版本支持和生态成熟度，不是新 Skill。
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands: []
  actual_output:
    - GitHub repo metadata：非归档，MIT，release v10.3.0，2026-10-04。
    - UPM package.json：Unity 2021.3，package version 10.3.0。
    - Server pyproject：Python >=3.10；server 10.3.0。
    - SECURITY：HTTP Local 默认只绑定 loopback；LAN bind 需要显式开启；Remote 模式默认要求 HTTPS 与 API-key authentication。
    - ExecuteCode.cs：execute_code 默认 safety_checks=true，但检查方式为危险字符串/调用黑名单；参数可关闭 safety_checks。
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未安装 Unity UPM package 或运行 uvx server。
  - 未执行 MCP tools、Unity Editor test 或 build。
  - 未验证 remote-hosted auth provider、API key lifecycle 和 telemetry 实际发送行为。
  - 代码黑名单不是安全沙箱；关闭 safety_checks 后不可视为受限执行。
decision_reason: 是维护活跃、MIT、支持较旧 Unity 版本的成熟 MCP 工具，但与 C009 Funplay 及现有 unity-mcp Skill 的功能高度重叠。应作为对照备选登记，不复制其服务端源码到 Skill 目录；若需要兼容 Unity 2021.3 或 Python/uvx server 架构，可单独测试。
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md（Unity MCP 工具来源条目）
~~~

## 评估结论

**登记为成熟备选。** 它的兼容范围较宽，工具覆盖场景、资产、脚本、测试、构建、Profiler 等；本地 HTTP 默认 loopback，远程托管要求 API key。

主要风险是 execute_code：默认黑名单只拦截部分危险文本模式，不构成沙箱，而且参数可关闭检查。不得把它宣传为“安全执行环境”。