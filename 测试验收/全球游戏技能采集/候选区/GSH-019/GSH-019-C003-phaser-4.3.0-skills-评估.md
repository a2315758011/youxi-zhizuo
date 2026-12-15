# GSH-019-C003：Phaser 4.3.0 与官方 Agent Skills 变更评估

~~~yaml
candidate_id: GSH-019-C003
task_id: GSH-019
agent_id: GPT6-GSH-019-OFFICIAL-RADAR-20261215
name: Phaser 4.3.0 官方引擎与 Agent Skills 更新
upstream:
  repository: phaserjs/phaser
  url: https://github.com/phaserjs/phaser/releases/tag/v4.3.0
  author: Phaser Studio Inc. / Richard Davey
  default_branch: master
  commit_or_version: v4.3.0 / 8ae5a21b1791f766c4778fe3b664603a4658a566
  checked_at: 2026-12-15
license:
  type: MIT
  file: https://github.com/phaserjs/phaser/blob/v4.3.0/LICENSE.md
  redistribution: ALLOWED
target:
  engines: [Phaser]
  versions: [4.3.0]
  platforms: [WebGL, Canvas; WebGL-only features require runtime guards]
  agent_tools: [skills CLI 1.10.1, Claude Code plugin, Cursor, Codex and supported Agent Skills clients]
dependencies:
  - Node.js/npm for Phaser and skills CLI installation
  - WebGL for custom-rendering, lighting, masks/stencils and World3D
reviewed_files:
  - v4.3.0 official release notes and full change log
  - skills/README.md
  - LICENSE.md
  - new SKILL.md: custom-rendering
  - new SKILL.md: lighting
  - new SKILL.md: masks-and-stencils
  - new SKILL.md: phaser4-core
  - new SKILL.md: world3d
  - new SKILL.md: input-keyboard-mouse-touch
  - local Phaser4 official skills README, cameras/SKILL.md and render-textures/SKILL.md
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/Phaser4官方技能/
    - 外部专业技能库/Phaser3.90运行时资产集成/
  overlap: HIGH
  unique_delta: 5 new Skill bodies; 28 existing Skill.md files modified; full Agent Skills discovery format 0.2.0; pinned phaser.io versioned installer and SHA-256 verified downloads; input skill reduced to 284 lines and now fits the local 500-line cap; engine fixes include Matter resting thresholds, frame-independent camera follow and Timeline/Tween semantics.
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - GET https://api.github.com/repos/phaserjs/phaser/compare/v4.2.1...v4.3.0
    - GET https://api.github.com/repos/phaserjs/phaser/git/trees/v4.3.0?recursive=1
    - GET https://api.github.com/repos/phaserjs/phaser/releases/tags/v4.3.0
  actual_output:
    - Compare: 300 changed files; 33 SKILL.md files; 5 added; 28 modified; 0 removed.
    - New five Skill bodies have 68 relative Markdown links; all resolved against the v4.3.0 tree.
    - input-keyboard-mouse-touch/SKILL.md is 284 lines in v4.3.0.
    - v4.3.0 published 2026-12-10; tag commit 8ae5a21b1791f766c4778fe3b664603a4658a566.
  user_project_test: NOT_RUN
proposed_path: 外部专业技能库/Phaser4官方技能/（交由 GSH-006 专项 Agent 更新完整目录；本任务不写正式目录）
sha256_manifest: []
unverified:
  - No Phaser 4.3 project was run; no 4.2.1-to-4.3.0 migration regression suite was executed.
  - The full 28 modified Skill bodies have not all been individually reviewed in this radar task; compare metadata was checked, five new bodies and the previously omitted input Skill were read.
  - No claim is made that Phaser 4.3 skills apply to Phaser 3.90.
decision_reason: The local archive is pinned to Phaser 4.2.1 and 27 Skill.md files; upstream 4.3.0 has 33 Skill.md files and materially changes all major skill topics. This is a high-value full-sync candidate, but GSH-006 owns Phaser-specific collection. Do not perform a partial copy or overwrite the formal archive here.
~~~

## 1. 版本变化中的兼容性重点

- Matter 的 `restingThresh` / `restingThreshTangent` 默认值从 4/6 调整为 2/√6；旧物理游戏可能出现弹跳次数和堆叠稳定性变化。
- Camera follow lerp 改为帧率无关；在高刷新率屏幕上调过的参数可能感觉更慢。
- Timeline 完成事件等待由其启动的有限 Tween 结束；`TweenChain.remove` 改为 `removeTween`。
- WebGL Graphics/Shape 改为 SDF 绘制，渐变、描边、边缘和小尺寸形状的外观变化。
- Loader 重试由即时重试改为指数延迟，默认 `maxRetries` 从 2 增至 5。

## 2. 五个新增官方技能

| Skill | 新增职责 | 限制 |
|---|---|---|
| custom-rendering | Shader Game Object、GLSL、自定义 Filter/Render Node/RenderStep | WebGL only |
| lighting | LightsManager、Normal Map、Self-shadow、Cone Light | WebGL only |
| masks-and-stencils | Mask Filter、Stencil、CustomContext、Canvas GeometryMask | 除 GeometryMask 外主要为 WebGL |
| phaser4-core | Phaser 4 通用规则、技能路由和 v3 误用拦截 | Phaser 4 专用 |
| world3d | 单 GameObject 内轻量 3D 场景、Mesh3D、Camera3D、Terrain、光照 | WebGL only；无模型加载器、骨骼动画和物理 |

## 3. 本地归档差异

本地 README 固定版本为 Phaser 4.2.1，记录 27 项已归档 Skill，并将 `input-keyboard-mouse-touch` 作为超 500 行的第 28 项暂不导入。4.3.0 中该 Skill 为 284 行，已低于本地 500 行门槛。完整上游现在是 33 项 Skill：应在 GSH-006 中评估全量目录同步，包括 LICENSE、README、引用文件、所有修改 Skill 和新 Skill；不能只追加五个新目录。

**用户 PVZ-Complete-Game 当前 package.json 使用 Phaser 3.90.x，本目录所有 Phaser 4 技能仍不得用于该项目。**

## 4. 来源

- https://github.com/phaserjs/phaser/releases/tag/v4.3.0
- https://github.com/phaserjs/phaser/compare/v4.2.1...v4.3.0
- https://github.com/phaserjs/phaser/tree/v4.3.0/skills
- https://github.com/phaserjs/phaser/blob/v4.3.0/skills/README.md
- https://github.com/phaserjs/phaser/blob/v4.3.0/LICENSE.md
