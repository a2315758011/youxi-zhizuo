# GSH-010-C003：fcsouza Quest Narrative / Mission Design

## B. 候选技能评估记录

```yaml
candidate_id: GSH-010-C003
task_id: GSH-010
agent_id: GPT6-GSH010-NARRATIVE-20261215
name: quest-narrative-coherence + quest-mission-design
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
  engines: [Engine-agnostic; TypeScript quest-state implementation]
  versions: [No fixed engine version; TypeScript boilerplate]
  platforms: [All]
  agent_tools: [Any SKILL.md-compatible agent]
dependencies:
  - quest-mission-design explicitly depends on quest-narrative-coherence
  - quest-narrative-coherence references worldbuilding, character-design-narrative, story-structure-game and game-economy-design
  - quest-mission-design references game-economy-design, postgres-game-schema and game-localization
  - TypeScript quest-system.ts; no external package imports in the reviewed file
reviewed_files:
  - skills/quest-mission-design/SKILL.md
  - skills/quest-mission-design/boilerplate/quest-system.ts
  - skills/quest-mission-design/references/sources.md
  - skills/quest-mission-design/templates/quest-template.md
  - skills/quest-narrative-coherence/SKILL.md
  - skills/quest-narrative-coherence/references/sources.md
  - skills/quest-narrative-coherence/templates/coherence-checklist.md
  - skills/quest-narrative-coherence/templates/quest-registry.md
  - skills/quest-narrative-coherence/templates/world-lore.md
  - LICENSE
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/genres/rpg/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/dialogue-systems/SKILL.md
    - GSH-010-C001 fcsouza narrative design pack
  overlap: PARTIAL
  unique_delta: "明确的 QuestType 分类、Objective AND/OR tree、quest registry、NPC busy/location/reward economy impact log，以及任务完成后的世界状态回写。"
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands:
    - Read both Skill bodies, quest-system.ts, references and templates
    - Static source review of QuestStateMachine.complete(), objective tree and state transitions
  actual_output:
    - 2 Skills and 1 TypeScript boilerplate reviewed
    - No quest-mission-design-specific unit tests found
    - complete() transitions the quest to COMPLETED without checking that required objectives are complete
    - getInstance() returns a shallow Readonly view; nested objectives remain mutable at runtime
    - workflow depends on multiple companion skills and a project quest registry
  user_project_test: NOT_RUN
proposed_path: "暂不导入；修复 completion guard、深只读/复制语义并补充 objective-tree/state-transition tests 后再复审"
sha256_manifest: []
unverified:
  - 未在 Cocos Creator 或真实任务系统运行
  - 未测试存档迁移、多人共享任务、重复奖励和断线恢复
  - 未验证可选 game-economy-design/postgres-game-schema/game-localization companion skills 的版本兼容
decision_reason: "Quest registry 和 narrative coherence 流程有价值，但实现存在可直接绕过必需目标的完成路径，且依赖链较长。不能把这段代码当成可直接导入的生产任务引擎。先登记，修复状态机与测试后再决定。"
```

## C. 人类可读交付摘要

### 有价值的能力

- QuestType：main、faction、side、chain、repeatable、discovery、social、timed、collection、escort。
- Objective tree：必需目标、可选奖励目标、AND/OR 分支、选择后果。
- Quest registry：NPC 占用、地点、奖励、前置条件、故事弧、经济影响日志。
- Coherence gate：世界设定、角色动机、时间线、派系关系和任务奖励一致性检查。

### 阻塞缺陷

`QuestStateMachine.complete()` 没有在状态转移前调用必需目标完成检查。即使任务目标未完成，也存在直接进入 `COMPLETED` 的路径。上游没有该技能的 runtime unit tests。

因此不推荐直接导入代码；仅登记设计流程和未来修复方向。
