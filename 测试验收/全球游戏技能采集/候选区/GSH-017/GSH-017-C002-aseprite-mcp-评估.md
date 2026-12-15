# GSH-017-C002：Aseprite MCP 评估

~~~yaml
candidate_id: GSH-017-C002
task_id: GSH-017
agent_id: GPT6-GSH-017-GAME-MCP-TOOLS-20261215
name: Aseprite MCP
upstream:
  repository: MalloyTheDev/aseprite-mcp
  url: https://github.com/MalloyTheDev/aseprite-mcp
  author: Brendan Malloy
  default_branch: main
  commit_or_version: "稳定 release v0.11.0；tag commit dadb27c33bee510961809046af2a3e67ff10ce5e"
  checked_at: 2026-12-15T13:46:00+08:00
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED
target:
  engines:
    - 任意可导入 PNG/GIF/spritesheet/JSON 的游戏引擎
    - Godot 4（另有 SpriteFrames .tres 导出）
  versions:
    - Aseprite 1.3.18.6（上游明确测试版本）
    - Aseprite MCP v0.11.0（165 tools）
    - Python 3.10+
    - MCP SDK >=2.3.0
  platforms:
    - Windows
    - macOS
    - Linux
  agent_tools:
    - 支持 stdio MCP 客户端
    - 支持 streamable HTTP / SSE（需审查网络暴露配置）
dependencies:
  - Aseprite 可执行程序及 Lua scripting API；Aseprite 本体为独立软件，按其自身授权获取
  - Python >=3.10
  - uv（推荐）或 PEP 517 安装器
  - mcp[cli] >=2.3.0
  - Pillow >=12.3.0
  - Pydantic >=2.14.4
  - Aseprite Studio beta 为可选独立功能，使用时需自备 Anthropic API key 并按 token 计费；普通 MCP server 不需要该 API key
reviewed_files:
  - README.md
  - LICENSE
  - pyproject.toml
  - .github/workflows/ci.yml
  - src/aseprite_mcp/core/paths.py
  - src/aseprite_mcp/core/runner.py
  - src/aseprite_mcp/tools/export.py
  - tests/test_path_sandbox.py
  - tests/test_overwrite.py
  - tests/test_engine_godot.py
  - docs/HEADLESS.md
  - docs/TECHNIQUES.md
  - scripts/verify_showcase.py
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/ai-game-art-pipeline/
    - 外部专业技能库/Cocos Creator Skill/
    - 外部专业技能库/AI-Agents-for-Unity/
    - 程序开发/专业游戏技能库来源与中文调度索引.md
  overlap: PARTIAL
  unique_delta: "Aseprite 的 MCP 工具接口与游戏资产交付闭环：可编辑源文件、逐帧/动画检查、sprite bundle、spritesheet JSON、slice metadata、导出前验证、工作区沙箱、默认 no-clobber 和同文件并发写保护。"
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - "上游文档命令（本 Agent 未执行）：uv run --locked pytest"
    - "上游文档命令（本 Agent 未执行）：uv run --locked pytest --run-aseprite"
    - "上游展示校验脚本（本 Agent 未执行）：uv run --locked python scripts/verify_showcase.py"
  actual_output:
    - "上游 v0.11.0 release gate（Windows 11、Python 3.12.13、Aseprite 1.3.18.6-x64）：lint pass"
    - "pure tests: 1817 passed, 846 skipped"
    - "editor tests: 2661 passed, 2 skipped"
    - "docs sync pass; docs links pass; build pass"
    - "showcase: 18 of 18 published images identical"
  user_project_test: NOT_RUN
proposed_path: "程序开发/专业游戏技能库来源与中文调度索引.md（Aseprite MCP / 2D 资产工具桥登记项；只记录链接、版本和条件）"
sha256_manifest: []
unverified:
  - 用户机器是否安装 Aseprite、实际版本和可执行文件路径未核实。
  - 未在用户 Cocos Creator / Phaser 项目验证导出、资源导入和动画播放。
  - v0.11.0 Git tag 未提供可验证签名；当前 main commit a911d5fd7be7388a84f6e821121a36707672679d 比 v0.11.0 多 52 个提交且尚未形成更新 release，不建议把未发布 main 当稳定版。
  - Godot .tres 导出是引擎专属增量，完整适配应由 GSH-005 另行核验。
