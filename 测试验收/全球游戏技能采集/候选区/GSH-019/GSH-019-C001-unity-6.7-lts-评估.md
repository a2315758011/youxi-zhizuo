# GSH-019-C001：Unity 6.7 LTS 官方版本变更评估

~~~yaml
candidate_id: GSH-019-C001
task_id: GSH-019
agent_id: GPT6-GSH-019-OFFICIAL-RADAR-20261215
name: Unity 6.7 LTS（6000.7）官方版本变更
upstream:
  repository: Unity official documentation and release pages (no public source repository for this release-note page)
  url: https://unity.com/blog/unity-6.7-lts-is-now-available
  author: Unity Technologies
  default_branch: official documentation pages
  commit_or_version: Unity 6.7 LTS / 6000.7；官方发布 2026-12-09
  checked_at: 2026-12-15
license:
  type: Unity proprietary documentation; this report contains links and factual summaries only
  file: https://unity.com/legal
  redistribution: NOT_ALLOWED
target:
  engines: [Unity]
  versions: [6000.7 / Unity 6.7 LTS]
  platforms: [Windows, macOS, Linux, Android, iOS, Web and supported Unity targets]
  agent_tools: [Unity CLI, Unity-Technologies/skills, Unity Editor]
dependencies:
  - Unity Editor 6000.7
  - Project Auditor for upgrade and Mono-to-CoreCLR analysis
  - Optional package com.unity.2d.physics for Physics Core 2D GameObject components
reviewed_files:
  - Unity 6.7 official release announcement
  - Unity 6.7 What’s New (6000.7) documentation
  - Unity release support page
  - local Unity official source notes and unity-cli/SKILL.md
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/Unity-Technologies-Unity-Skills/
    - 程序开发/专业游戏技能库来源与中文调度索引.md
  overlap: PARTIAL
  unique_delta: 6000.7 adds Project Auditor migration checks for Mono/CoreCLR and 6.3-to-6.7 upgrades; 2D Physics Core components and profiler; Shader Graph-driven 2D light/shadow materials; package security policy; Unity CLI-centered automation; Surface Cache GI and Neural Texture Compression.
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - GET https://api.github.com/repos/Unity-Technologies/skills/commits?per_page=20
    - Open official Unity 6.7 release announcement and 6000.7 What’s New docs
  actual_output:
    - Official release announcement date: 2026-12-09.
    - Official docs identify 6000.7 as LTS; 7000.0 is Beta.
    - Unity 6.7 LTS receives two years of support.
    - Physics Core 2D uses package com.unity.2d.physics; legacy 2D Physics components and Physics Core 2D work differently.
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md（更新 Unity 官方版本路由；由 Unity 专项 Agent 执行）
sha256_manifest: []
unverified:
  - No Unity 6000.7 project was opened or upgraded.
  - No CoreCLR migration, package security policy or Physics Core 2D component was runtime-tested.
  - The experimental CoreCLR backend is explicitly not production-ready.
decision_reason: Official and recent version change with substantial workflow/API impact. Register the version and migration delta; do not copy proprietary documentation or initiate an engine upgrade. The current Unity source snapshot is pinned to 2026-11-02 and requires a separate Unity-skill audit.
~~~

## 1. 独特增量与影响

- **Project Auditor**：提供 Mono 专属行为扫描、迁移到 CoreCLR 的分析，以及从 Unity 6.3 升级到 6.7 的问题清单。
- **2D Physics Core**：新增 `com.unity.2d.physics`，将 Physics Pose、Physics Area、Physics Constraint 等组件接入 GameObject 工作流；它与旧 Rigidbody 2D / Collider 2D 组件的工作方式不同，不应把旧组件脚本直接当作新 API。
- **2D 渲染与瓦片**：URP 2D Light/Shadow 可使用 Shader Graph 材质；Entity Tiles 转为非实验状态，并提供原生内存数据路径。
- **包安全**：Package Security Settings 按签名与来源统一约束整个项目可接受的包。
- **自动化**：官方发布说明将 Unity CLI 作为自动化入口，适合 Agent 构建、测试和重复操作。

## 2. 与现有库的关系

本地 Unity 官方 Skills 快照固定在 2026-11-02。Unity 6.7 发布后，不能再把 6000.0/6000.3 的技能和版本路由当作当前最新基线。详细技能更新由 GSH-003 专项处理，本任务只登记官方版本变化。

## 3. 来源

- https://unity.com/blog/unity-6.7-lts-is-now-available
- https://docs.unity.com/en-us/engine/6000.7/manual/whats-new/unity67
- https://unity.com/releases/unity-6/support
- https://docs.unity.com/en-us/engine/6000.7/manual/upgrade-guides
