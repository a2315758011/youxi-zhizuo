# GSH-003-C003：Unity Insights 游戏遥测技能评估

~~~yaml
candidate_id: GSH-003-C003
task_id: GSH-003
agent_id: chatgpt-gpt6-gsh-003-unity-20261215
name: instrument-game-telemetry
upstream:
  repository: Unity-Technologies/skills
  url: https://github.com/Unity-Technologies/skills/tree/47a7723ca7f8d4e8fccd26eeb9bb98ab29716ae3/skills/instrument-game-telemetry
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
  versions: [Unity 6000.2+; com.unity.insights.events >=0.1.0-exp.5]
  platforms: [Unity-supported player targets; delivery depends on Insights module/platform]
  agent_tools: [Unity CLI, Unity Pipeline, Unity Gaming Services]
dependencies: [com.unity.insights.events >=0.1.0-exp.5, optional com.unity.services.authentication, Unity Gaming Services project for registry/schema deployment]
reviewed_files:
  - skills/instrument-game-telemetry/SKILL.md
  - skills/instrument-game-telemetry/SECURITY.md
  - skills/instrument-game-telemetry/references/registry.md
  - skills/instrument-game-telemetry/references/verify.md
  - 外部专业技能库/awesome-gamedev-agent-skills/skills/
  - 外部专业技能库/open-game-skills/
duplicate_check:
  related_existing_paths: [外部专业技能库/awesome-gamedev-agent-skills/skills/save-systems/, 外部专业技能库/open-game-skills/game-qa/, 外部专业游戏技能库/open-game-skills/balance-design/]
  overlap: PARTIAL
  unique_delta: 将游戏内容清单作为 telemetry registry 分母，使用稳定 typed IDs、上下文栈、事件 schema、遗留分析迁移清单和可复现 stream conformance 验收；是 Unity Insights Events 专用实现，不是通用 Analytics 教程。
recommendation: PARTIAL_ADAPT
quality_grade: B
verification:
  commands: []
  actual_output:
    - 已阅读 Skill、安全说明、registry 和 verify；确认至少包含包安装、C# 写入、注册表上传和自定义事件 schema 发布。
    - 验证要求包括 Editor stream、manifest ID resolution、sandbox capture、schema published version。
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未完整审阅 16 个文件中的全部 references。
  - 未安装 Insights Events 包、未连接 UGS、未上传 registry/schema、未在真实设备观察事件流。
  - 数据收集的隐私政策、同意管理、目标地区要求和 UGS 费用未核验。
decision_reason: 技术上具备独特增量，但安全说明明确允许把 registry 上传到当前 UGS 项目的活动环境（可包括 production），并发布 custom event schemas；某些工作流不要求额外逐项确认。导入时必须增加本仓库的明确授权适配层：用户未明确同意遥测和云端上传时，只做本地 survey/registry 草案，不安装包、不连接云、不部署 schema、不发送事件。保留原文和原 LICENSE，另写中文调度规则。
proposed_path: 外部专业技能库/Unity-Technologies-Unity-Skills/instrument-game-telemetry/；适配说明放程序开发/
~~~

## 评估结论

**需先补授权门禁。**

其 registry 与验证机制值得采用，但不能直接把上游自动部署行为当成本仓库默认。遥测事件可能涉及玩家行为数据；生产环境上传、schema 发布和身份初始化必须由用户明确授权，并在报告中列明数据字段、目标项目、环境和上传内容。没有同意时只允许静态设计，不允许安装/部署/发送。