decision_reason: "这是 MCP server 而非 SKILL.md；不应把完整可执行程序塞入技能目录。MIT 允许按条件再分发，但当前没有必要复制源码。v0.11.0 上游测试证据较完整，且工具接口对 2D 游戏资产具有明确价值，建议仅登记为可选工具来源；用户若未购买/安装 Aseprite，则不构成可直接使用能力。"
~~~

## 真实解决的问题

它把 Aseprite 的 Lua/CLI 能力包装成 MCP 工具，使 Agent 能创建/编辑 sprite、管理图层和帧、处理动画、检查循环与导出游戏资产。工具不只返回“执行成功”，还提供可视化预览、资产检查和 manifest。

## 独特增量

- 165 个 MCP tools，覆盖 sprite 生命周期、图层、帧、cel、动画 tag、绘制、选区、tilemap、调色板、变换和导出。
- export_game_asset_bundle 可输出 PNG、动画 GIF、spritesheet、JSON、tag GIF 和 manifest；导出前对每帧做测量，遇到指定缺陷时拒绝打包。
- validate_sprite_for_game_export 提供尺寸、tile multiple、色彩模式、帧、tag、透明度、palette budget、导出文件等检查。
- export_slice_metadata 生成引擎无关 slice JSON；export_godot_spriteframes 生成 Godot 4 SpriteFrames 资源。
- 文件路径默认限制在工作区，拒绝路径逃逸；输出默认不覆盖已有文件。
- runner 对同一 sprite 文件的读改写操作做互斥，避免并发写入造成源文件损坏。

## 许可证、费用和网络边界

MCP server 本身为 MIT，保留 LICENSE 与版权声明即可按 MIT 条款再分发。Aseprite 软件本体不是该 MIT 许可证的一部分；用户需要自行满足 Aseprite 的授权条件。普通 MCP server 不需要 Anthropic API key；Aseprite Studio beta 才会使用用户自己的 Anthropic API key 并产生额外费用。

stdio 是默认方式。HTTP transports 仅监听 127.0.0.1:8000；文档提醒工作区访问是文件能力，不是按身份隔离的能力。若转发端口或经代理暴露，必须另加认证。

## 版本与上游测试证据

- 稳定发布 v0.11.0：165 tools，tag 指向 commit dadb27c33bee510961809046af2a3e67ff10ce5e。
- 检索时 main HEAD 为 a911d5fd7be7388a84f6e821121a36707672679d，领先该 tag 52 个提交，main 仍标注 0.11.0，工具数已变化；不把 main 的变化误写成已发布版本。
- v0.11.0 release gate 明确给出 Windows 11 + Aseprite 1.3.18.6 环境测试结果。该结果是上游 release 证据，不是用户工程实测，也不是本 Agent 重新执行。

## 与现有库的关系

当前库已有通用游戏资产风格/生产能力、AI Game Art Pipeline 的 Blender 辅助脚本和图像测量脚本、Cocos Creator Skill、Unity MCP 等，但没有发现同一 Aseprite MCP 上游来源。主题有部分重叠，新增的是可调用工具接口、受控文件交付、sprite bundle/manifest 和资产验收机制。

## 阅读与验证边界

实际阅读了 v0.11.0 tag 下的 README、LICENSE、pyproject、核心路径/执行/导出代码、沙箱与覆盖测试、Godot SpriteFrames 构建测试和 CI workflow，并阅读了 HEAD 的后续文档/工具变化。上游 release gate 有真实 Aseprite 运行结果；本 Agent 没有安装 Aseprite、没有执行上游命令，也没有在用户游戏工程验证。B 级，不是 A 级。
