# GSH-003-C008：Unity Build Automation Cloud Build 技能评估

~~~yaml
candidate_id: GSH-003-C008
task_id: GSH-003
agent_id: chatgpt-gpt6-gsh-003-unity-20261215
name: manage-cloud-build
upstream:
  repository: Unity-Technologies/skills
  url: https://github.com/Unity-Technologies/skills/tree/47a7723ca7f8d4e8fccd26eeb9bb98ab29716ae3/skills/manage-cloud-build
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
  versions: [Unity CLI 1.3.0]
  platforms: [Unity Build Automation supported platforms]
  agent_tools: [Unity CLI, Unity Build Automation]
dependencies: [Unity CLI with pipeline cloud-build commands, Unity organization/cloud project and Build Automation entitlement, source-control connection and platform signing credentials for setup]
reviewed_files:
  - skills/manage-cloud-build/SKILL.md
  - skills/manage-cloud-build/references/analyze-build-failure.md
  - skills/manage-cloud-build/references/topic-map.md (listed by Skill; body not read)
  - Unity CLI 1.3.0 official release notes
duplicate_check:
  related_existing_paths: [外部专业技能库/awesome-gamedev-agent-skills/skills/unity/unity-build-pipeline/, 外部专业技能库/awesome-gamedev-agent-skills/skills/steam-publish/]
  overlap: PARTIAL
  unique_delta: Unity Build Automation 云构建 target、source control、signing credentials、失败分类/步骤/日志切片和服务端诊断；现有 unity-build-pipeline 主要负责本地/CI player build，不覆盖 Unity 云构建服务。
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands: []
  actual_output:
    - 上游目录 7 个文件，入口 Skill 明确区分 Cloud Build 与本地 Build、Pipeline Automation。
    - 安全要求只通过 unity CLI 读写 Build Automation；创建 target、连接源码和签名凭据前必须经用户批准；不要求 Agent 执行 auth login。
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未连接 Unity Build Automation 组织或项目。
  - 未验证服务订阅、额度、签名平台和具体计费。
  - 未完整阅读全部 7 个文件。
decision_reason: 对使用 Unity Build Automation 的项目有真实增量，但强依赖云服务、组织权限、源码托管连接和签名凭据。当前没有具体目标云项目或订阅状态，因此先登记来源；未来若用户项目实际采用 UBA，再按 7 文件完整导入。
proposed_path: 外部专业技能库/Unity-Technologies-Unity-Skills/manage-cloud-build/
~~~

## 评估结论

当前仅登记。它与本地 unity-build-pipeline 不重复：一个面向本地/CI 构建，一个面向 Unity Build Automation 云服务。但需要组织/项目权限、源码托管和签名配置，是否可用及费用未核验。