# GSH-019-C004：Unreal Engine 5.9 / MCP / EULA 官方变更评估

~~~yaml
candidate_id: GSH-019-C004
task_id: GSH-019
agent_id: GPT6-GSH-019-OFFICIAL-RADAR-20261215
name: Unreal Engine 5.9 官方版本、Agent 工作流与 EULA 更新
upstream:
  repository: EpicGames / Unreal Engine official documentation and news
  url: https://www.unrealengine.com/news/unreal-engine-5-9-is-now-available
  author: Epic Games
  default_branch: official documentation
  commit_or_version: Unreal Engine 5.9；2026-12-10
  checked_at: 2026-12-15
license:
  type: Epic Games Unreal Engine EULA (effective 2026-12-10)
  file: https://www.unrealengine.com/news/whats-changing-in-the-unreal-engine-eula-with-5-9
  redistribution: CONDITIONAL
target:
  engines: [Unreal Engine]
  versions: [5.9]
  platforms: [Windows, macOS, Linux, Android, WebAssembly/WebGPU experimental]
  agent_tools: [Unreal MCP, Unreal Assistant, Agent Client Protocol clients, Python scripting, Unreal Canvas, Fab Agent API]
dependencies:
  - Unreal Engine 5.9
  - C++ source build for the Web platform according to the release announcement
  - WebAssembly and WebGPU browser support; experimental
  - Optional plugins and toolsets: MCP, Unreal Insights, PerfToolset, Fab, Lore
reviewed_files:
  - Unreal Engine 5.9 official release announcement
  - Unreal Engine 5.9 official release notes
  - Unreal Engine 5.9 EULA changes announcement
duplicate_check:
  related_existing_paths:
    - 程序开发/专业游戏技能库来源与中文调度索引.md（现有 Unreal 6 项技能能力概览）
    - 现有 Unreal MCP / Python / Agent workflow references
  overlap: PARTIAL
  unique_delta: MCP server auto-start/session continuity, SSE tool-call progress, local stdio transport, Unreal Insights MCP capture, expanded Python editor APIs, external agents over ACP, Fab Agent API, experimental WebAssembly/WebGPU target, new public engine-source distribution permissions under EULA.
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - Open official Unreal Engine 5.9 release notes
    - Open official 5.9 release announcement
    - Open official 5.9 EULA change notice
  actual_output:
    - UE 5.9 published 2026-12-10.
    - MCP supports tools/call progress over text/event-stream when the client accepts SSE and sends a progress token.
    - Experimental MCP Client Toolset supports local stdio with newline-delimited JSON-RPC 2.0.
    - Unreal Insights MCP can start/stop traces, list recent traces and retain loaded traces across reconnects.
    - New EULA allows public engine source distribution only with EULA copy and modified-fork labeling; engine source cannot be relicensed under MIT/GPL.
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md（Unreal MCP/5.9 版本路由；由 Unreal/MCP 专项 Agent 处理）
sha256_manifest: []
unverified:
  - No Unreal Engine 5.9 installation, MCP server or local stdio client was run.
  - Web export prerequisites differ between release-note wording and release announcement; verify the exact source-build/C++ requirement before giving build instructions.
  - No EULA legal interpretation beyond Epic's own summary was performed.
decision_reason: The official release contains major agent workflow and protocol changes, but this is not a redistributable standalone Skill. Register official links and route detailed implementation to the Unreal/MCP owner. EULA permissions are conditional and do not turn engine source into MIT/GPL.
~~~

## 1. Agent 工作流变化

- Unreal MCP（Experimental）可随编辑器启动，并在重启后维持 Agent 会话。
- MCP 工具调用可通过 SSE 返回进度；本地 stdio 传输使用 stdin/stdout 与换行分隔 JSON-RPC 2.0。
- Unreal Insights MCP 可由 Agent 控制 Trace 开始/停止、读取近期 Trace，并在重连后保留已加载 Trace。
- Python API 扩展到音频、MetaSounds、建模、物理、Niagara、材质、PCG、网络、UI、Sequencer、动画等编辑器领域。
- Unreal Assistant 支持外部 Agent（ACP），并有 UI Toolsets、Fab Toolset、Unreal Canvas 等实验能力。

## 2. EULA 变更边界

新 EULA 自 2026-12-10 生效。Epic 允许在附带 EULA、标明许可和独立维护修改分支等条件下公开分发引擎源代码；引擎代码仍受 EULA 约束，不能把引擎源代码重新许可为 MIT/GPL。公司收入门槛和线性内容 seat 规则也有变化，标准版税没有改变。必须直接阅读 EULA 原文，不可将公告摘要视为法律意见。

## 3. 来源

- https://www.unrealengine.com/news/unreal-engine-5-9-is-now-available
- https://dev.epicgames.com/documentation/unreal-engine/unreal-engine-5-9-release-notes
- https://www.unrealengine.com/news/whats-changing-in-the-unreal-engine-eula-with-5-9
