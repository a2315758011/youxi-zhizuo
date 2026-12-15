# GSH-008-C002：Roblox Dev Skill 独立技能库

## B. 候选技能评估记录

```yaml
candidate_id: GSH-008-C002
task_id: GSH-008
agent_id: GPT6-GSH008-LONGTAIL-20261215
name: Roblox Dev Skill
upstream:
  repository: MSayib/roblox-dev-skill
  url: https://github.com/MSayib/roblox-dev-skill
  author: MSayib
  default_branch: master
  commit_or_version: b0e07a352a16d66967dea62d11c6d0d1fb563be4
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED
target:
  engines: [Roblox]
  versions: [Roblox Studio 0.749.0.7491426, Luau 0.749, verified 2026-12-06]
  platforms: [Roblox Studio, Windows, macOS, Linux]
  agent_tools: [Claude Code, Codex, Cursor, Antigravity, GitHub Copilot, Agent Skills-compatible agents, Roblox Studio MCP]
dependencies:
  - 20 focused references; optional local RobloxDocs API dump
  - Python 3.6+ for API docs utilities; bash/curl/tar for shell installer
  - Roblox Studio built-in MCP for editor actions; user must separately enable Studio MCP and permissions
  - network required to download/update API dumps and install the skill
reviewed_files:
  - SKILL.md
  - README.md
  - LICENSE
  - references/agent-safety.md
  - references/engine-release-history.md
  - references/luau-fundamentals.md
  - references/security-hardening.md
  - references/project-structure.md
  - tools/robloxdocs/README.md
  - tests/lint/check_sources.py
  - install.sh
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/other-engines/roblox-*
    - 程序开发/专业游戏技能库来源与中文调度索引.md
  overlap: HIGH
  unique_delta: "引擎版本快照与 Luau 版本追踪、20 个领域参考、agent→Studio 信任边界、API dump 差分/过时 API 检查、示例 claim 检查和更细的 Roblox 内置 rbx-* skill 路由。"
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - GitHub repo metadata and commit inspection
    - GitHub recursive tree inspection
    - Read core SKILL.md, safety reference, Luau reference, API release history and installer
  actual_output:
    - Skill 2.24.0; Studio 0.749.0.7491426 / Luau 0.749; last verified 2026-12-06
    - 20 focused reference guides
    - 41-tool Studio MCP surface and 18 built-in rbx-* skill routes are author-described and documented
    - install.sh is 746 lines and contains network download/install/link logic; not executed
    - API monitor utilities access external version/API sources; not executed
  user_project_test: NOT_RUN
proposed_path: "只登记来源；如后续需要，另立 Roblox API 版本雷达 / 安全边界专项任务"
sha256_manifest: []
unverified:
  - 未在用户 Roblox Studio place 运行任何示例
  - 未重跑上游 CI、Luau 类型检查或 API dump pipeline
  - Roblox 按周发布，2026-12-06 的版本快照不应当作 2026-12-15 当前版本
  - MCP 工具部分与 GSH-017 职责重叠
decision_reason: "质量和独特资料较强，但与现有 Roblox Luau/DataStore/Networking/Physics/UI/Studio Workflow 技能高度重叠，且包含大量 Roblox Studio MCP 细节，超出 GSH-008 边界。保留为版本雷达和安全参考候选，不整体复制。"
```

## C. 人类可读交付摘要

- 版本：2.24.0；commit `b0e07a352a16d66967dea62d11c6d0d1fb563be4`。
- MIT 许可，包含 20 份细分 references、测试、安装脚本和 API dump 工具。
- 独特价值：按 Roblox 引擎版本拆分 API dump、版本差异、脚本能力/安全限制，以及 Agent 对 Studio 的权限边界。
- 主要风险：其安装器会下载文件并在 Agent 目录建立链接；API monitor 会访问网络并生成本地 API 数据。没有审阅完成前不应运行。
- 不建议直接导入整套；如果需要，未来拆分 `GSH-008-ROBLOX-API-DRIFT`，只研究 API 漂移与静态示例检查，不重复 MCP 工作流。
