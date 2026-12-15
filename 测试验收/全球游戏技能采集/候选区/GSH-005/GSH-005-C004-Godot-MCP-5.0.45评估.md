# GSH-005-C004：Godot-MCP 5.0.45 评估

~~~yaml
candidate_id: GSH-005-C004
task_id: GSH-005
agent_id: chatgpt-gpt6-gsh-005-godot-20261215
name: Godot-MCP
upstream:
  repository: bebabinlarsson-blip/Godot-MCP
  url: https://github.com/bebabinlarsson-blip/Godot-MCP
  author: bebabinlarsson-blip
  default_branch: main
  commit_or_version: ca83a58e730f6332106c006e49ed9dd8bd5f3d8a; release v5.0.45 (2026-09-26)
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED_WITH_NOTICE
target:
  engines: [Godot]
  versions: [Godot 4.7+; 4.8 compatibility not independently verified]
  languages: [GDScript, Python]
  platforms: [Windows, macOS, Linux]
  agent_tools: [MCP-compatible clients; local stdio/HTTP]
dependencies:
  - Godot Editor plugin
  - Python 3.11–3.14
  - uv/uvx
  - local token/handshake configuration
reviewed_files:
  - README.md
  - LICENSE
  - SECURITY.md
  - docs/TOOLS.md
  - addons/godot_ai/plugin.cfg
  - addons/godot_ai/connection.gd
  - addons/godot_ai/dispatcher.gd
  - addons/godot_ai/handlers/reflection_handler.gd
  - addons/godot_ai/handlers/filesystem_handler.gd
  - addons/godot_ai/clients/codex.gd
duplicate_check:
  related_existing_paths:
    - tomyud1/godot-mcp (本任务 C003)
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/godot/
  overlap: HIGH
  unique_delta: 81 tool families, 1,820+ operation definitions and a reflection-based domain_manage tool; local loopback-only server, rotating capability tokens, handle validation and ephemeral GDScript execution. Broad project/asset/scene/editor API surface.
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands: []
  actual_output:
    - GitHub latest release v5.0.45, published 2026-09-26; current main commit date 2026-09-26.
    - README describes 81 tool families and 1,820+ operations; docs/TOOLS.md lists 46 MCP top-level tools and 19 high-traffic verbs (different counting levels).
    - SECURITY states default loopback binding and token/handle checks; optional public tunnel changes exposure and requires explicit configuration.
    - GitHub Actions latest Nightly Diagnostics runs on 2026-12-10, 12-11, 12-13, 12-14 failed across Linux/Windows/macOS matrix; root cause not inspected.
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未在 Godot 4.8 工程运行；当前文档只声明 Godot 4.7+。
  - 未完整审阅 1,820 个操作定义、所有反射 handler 和文件系统操作。
  - Nightly Diagnostics 失败原因未核验；无近期成功证据可替代。
  - 未验证 public tunnel、remote transport、token rotation 与多客户端并发。
decision_reason: 工具面广且安全模型比无认证 localhost 工具更完整，但最新 release 已超过两个半月，且最近四次 Nightly Diagnostics 均失败；工具执行 GDScript/文件系统操作具有较高权限。先登记，不安装；待 nightly 恢复、Godot 4.8 兼容矩阵和最小权限审查通过后再考虑。
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md（Godot MCP 工具来源条目，标注 nightly fail）
~~~

## 评估结论

**只登记为高覆盖率备选，不作为当前推荐安装项。**

其本地回环、令牌、handle 校验和临时 GDScript 执行设计值得关注，但不能忽略最近 Nightly Diagnostics 连续失败。工具数量和操作数量也不是质量或安全证明。