# GSH-012-C004：Cocos Creator 3.8 官方 3D 资产导入与运行时加载评估

~~~yaml
candidate_id: GSH-012-C004
task_id: GSH-012
agent_id: chatgpt-gpt6-gsh-012-3d-art-animation-20261215
name: Cocos Creator 3.8 official asset import documentation
upstream:
  repository: cocos/cocos-docs
  url: https://github.com/cocos/cocos-docs
  documentation_version: versions/3.8/en
  commit: 0f6a1d4c8347651e06b14ed186186fead2fe8a6d
  checked_at: 2026-12-15
license:
  type: NOT_ASSERTED_BY_REPOSITORY_METADATA
  file: no root LICENSE found in checked tree
  redistribution: DO_NOT_COPY_DOC_TEXT; link and write original summaries only
target:
  engine: Cocos Creator
  version: 3.8 documentation
  formats: [glTF 2.0, GLB, FBX]
  runtime: Editor-imported sub-assets and Asset Bundles
  platforms: [Cocos Creator 3.8 target platforms]
dependencies:
  - Cocos Creator 3.8 Editor importer
reviewed_files:
  - versions/3.8/en/asset/model/glTF.md
  - versions/3.8/en/asset/model/mesh.md
  - versions/3.8/en/asset/model/dcc-export-mesh.md
  - versions/3.8/en/asset/dynamic-load-resources.md
  - versions/3.8/en/asset/bundle.md
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/create-game-assets/references/three-d-pipeline.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/godot/godot-3d-essentials/
  overlap: PARTIAL
  unique_delta: Cocos-specific importer mapping, deformation-target support, 4-bone influence limit, LOD/mesh simplify behavior, and Editor-imported runtime sub-asset loading contract. Existing Blender export source has Unity/Unreal/Godot/Roblox presets but no Cocos preset.
recommendation: PARTIAL_ADAPT
quality_grade: B
verification:
  commands: []
  actual_output:
    - glTF importer maps nodes/scenes to Prefab, mesh to Mesh, skin to Skeleton, material/texture/image to corresponding Cocos assets, animation to AnimationClip.
    - glTF deformation targets map to submesh deformation data.
    - When source vertex has more than four bone influences, importer retains only the four highest-weight influences.
    - Mesh Simplify has a known UV-layout-loss issue; do not treat simplification as lossless.
    - Runtime workflow is Editor-imported assets and Asset Bundle/resources.load; do not assume raw FBX/glTF is directly parsed by runtime AssetManager.
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未在用户当前 Cocos 工程导入测试；未确认目标 Creator 3.8 patch version。
  - 未验证具体 morph target、skinned animation、material channels and LOD in target device runtime.
  - Docs repository has no license metadata in API and no root LICENSE in checked tree; no doc text will be copied.
decision_reason: 该官方资料是 Cocos Creator 3.8 导入限制的权威依据，必须用它制定 Blender Cocos export profile 和运行时回归测试。关键损失点是超过 4 个骨骼影响的顶点权重会被截断、Mesh Simplify 可能损失 UV。建议更新本地 Blender export workflow 的 Cocos profile，并将 Editor import + Asset Bundle runtime load 作为独立验收阶段。
proposed_path: 外部专业技能库/EL4CTEO-Blender-Skills/skills/blender-export-pipelines/references/cocos-creator-3.8.md（后续由独立任务编写原创参考，不复制官方文档）
~~~

## 评估结论

这是 Cocos Creator 3.8 导入限制的权威依据。建议在后续 Cocos profile 中显式设置 glTF 2.0、skins、morphs、animations 和 4 influences，并在导入后检查骨骼影响权重、UV、morph、AnimationClip 和 Asset Bundle。不能把“Cocos Editor 导入成功”当成“运行时功能完整”。