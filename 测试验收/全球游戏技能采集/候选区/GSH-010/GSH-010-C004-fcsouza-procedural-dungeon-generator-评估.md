# GSH-010-C004：fcsouza Procedural Dungeon Generator

## B. 候选技能评估记录

```yaml
candidate_id: GSH-010-C004
task_id: GSH-010
agent_id: GPT6-GSH010-NARRATIVE-20261215
name: procedural-gen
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
  engines: [TypeScript grid-based games; engine-agnostic algorithm]
  versions: [No fixed engine version]
  platforms: [All]
  agent_tools: [Any SKILL.md-compatible agent]
dependencies:
  - TypeScript runtime/compiler
  - no external package imports in dungeon-generator.ts
  - deterministic seeded PRNG (mulberry32)
reviewed_files:
  - skills/procedural-gen/SKILL.md
  - skills/procedural-gen/boilerplate/dungeon-generator.ts (all 420 lines)
  - skills/procedural-gen/references/algorithms.md
  - skills/procedural-gen/references/sources.md
  - skills/procedural-gen/templates/world-seed-config.md
  - LICENSE
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/procedural-gen/SKILL.md
    - 外部专业技能库/open-game-skills/skills/disciplines/level-blockout/SKILL.md
  overlap: HIGH
  unique_delta: "提供 420 行可复用 TypeScript BSP dungeon generator：seed hash、mulberry32、BSP split、room placement、corridor carving、BFS room reachability 和 deterministic output。"
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands:
    - Read full procedural-gen Skill, algorithms/sources references and 420-line dungeon-generator.ts
    - Static review of options, corridor carving, room connection and reachability validation
  actual_output:
    - Existing local procedural-gen already covers seeded RNG, BSP, noise, WFC and dungeon generation methods
    - New code provides a concrete TypeScript implementation, but no dedicated runtime unit tests were found
    - corridorWidth=2 carves 3 cells because half=floor(width/2) and loop is inclusive from -half to +half
    - options are merged without validation (e.g. minRooms > maxRooms, nonpositive dimensions, minRoomSize > maxRoomSize)
    - corridors connect rooms in array order, not BSP-adjacent pairs; no lock/key witness path or gameplay constraint validation
  user_project_test: NOT_RUN
proposed_path: "仅登记；若 Cocos 项目确需 TypeScript BSP generator，先补 options validation、corridor width semantics、connectivity and seeded regression tests"
sha256_manifest: []
unverified:
  - 未执行 TypeScript runtime tests
  - 未在 Cocos TileMap/physics/navigation 层验证
  - 未测试大地图性能、生成失败率和不同 seed 的空间分布
decision_reason: "实现有参考价值，但当前仓库已具备程序化生成方法论，且代码存在输入约束和偶数走廊宽度语义问题，没有运行时测试。保留为参考，不直接复制。"
```

## C. 人类可读交付摘要

该实现包含：
- 字符串 seed hash 与 mulberry32；
- BSP 树分割；
- room placement；
- L 形 corridor carving；
- BFS 验证所有房间中心可达；
- 入口和出口设置。

**已发现问题：** 走廊宽度为偶数时，实际 carve 的宽度会多 1 格；选项未校验，且连通性只检查房间中心，没有验证钥匙/门/剧情锁等玩法约束。当前不建议直接导入。
