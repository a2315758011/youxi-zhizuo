# GSH-019-C005：Unity 官方 Agent Skills 上游更新评估

~~~yaml
candidate_id: GSH-019-C005
task_id: GSH-019
agent_id: GPT6-GSH-019-OFFICIAL-RADAR-20261215
name: Unity-Technologies/skills 官方技能库增量
upstream:
  repository: Unity-Technologies/skills
  url: https://github.com/Unity-Technologies/skills
  author: Unity Technologies
  default_branch: main
  commit_or_version: latest inspected commit 47a7723ca7f8d4e8fccd26eeb9bb98ab29716ae3 (2026-12-03)
  checked_at: 2026-12-15
license:
  type: Unity Companion License
  file: https://github.com/Unity-Technologies/skills/blob/main/LICENSE.md
  redistribution: CONDITIONAL
target:
  engines: [Unity]
  versions: [Unity 6 family; individual Skill version requirements must be checked]
  platforms: [Unity-supported platforms]
  agent_tools: [Claude Code, GitHub Copilot, Cursor, Cline, Codex plugin, skills CLI, Unity CLI]
dependencies:
  - Unity Editor and valid Unity-dependent project context
  - Unity CLI for many editor-driven skills
  - Some workflows require Unity Cloud linking, UGS packages or external service configuration
reviewed_files:
  - Unity Skills README
  - craft-game-floors/SKILL.md
  - craft-game-floors/references/game-telemetry.md
  - new-unity-project/SKILL.md
  - upstream unity-cli/SKILL.md frontmatter and content-size comparison
  - local Unity Skills README, SOURCE-NOTES.md, LICENSE.md and unity-cli/SKILL.md
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/Unity-Technologies-Unity-Skills/
    - 外部专业技能库/AI-Agents-for-Unity/
    - 程序开发/专业游戏技能库来源与中文调度索引.md
  overlap: HIGH
  unique_delta: craft-game-floors adds opinionated craft gates (restore point, render pipeline, art bible, game shell, audio and visual quality, done gate) and a telemetry floor; new-unity-project coordinates a full project flow; upstream unity-cli is versioned 1.3.0.
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - GET https://api.github.com/repos/Unity-Technologies/skills/commits?per_page=20
    - GET https://api.github.com/repos/Unity-Technologies/skills/commits/47a7723ca7f8d4e8fccd26eeb9bb98ab29716ae3
    - Fetch upstream craft-game-floors and new-unity-project Skill bodies
  actual_output:
    - Latest inspected main commit: 47a7723ca7f8d4e8fccd26eeb9bb98ab29716ae3, 2026-12-03.
    - 2026-11-19 batch published/updated 34 skills; 2026-12-01 batch 7 skills; 2026-12-03 batch 2 skills.
    - Upstream unity-cli has metadata version 1.3.0; local unity-cli is 66,895 characters and has no version metadata in frontmatter; upstream is 20,424 characters. This is a structural divergence, not a safe replace-in-place update.
  user_project_test: NOT_RUN
proposed_path: 外部专业技能库/Unity-Technologies-Unity-Skills/（交由 GSH-003 做三方差异审计；不得在本任务覆盖）
sha256_manifest: []
unverified:
  - Full upstream Unity Skills tree and every Skill/reference were not individually reviewed.
  - No Unity CLI was installed or run; no Cloud project was linked.
  - Unity Companion License conditions must be rechecked before any new import or derivative.
decision_reason: The official Unity Skills source has moved materially since the local 2026-11-02 pin. New craft/game-production and telemetry workflows are relevant, but the license is limited to Unity-dependent projects and the current local unity-cli file differs structurally. Register and hand off to GSH-003; do not copy or adapt into engine-neutral skills.
~~~

## 1. 关键上游增量

- 官方主分支最近检查到 2026-12-03；11月中旬到12月初连续发布和更新技能。
- 新增/强化的 `craft-game-floors` 将艺术规范、恢复点、渲染管线、游戏壳层、音频、视觉质量和 done gate 组织成 Unity 游戏生产流程。
- 其 `game-telemetry.md` 规定 telemetry floor：项目必须已关联 Unity Cloud、不能已有其他 analytics SDK，且安装 telemetry skill 需得到用户同意；未满足条件应跳过并说明，不可擅自链接云项目。
- `new-unity-project` 将概念、平台、源代码管理、包、视觉基线、首个可玩循环、发布和交接组织为有门禁的工作流。
- Unity CLI 当前上游标注 1.3.0。

## 2. 本地漂移与保护要求

本地来源说明固定 Git tree 为 `089bedebab64e9e75943b19a364c7aec2162a7e7`（2026-11-02），本地精选 5 项技能。上游到 2026-12-03 已有多个发布批次。当前本地 `unity-cli/SKILL.md` 为 66,895 字符，而上游为 20,424 字符且新增 `metadata.version: 1.3.0`。长度差异可能来自引用内容拆分和旧版合并，不可直接覆盖；需要逐文件三方 diff、references 闭包和脚本差异审计。

Unity Companion License 不是 MIT/Apache；不得将 Unity 技能作为通用开源技能复制、改写或再分发。

## 3. 来源

- https://github.com/Unity-Technologies/skills
- https://github.com/Unity-Technologies/skills/commit/47a7723ca7f8d4e8fccd26eeb9bb98ab29716ae3
- https://github.com/Unity-Technologies/skills/commit/dbd7ac43f3ef1dc0ff0d3d7d008034781ac02022
- https://github.com/Unity-Technologies/skills/commit/14ec283e62c449cc889f018b864a04d683579bfa
- https://github.com/Unity-Technologies/skills/commit/3e285ba9f31edd296d1da992d5d7cf1aa2f3ab7b
