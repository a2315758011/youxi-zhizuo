# GSH-010-C001：fcsouza/agent-skills Narrative Design Pack

## B. 候选技能评估记录

```yaml
candidate_id: GSH-010-C001
task_id: GSH-010
agent_id: GPT6-GSH010-NARRATIVE-20261215
name: worldbuilding + story-structure-game + character-design-narrative
upstream:
  repository: fcsouza/agent-skills
  url: https://github.com/fcsouza/agent-skills
  author: Fabricio Cavalcante
  default_branch: main
  commit_or_version: 04cfec4986166886d2970efe335e7ba0517de4bd
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED
target:
  engines: [Engine-agnostic]
  versions: [No engine version declared]
  platforms: [All game platforms]
  agent_tools: [Claude Code, Codex, Cursor, any Agent Skills reader]
dependencies:
  - No runtime package, network, credentials or paid service required
  - Optional companion skills: quest-narrative-coherence, game-economy-design, game-localization
  - Worldbuilding starter includes world-lore template from the upstream quest-narrative-coherence directory
reviewed_files:
  - skills/worldbuilding/SKILL.md.upstream
  - skills/worldbuilding/references/sources.md
  - skills/worldbuilding/templates/world-bible.md
  - skills/worldbuilding/templates/faction-bible.md
  - skills/worldbuilding/templates/location-template.md
  - skills/story-structure-game/SKILL.md.upstream
  - skills/story-structure-game/references/sources.md
  - skills/story-structure-game/templates/branching-diagram.md
  - skills/story-structure-game/templates/story-beat-template.md
  - skills/character-design-narrative/SKILL.md.upstream
  - skills/character-design-narrative/references/sources.md
  - skills/character-design-narrative/templates/character-bible.md
  - skills/character-design-narrative/templates/dialogue-tree.md
  - skills/quest-narrative-coherence/templates/world-lore.md
  - LICENSE
  - README.md
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/dialogue-systems/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/genres/rpg/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/level-design/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/procedural-gen/SKILL.md
    - 外部专业技能库/open-game-skills/skills/disciplines/tutorial-design/SKILL.md
  overlap: PARTIAL
  unique_delta: "建立可复用的世界圣经/阵营/地点模板、故事节拍和分支收敛图、角色圣经和对话树模板；把角色目标/秘密/关系/弧线、玩家选择后果和环境叙事连接到可维护的内容文档。"
recommendation: PARTIAL_ADAPT
quality_grade: B
verification:
  commands:
    - GitHub commit/tree inspection at fixed commit
    - Read all three core Skill bodies, all source references and all templates
    - Check that the referenced world-lore starter template is included
  actual_output:
    - 3 engine-agnostic Skills reviewed
    - 3 source/reference files and 8 templates reviewed/copied (including world-lore)
    - no installer, build script, network script or executable code in this candidate pack
    - source references include game design literature and GDC material; each Skill is actionable through named artifacts and review gates
  user_project_test: NOT_RUN
proposed_path:
  - 外部专业技能库/fcsouza-agent-skills/skills/worldbuilding/
  - 外部专业技能库/fcsouza-agent-skills/skills/story-structure-game/
  - 外部专业技能库/fcsouza-agent-skills/skills/character-design-narrative/
sha256_manifest:
  - 测试验收/全球游戏技能采集/候选区/GSH-010/SHA256SUMS.txt
unverified:
  - 未在用户实际游戏中验证叙事可读性、角色一致性和分支后果
  - 未运行上游 Agent 对话评测或内容生产任务
  - quest-narrative-coherence 的完整校验器未纳入推荐包；game-economy-design/game-localization 仅作为可选 companion
decision_reason: "当前技能库已有 dialogue-systems、RPG、level-design、procedural-gen 和 tutorial-design，但没有系统化世界圣经、角色圣经和故事分支资产模板。该包提供独特的内容文档结构和检查方法，MIT 许可清楚，完整模板/来源随包保存。建议局部导入，不替换已有对话/关卡/程序化生成技能。"
```

## C. 人类可读交付摘要

### 1. worldbuilding

产出世界圣经、阵营圣经、地点模板和 world-lore 文档。重点包括：
- 世界规则、历史、地理、文化、技术/魔法约束；
- 阵营目标、资源、关系、冲突和组织结构；
- 地点功能、视觉/叙事线索、危险、资源和任务挂钩。

### 2. story-structure-game

将故事拆成可追踪的 beats、branching choices、consequences、convergence 和 endings；使用 branching diagram 与 story-beat template 管理分支复杂度。

### 3. character-design-narrative

使用 character bible 和 dialogue tree 管理角色动机、缺陷、秘密、关系、声音、弧线和条件对白；与已有 dialogue-systems 配合，而不是替换它。

### 4. 适配边界

- 不包含 AIGC 漫剧、短剧或影视分镜工作流。
- 不包含引擎专属场景脚本。
- quest-narrative-coherence、经济一致性和本地化检查为可选后续能力，不作为本包硬依赖。
