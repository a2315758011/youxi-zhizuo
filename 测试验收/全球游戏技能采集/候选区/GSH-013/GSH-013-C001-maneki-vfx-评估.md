# GSH-013-C001：maneki-vfx 评估

~~~yaml
candidate_id: GSH-013-C001
task_id: GSH-013
agent_id: GPT6-GSH-013-VFX-AUDIO-CAMERA-20261215
name: maneki-vfx
upstream:
  repository: francosae/maneki-vfx
  url: https://github.com/francosae/maneki-vfx
  author: francosae / Pluh Inc.
  default_branch: main
  commit_or_version: v0.2.0 / 38e2a71403ebbf30bab5836360419b0c7c5a9a32
  checked_at: 2026-12-15T13:54:54+08:00
license:
  type: MIT
  file: LICENSE; addons/maneki_vfx/LICENSE; THIRD_PARTY.md; TRADEMARKS.md
  redistribution: CONDITIONAL
target:
  engines: [Godot]
  versions: [Godot 4.7+; CI baseline 4.7.2; 4.5.2/4.6.3 are probes only]
  platforms: [Linux, macOS, Windows for unit/script CI; render smoke only macOS Apple silicon Forward+]
  agent_tools: [Claude Code plugin, Codex plugin, Gemini CLI extension, skills CLI for Cursor/GitHub Copilot/OpenCode]
dependencies:
  - Godot 4.7+
  - GPU and display for visual rendering
  - POSIX shell; Windows requires Git Bash
  - Git for pinned addon download when no local source copy is supplied
  - ffmpeg and ffprobe only for reference-video reading
reviewed_files:
  - README.md
  - LICENSE
  - THIRD_PARTY.md
  - TRADEMARKS.md
  - SECURITY.md
  - INSTALL_PROMPT.md
  - skills/maneki-vfx/SKILL.md
  - skills/maneki-vfx/SOURCE
  - all 10 files under skills/maneki-vfx/references/
  - scripts/check.sh
  - scripts/validate.sh
  - scripts/install-addon.sh
  - scripts/render.sh
  - scripts/lib.sh
  - scripts/godot.sh
  - scripts/migrate.sh
  - scripts/read-clip.sh
  - scripts/read-picture.sh
  - docs/limits.md
  - docs/versioning.md
  - docs/in-your-game.md
  - tests/README.md
  - .github/workflows/test.yml
  - project.godot
  - addons/maneki_vfx/plugin.cfg
  - addons/maneki_vfx/runtime/player_2d.gd
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/open-game-skills/skills/disciplines/juice-vfx/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/game-feel/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/shader-programming/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/engines/godot-audio/SKILL.md
  overlap: PARTIAL
  unique_delta: Godot 专用 JSON VFX 规格与 GLSL 编译/运行插件；覆盖 2D/3D、粒子、拖尾、光束、灯光、屏幕层、贴花、模型骨骼锚点、12 种风格、参考图/视频匹配、渲染 contact sheet 和格式验证。
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - 上游文档命令：godot --headless --path . --script res://tests/run_tests.gd
    - 上游文档命令：tests/scripts_test.sh
    - 上游手动命令：tests/render_smoke.sh
    - 本 Agent 未执行上述命令；仅核验公开 CI job 结果
  actual_output:
    - GitHub Actions run 46242619153：6 个 job 全部 success
    - Godot 4.7.2 Linux、Windows、macOS 的 unit tests 与脚本测试 job 成功
    - Godot 4.5.2、4.6.3 Linux probe 的 unit tests 成功；不构成兼容支持承诺
    - render smoke 由上游说明为手动运行；本次 CI job 未执行 render smoke
  user_project_test: NOT_RUN
