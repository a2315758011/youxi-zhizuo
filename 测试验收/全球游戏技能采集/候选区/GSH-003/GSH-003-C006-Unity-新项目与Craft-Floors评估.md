# GSH-003-C006：Unity 新项目与 Craft Floors 工作流评估

~~~yaml
candidate_id: GSH-003-C006
task_id: GSH-003
agent_id: chatgpt-gpt6-gsh-003-unity-20261215
name: new-unity-project + craft-game-floors
upstream:
  repository: Unity-Technologies/skills
  url: https://github.com/Unity-Technologies/skills/tree/47a7723ca7f8d4e8fccd26eeb9bb98ab29716ae3/skills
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
  versions: [Unity 6+; CLI/Pipeline and package versions vary by Editor]
  platforms: [Desktop, mobile, web; some 2D look instructions explicitly incomplete]
  agent_tools: [Unity CLI, Unity Pipeline, Unity Gaming Services]
dependencies: [Unity CLI, com.unity.pipeline, UGS services, optional Insights Events package, delegated Unity skills]
reviewed_files:
  - skills/new-unity-project/SKILL.md
  - skills/new-unity-project/SECURITY.md
  - skills/craft-game-floors/SKILL.md
  - skills/craft-game-floors/SECURITY.md
  - skills/craft-game-floors/references/playable-loop.md
  - skills/craft-game-floors/references/game-telemetry.md
  - 程序开发/小游戏开发工作室技能/SKILL.md
  - 程序开发/从零制作游戏全流程与AI简洁性约束.md
  - 外部专业技能库/awesome-gamedev-agent-skills/skills/game-feel/
duplicate_check:
  related_existing_paths: [程序开发/小游戏开发工作室技能/, 程序开发/从零制作游戏全流程与AI简洁性约束.md, 外部专业技能库/awesome-gamedev-agent-skills/skills/game-feel/, 外部专业技能库/open-game-skills/game-planning/, 外部专业技能库/open-game-skills/gameplay-validation/]
  overlap: HIGH
  unique_delta: 新项目创建时的 Unity CLI/版本控制/项目初始化编排；14 个 floor 的有序质量门槛；可玩循环和 visual-scorecard 评分方法。与现有通用新项目工作室、game-feel、音频、美术规范和 QA 体系大量重叠。
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands: []
  actual_output:
    - craft-game-floors 16 个文件；new-unity-project 11 个文件；共 27 个文件。
    - 已读两个入口 Skill 与 SECURITY，并抽查 playable-loop / game-telemetry 参考。
    - SECURITY 说明本工作流可能安装 Editor/包、写 bootstrap、调用 UGS、上传 telemetry registry/schema；Unity Play 发布是单独用户同意门。
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未完整审阅 27 个文件的全部 references。
  - 未在空白 Unity 项目执行创建流程、运行 playable loop 或 visual scorecard。
  - UGS 服务/Insights Events 的可用性、费用、隐私义务未核验。
decision_reason: 整体流程对 Unity 新项目有参考价值，但与本仓库已有小游戏工作室、从零游戏流程、game-feel、玩法闭环和 QA 能力高度重叠；直接导入 27 文件会引入第二套主编排器。只登记来源，后续可由独立任务抽取 playable-loop/scorecard 的可复用差异，并与现有规范做对照。
proposed_path: 程序开发/来源研究/Unity-New-Project-and-Craft-Floors-差异研究.md（仅在后续任务批准后创建）
~~~

## 评估结论

不建议整套导入。它的流程质量高，但会与现有项目级主流程冲突；尤其把 telemetry、UGS live services 作为 build session 默认 floor，不适合本仓库所有 Unity 项目。可以登记其 playable-loop 与 visual-scorecard 作为后续差异研究方向，不能再创建第二个全局项目总管。