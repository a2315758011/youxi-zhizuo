# GSH-003-C005：Unity Project Auditor 修复技能评估

~~~yaml
candidate_id: GSH-003-C005
task_id: GSH-003
agent_id: chatgpt-gpt6-gsh-003-unity-20261215
name: project-auditor-fixes
upstream:
  repository: Unity-Technologies/skills
  url: https://github.com/Unity-Technologies/skills/tree/47a7723ca7f8d4e8fccd26eeb9bb98ab29716ae3/skills/project-auditor-fixes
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
  versions: [Unity 6000.4+ built-in Project Auditor; earlier versions use com.unity.project-auditor package]
  platforms: [Unity Editor]
  agent_tools: [Unity CLI, Unity Pipeline]
dependencies: [Unity CLI, com.unity.pipeline for Editor commands/script eval, Project Auditor and applicable rules package]
reviewed_files:
  - skills/project-auditor-fixes/SKILL.md
  - skills/project-auditor-fixes/SECURITY.md
  - 外部专业技能库/awesome-gamedev-agent-skills/skills/performance-optimization/
  - 外部专业技能库/AI-Agents-for-Unity/unity-validate/SKILL.md
duplicate_check:
  related_existing_paths: [外部专业技能库/awesome-gamedev-agent-skills/skills/performance-optimization/, 外部专业技能库/AI-Agents-for-Unity/unity-validate/]
  overlap: PARTIAL
  unique_delta: 调用 Unity Project Auditor 的异步扫描/轮询、CSV issue 分组、规则包检测、按文件/类别分批修复，并要求修改前后使用同一测试用例对照；不是通用性能优化或静态代码审查。
recommendation: IMPORT
quality_grade: B
verification:
  commands: []
  actual_output:
    - 上游目录只有 SKILL.md 与 SECURITY.md 两个文件。
    - Skill 记录 diagnostics run_audit / audit_status 命令；unavailable 时区分 Editor 未安装 Auditor 与缺少规则包，避免将空结果误判为零问题。
    - Skill 要求先保存回滚点、运行修复前测试、分批修复并再次测试。
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未在 Unity 6000.4+ 编辑器或旧版 Project Auditor 包中执行扫描。
  - 未核验目标项目规则包版本、诊断命令在当前 CLI/Pipeline 中的可用性。
  - 本次尝试读取不存在的 references/verification.md 返回 404；实际上该 Skill 目录没有 references 子目录。
decision_reason: 对 Unity 项目质量审计有明确独特增量，文件规模小、依赖边界清晰。建议导入两文件，保留 SECURITY；按目标 Editor 版本区分内置 Auditor 与旧包，不将 unavailable 当成扫描通过。
proposed_path: 外部专业技能库/Unity-Technologies-Unity-Skills/project-auditor-fixes/
~~~

## 评估结论

建议导入。它将 Auditor 扫描、异步轮询、CSV 结果和分批修复串成闭环，补足现有通用 QA/性能技能没有覆盖的 Unity Editor 专项。必须区分 6000.4+ 内置 Auditor 与更早版本的包式 Auditor。