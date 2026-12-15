# GSH-006-A-C001：Phaser 4.3.0 官方 Agent Skills 完整版本包评估

~~~yaml
candidate_id: GSH-006-A-C001
task_id: GSH-006-A
parent_task_id: GSH-006
agent_id: GPT6-GSH-006-A-PHASER43-20261215
name: Phaser 4.3.0 Official Agent Skills Collection
upstream:
  repository: phaserjs/phaser
  url: https://github.com/phaserjs/phaser/tree/v4.3.0/skills
  author: Phaser Studio Inc. / Richard Davey
  default_branch: master
  commit_or_version: v4.3.0 / 8ae5a21b1791f766c4778fe3b664603a4658a566
  checked_at: 2026-12-15
license:
  type: MIT
  file: Phaser4官方技能/LICENSE.md (原始 LICENSE.md)
  redistribution: ALLOWED
target:
  engines: [Phaser]
  versions: [4.3.0]
  platforms: [WebGL, Canvas, browser; feature-specific renderer restrictions documented per Skill]
  agent_tools: [skills CLI, Claude Code plugin, Cursor, Codex and Agent Skills compatible clients]
dependencies:
  - Phaser 4.3.0 runtime for code examples
  - Node.js/npm only for package/skills CLI installation
  - WebGL for custom-rendering, lighting, masks/stencils and World3D features
reviewed_files:
  - 上游 v4.3.0/skills/README.md
  - 上游 LICENSE.md
  - 33 个 SKILL.md 正文（完整获取并检查 frontmatter、版本、章节、相对引用）
  - custom-rendering/references/REFERENCE.md
  - 本地 Phaser 4.2.1 README 与目录清单
  - 本地 Phaser 3.90 runtime asset integration Skill/README
  - awesome-gamedev-agent-skills 的 phaser-core、phaser-arcade-physics、pixijs-rendering
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/Phaser4官方技能/
    - 外部专业技能库/Phaser3.90运行时资产集成/
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/web-engines/phaser-core/
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/web-engines/phaser-arcade-physics/
  overlap: PARTIAL
  unique_delta: Official Phaser 4.3.0 source baseline; five new Skills (custom-rendering, lighting, masks-and-stencils, phaser4-core, world3d); 28 existing Skill bodies updated; input Skill shrinks from the local 501-line exclusion to 284 lines; new version-pinned Agent Skills installation entry points and metadata.
recommendation: IMPORT
quality_grade: B
verification:
  commands:
    - GET https://api.github.com/repos/phaserjs/phaser/compare/v4.2.1...v4.3.0
    - GET https://api.github.com/repos/phaserjs/phaser/git/trees/v4.3.0?recursive=1
    - GET https://api.github.com/repos/a2315758011/youxi-zhizuo/git/trees/main?recursive=1
    - For all 33 Skill.md files: read complete raw body, parse metadata/line count and check relative links against v4.3.0 tree
  actual_output:
    - Compare returned 300 changed repository files; 33 Skill.md files; 5 added; 28 modified; 0 removed.
    - Upstream skills package contains 36 files: 33 Skill.md, one README, one LICENSE, one reference file.
    - All 33 Skills declare Phaser 4.3.0; max Skill body is 353 lines; none exceeds 500 lines.
    - 315 relative Markdown links across 33 Skills resolve; no broken links.
    - Local 4.2.1 archive has 27 Skills; six upstream Skills are absent locally: five new Skills plus input-keyboard-mouse-touch.
    - input-keyboard-mouse-touch is 284 lines in v4.3.0.
  user_project_test: NOT_RUN
proposed_path: 外部专业技能库/Phaser4官方技能/（正式目录候选；需独立验收后再导入）
sha256_manifest:
  - SHA256SUMS.txt covers all upstream files and all task metadata files.
unverified:
  - No Phaser 4.3.0 runtime project was executed.
  - No 4.2.1→4.3.0 regression suite or performance comparison was run.
  - No skills CLI, npm install, Claude Code plugin or agent installation was executed.
  - Phaser 3.90 project compatibility is explicitly not claimed.
decision_reason: The candidate is an official, MIT-licensed, version-pinned Agent Skills package with complete license, README, Skill bodies and required references preserved. The existing local archive is materially outdated; importing only new files would leave 28 stale Skill bodies. Full candidate package is recommended for formal import after independent verification, but this task does not modify the formal directory.
~~~

## 1. 真实问题与独特能力

这套技能解决 Phaser 4 开发中 Agent 对 API、生命周期、渲染器能力、输入、物理、资源加载和版本迁移理解不一致的问题。每份 Skill 按具体职责提供触发描述、精确 API 名称、常见误用、示例与关联 Skill 路由。

### 五项新增技能

| Skill | 独特职责 | 关键限制 |
|---|---|---|
| custom-rendering | Shader Game Object、GLSL、自定义 Filter/Render Node/RenderStep | WebGL only |
| lighting | LightsManager、Normal Map、Self-shadow、Cone Light | WebGL only |
| masks-and-stencils | Mask Filter、Stencil、CustomContext、GeometryMask | WebGL 主路径；GeometryMask 为 Canvas |
| phaser4-core | Phaser 4 全局规则、版本误用拦截、Skill 路由 | Phaser 4 专用 |
| world3d | World3D、Mesh3D、Camera3D、Terrain、3D 光照与 raycast | WebGL only；没有模型加载器、骨骼动画或物理 |

### 关键更新

- Matter resting threshold 默认值变化，可能影响堆叠稳定性和弹跳。
- Camera follow lerp 改为帧率无关。
- Timeline completion 等待有限 Tween；TweenChain API 有重命名。
- WebGL Graphics/Shape 使用 SDF 绘制。
- Loader 重试改为指数延迟，默认 maxRetries 从 2 增为 5。
- 所有 Skill 都显式标记 Phaser 4.3.0。

## 2. 与现有库的关系

- 本地 Phaser 4.2.1 官方档案：27 项，缺少 6 项，且 28 项上游正文已修改。
- 本地 Phaser 3.90 自编写技能：独立保留，不与 Phaser 4 互相替代。
- awesome-gamedev-agent-skills 的 Phaser Core/Arcade Physics：面向 Phaser 4.2，存在职责重叠；正式导入时应以版本锁定和调度优先级解决，不应静默删除。
- PixiJS 8.22 是另一引擎，不在本子任务范围。

## 3. 上游完整文件清单

候选包保留 36 个上游文件：33 个 Skill 正文、skills README、MIT LICENSE、custom-rendering 的 REFERENCE.md。未复制引擎源码、测试夹具、构建脚本和无关资产。

## 4. 来源

- https://github.com/phaserjs/phaser/tree/v4.3.0/skills
- https://github.com/phaserjs/phaser/compare/v4.2.1...v4.3.0
- https://github.com/phaserjs/phaser/releases/tag/v4.3.0
- https://github.com/phaserjs/phaser/blob/v4.3.0/skills/README.md
- https://github.com/phaserjs/phaser/blob/v4.3.0/LICENSE.md
