# GSH-003-C001：Unity CLI 1.3.0 官方技能更新评估

~~~yaml
candidate_id: GSH-003-C001
task_id: GSH-003
agent_id: chatgpt-gpt6-gsh-003-unity-20261215
name: Unity CLI 官方技能 1.3.0 更新
upstream:
  repository: Unity-Technologies/skills
  url: https://github.com/Unity-Technologies/skills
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
  versions: [Unity CLI 1.3.0; Unity Editor 6.x+ for Pipeline workflows]
  platforms: [Windows, macOS, Linux]
  agent_tools: [CLI shell agents, Codex, Claude Code, GitHub Copilot CLI, supported Unity plugin clients]
dependencies: [Unity CLI 1.3.0; com.unity.pipeline for live Editor control; installed Unity Editor for Editor workflows]
reviewed_files:
  - 外部专业技能库/Unity-Technologies-Unity-Skills/SOURCE-NOTES.md
  - 外部专业技能库/Unity-Technologies-Unity-Skills/unity-cli/SKILL.md
  - 外部专业技能库/Unity-Technologies-Unity-Skills/unity-cli/CHANGELOG.md
  - 外部专业技能库/Unity-Technologies-Unity-Skills/unity-cli/references/integration-advanced.md
  - 外部专业技能库/Unity-Technologies-Unity-Skills/unity-cli/references/build-run-test.md
  - skills/unity-cli/SKILL.md
  - skills/unity-cli/SECURITY.md
  - skills/unity-cli/references/CHANGELOG.md
  - skills/unity-cli/references/integration-advanced.md
  - skills/unity-cli/references/build-run-test.md
duplicate_check:
  related_existing_paths: [外部专业技能库/Unity-Technologies-Unity-Skills/unity-cli/, 外部专业技能库/AI-Agents-for-Unity/unity-mcp/SKILL.md]
  overlap: HIGH
  unique_delta: 本地 CLI 文档停留在 1.0.0-beta.15；上游 1.3.0 已加入/调整 skill 版本盘点、Unity Pipeline Skill 安装、CLI/Editor 目标选择、MPPM 多实例、Build Automation 配置即代码、云构建与代理诊断、插件命令发现、退役技能名称迁移等。属于既有目录的版本更新，不是新技能。
recommendation: IMPORT
quality_grade: B
verification:
  commands: []
  actual_output:
    - GitHub compare：旧快照 089bedebab64e9e75943b19a364c7aec2162a7e7 到 47a7723ca7f8d4e8fccd26eeb9bb98ab29716ae3，ahead_by=15，changed_files=300。
    - 官方 Unity CLI Release Notes：1.3.0，2026-12-03。
    - 官方 Skills 上游 GitHub Actions Validate Skills run #136（2026-12-03）成功；仅为上游 CI 证据。
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未在用户 Unity 工程或本地 CLI 安装中运行 1.3.0。
  - 未逐一复核 21 个文件的所有行级变更；评估聚焦核心技能、CHANGELOG、MCP/Editor 选择和构建测试流程。
  - Unity Companion License 的实际再分发边界需按官方许可证原文和目标内容用途复核。
decision_reason: 必须更新既有目录而非新增第二份 Unity CLI；当前 beta 文档会遗漏 1.1.0–1.3.0 的命令行为与安全边界。正式更新时逐文件 diff，保留本地改写和原 LICENSE.md，不覆盖未经比对的文件。
proposed_path: 外部专业技能库/Unity-Technologies-Unity-Skills/unity-cli/
~~~

## 评估结论

**优先更新既有来源。**

本地 CHANGELOG 最新仍为 1.0.0-beta.15（2026-10-29）。上游 1.3.0 已正式发布（2026-12-03），而且不只是版本号变化：包含多 Editor/MPPM 目标选择、CLI skill 版本审计、Pipeline skill 安装、Build Automation 配置即代码、代理诊断、插件命令发现等更新。

建议通过独立更新任务将 unity-cli 目录整体按 1.3.0 逐文件同步；不可只覆盖 SKILL.md，因为 references/ 中的命令契约和 CHANGELOG.md 已明显变化。正式更新前保留本地差异，并确保 Unity Companion License 继续随来源保留。unity-cli 具备强大的本地 Editor/C# 执行、技能安装和 agent 配置写入能力；仅按用户明确任务调用，不在本轮安装或启用。

上游资料：
- https://docs.unity.com/en-us/unity-cli/release-notes/2026
- https://docs.unity.com/en-us/unity-cli/release-notes/2026/december
- https://github.com/Unity-Technologies/skills/tree/47a7723ca7f8d4e8fccd26eeb9bb98ab29716ae3