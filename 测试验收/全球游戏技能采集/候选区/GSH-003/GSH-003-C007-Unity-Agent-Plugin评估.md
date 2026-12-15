# GSH-003-C007：Unity 官方 Agent Plugin 评估

~~~yaml
candidate_id: GSH-003-C007
task_id: GSH-003
agent_id: chatgpt-gpt6-gsh-003-unity-20261215
name: Unity official agent plugin
upstream:
  repository: Unity-Technologies/unity-agent-plugin
  url: https://github.com/Unity-Technologies/unity-agent-plugin
  author: Unity Technologies
  default_branch: main
  commit_or_version: fa46de8591a2e9be4be75de54fb1fe7ca0e8f802; plugin 0.1.10-beta
  checked_at: 2026-12-15
license:
  type: LicenseRef-Unity-Companion-License
  file: LICENSE.md
  redistribution: CONDITIONAL
target:
  engines: [Unity]
  versions: [Unity 6+]
  platforms: [Windows, macOS, Linux agent hosts]
  agent_tools: [Claude Code, Codex, Grok, Antigravity, GitHub Copilot CLI; CLI setup also documents other clients]
dependencies: [Unity CLI; supported coding agent plugin marketplace; Unity skills repository]
reviewed_files:
  - plugin.json
  - README.md
  - skills/using-unity/SKILL.md
  - hooks/hooks.json
  - com.github.copilot/rules/unity.mdc
  - LICENSE.md
duplicate_check:
  related_existing_paths: [外部专业技能库/Unity-Technologies-Unity-Skills/, 外部专业技能库/AI-Agents-for-Unity/, 外部专业技能库/Unity-Technologies-Unity-Skills/unity-cli/]
  overlap: HIGH
  unique_delta: 一个统一 using-unity 入口索引 35 项技能，并通过 Agent plugin manifests / rules / SessionStart hook 引导会话加载 Unity skill；与单独复制 Skill 正文不同，它是面向受支持 Agent 的分发和路由插件。
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands: []
  actual_output:
    - 插件 manifest 版本 0.1.10-beta，固定提交 fa46de8591a2e9be4be75de54fb1fe7ca0e8f802。
    - using-unity 入口索引列出 35 项技能；插件会让 Agent 先读取索引，再按请求加载对应 reference。
    - SessionStart hook 只 echo 一句 additionalContext；Copilot 通过 alwaysApply rule 注入同样路由提示。
    - 官方插件文档说明支持 Unity 6.0+；插件不是 Unity Package Manager 资产。
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未在 Claude/Codex/Copilot 等任何本地 Agent 客户端安装或运行插件。
  - 未逐个审阅 using-unity 下 35 个技能 reference 的完整内容。
  - 未核验不同 Agent 版本的 plugin manifest 兼容性。
decision_reason: 对 Unity Agent 生态很重要，但它是 Agent 安装/分发插件而不是可直接导入的单个 Skill。会话 hook 在所有目录加入提示（不仅 Unity 项目），可能增加全局上下文噪声；不应擅自安装。只登记为官方分发渠道，实际需要时由用户明确授权安装。
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md 的 Unity 官方 Agent Plugin 来源登记（独立验收通过后）
~~~

## 评估结论

登记，不复制、不安装。插件的价值在于官方多 Agent 分发、统一技能索引和会话路由；但它的 SessionStart hook 会对每个工作目录添加 Unity 路由提示，适合 Unity 工作流明确的 Agent，不宜默认安装到所有全局 Agent 环境。