# GSH-005-C003：Godlink MCP for Godot 评估

~~~yaml
candidate_id: GSH-005-C003
task_id: GSH-005
agent_id: chatgpt-gpt6-gsh-005-godot-20261215
name: Godlink MCP for Godot
upstream:
  repository: tomyud1/godot-mcp
  url: https://github.com/tomyud1/godot-mcp
  author: tomyud1
  default_branch: main
  commit_or_version: 2c1f30088437d9d842eb6b32069f93b979e718ec (main snapshot); package/changelog 0.6.1; latest GitHub release tag v0.6.0
  checked_at: 2026-12-15
license:
  type: MIT
  file: addons/godot_mcp/LICENSE
  redistribution: ALLOWED_WITH_NOTICE
target:
  engines: [Godot]
  versions: [Godot 4.4+; README recommends 4.7+ for current Godlink workflows]
  languages: [GDScript, TypeScript]
  platforms: [Windows, macOS, Linux]
  agent_tools: [MCP-compatible clients]
dependencies:
  - Godot Editor plugin
  - Node.js LTS
  - npm package godot-mcp-server
  - @modelcontextprotocol/sdk, ajv, ws
reviewed_files:
  - README.md
  - CHANGELOG.md
  - addons/godot_mcp/plugin.cfg
  - addons/godot_mcp/LICENSE
  - mcp-server/package.json
  - tests/godot/run.sh
  - tests/godot/run_tests.gd
  - mcp-server/src/tools/batch-tools.ts
  - addons/godot_mcp/utils/undo_manager.gd
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/godot/godot-nodes-scenes/
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/godot/godot-resources/
    - 外部专业技能库/AI-Agents-for-Unity/unity-mcp/SKILL.md
  overlap: PARTIAL
  unique_delta: 69 MCP tools; typed property writes and schema validation; batch_execute atomic mode; explicit undo/redo snapshot ring; scene/node/resource operations and editor-side state inspection. Existing Godot Skills describe workflows but do not provide an MCP Editor server.
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands: []
  actual_output:
    - Current package/plugin and server changelog report 0.6.1; latest GitHub Release tag is v0.6.0, so release/tag metadata lags current main/package version.
    - README reports 69 tools and Godot 4.4+ compatibility.
    - Test runner includes separate Godot game-mode and editor-mode suites; release notes report 91 game checks + 80 editor checks. These are upstream claims, not tests run here.
    - batch_execute defaults to atomic mode; undo manager stores bounded snapshots under project addon cache.
    - README states one Editor instance at a time; multiple MCP clients share that same Editor state.
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未安装插件或 npm MCP server。
  - 未在 Godot 4.8 Editor 执行 91+80 tests；未确认最新 0.6.1 与发布包/Asset Store 的版本同步。
  - 未验证多个 Agent 并发写入时的冲突控制；README 明确一个 Editor 实例由多个客户端共享。
  - 测试脚本含清理命令；虽然脚本先切换到自身 tests/godot 目录，本任务未执行任何脚本。
decision_reason: 是具体 Editor MCP 工具而不是 Skill；有较好的类型校验、原子批量操作和撤销快照机制。适合登记到 Godot MCP 工具来源索引，后续在隔离 Godot 4.8 工程试用；不复制源码到 Skill 目录，也不在本任务安装。
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md（Godot MCP 工具来源条目）
~~~

## 评估结论

**值得进入工具来源索引，暂不安装。**

它的优势是工具层面提供原子批量修改、属性 schema 校验和独立 Undo snapshot；不是仅让 Agent 生成 GDScript。限制是同一 Editor 状态由多个 MCP 客户端共享，不适合作为多 Agent 同时修改同一工程的隔离机制。