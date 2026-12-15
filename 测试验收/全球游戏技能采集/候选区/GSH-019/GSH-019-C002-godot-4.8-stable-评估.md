# GSH-019-C002：Godot 4.8 Stable 官方版本变更评估

~~~yaml
candidate_id: GSH-019-C002
task_id: GSH-019
agent_id: GPT6-GSH-019-OFFICIAL-RADAR-20261215
name: Godot 4.8 Stable 官方版本变更
upstream:
  repository: godotengine/godot + godotengine/godot-docs
  url: https://godotengine.org/releases/4.8/
  author: Godot Engine contributors
  default_branch: master
  commit_or_version: 4.8-stable engine commit 6b1d9928daae3867beddb1110a99468b4b09cf34；release-policy docs commit 4aed44e42613ede84af6f58ccecb8951e6f913fa
  checked_at: 2026-12-15
license:
  type: MIT (engine); documentation content has separate license/attribution terms
  file: https://github.com/godotengine/godot/blob/4.8-stable/LICENSE.txt
  redistribution: CONDITIONAL
target:
  engines: [Godot]
  versions: [4.8-stable]
  platforms: [Windows, macOS, Linux, Android, Web, XR]
  agent_tools: [Godot Editor, GDScript, C#/.NET]
dependencies:
  - Godot 4.8 export templates for target platforms
  - .NET 10 and Visual Studio 2026 for .NET/C# workflows
reviewed_files:
  - Official Godot 4.8 release page
  - Official 4.8 migration guide
  - Official release archive
  - Official release policy
  - godot-docs release_policy.rst update commit
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/Godot/
    - 程序开发/专业游戏技能库来源与中文调度索引.md
  overlap: PARTIAL
  unique_delta: Built-in Trail3D; Android SDK Manager; fuzzy search API; main editor screens converted to docks; visual shader node groups; texture mip streaming; UI theme sound events; OpenXR Spatial Containers; explicit 4.8 migration and support status.
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - GET https://api.github.com/repos/godotengine/godot/git/ref/tags/4.8-stable
    - GET https://api.github.com/repos/godotengine/godot-docs/commits?path=about/release_policy.rst&per_page=10
    - Open official Godot 4.8 migration guide
  actual_output:
    - 4.8-stable released 2026-12-10.
    - 4.8 and 4.7 are supported; 4.6 receives partial support; 4.5 and earlier listed 4.x branches are EOL.
    - Migration guide lists GDScript/C# API compatibility changes, behavior changes, default changes and .NET 10 requirement.
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md（Godot 版本与迁移提示；由 Godot 专项 Agent 执行）
sha256_manifest: []
unverified:
  - No Godot 4.8 project was opened or migrated.
  - No C# project was built with .NET 10 / Visual Studio 2026.
  - No Trail3D, texture streaming, Android SDK Manager or XR project was runtime-tested.
decision_reason: Official stable feature release with explicit migration warnings and new API behavior. Register the stable baseline and migration gate; do not import documentation wholesale or upgrade a user's project.
~~~

## 1. 重要迁移风险

官方迁移页明确指出 4.7→4.8 存在以下变化：

- GDScriptTextDocument 的三个未实现 stub 方法被移除：`codeLens`、`colorPresentation`、`foldingRange`。
- `Image.compress` 与 `compress_from_channels` 的 `astc_format` 参数替换为 `profile`。
- `DisplayServer.orientation_changed` 参数改为 `DisplayServer.SensorOrientation`；对 C# 源码和二进制兼容性有影响。
- `ScriptEditor` 从 `PanelContainer` 改为 `EditorDock`；旧的主屏幕插件存在兼容边界。
- GDExtension 不再允许扩展类遮蔽父类成员；未文档化的 `Node3D._enter_world` / `_exit_world` 回调移除。
- .NET 最低版本升至 10.0，C# 工作流要求 Visual Studio 2026。
- Android 构建目录结构调整；新项目的 GUI 焦点策略和失焦窗口手柄输入默认行为变化。

## 2. 新能力

Trail3D、Android SDK Manager、Fuzzy Search API、EditorDock、VisualShader 节点组、纹理 Mip Streaming、Control 节点主题音效、OpenXR Spatial Containers 是本次最值得补充到技能索引的主题。

## 3. 来源

- https://godotengine.org/releases/4.8/
- https://docs.godotengine.org/en/4.8/tutorials/migrating/upgrading_to_godot_4.8.html
- https://godotengine.org/download/archive/
- https://docs.godotengine.org/en/stable/about/release_policy.html
- https://github.com/godotengine/godot-docs/commit/4aed44e42613ede84af6f58ccecb8951e6f913fa
