# GSH-009-C001：MengTo/Skills 游戏战斗技能

## B. 候选技能评估记录

```yaml
candidate_id: GSH-009-C001
task_id: GSH-009
agent_id: GPT6-GSH009-GAMEPLAY-20261215
name: Design Action Combat + Build Elemental Spells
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
  engines: [Web 3D, Three.js-compatible game runtimes, engine-agnostic action combat checklist]
  versions: [No fixed engine version declared]
  platforms: [Web]
  agent_tools: [Codex, Claude Code, Cursor, any Agent Skills reader]
dependencies:
  - design-action-combat: none
  - build-elemental-spells: Three.js Vector3-compatible position objects, game simulation clock, collision/line-of-sight callback
  - no network service, credentials, paid API or installer required for the included helper
reviewed_files:
  - agent-skills/game-development/design-action-combat/SKILL.md
  - agent-skills/game-development/design-action-combat/agents/openai.yaml
  - agent-skills/game-combat/README.md
  - agent-skills/game-combat/build-elemental-spells/SKILL.md
  - agent-skills/game-combat/build-elemental-spells/assets/plan-chain.mjs
  - LICENSE
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/ForgeSkills/skills/gamedev-gameplay-systems/SKILL.md
    - 外部专业技能库/open-game-skills/skills/disciplines/hitbox-hurtbox/SKILL.md
    - 外部专业技能库/open-game-skills/skills/disciplines/projectile-hitscan/SKILL.md
    - 外部专业技能库/open-game-skills/skills/disciplines/target-priority/SKILL.md
    - 外部专业技能库/open-game-skills/skills/disciplines/ability-gate/SKILL.md
  overlap: PARTIAL
  unique_delta: "补充 action startup/active/recovery、取消窗口、资源成本、posture、guard/dodge/parry 决策、boss phase 和确定性战斗用例；元素法术部分提供 cast ID、移动目标扫掠、遮挡判定、命中事件去重和 chain-lightning 最近可见目标链规划。"
recommendation: PARTIAL_ADAPT
quality_grade: B
verification:
  commands:
    - GitHub metadata/tree and commit inspection
    - Read both SKILL.md bodies, game-combat README, LICENSE and plan-chain.mjs
    - Node v22.16.0 isolated test: node tests/plan-chain.test.mjs
  actual_output:
    - PASS 8 isolated planChain assertions
    - Tests cover nearest visible target, occlusion, stable ID tie-break, max target count, null first target, radius boundary and invalid arguments
    - plan-chain.mjs is a pure helper; no filesystem, network, subprocess, installer or delete operations
  user_project_test: NOT_RUN
proposed_path:
  - 外部专业技能库/MengTo-Skills/agent-skills/game-development/design-action-combat/
  - 外部专业技能库/MengTo-Skills/agent-skills/game-combat/build-elemental-spells/
sha256_manifest:
  - 测试验收/全球游戏技能采集/候选区/GSH-009/SHA256SUMS.txt
unverified:
  - 未在用户 Cocos Creator 项目或真实 3D 游戏运行
  - planChain 测试使用 Vector3 形状 mock；未验证 Three.js/Cocos 物理引擎的遮挡和移动 hurt volume
  - 8 项测试只覆盖目标链 helper，不证明整个法术系统或战斗设计已可玩
  - action combat skill 没有配套代码或自动测试
decision_reason: "与既有 hitbox-hurtbox/projectile-hitscan 技能部分互补，而不是替代。其攻击动作时序合同和 chain-lightning 目标链算法是明确增量。MIT 许可清楚，纯算法 helper 已通过 8 项隔离测试。建议局部导入，先将 Three.js 向量/碰撞接口适配到目标引擎。"
```

## C. 人类可读交付摘要

### 独特能力

1. **Action Combat 规则合同**：每个动作必须明确 startup、active、recovery、cancel、cost、contact、damage/posture、cooldown 和反馈；测试早/晚时机、方向错误、超距、多目标、打断、阶段切换和冷却边界。
2. **元素法术命中链**：从视线确定瞄准，再从物理施法点做路径检测；移动投射物扫掠前后位置之间的半径；按最早碰撞终止；用 cast ID 和 target ID 避免重复伤害。
3. **Chain Lightning**：从上一个命中目标开始，按半径和可见性选下一个目标，visited ID 防循环，距离相同时按稳定 ID 打破平局；装饰性分叉不产生伤害。

### 与现有能力的区别

- `hitbox-hurtbox` 已有攻击/受击体身份和多段命中策略。
- `projectile-hitscan` 已有 shot/projectile identity、terminal event 和 replayable hit。
- 本候选的主要增量是动作时间窗口与可测战斗决策，以及链式法术的目标跳转算法；不重复复制 VFX、战斗动画、技能美术管线。

### 测试证据

- Node v22.16.0。
- `node tests/plan-chain.test.mjs`
- 输出：`PASS 8 isolated planChain assertions`。
- 该测试是本 Agent 编写的隔离回归测试，不是上游测试，也不是用户游戏工程实测。
