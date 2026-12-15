# GSH-012-C003：Khronos glTF Validator 评估

~~~yaml
candidate_id: GSH-012-C003
task_id: GSH-012
agent_id: chatgpt-gpt6-gsh-012-3d-art-animation-20261215
name: glTF-Validator
upstream:
  repository: KhronosGroup/glTF-Validator
  url: https://github.com/KhronosGroup/glTF-Validator
  commit: 40a561dad1bfaee4f1adbcb3d0fb0718fdf6b200
  commit_date: 2026-11-24
  checked_at: 2026-12-15
license:
  type: Apache-2.0
  file: LICENSE
  redistribution: ALLOWED_WITH_NOTICE
target:
  formats: [glTF 2.0 JSON, GLB v2]
  platforms: [Windows, Linux, macOS, browser]
  languages: [Dart implementation, Node.js wrapper]
  agent_tools: [CLI, npm package gltf-validator, hosted browser validator]
dependencies:
  - Dart SDK for building standalone CLI
  - Node.js for npm wrapper
reviewed_files:
  - README.md
  - LICENSE
  - node/README.md
  - node/package.json
  - test/base/base_test.dart
  - test corpus paths for animation, accessors, buffers, materials, images and skin/morph-related structures
duplicate_check:
  related_existing_paths:
    - EL4CTEO/blender-skills/skills/blender-interchange-qa/
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/create-game-assets/
  overlap: PARTIAL
  unique_delta: Khronos 规范层 glTF 2.0/GLB v2 校验；检查 JSON/schema、buffer/accessor、binary layout、images、animation input/output、extensions；输出 JSON issue report；发现 error 时 CLI 返回非零。
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands: []
  actual_output:
    - README 明确验证 glTF 2.0，报告 JSON 格式并列出支持的 extensions。
    - CLI 目录输入可递归校验 glTF/GLB；默认校验内嵌和外部资源。
    - node package 为 gltf-validator，Apache-2.0；CI 最近一次成功运行 2026-12-05。
    - test/base/base_test.dart 和 test corpus 包含 animation、accessor、material、image、buffer 等验证样本。
  user_project_test: NOT_RUN
sha256_manifest: []
unverified:
  - 未在本地安装或执行 CLI/npm package。
  - Validator 只证明 glTF 结构/规范合规，不证明源 Blender 与 GLB 功能等价，也不证明 Cocos/Unity/Godot runtime importer 的结果正确。
  - 当前仓库没有正式 GitHub release tag；建议固定 commit 或 npm 发布版本，不跟随 main 自动更新。
decision_reason: 作为导出链中的独立格式合规检查非常有价值，能在引擎导入前拦截损坏的 GLB、accessor、animation 和 extension 数据；但不能替代 C001 source-to-export QA 或 Cocos runtime acceptance。登记为 QA 工具，不复制为独立 Skill。
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md（glTF 2.0 QA 工具）
~~~

## 评估结论

适合作为导出后、引擎导入前的格式校验步骤。它不比较 Blender 源资产与导出结果，不检查 Cocos 导入是否丢失骨骼权重、UV 或 morph 数据，因此必须与 C001 和 Cocos 运行时验收配合。