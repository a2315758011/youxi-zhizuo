# GSH-010-C002：mattstruble/skills Narrative + Spatial Level Design

## B. 候选技能评估记录

```yaml
candidate_id: GSH-010-C002
task_id: GSH-010
agent_id: GPT6-GSH010-NARRATIVE-20261215
name: game-narrative + level-design
upstream:
  repository: mattstruble/skills
  url: https://github.com/mattstruble/skills
  author: mattstruble
  default_branch: main
  commit_or_version: 1e9f5225a6d33039cc26e4646245f0e75fa013fb
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED
target:
  engines: [Engine-agnostic]
  versions: [No engine version declared]
  platforms: [All game platforms]
  agent_tools: [Any SKILL.md-compatible agent]
dependencies:
  - No runtime packages or external services
  - Requires project-specific story/level documents and playtest feedback for full use
reviewed_files:
  - game-narrative/SKILL.md.upstream
  - game-narrative/references/deduction-mechanics.md
  - game-narrative/references/dialogue-and-coherence.md
  - game-narrative/references/npc-agency.md
  - game-narrative/references/player-imagination.md
  - level-design/SKILL.md.upstream
  - level-design/references/encounter-design.md
  - level-design/references/spatial-choice.md
  - README.md
  - LICENSE
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/dialogue-systems/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/level-design/SKILL.md
    - 外部专业技能库/open-game-skills/skills/disciplines/tutorial-design/SKILL.md
  overlap: PARTIAL
  unique_delta: "game-narrative 专注 NPC agency、玩家想象空间、推理/调查机制和对话一致性；level-design 补充空间选择、战斗场地几何、路线风险/奖励和遭遇空间决策。"
recommendation: PARTIAL_ADAPT
quality_grade: B
verification:
  commands:
    - GitHub commit/tree inspection at fixed commit
    - Read both SKILL.md bodies and all six linked references
    - Compare local level-design terms and scope with candidate
  actual_output:
    - 2 engine-agnostic skills reviewed
    - 6 referenced documents present in source tree and snapshot
    - game-narrative has four focused references; level-design has encounter-design and spatial-choice references
    - no code, installer, network script or runtime dependency
  user_project_test: NOT_RUN
proposed_path:
  - 外部专业技能库/mattstruble-skills/game-narrative/
  - 外部专业技能库/mattstruble-skills/level-design/
sha256_manifest:
  - 测试验收/全球游戏技能采集/候选区/GSH-010/SHA256SUMS.txt
unverified:
  - 未在用户游戏工程验证 NPC 行为、推理线索可解性或玩家想象空间
  - 未用实际关卡灰盒测试空间选择和遭遇节奏
  - 没有自动化测试或上游 playtest 数据
decision_reason: "现有 dialogue-systems 解决 Ink/Yarn/分支对话架构，但没有专门覆盖 NPC agency、玩家推理机制和玩家想象空间；现有 level-design 有遭遇设计/节奏，但缺少系统化空间选择与战斗场地几何。两份 Skill 的增量明确，MIT 许可清楚，适合局部适配而不是整体替换。"
```

## C. 人类可读交付摘要

### game-narrative 独特增量

- NPC agency：NPC 具有独立目标、信息边界、关系变化和自主反应，而不是只等待玩家触发。
- Player imagination：控制信息呈现与留白，让玩家主动推理、预测和补完。
- Deduction mechanics：线索、假设、证据、反证和结论之间建立可追踪关系。
- Dialogue coherence：对话内容与角色知识、关系、时间线和世界状态保持一致。

### level-design 独特增量

- Spatial choice：路线、视线、掩体、高差、资源和风险形成有意义的空间决策。
- Combat arena：战斗场地的进入方式、循环路线、侧翼、撤退和目标位置共同影响战术。
- Encounter design：把敌人组合、场地几何、节奏和玩家能力组合成可读的遭遇。

### 适配建议

仅吸收上述独特章节和 references，保留现有 dialogue-systems、level-design、tutorial-design 的职责边界。