proposed_path: 外部专业技能库/maneki-vfx/（仅在后续确认导入时采用）
sha256_manifest: []
unverified:
  - 未在用户游戏工程运行；不能评 A
  - Windows/Linux 的 GPU render smoke 未验证
  - Godot Compatibility renderer、移动端设备和移动 GPU 性能未验证
  - 4.5.2/4.6.3 仅为 probe，不得宣传为正式支持版本
  - 具体效果美术质量仍需在目标游戏画面和真实设备审查
~~~

## 1. 解决的问题

为 Godot 游戏提供从效果描述到可运行 VFX 的专用生产链：用 JSON 描述效果，由 Godot 插件生成节点和 GLSL shader，并提供验证、预览、风格匹配和渲染图集。它不只是通用 VFX 设计提示词，而是包含格式、运行时、工具和示例的完整小型生产系统。

## 2. 与现有技能的关系

- juice-vfx 已覆盖权威事件触发、粒子/拖尾生命周期、资源池、性能降级和清理。
- game-feel 已覆盖打击反馈、hit-stop、震屏、缓动和反馈强度。
- shader-programming 已覆盖着色器方法。
- 历史记录曾抽样评估 godot-shaders-vfx，并因 API/版本疑点暂不导入；本项目是不同上游，采用自己的 JSON 格式和插件运行时，不能视为同一来源。

## 3. 独特增量

- 明确的 maneki-vfx/0 格式与完整 catalog，包含层类型、材质、路径、粒子、风格、shader nodes。
- 2D/3D 粒子、beam、light、screen、decal、flipbook、depth fade、strip 等可执行表示。
- 模型骨骼 motion bake、anchor、weapon trail、surface emission 和 beam anchoring。
- 参考图/视频分析、效果与参考同尺度并排、风格提取和多效果 gallery。
- 552 项上游单元测试说明、格式兼容语料和安装/迁移脚本。

## 4. 版本、平台与依赖边界

上游要求 Godot 4.7 或更高。0.2.0 的 CI 对 Godot 4.7.2 的 Linux、Windows、macOS 执行单元和脚本测试；4.5.2/4.6.3 只作为 probe。渲染 smoke 的公开版本记录仅覆盖 macOS Apple silicon + Forward+。不能把单元测试通过解释为所有渲染器或移动设备通过。

插件运行时声明不进行网络调用。安装脚本在本地没有 addon 副本时，会通过 Git 克隆 SOURCE 文件中固定的版本；安装过程会复制 addon、启用插件并修改 project.godot。--update 会备份并替换 addon；migrate.sh 的 --write 会原地改写效果 JSON；--hdr-2d 会改变项目 2D HDR 设置。以上脚本本次均未执行。read-clip.sh 需要 ffmpeg/ffprobe；其余核心流程不依赖付费云服务。

## 5. 许可证与再分发

代码与文档为 MIT，但仓库明确列出例外：
- THIRD_PARTY.md 说明演示截图、角色/视频素材不属于 MIT；字体使用 OFL。
- TRADEMARKS.md 限制 Maneki 名称和猫形象作为自有产品名称/Logo 的使用。
- addons/maneki_vfx 中的插件资产由仓库脚本生成，并标注为 MIT。

若未来导入，只应保留完整 skill 目录、完整 addons/maneki_vfx 运行时、必要 docs/references、根 LICENSE、addon LICENSE、THIRD_PARTY.md、TRADEMARKS.md 和必要的兼容/版本文件；不得复制未获 MIT 授权的 demo media、字体或品牌图标。不能只复制 SKILL.md。

## 6. 决策

建议登记来源，不在本轮直接导入。理由：它的独特增量真实且上游证据较完整，但运行时仅支持 Godot；仓库 AGENTS 当前明确 PVZ-Complete-Game 使用 Phaser 3.90.0。该插件不能用于该项目，也不能因库更新而将 Phaser 项目迁移到 Godot。后续若有 Godot 4.7+ 项目，可另开任务做完整依赖包导入和项目实测。

等级 B：核心正文、全部 references、关键脚本、许可证边界、版本说明和上游 CI 结果已审阅；未在用户游戏工程实测。