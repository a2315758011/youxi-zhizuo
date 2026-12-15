# GSH-012-C002：Blender Game Skills 图生 3D 流程评估

~~~yaml
candidate_id: GSH-012-C002
task_id: GSH-012
agent_id: chatgpt-gpt6-gsh-012-3d-art-animation-20261215
name: blender-game-skills / blender-image-to-3d
upstream:
  repository: majidmanzarpour/blender-game-skills
  url: https://github.com/majidmanzarpour/blender-game-skills
  commit: f5a1a73aad4a75911185df76dcafd60b1a506c6d
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED_WITH_NOTICE
target:
  engines: [Blender]
  versions: [Blender 4.2+; author reports testing through Blender 5.2]
  languages: [Python/bpy]
  platforms: [Windows, Linux, macOS]
  agent_tools: [Claude Code, Codex, Antigravity]
dependencies:
  - Blender 4.2+
  - Node.js 22.20 for optional installer
reviewed_files:
  - README.md
  - LICENSE
  - skills/blender-image-to-3d/SKILL.md
  - references/delivery-and-acceptance.md
  - references/rigging-animation.md
  - references/blender-5-notes.md
  - scripts/validate.py
  - scripts/roundtrip.py
  - scripts/export_delivery.py
  - scripts/world_gate.py
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/create-game-assets/
    - EL4CTEO/blender-skills v2.0.0（本任务 C001）
  overlap: PARTIAL
  unique_delta: 从概念图/多视图参考构建游戏模型，世界坐标注册的 silhouette IoU、轮廓带宽和比例门槛；导出时生成 asset-manifest.json 与 animation-contract.json。
recommendation: PARTIAL_ADAPT
quality_grade: C
verification:
  commands: []
  actual_output:
    - 一个主 Skill、7 个脚本、4 份 references；MIT。
    - validate.py 对 FAIL 返回非零；检查 shape keys 与 modifier 冲突、armature、weight、骨骼和 socket。
    - export_delivery.py 输出资产清单、骨架和动画 contract、纹理与碰撞信息。
    - roundtrip.py 可重新导入文件并对照 manifest 的 mesh/LOD、bone、clip、material/image 等结构。
    - world_gate.py 明确说明始终返回 exit code 0，必须读取 IoU/差异报告，不能作为 fail-closed CI gate。
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未执行其 7 个脚本。
  - 未发现 CI/test suite 的成功运行证据。
  - roundtrip 检查结构和 manifest，不等于 source-to-export 的逐帧顶点/蒙皮/形态键变形一致性。
  - world_gate 的 exit code 恒为 0；需额外包装阈值判断。
decision_reason: 图生 3D 的参考视图注册和比例/轮廓验收对概念图到游戏模型很有价值，但不应替代 C001 的 interchange QA。建议只吸收 reference-world/silhouette gate 和 manifest/animation-contract 思路；将 world_gate 包装为阈值失败时非零退出，并补 source/export 的形变对照后再进入正式验收。
proposed_path: 外部专业技能库/blender-game-skills/（完整 skill、scripts、references、MIT LICENSE；仅选择性路由）
~~~

## 评估结论

适合做“概念图到模型”的前置质量门，不适合作为模型功能保真的最终证明。最有价值的是多视图参考图的世界坐标注册和轮廓差异测量；主要缺陷是 world_gate 不会自动 fail，roundtrip 也不等于逐帧变形一致性测试。