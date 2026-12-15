# GSH-008-C001：awesome-gamedev-agent-skills 长尾引擎增量

## B. 候选技能评估记录

```yaml
candidate_id: GSH-008-C001
task_id: GSH-008
agent_id: GPT6-GSH008-LONGTAIL-20261215
name: awesome-gamedev-agent-skills / other-engines 增量更新
upstream:
  repository: gamedev-skills/awesome-gamedev-agent-skills
  url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills
  author: Abhishek Barali and contributors
  default_branch: main
  commit_or_version: b673603e9cbb12c02bf8efe8f21881bbfeeae2e5
  checked_at: 2026-12-15
license:
  type: Apache-2.0
  file: LICENSE + NOTICE
  redistribution: ALLOWED
target:
  engines: [Defold, LÖVE, pygame-ce, Roblox]
  versions: [Defold 1.14.2, LÖVE 11.5, pygame-ce 2.5.8, Roblox rolling API]
  platforms: [Windows, Linux, macOS, Roblox Studio]
  agent_tools: [Codex, Claude Code, Cursor, Gemini CLI, GitHub Copilot, any Agent Skills reader]
dependencies:
  - Defold: Bob 1.14.2, Java 25; checker requires Python 3.10+
  - LÖVE: 11.5
  - pygame-ce: Python 3.10+, pygame-ce 2.5.8
  - Roblox: Studio MCP is optional for live verification; some examples mention Rojo 7.7.1 and Lune 0.11.2
reviewed_files:
  - skills/other-engines/README.md
  - defold-core/SKILL.md, agents/openai.yaml, references/build-and-run.md, references/file-formats.md, scripts/check_defold_project.py
  - love2d-core/SKILL.md, references/state-stack.md
  - pygame-core/SKILL.md, references/sprites-and-collision.md
  - roblox-datastores/SKILL.md + references/sessions-and-limits.md
  - roblox-luau/SKILL.md + references/client-server.md
  - roblox-networking/SKILL.md + agents/openai.yaml + references/validation-and-testing.md
  - roblox-physics/SKILL.md + agents/openai.yaml + references/queries-and-ownership.md
  - roblox-simulator-economy/SKILL.md + agents/openai.yaml + references/formulas.md + references/server-patterns.md + scripts/*
  - roblox-ui/SKILL.md + agents/openai.yaml + assets/* + references/*
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/
    - 程序开发/专业游戏技能库来源与中文调度索引.md
  overlap: PARTIAL
  unique_delta: "这是既有镜像的上游增量，不是新来源。Defold 由镜像的 1.14.0 版本推进至 1.14.2；LÖVE 增加可运行的超时/截图检查和更完整示例；pygame 更新固定输入、dummy 驱动和截图验收；Roblox 多项技能修正测试可达性、数据持久化、多人验证、物理查询和 UI 导航边界。"
recommendation: PARTIAL_ADAPT
quality_grade: B
verification:
  commands:
    - GitHub compare API: 93d39af1870675611f2542b4aa417cd42b2314a0...b673603e9cbb12c02bf8efe8f21881bbfeeae2e5
    - GitHub recursive tree: b673603e9cbb12c02bf8efe8f21881bbfeeae2e5
    - GitHub source fetch: 32 个候选文件已读取并存入隔离快照
  actual_output:
    - compare status=ahead, ahead_by=13, behind_by=0, total_files=191
    - 长尾范围内 10 个 SKILL.md 发生修改；本候选纳入其中 9 个
    - Roblox Studio Workflow 的 MCP/编辑器桥部分明确留给 GSH-017，未复制
    - 快照含 32 个来源文件，另保留 LICENSE、NOTICE、分类 README 和快照说明
  user_project_test: NOT_RUN
proposed_path: 外部专业技能库/awesome-gamedev-agent-skills/skills/other-engines/（只在验收通过后按技能目录逐项更新）
sha256_manifest:
  - 测试验收/全球游戏技能采集/候选区/GSH-008/SHA256SUMS.txt
unverified:
  - 未在用户 Defold、LÖVE、pygame 或 Roblox 项目运行
  - 未运行上游 LÖVE、pygame、Lune、Rojo 或 Defold 示例测试
  - Roblox API 为滚动版本；更新后需按目标 Studio 版本重新核验
  - 本次未导入 GSH-017 负责的 Roblox Studio Workflow 更新
decision_reason: "现有镜像固定在 2026-12-02 的上游提交，Defold 版本落后且其他长尾技能存在可验证的正文与测试流程改进。更新有直接增量，且 Apache-2.0 允许保留原始 LICENSE/NOTICE。仅建议局部更新，不重新导入整库。"
```

## C. 人类可读交付摘要

- 来源基线：本仓库镜像提交 `93d39af1870675611f2542b4aa417cd42b2314a0`（2026-12-02）。
- 新上游固定提交：`b673603e9cbb12c02bf8efe8f21881bbfeeae2e5`（2026-12-15）。
- 重点变化：
  1. Defold 1.14.2：更新 Bob/JDK、头less smoke test、资源格式验证说明。
  2. LÖVE 11.5：将零散示例整合为可运行例子，提供超时运行、截图、错误退出码和固定步进。
  3. pygame-ce 2.5.8：更新为固定输入驱动、dummy display、PNG 检查，并明确真实输入/声音仍需设备验收。
  4. Roblox：DataStore 缺少权限时改为使用隔离 store double 并明确模拟与真实测试的区别；Networking 明确单客户端不能证明目标投递；Luau/Physics/UI 进一步收敛 API 和导航边界。
- 去重：同一上游已镜像，不新增来源条目，不新增技能计数。
- 完整候选文件：`upstream-snapshot/skills/other-engines/`，保留 Apache-2.0 LICENSE、NOTICE 和相对目录结构。
- 适配建议：仅在验收后更新这 9 个技能目录；Roblox Studio Workflow 变更由 GSH-017 评估。

## 未验证与下一步

- 所有上游验证声明仍是上游证据，不是用户项目实测。
- 需独立验收者复核 API、脚本与 LICENSE/NOTICE；之后才可将候选更新应用到正式镜像。
