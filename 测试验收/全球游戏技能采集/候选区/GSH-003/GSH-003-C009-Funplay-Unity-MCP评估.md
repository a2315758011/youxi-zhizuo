# GSH-003-C009：Funplay MCP for Unity 评估

~~~yaml
candidate_id: GSH-003-C009
task_id: GSH-003
agent_id: chatgpt-gpt6-gsh-003-unity-20261215
name: Funplay MCP for Unity
upstream:
  repository: FunplayAI/funplay-unity-mcp
  url: https://github.com/FunplayAI/funplay-unity-mcp
  author: FunplayAI
  default_branch: main
  commit_or_version: 1e841af318d000ff8500e8d7965cd06815c3ea10; package v0.8.1
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED_WITH_NOTICE
target:
  engines: [Unity]
  versions: [Unity 2022.3+]
  platforms: [Windows, macOS, Linux; Editor-side bridge]
  agent_tools: [MCP-compatible clients including Codex, Claude Code, Cursor, VS Code Copilot, Kimi, OpenCode, Antigravity, DeepSeek Harness]
dependencies:
  - Unity Package Manager package com.gamebooom.unity.mcp 0.8.1
  - com.unity.nuget.newtonsoft-json 3.2.1
  - com.unity.inputsystem 1.7.0
  - com.unity.ugui 1.0.0
  - optional local broker / external media tools for selected workflows
reviewed_files:
  - README.md
  - LICENSE
  - package.json
  - Documentation~/execution-trust.md
  - Documentation~/execution-trust-upgrade.md
  - Documentation~/multi-project-setup.md
  - Editor/MCP/Server/MCPExecutionBridge.cs
  - Editor/MCP/Server/MCPProjectContext.cs
  - Editor/MCP/Server/HttpMCPTransport.cs
  - Editor/MCP/Server/MCPServerService.cs
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/AI-Agents-for-Unity/unity-mcp/SKILL.md
    - 外部专业技能库/AI-Agents-for-Unity/unity-orient/SKILL.md
    - 外部专业技能库/Unity-Technologies-Unity-Skills/unity-cli/
  overlap: HIGH
  unique_delta: Project-bound MCP URL and expected_context mutation guard; derived per-project loopback ports; execution receipts and idempotency request_key; durable recovery after domain reload; explicit tool exposure Core/Full; input simulation, screenshots, play-mode automation and built-in project skills. This is a concrete MCP implementation, not another generic Unity MCP instruction Skill.
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands: []
  actual_output:
    - Release v0.8.1 published 2026-12-15; commit 1e841af318d000ff8500e8d7965cd06815c3ea10.
    - Upstream release reports full EditMode tests: Unity 2022.3.62f3c1 and Unity 6000.3.29f1 each 1,091 passed, 0 failed, 1 optional ffmpeg-dependent skip.
    - Core profile 40 tools; Full profile 185 tools, per upstream execution-trust upgrade report.
    - HTTP transport source binds to IPAddress.Loopback. Project context code validates project id and process instance before mutations.
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未在用户 Unity 项目安装 v0.8.1 或连接任何 MCP 客户端。
  - 上游 1,091 项测试是作者项目测试，不是用户项目实测；Windows/macOS/Linux 跨平台差异未验证。
  - project_id / expected_context 是误路由保护，不是身份认证或安全沙箱；execute_code 仍在 Unity Editor 线程执行代码。
  - 远程/外网访问和 broker mode 的实际配置未验证。
decision_reason: 功能与现有 unity-mcp Skill 重叠，但该 Skill 本身不提供 MCP 服务端。Funplay 是具体工具实现，且 0.8.1 的 project-binding、幂等执行回执和结果证据机制具有独特价值。由于本任务是技能/来源采集而非安装 MCP 插件，只登记到 Unity MCP 工具来源索引；后续如需试用，先在隔离 Unity 项目和专用 Agent 配置中安装。
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md（Unity MCP 工具来源条目；不放入外部专业技能库的 Skill 正文目录）
~~~

## 评估结论

**值得进入 Unity MCP 工具来源索引，不作为 Skill 文件导入。**

v0.8.1 的主要独特增量是多项目路由和可恢复执行：项目路径绑定 URL、expected_context 防误写、按项目派生端口、request_key 幂等回执、domain reload 后不盲目重放，以及 Core/Full 工具暴露控制。它还提供输入模拟、截图和 Play Mode 验证能力。

安全边界必须说清：服务端默认绑定 127.0.0.1；project context 只是路由保护，不是身份认证或沙箱；execute_code 仍能在 Editor 中执行 C#。上游 1,091 项测试通过是作者自己的测试证据，不是用户项目验证。