# GSH-003-C002：Unity 官方多人游戏技能评估

~~~yaml
candidate_id: GSH-003-C002
task_id: GSH-003
agent_id: chatgpt-gpt6-gsh-003-unity-20261215
name: build-multiplayer-game
upstream:
  repository: Unity-Technologies/skills
  url: https://github.com/Unity-Technologies/skills/tree/47a7723ca7f8d4e8fccd26eeb9bb98ab29716ae3/skills/build-multiplayer-game
  author: Unity Technologies
  default_branch: main
  commit_or_version: 47a7723ca7f8d4e8fccd26eeb9bb98ab29716ae3
  checked_at: 2026-12-15
license:
  type: LicenseRef-Unity-Companion-License
  file: LICENSE.md
  redistribution: CONDITIONAL
target:
  engines: [Unity]
  versions: [Unity 6+ recommended; package APIs must match packages-lock.json]
  platforms: [Desktop, mobile, console category]
  agent_tools: [Unity CLI, Unity Pipeline, Multiplayer Play Mode]
dependencies: [com.unity.services.multiplayer, one of com.unity.netcode or com.unity.netcode.gameobjects, com.unity.transport, optional dedicated-server package/module]
reviewed_files:
  - skills/build-multiplayer-game/SKILL.md
  - skills/build-multiplayer-game/SECURITY.md
  - skills/build-multiplayer-game/references/choosing-netcode.md
  - skills/build-multiplayer-game/references/verification-gate.md
  - 程序开发/专业游戏技能库来源与中文调度索引.md
duplicate_check:
  related_existing_paths: [外部专业技能库/awesome-gamedev-agent-skills/skills/unity/, 外部专业技能库/open-game-skills/, 程序开发/玩法系统实现与可玩闭环/]
  overlap: PARTIAL
  unique_delta: Unity-specific session-first networking design, NGO vs Netcode for Entities selection, GhostObject/direct ECS fallback gates, authority ownership, Multiplayer Play Mode cross-process testing, adversity simulation, host migration and network performance evidence. Existing general multiplayer/gameplay skills do not cover Unity package-specific runtime and Editor verification.
recommendation: IMPORT
quality_grade: B
verification:
  commands: []
  actual_output:
    - 上游目录共 19 个文件（SKILL、SECURITY 与 17 份 references）；候选阶段只读核心 Skill、安全说明和两个关键架构/验收 references。
    - Skill requires exact installed package versions and runtime probes; no package installation or test was run.
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未完整逐页阅读其余 15 份 references。
  - 未在真实 Unity 项目、Multiplayer Play Mode 或第二进程完成网络验证。
  - 未验证目标用户项目的 Unity/Netcode/MPS package versions。
decision_reason: 这是当前库中缺少的 Unity 专用多人联机端到端工程技能。建议完整导入 19 个文件，保留 SECURITY、全部 references 和 Companion License；不要仅复制入口 Skill。正式使用前必须按项目 lockfile 选 NGO 或 Unity Netcode，不可默认安装两套栈。
proposed_path: 外部专业技能库/Unity-Technologies-Unity-Skills/build-multiplayer-game/
~~~

## 评估结论

建议采用完整目录，不能只复制 SKILL.md。最有价值的是先根据游戏需求选择网络栈，再要求真实多进程、MPPM、延迟/抖动/丢包和状态一致性证据。它不是“加一个网络包”教程，而是 Unity 专用网络架构与验收流程。

安装 Netcode/MPS 包、添加 Dedicated Server 模块、创建或链接 Unity Cloud 项目都会改变项目/组织状态；原技能要求对大型变更先征求用户同意。应保留此门禁。