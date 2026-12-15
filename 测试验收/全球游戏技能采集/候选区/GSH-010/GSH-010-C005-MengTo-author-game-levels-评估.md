# GSH-010-C005：MengTo Author Game Levels

## B. 候选技能评估记录

```yaml
candidate_id: GSH-010-C005
task_id: GSH-010
agent_id: GPT6-GSH010-NARRATIVE-20261215
name: author-game-levels
upstream:
  repository: MengTo/Skills
  url: https://github.com/MengTo/Skills
  author: Meng To
  default_branch: main
  commit_or_version: f83641b8d988b3fb63e20365fd3d47d9cb29dbb7
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED
target:
  engines: [Three.js]
  versions: [No fixed Three.js version declared]
  platforms: [Web, desktop/mobile browser]
  agent_tools: [Codex, Claude Code, Cursor]
dependencies:
  - Three.js scene/runtime
  - project-specific collision, navigation, encounter and browser traversal harness
  - no paid service or credential required by the Skill itself
reviewed_files:
  - agent-skills/game-development/author-game-levels/SKILL.md
  - agent-skills/game-development/author-game-levels/agents/openai.yaml
  - README.md
  - LICENSE
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/level-design/SKILL.md
    - 外部专业技能库/open-game-skills/skills/disciplines/level-blockout/SKILL.md
  overlap: PARTIAL
  unique_delta: "强调单一可玩平面、稳定 zone/anchor ID、独立 visual/collision/navigation/encounter layers、光源 emitter inventory、浏览器 desktop/mobile route traversal 和 deterministic reset fixtures。"
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands:
    - GitHub commit/tree inspection
    - Read SKILL.md, agents/openai.yaml, README and LICENSE
  actual_output:
    - 63-line Three.js level-authoring workflow
    - Strictly forbids walkable vertical traversal, stairs, ramps, elevated platforms and out-of-plane navigation
    - Includes source-to-light inventory, collision/nav agreement, deterministic gate/reset and browser playthrough checklist
    - No code module or automated test suite in this skill folder
  user_project_test: NOT_RUN
proposed_path: "仅登记为 Three.js flat-world/top-down 3D 项目的专项 workflow，不放入通用 level-design 入口"
sha256_manifest: []
unverified:
  - 未在 Three.js 项目实测
  - 未验证 desktop/mobile browser playthrough、lighting budget 和 navigation/collision agreement
  - 其单平面约束不适用于平台跳跃、垂直探索或多层地牢
decision_reason: "有明确工程边界和验证清单，但强制单平面、无垂直通行是特定游戏形态约束，不应成为通用关卡设计规则。保留为 niche reference，不直接导入通用技能库。"
```

## C. 人类可读交付摘要

该技能的独特价值不是通用关卡理论，而是 Three.js 平面游戏的工程化关卡验证：
- 稳定区域/锚点 ID；
- visual、collision、navigation、encounter 数据层分离；
- 光源必须关联可见 emitter 并记录 inventory；
- desktop/mobile 浏览器中逐条走通关键与可选路线；
- 验证 gate/reset、zone containment、camera framing 和 touch controls。

它不适合 2D Cocos、平台跳跃或垂直探索项目作为通用规则，因此仅登记。
