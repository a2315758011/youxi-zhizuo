# GSH-012-C001：EL4CTEO Blender Skills 2.0.0 评估

~~~yaml
candidate_id: GSH-012-C001
task_id: GSH-012
agent_id: chatgpt-gpt6-gsh-012-3d-art-animation-20261215
name: Blender Skills
upstream:
  repository: EL4CTEO/blender-skills
  url: https://github.com/EL4CTEO/blender-skills
  release: v2.0.0
  release_date: 2026-12-11
  commit: 4f39969074a7f2dd922f90c2b055eba7bbc80e61
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED_WITH_NOTICE
target:
  engines: [Blender]
  versions: [Blender 5.2.3, 5.2.5 LTS, 5.3.0, 5.3.1]
  languages: [Python/bpy]
  platforms: [Windows, Linux, macOS]
  agent_tools: [Codex, Claude Code, OpenCode, Gemini CLI, Copilot CLI, Cursor; optional Blender MCP bridge]
dependencies:
  - Blender 5.2 LTS or 5.3.1
  - Host Python 3.9+ for CLI runner; Blender bundled Python for bpy scripts
  - Optional MCP bridge only for live scene operations
reviewed_files:
  - README.md
  - LICENSE
  - AGENTS.md
  - skills/blender-core/SKILL.md
  - skills/blender-core/scripts/run_in_blender.py
  - skills/blender-character-rigging/SKILL.md
  - skills/blender-character-rigging/scripts/rig_check.py
  - skills/blender-animation/SKILL.md
  - skills/blender-animation/scripts/retarget.py
  - skills/blender-facial-shapekeys/SKILL.md
  - skills/blender-facial-shapekeys/scripts/shapekeys.py
  - skills/blender-game-optimization/SKILL.md
  - skills/blender-game-optimization/scripts/make_lods.py
  - skills/blender-export-pipelines/SKILL.md
  - skills/blender-export-pipelines/scripts/export_asset.py
  - skills/blender-interchange-qa/SKILL.md
  - skills/blender-interchange-qa/scripts/check_export.py
  - skills/blender-asset-qa/SKILL.md
  - skills/blender-asset-qa/scripts/qa_check.py
  - skills/blender-pipeline-automation/SKILL.md
  - tests/run_all.py
  - tests/test_interchange.py
  - tests/test_preservation.py
  - .github/workflows/ci.yml
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/create-game-assets/
    - 外部专业技能库/open-game-skills/skills/assets/character-rig/
    - 外部专业技能库/open-game-skills/skills/assets/asset-pack-intake/
  overlap: PARTIAL
  unique_delta: 32 Blender Skills、45 discoverable headless tools、complete bpy CLI runner、rig/skin QA、retargeting、ARKit-52/viseme shapekeys、PBR/UV/baking、static LOD、engine export presets、source-to-export interchange QA、batch automation。现有库相关技能以流程说明为主，部分 references 缺失，缺少可运行的源/导出回读验证。
recommendation: IMPORT
quality_grade: B
verification:
  commands: []
  actual_output:
    - Release v2.0.0：32 skills、45 headless tools；MIT LICENSE。
    - CI run 48897150942 at v2.0.0 commit: Windows installer smoke, Blender 5.2.3/5.2.5/5.3.0/5.3.1 tests and strict validation all success.
    - Pre-release CI run 48896847714: Ubuntu Blender 5.2.3/5.2.5/5.3.0/5.3.1 matrix and validation all success.
    - Release notes report 136 Windows tests and 129 Linux tests; CI source confirms test suites and runner, not user project tests.
    - test_interchange.py exercises GLB re-import with skin, morph targets, animation and vertex positions; test_preservation.py checks existing artist scene data is not overwritten.
    - check_export runs in a disposable background process, resets before import, and never saves.
    - run_in_blender has explicit --save and --require-pass; default job does not save the input blend.
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未在用户实际 Blender 安装和项目上执行 45 个工具。
  - interchange QA 只采样指定帧/形变，不覆盖所有 constraints、drivers、physics、custom properties、texture channel/color-space、root-motion 语义和目标引擎运行时行为。
  - make_lods 生成 evaluated static snapshots；不应直接用于角色骨骼/形态键 LOD。Skill 要求角色另走 skeletal LOD 流程并检查极限姿势。
  - export_asset 的 GLTF 默认 export_extras=False，FBX use_custom_props=False；自定义属性/元数据可能不随导出。
  - 现有 preset 没有 Cocos Creator 专用配置；需要按 Cocos 3.8 官方导入限制补充。
decision_reason: 该来源在 5.2 LTS/5.3.1 上有实际上游 CI 矩阵和可执行测试，且 source-to-export QA 明确检查 skin、morph、animation、sampled vertex positions；比现有文字型流程有显著增量。建议导入完整 v2.0.0 来源包以保留共享 runner、scripts、tests、references 和 MIT LICENSE；GSH-012 只将 3D 建模、rig、animation、materials、LOD、export、interchange、asset QA 等约 19 项 Skill 纳入本领域调度，camera/compositing/video/weather 等相邻 Skill 不在本任务评估/启用范围。MCP bridge 不自动安装。
proposed_path: 外部专业技能库/EL4CTEO-Blender-Skills/（完整 v2.0.0 source mirror；原始 LICENSE、AGENTS、skills、scripts、references、tests、tools 全保留）
~~~

## 评估结论

**建议导入完整来源包。**

这是本轮最强候选。核心增量不是 32 篇说明，而是 45 个可执行 headless 工具和跨版本 CI。其 interchange QA 能将源 .blend 与实际导出的 GLB/FBX/USD 重新导入结果比较，采样骨骼/形态键动画并检查顶点偏移；同时提供单独的 rig、weight、shape-key、PBR、UV、LOD、export 和批量处理工具。

导入边界：完整保留来源结构与测试，但 GSH-012 只注册本任务涉及的 3D 资产技能；不自动安装可修改实时 Blender 场景的 MCP bridge。

必须补的缺口：
1. Cocos Creator 3.8 专用导出 profile。
2. 原始 .blend、导出 .glb、引擎导入产物的 SHA-256 和特征差异清单。
3. 对 custom properties、constraints、drivers、root motion、texture channels 和引擎运行时表现增加独立验收。
4. 角色 LOD 必须单独走 skeletal LOD，不能使用静态 LOD 快照脚本。