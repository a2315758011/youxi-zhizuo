# GSH-003-C004：Unity 官方 UI 制作技能评估

~~~yaml
candidate_id: GSH-003-C004
task_id: GSH-003
agent_id: chatgpt-gpt6-gsh-003-unity-20261215
name: create-ui
upstream:
  repository: Unity-Technologies/skills
  url: https://github.com/Unity-Technologies/skills/tree/47a7723ca7f8d4e8fccd26eeb9bb98ab29716ae3/skills/create-ui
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
  versions: [Unity 6000.7+]
  platforms: [Unity-supported runtime platforms; Editor UI]
  agent_tools: [Unity CLI, Unity Pipeline]
dependencies: [UI Toolkit, uGUI or IMGUI according to project; UI Test Framework for UITK test workflow; Unity Editor 6000.7+]
reviewed_files:
  - skills/create-ui/SKILL.md
  - skills/create-ui/SECURITY.md
  - skills/create-ui/references/unity-cli-commands.md (path and role reviewed from Skill index; body not fully reviewed)
  - 程序开发/专业游戏技能库来源与中文调度索引.md
  - 外部专业技能库/awesome-gamedev-agent-skills/skills/game-ui-ux/
duplicate_check:
  related_existing_paths: [外部专业技能库/awesome-gamedev-agent-skills/skills/game-ui-ux/, 外部专业技能库/ai-game-art-pipeline/]
  overlap: PARTIAL
  unique_delta: Unity-specific framework detection and implementation across UI Toolkit/uGUI/IMGUI, project-version gate, UXML/USS and Panel Renderer workflows, UI test/capture loop, and UI-specific Console cursor preservation.
recommendation: IMPORT
quality_grade: B
verification:
  commands: []
  actual_output:
    - 上游候选目录共 12 个文件；已读取核心 Skill 和 SECURITY。
    - 核心 Skill 明确要求 Unity 6000.7+，旧版本需先告知用户并确认是否继续。
    - 新 UI 工作流要求功能先行、状态可驱动测试、至少两轮主题/截图复核。
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未完整审阅 UITK/uGUI/IMGUI 三份 framework guide 和其余 references。
  - 未在 Unity 6000.7 工程创建 UI、运行 UI Test Framework 或捕获 Game View。
  - UI Test Framework 的具体版本与项目兼容性未核验。
decision_reason: 现有 game-ui-ux 是跨引擎 UI/UX 方法，不替代 Unity UI Toolkit/uGUI/IMGUI 的具体资源、场景、测试和 Editor 工作流。建议完整导入 12 个文件并保留 references/SECURITY；中文索引必须明确 6000.7+ 门槛，低版本不能直接套用。
proposed_path: 外部专业技能库/Unity-Technologies-Unity-Skills/create-ui/
~~~

## 评估结论

建议完整导入 12 个文件。核心增量是先识别项目现有 UI 框架，避免同一类 UI 混用多套系统；再将功能行为、自动测试、主题设计和真实场景截图分阶段验收。该技能不适用于 Unity 6000.6 或更早版本，必须保留版本门禁。