# GSH-010-C006：NVlabs Skill2Env Game Narrative Director

## B. 候选技能评估记录

```yaml
candidate_id: GSH-010-C006
task_id: GSH-010
agent_id: GPT6-GSH010-NARRATIVE-20261215
name: game-narrative-director
upstream:
  repository: NVlabs/Skill2Env
  url: https://github.com/NVlabs/Skill2Env
  author: NVIDIA Corporation & Affiliates
  default_branch: main
  commit_or_version: main at 2026-12-15
  checked_at: 2026-12-15
license:
  type: Apache-2.0
  file: LICENSE
  redistribution: ALLOWED
target:
  engines: [Ink, Yarn Spinner, custom dialogue engines; engine-agnostic narrative]
  versions: [Skill version 1.3.0; model field opus]
  platforms: [All]
  agent_tools: [Claude Code-oriented; requires Read/Glob/Grep/Write/Edit/AskUserQuestion]
dependencies:
  - Related SkillHub roles: game-creative-director, game-designer, game-art-director, game-audio-director, game-producer and others
  - References project-local docs/game-design-theory.md, which is not included in the standalone game-narrative-director folder
  - The Skill2Env generator itself requires Linux/Docker, Python 3.12+, uv, Codex authentication and internet; these are not required to read the Skill file
reviewed_files:
  - SkillHub/skills/game-narrative-director/SKILL.md (306 lines)
  - SkillHub/skills/game-creative-director/SKILL.md
  - SkillHub/skills/game-designer/SKILL.md
  - README.md
  - LICENSE
duplicate_check:
  related_existing_paths:
    - GSH-010-C001 fcsouza narrative design pack
    - GSH-010-C002 mattstruble game-narrative
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/dialogue-systems/SKILL.md
  overlap: HIGH
  unique_delta: "强调 ludonarrative consonance、LLM NPC hybrid narrative spine、RAG lore retrieval、内容审核和 fallback；但主要是角色化的 Narrative Director prompt，而非独立的内容生产技能。"
recommendation: REJECT
quality_grade: C
verification:
  commands:
    - GitHub repository metadata/tree inspection
    - Read game-narrative-director, game-creative-director, game-designer, README and LICENSE
  actual_output:
    - Apache-2.0 license confirmed
    - Skill version 1.3.0, model: opus, context: fork, allowed-tools are Claude-oriented
    - Persona claims invented shipping experience and assigns a fictional identity
    - Skill references docs/game-design-theory.md, absent from the standalone skill directory
    - Requires a larger role collection for routing and arbitration
    - No dedicated narrative skill tests or user-game project evidence reviewed
  user_project_test: NOT_RUN
proposed_path: "不导入；可在后续 GSH-018/Agent 角色编排研究中仅参考其职责分工和 ludonarrative review checklist"
sha256_manifest: []
unverified:
  - 未核验 NarrativeFlow、Story Solver 等工具的实际存在和当前维护状态
  - 未在 Claude Code 或其他 Agent 中运行完整 SkillHub role chain
  - 未验证 LLM NPC RAG、moderation 和 fallback 的真实游戏表现
decision_reason: "该仓库主要是 Skill2Env 的 RL task generator 和角色化 SkillHub。Narrative Director 文件包含模型/工具绑定、虚构履历、未随技能交付的 project-local reference，并依赖多角色路由。尽管有可借鉴的 ludonarrative 与 LLM NPC 安全内容，不适合直接导入为跨模型通用技能。"
```

## C. 人类可读交付摘要

有价值的部分：
- ludonarrative consonance；
- 预写 narrative spine + LLM-generated branch content；
- RAG NPC memory；
- LLM NPC moderation、prompt-injection 防护和 fallback。

拒绝原因：
- 虚构角色身份和“已交付多个游戏”的履历会诱导 Agent 伪造经验；
- `model: opus` 与 Claude 专用 allowed-tools 不具备跨模型可移植性；
- 引用的 `docs/game-design-theory.md` 未随该独立 Skill 提供；
- 与其他 Narrative Director / Game Designer 角色技能组成较大集合，不能作为独立候选导入。

结论：不导入，保留上述设计原则作为后续参考。
