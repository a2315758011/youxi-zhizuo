# GSH-003-C011：AnkleBreaker Unity MCP 多 Agent 工具评估

~~~yaml
candidate_id: GSH-003-C011
task_id: GSH-003
agent_id: chatgpt-gpt6-gsh-003-unity-20261215
name: AnkleBreaker Unity MCP
upstream:
  repository: AnkleBreaker-Studio/unity-mcp-server
  url: https://github.com/AnkleBreaker-Studio/unity-mcp-server
  author: AnkleBreaker Studio
  default_branch: main
  commit_or_version: server v2.36.0 (2026-10-06); release says paired Unity plugin v2.41.0; main last pushed 2026-10-23
  checked_at: 2026-12-15
license:
  type: AnkleBreaker Open License v1.0
  file: LICENSE
  redistribution: CONDITIONAL_CUSTOM_TERMS
target:
  engines: [Unity]
  versions: [Unity 6.6 modernization noted; plugin/server capability negotiation required]
  platforms: [Windows, Linux CI stated; macOS not verified]
  agent_tools: [Node.js MCP clients]
dependencies:
  - Node.js 18+
  - paired UPM plugin AnkleBreaker-Studio/unity-mcp-plugin
  - npm dependencies and plugin/server compatible capability versions
reviewed_files:
  - README.md
  - LICENSE
  - release v2.36.0 notes
  - docs/queue-monitoring.md (listed and referenced; body not fully read)
  - docs/queue-protocol.md (listed and referenced; body not fully read)
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/AI-Agents-for-Unity/unity-mcp/SKILL.md
    - FunplayAI/funplay-unity-mcp (本任务 C009)
    - CoplayDev/unity-mcp (本任务 C010)
  overlap: HIGH
  unique_delta: Per-editor fair FIFO scheduling, per-agent request routing, explicit project selection, MPPM/ParrelSync player discovery, agent action history, named undo for supported operations, queue timings and capability negotiation; targets multi-agent contention rather than only single-agent Editor control.
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands: []
  actual_output:
    - Repo metadata reports SPDX NOASSERTION; actual LICENSE is custom AnkleBreaker Open License v1.0.
    - LICENSE requires attribution phrase and logo for products/tools/services integrating the software, prohibits resale/commercial distribution as a tool/service, but permits internal commercial use at no cost and free extensions.
    - Release v2.36.0 says paired plugin v2.41.0; claims 293/293 server tests and CI green on Node 18/20/22/24 Windows/Linux.
    - README lists 347 named operations, 80 exposed MCP tools and 269 advanced tools on demand; counts are checked-in definitions, optional tools require matching Unity packages.
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未核对 server v2.36.0 与 plugin v2.41.0 的当前兼容矩阵和 main 未发布改动。
  - 未读取完整 SECURITY/架构/队列协议源码；仓库根 SECURITY.md 路径返回 404，不能宣称已完成安全审计。
  - 未运行 293 项上游测试；该数字来自 release 声明，非本 Agent 执行。
  - 未在真实多 Agent Unity 工程验证队列公平性、取消/重试、Undo、MPPM 或跨平台行为。
decision_reason: 多 Agent per-editor queue、fair scheduling 和审计记录与用户的并行 Worker 场景高度相关，但自定义许可证含归属展示和禁止转售条款；同时 server/plugin 版本需配对，根 SECURITY 文件缺失。先登记，不复制、不安装；若后续需要集成，必须单独进行许可证和双仓库版本验收。
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md（自定义许可的 Unity MCP 多 Agent 工具候选；标注不可随意转售）
~~~

## 评估结论

**多 Agent 场景值得重点关注，但当前不适合直接导入。**

它最独特的是每个 Unity Editor 独立队列、Agent 间公平调度、项目路由、MPPM/ParrelSync、多 Agent 操作历史和 Undo。这个能力与普通 MCP 工具数量不同，值得单独登记。

但它不是 MIT/Apache 等常见开源许可：自定义许可证要求集成产品展示指定归属文字和 logo，并禁止将软件作为工具/服务转售。server v2.36.0 还要求与 plugin v2.41.0 配套；根 SECURITY.md 未找到。先完成许可证、版本兼容和真实队列测试，再考虑接入。