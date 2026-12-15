# GSH-009-C004：silentkamper/agent-skill-vault Card Game Reference

## B. 候选技能评估记录

```yaml
candidate_id: GSH-009-C004
task_id: GSH-009
agent_id: GPT6-GSH009-GAMEPLAY-20261215
name: Card effect resolution and structure (depth)
upstream:
  repository: silentkamper/agent-skill-vault
  url: https://github.com/silentkamper/agent-skill-vault
  author: silentkamper
  default_branch: master
  commit_or_version: 57b79e83109b48e8b45edaeae493394ee0cde450
  checked_at: 2026-12-15
license:
  type: "Apache-2.0 at game-development/; individual card-game frontmatter says MIT, conflicting with SOURCES.md upstream attribution"
  file: game-development/LICENSE + SOURCES.md
  redistribution: CONDITIONAL
target:
  engines: [Engine-agnostic card games, deckbuilders, TCG/CCG]
  versions: [No engine version declared]
  platforms: [Godot, Unity, Phaser examples; engine-neutral pseudocode]
  agent_tools: [Hermes Agent, any SKILL.md-compatible agent]
dependencies:
  - No runtime dependency; Python-like pseudocode only
  - Engine-specific RNG notes for Godot 4.7, Unity 6.3 and Phaser 4
reviewed_files:
  - README.md
  - SOURCES.md
  - game-development/LICENSE
  - game-development/card-game/SKILL.md
  - game-development/card-game/references/effect-resolution.md
  - existing local card-game/SKILL.md
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/genres/card-game/SKILL.md
  overlap: HIGH
  unique_delta: "118 行补充参考：数据驱动效果解释器、FIFO/LIFO trigger queue/stack、同时触发顺序、目标在结算时失效的 fizzle 规则、原子化出牌、构筑/Deckbuilder 区别、Fisher-Yates shuffle、公平性和各引擎 RNG 上界。"
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands:
    - GitHub metadata/tree inspection
    - Read SOURCES.md, license, card-game SKILL and effect-resolution reference
    - Compare current mirror card-game SKILL and reference path
  actual_output:
    - repo last pushed 2026-11-04; commit 57b79e83109b48e8b45edaeae493394ee0cde450
    - game-development/LICENSE is Apache-2.0
    - SOURCES.md says skill bodies are imported/reformatted from awesome-gamedev-agent-skills; no separate source attribution for effect-resolution.md
    - forked card-game frontmatter declares MIT, while SOURCES.md lists upstream Apache-2.0
    - local card-game/SKILL.md already links references/effect-resolution.md, but that file is absent in the current mirror
  user_project_test: NOT_RUN
proposed_path: "若确认该 reference 的作者/来源和适用许可证，单独补入 外部专业技能库/awesome-gamedev-agent-skills/skills/genres/card-game/references/effect-resolution.md；不导入整个 skill vault"
sha256_manifest: []
unverified:
  - 未确认 effect-resolution.md 的独立作者与原始来源
  - 未确认 frontmatter MIT 与上游 Apache-2.0 的兼容/再授权依据
  - 未执行卡牌效果队列或 shuffle 实测
decision_reason: "参考内容对当前 card-game 技能有实际增量，并且可以修复现有相对链接断链；但来源表未说明该参考文件的独立来源，且同一目录的 license 元数据互相矛盾。先登记，解决来源与许可证问题后再决定是否补入单个 reference。"
```

## C. 人类可读交付摘要

- 这不是一套新的卡牌技能，而是对已有 card-game 的一份补充 reference。
- 其价值在于效果解释器、触发队列/堆栈、fizzle、原子化出牌和确定性洗牌。
- 当前仓库已有 `card-game/SKILL.md` 引用 `references/effect-resolution.md`，但镜像目录缺少该文件。
- 该仓库将游戏开发技能标为 Apache-2.0，同时某些 frontmatter 标为 MIT，且未为此 reference 单独列来源。因此不复制，先登记。
