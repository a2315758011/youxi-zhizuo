# GSH-005-C001：现有 Godot 技能库 4.8 上游增量评估

~~~yaml
candidate_id: GSH-005-C001
task_id: GSH-005
agent_id: chatgpt-gpt6-gsh-005-godot-20261215
name: awesome-gamedev-agent-skills Godot 4.8 update
upstream:
  repository: gamedev-skills/awesome-gamedev-agent-skills
  url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills
  author: gamedev-skills community
  base_commit: 93d39af1870675611f2542b4aa417cd42b2314a0
  head_commit: b673603e9cbb12c02bf8efe8f21881bbfeeae2e5
  checked_at: 2026-12-15
license:
  type: Apache-2.0
  file: LICENSE
  redistribution: ALLOWED_WITH_NOTICE
target:
  engines: [Godot]
  versions: [Godot 4.8; some skill test evidence remains 4.7.2]
  languages: [GDScript, C#]
  platforms: [Windows, Linux, macOS; headless and Editor workflows]
  agent_tools: [Agent Skills compatible coding agents]
dependencies: [Godot 4.8 Editor; .NET 10 for C# projects; project-specific test/export tools]
reviewed_files:
  - 外部专业技能库/awesome-gamedev-agent-skills/SOURCE-NOTES.md
  - 外部专业技能库/awesome-gamedev-agent-skills/README.md
  - skills/godot/godot-csharp/SKILL.md
  - skills/godot/godot-gdscript-headless-testing/SKILL.md
  - skills/godot/godot-gdscript/SKILL.md
  - skills/godot/godot-export/SKILL.md
  - skills/godot/godot-2d-movement/SKILL.md
  - skills/godot/godot-3d-essentials/SKILL.md
  - skills/godot/godot-animation/SKILL.md
  - skills/godot/godot-audio/SKILL.md
  - skills/godot/godot-multiplayer/SKILL.md
  - skills/godot/godot-resources/SKILL.md
  - skills/godot/godot-tilemap/SKILL.md
  - skills/godot/godot-ui-control/SKILL.md
  - Godot 4.8 official migration guide
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/godot/
    - 程序开发/专业游戏技能库来源与中文调度索引.md
  overlap: EXACT_SAME_UPSTREAM_UPDATE
  unique_delta: 上游由 79/82 skills 目录快照推进至 82 skills；Godot 目录没有新增 Skill，但 16 个现有 Godot Skill 的入口/refs/assets 共 33 个文件发生变化，内容转向 Godot 4.8，补入 4.8 API 变化、.NET 10、输入焦点、资源类查询、Editor 菜单/TileMap 等注意事项。
recommendation: PARTIAL_ADAPT
quality_grade: B
verification:
  commands: []
  actual_output:
    - GitHub compare：13 commits ahead，191 个文件变更；Godot 子目录 33 个文件变更，含 16 个 SKILL.md、15 个 references、2 个测试资产。
    - 当前上游 16 个 Godot Skill 均标记面向 4.8；但 15 个 Skill 的 Last verified 仍写 Godot 4.7.2。
    - godot-csharp 的 version notes 记录 2026-12-14 在 Godot 4.8/.NET 10 完成 headless/editor 构建验证；其他 15 个 Skill 未看到同等 4.8 runtime 证据。
    - 本地已收录同一上游 16 个 Godot Skill，不能重复创建目录。
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未逐行审阅 16 个 SKILL.md 和 15 个 references 的全部 33 个差异；本次对关键 GDScript/C#/headless/export/scene/animation/audio/multiplayer/resources/tilemap/UI 文件进行抽查。
  - 未在用户 Godot 4.8 工程执行 16 项技能测试。
  - Godot 4.8 对所有 15 个旧版验证 Skill 的兼容性未被上游运行证据覆盖。
decision_reason: 这是既有来源的真实版本更新，值得吸收，但不能把“面向 Godot 4.8”误标为“已在 4.8 验证”。建议先更新 C# Skill 与官方 4.8 迁移注意事项；其他 15 个 Skill 只采纳可由官方 4.8 docs 逐条核实的 API 差异，保留 4.7.2 last-verified 标记，直到 4.8 测试完成。保留本地改写和 Apache-2.0 LICENSE，不全量覆盖。
proposed_path: 外部专业技能库/awesome-gamedev-agent-skills/skills/godot/（逐文件更新现有 16 个目录）
~~~

## 评估结论

**不新增来源副本；对现有 16 个 Godot Skill 做受控版本更新。**

上游从本地快照 93d39af 推进至 b673603e，13 commits ahead、191 个全仓文件变化，其中 33 个 Godot 文件变化。更新覆盖 16 个既有技能，没有新增 Godot 技能目录。

关键质量问题：16 个技能入口都改为 Godot 4.8，但 15 个仍声明最后在 Godot 4.7.2 验证。只有 C# Skill 明确记录了 2026-12-14 的 Godot 4.8 + .NET 10 headless/editor 验证。因此不应直接将整个目录标记为 4.8 fully verified。

Godot 4.8 官方迁移指南确认了多项需要更新的 API：DisplayServer.orientation_changed 的枚举类型变化、AnimationNodeBlendSpace2D.triangles 移除、Node3D 世界进入/退出通知变化、ClassDB.can_instantiate 不再覆盖全局脚本类，以及 .NET 10 要求。应以官方迁移指南逐项核验，而不是仅相信 Skill 中的版本声明。