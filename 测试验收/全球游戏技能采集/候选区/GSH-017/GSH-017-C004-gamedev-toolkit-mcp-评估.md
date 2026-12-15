# GSH-017-C004：GameDev Toolkit MCP 评估

~~~yaml
candidate_id: GSH-017-C004
task_id: GSH-017
agent_id: GPT6-GSH-017-GAME-MCP-TOOLS-20261215
name: GameDev Toolkit MCP
upstream:
  repository: Saudadeeee/gamedev-toolkit-mcp
  url: https://github.com/Saudadeeee/gamedev-toolkit-mcp
  author: Saudade
  default_branch: master
  commit_or_version: "8ae2a16be7aff9b7c151104f32986df553252d45（commit date 2026-07-30；last push 2026-10-01）"
  checked_at: 2026-12-15T13:46:00+08:00
license:
  type: "GPL-3.0（根 LICENSE 与 GitHub API 元数据）；README/COPYRIGHT 声明 GPL-3.0-or-later，需维护者确认 SPDX 差异；toolkit.json 另列各子组件许可证"
  file: LICENSE; COPYRIGHT; toolkit.json
  redistribution: CONDITIONAL
target:
  engines:
    - Godot 4.x
    - 通过 Aseprite / Blockbench / Audacity / FFmpeg / rfxgen 生产游戏资产
  versions:
    - Python 3.12+
    - Node.js 18+
    - Godot 4.x
    - Aseprite 1.3+
    - Audacity 3.x
  platforms:
    - Windows
    - macOS
    - Linux
  agent_tools:
    - MCP clients configured by generated mcp_config.json
    - stdio and in-app HTTP bridge combinations
dependencies:
  - Python 3.12+、uv、Node.js 18+、Git
  - Aseprite CLI
  - Godot 4.x editor/plugin
  - Blockbench MCP plugin，需加载插件并授权网络
  - Audacity 3.x 与 mod-script-pipe
  - rfxgen binary
  - FFmpeg / ffprobe
  - Obsidian Local REST API community plugin 与 OBSIDIAN_API_KEY
reviewed_files:
  - README.md
  - toolkit.json
  - CREDITS.md
  - docs/setup.md
  - AGENTS.md
  - .claude/skills/game-asset-pipeline/SKILL.md
  - .claude/skills/aseprite-godot-pipeline/SKILL.md
  - .claude/skills/blockbench-modeling/SKILL.md
  - COPYRIGHT
  - LICENSE
  - servers/aseprite/LICENSE
  - servers/godot/LICENSE
  - servers/blockbench/LICENSE
  - servers/audacity/LICENSE
  - servers/obsidian/LICENSE
  - scripts/verify_toolkit.py
  - scripts/checks/test_vendored.py
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/AI-Agents-for-Unity/
    - 外部专业技能库/Cocos Creator Skill/
    - 外部专业技能库/ai-game-art-pipeline/
    - 外部专业技能库/DeepSeek-Harness-Plugin-Dev-Skill/
    - 程序开发/小游戏开发工作室技能/软件工具链清单.md
  overlap: HIGH
  unique_delta: "单一 toolkit.json 注册表驱动多 MCP server 的安装、客户端配置和健康探针；AGENTS.md 提供按工具域路由，game-asset-pipeline Skill 规定跨工具文件交接与 readiness 检查。"
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - "未执行 setup.ps1、setup.sh、install_vendored.py 或 verify_toolkit.py；这些脚本会安装依赖、构建、启动子进程并探测本机应用。"
  actual_output:
    - "上游 GitHub Actions CI 对 commit 8ae2a16be7aff9b7c151104f32986df553252d45：completed / success。"
    - "CI workflow 覆盖 Ubuntu + Windows；Aseprite、rfxgen、FFmpeg 的单元测试与 MCP handshake；Godot MCP 的 npm build / handshake / GDScript 检查；vendored server 上游测试套件。"
    - "FFmpeg smoke test 会安装真实 ffmpeg 并运行；Godot 的 headless integration test 脚本需要真实 Godot binary 和 project。Actions 汇总状态已核实，未取得逐条测试日志。"
    - "本 Agent 未运行本地测试或构建；verify_toolkit.py/test_vendored.py 会调用 subprocess 执行安装/构建/测试和桥接探测，未在本机执行。"
  user_project_test: NOT_RUN
