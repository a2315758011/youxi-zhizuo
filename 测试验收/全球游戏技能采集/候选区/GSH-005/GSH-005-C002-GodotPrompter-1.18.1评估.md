# GSH-005-C002：GodotPrompter 1.18.1 技能与 Agent 工作流评估

~~~yaml
candidate_id: GSH-005-C002
task_id: GSH-005
agent_id: chatgpt-gpt6-gsh-005-godot-20261215
name: GodotPrompter
upstream:
  repository: jame581/GodotPrompter
  url: https://github.com/jame581/GodotPrompter
  author: jame581
  default_branch: master
  commit_or_version: 27fb5b28aadc795f4bc5a1aac2c20ee5406c24ee; release 1.18.1
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED_WITH_NOTICE
target:
  engines: [Godot]
  versions: [Godot 4.3+ baseline; explicit Godot 4.8 stable check; Godot 4.8 C# uses .NET 10]
  languages: [GDScript, C#]
  platforms: [Windows, macOS, Linux]
  agent_tools: [Claude Code, Codex, GitHub Copilot CLI, Cursor, OpenCode, Grok, Antigravity; some host-specific integrations]
dependencies:
  - Godot Editor/CLI
  - host plugin/skill loading support
  - optional Superpowers marketplace for Claude Code integration
  - .NET 10 for Godot 4.8 C# projects
reviewed_files:
  - README.md
  - LICENSE
  - SECURITY.md
  - CHANGELOG.md
  - docs/superpowers/notes/2026-11-11-godot-4.8-deltas.md
  - docs/superpowers/notes/2026-11-11-godot-4.8-editor-check.md
  - skills/using-godot-prompter/SKILL.md
  - skills/godot-grill/SKILL.md
  - skills/addon-development/SKILL.md
  - skills/csharp-godot/SKILL.md
  - skills/godot-testing/SKILL.md
  - skills/export-pipeline/SKILL.md
  - skills/multiplayer-basics/SKILL.md
  - skills/godot-mentor/SKILL.md
  - skills/godot-project-setup/SKILL.md
  - skills/godot-code-review/SKILL.md
  - evals/SKILLS.md
  - evals/TRIGGERS.md
  - tests/agent-integration/RESULTS.md
  - tests/agent-integration/TEST_PLAN.md
  - tests/agent-integration/host-smoke-matrix.json
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/godot/
    - 外部专业技能库/AI-Agents-for-Unity/
    - 程序开发/专业游戏技能库来源与中文调度索引.md
  overlap: PARTIAL
  unique_delta: 59 个 Godot 技能、9 个专项 Agent persona、Godot 4.8 stable 迁移笔记、addon-development、GUT/GDUnit4 测试、godot-grill 需求澄清、godot-project-setup、godot-mentor、Godot code review 等；并提供 host hooks 与 35 条触发/负向评测用例。
recommendation: PARTIAL_ADAPT
quality_grade: B
verification:
  commands: []
  actual_output:
    - Release 1.18.1 published 2026-12-11；固定 commit 27fb5b28aadc795f4bc5a1aac2c20ee5406c24ee。
    - README 列出 59 skills、9 agents；核心文档对 Godot 4.8 stable 做过 RC 后复核。
    - GitHub Actions 2026-12-11：Validate、Plugin Security Scan、Release workflow 均 success。
    - 35 个 trigger/negative evaluation cases 有测试定义；RESULTS.md 不是完整的 35 case 全部执行报告，host-smoke-matrix 中仍有 pending host。
    - SECURITY：SessionStart hook 只在 Godot 项目检测到时读取 project.godot/agent instruction；godot-mentor 可写项目级 state file。
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未在真实 Godot 项目执行 59 个 Skill 或 9 个 Agent。
  - 未在全部 Agent host 上安装和验证插件；Cursor/OpenCode/Grok/Antigravity 等 host 兼容性需按矩阵逐个确认。
  - 未完整审阅 59 个 Skill 的每份 references；候选只抽查与本任务最相关的 9 个核心 Skill 和 4.8 delta 文档。
  - godot-mentor state file 写入和 SessionStart hook 在用户多 Agent 环境的行为未运行。
decision_reason: 59 技能全量导入会与现有 16 个 Godot Skill 大量重复，并引入 host hooks 和 stateful mentor。建议只评估/导入独有技能：addon-development、godot-testing、godot-project-setup、godot-grill（仅新系统设计时 opt-in）、godot-code-review、godot-mentor（显式启用并限定状态文件路径）。csharp-godot、multiplayer-basics、export-pipeline 等与现有技能重叠，先对照差异，不复制整套。
proposed_path: 外部专业技能库/GodotPrompter/（仅在后续批准后保留完整来源）；选定技能分别按完整目录导入，保留 MIT LICENSE
~~~

## 评估结论

**建议选择性吸收，不导入整个 59 技能包。**

值得优先研究的独有能力：
- addon-development：Godot 4.8 EditorPlugin/Dock/Menu API 迁移，避免旧插件接口继续使用。
- godot-testing：GUT/GDUnit4 与 SceneTree/headless 的组合测试，补足现有 headless 脚本测试。
- godot-project-setup：新项目模板和项目设置，限定新项目。
- godot-code-review：Godot 资源、场景、信号、生命周期和性能审查。
- godot-grill：仅新系统/新功能时启用；每轮提问数量需受控，不应对普通修复自动触发。
- godot-mentor：Editor 导航和工作流知识，但会写项目级 state file，必须显式启用。

其余 59 技能中大量覆盖现有 GDScript、C#、导出、UI、动画、多人游戏、物理和资源技能，不应整包重复导入。