proposed_path: "程序开发/专业游戏技能库来源与中文调度索引.md（多 MCP 工具链注册表/跨工具交接参考；只登记链接与 GPL 约束，不复制源码）"
sha256_manifest: []
unverified:
  - 组合仓库的各子工具与当前上游版本差异未逐一审查。
  - Windows/macOS/Linux 的整套安装和多服务并行运行未实测。
  - 根许可证 API 元数据与 toolkit.json/COPYRIGHT 的 SPDX 表述存在差异。
  - 用户工程与目标 MCP 客户端均未接入。
decision_reason: "它有完整的 toolkit.json 单一注册表、跨平台安装/配置生成、应用与 bridge readiness probe、跨工具 handoff Skill、上游漂移检查及 Ubuntu/Windows CI。独特价值值得登记；但整体 GPL-3.0-or-later，且包含 GPL-3.0 Blockbench MCP、GPL rfxgen/FFmpeg 与 MIT/Apache 组件。当前目标仓库的许可证兼容性未确认，不能整包复制或把子组件统一改标为 MIT。它还覆盖 Obsidian 等非游戏工具和多个由其他任务负责的引擎/资产领域，因此仅登记为架构参考，不导入源码或 Skill。"
~~~

## 能力概览

该仓库把 7 个 MCP server 放在一个 monorepo 中：Aseprite、Godot、rfxgen、FFmpeg 为本仓库维护；Blockbench、Audacity、Obsidian 为 vendored。toolkit.json 是安装、配置生成和健康检查的单一注册表；AGENTS.md 负责把任务路由到对应 server；game-asset-pipeline Skill 负责跨工具 handoff 和 readiness 检查。

## 独特增量

- 单一注册表维护 server 名称、来源、运行方式、依赖、客户端配置、端口探测和健康检查。
- 通过 get_toolkit_status 检查软件是否安装以及桥接是否真正可达，而不只看 MCP server 是否启动。
- Agent 路由 Skill 规定 Aseprite、Blockbench、Audacity、Godot 的职责和文件交接边界。
- 有 Windows setup.ps1 和 macOS/Linux setup.sh。

## 组件许可证核对与不直接导入的原因

- 根 LICENSE 文件文本为 GPL-3.0；COPYRIGHT 与 README 声明 GPL-3.0-or-later，存在 SPDX 表述差异，需维护者确认。
- Blockbench 插件 LICENSE：GPL-3.0。
- Audacity MCP LICENSE：Apache-2.0。
- Obsidian MCP LICENSE：MIT。
- Godot MCP LICENSE：MIT（原作者与 fork/扩展版权均保留）。
- Aseprite MCP LICENSE：MIT（原作者与 fork/扩展版权均保留）。
- rfxgen、FFmpeg 是该仓库 first-party 代码，未发现各自独立 LICENSE；按根许可证 GPL 系列处理。
- CREDITS/COPYRIGHT 另列上游来源与归属；外部工具本体的许可证（如 FFmpeg binary、Aseprite、Godot）不自动随 MCP 源码许可证授予。

1. 整体 GPL-3.0 系列；其中 Blockbench MCP plugin 为 GPL-3.0，rfxgen 与 FFmpeg MCP 也是 GPL 系列；其他子项目保留 MIT/Apache 等原许可证。不能把整个组合拆出来当作 MIT 或无许可证 Skill。目标仓库许可证兼容性未确认，因此不复制。
2. GitHub API 的 license 元数据标 GPL-3.0，而 toolkit.json/COPYRIGHT 标 GPL-3.0-or-later；虽然两者都指向 GPLv3 系列，但 SPDX 表述需维护者确认。
3. 仓库覆盖多个引擎和美术领域，和当前技能库的 Cocos、Unity MCP、AI Game Art Pipeline、DSH 插件开发等存在高语义重叠。
4. 上游主提交日期为 2026-07-30，最后推送 2026-10-01；存在 Ubuntu/Windows CI 和多子项目测试，但最近提交距检索日已有一段时间。
5. setup / verify 脚本会执行安装、构建、子进程和服务探测；未审阅全部子项目之前不能执行。

## 阅读与验证边界

已实际阅读 README、toolkit.json、CREDITS、安装指南、AGENTS.md、game-asset-pipeline / aseprite-godot-pipeline / blockbench-modeling 三个 Skill、COPYRIGHT、根 LICENSE、Aseprite/Godot/Blockbench/Audacity/Obsidian 各自 LICENSE、CI workflow、verify_toolkit.py 和 test_vendored.py。rfxgen/FFmpeg 未发现独立 LICENSE，按根许可证处理。上游 Actions 对该 commit 显示成功；没有运行任何 setup/verify 脚本，没有复制上游内容。B 级登记候选。
