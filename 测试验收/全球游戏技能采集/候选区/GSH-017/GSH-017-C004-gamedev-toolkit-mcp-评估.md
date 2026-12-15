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
  type: "GPL-3.0-or-later（GitHub API 元数据标为 GPL-3.0；toolkit.json/COPYRIGHT 标为 GPL-3.0-or-later，需维护者确认差异）"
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
  - servers/aseprite/LICENSE
  - scripts/verify_toolkit.py
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/AI-Agents-for-Unity/
    - 外部专业技能库/Cocos Creator Skill/
    - 外部专业技能库/ai-game-art-pipeline/
    - 外部专业技能库/DeepSeek-Harness-Plugin-Dev-Skill/
    - 程序开发/小游戏开发工作室技能/软件工具链清单.md
  overlap: HIGH
  unique_delta: "单一 toolkit.json 注册表驱动多 MCP server 的安装、客户端配置和健康探针；AGENTS.md 提供按工具域路由，game-asset-pipeline Skill 规定跨工具文件交接与 readiness 检查。"
recommendation: REJECT
quality_grade: C
verification:
  commands:
    - "未执行 setup.ps1、setup.sh、install_vendored.py 或 verify_toolkit.py；这些脚本会安装依赖、构建、启动子进程并探测本机应用。"
  actual_output:
    - "未运行本地测试或构建。仓库树未发现 tests/ 目录或 .github/workflows CI 工作流。"
    - "已静态读取 verify_toolkit.py；它会调用 subprocess 执行安装/构建/测试和桥接探测，不能在未审阅全部子项目与本机依赖前盲目运行。"
  user_project_test: NOT_RUN
proposed_path: "无；只保留本候选评估记录，不进入外部专业技能库或正式工具索引"
sha256_manifest: []
unverified:
  - 组合仓库的各子工具与当前上游版本差异未逐一审查。
  - Windows/macOS/Linux 的整套安装和多服务并行运行未实测。
  - 根许可证 API 元数据与 toolkit.json/COPYRIGHT 的 SPDX 表述存在差异。
  - 用户工程与目标 MCP 客户端均未接入。
decision_reason: "它展示了单一注册表、工具域路由和 readiness probe 的可复用设计，但整体为 GPL-3.0-or-later 且包含 GPL-3.0 Blockbench MCP、GPL rfxgen/FFmpeg，以及 MIT/Apache 组件；复制整个组合会带来许可证兼容与义务问题。它还包含 Obsidian 等非游戏工具、覆盖多个已由其他任务负责的引擎/资产领域，且未发现 CI 或 tests 目录。对当前仓库只记录为拒绝导入案例，不复制任何源码、Skill、脚本或许可证文件。"
~~~

## 能力概览

该仓库把 7 个 MCP server 放在一个 monorepo 中：Aseprite、Godot、rfxgen、FFmpeg 为本仓库维护；Blockbench、Audacity、Obsidian 为 vendored。toolkit.json 是安装、配置生成和健康检查的单一注册表；AGENTS.md 负责把任务路由到对应 server；game-asset-pipeline Skill 负责跨工具 handoff 和 readiness 检查。

## 独特增量

- 单一注册表维护 server 名称、来源、运行方式、依赖、客户端配置、端口探测和健康检查。
- 通过 get_toolkit_status 检查软件是否安装以及桥接是否真正可达，而不只看 MCP server 是否启动。
- Agent 路由 Skill 规定 Aseprite、Blockbench、Audacity、Godot 的职责和文件交接边界。
- 有 Windows setup.ps1 和 macOS/Linux setup.sh。

## 拒绝原因

1. 整体 GPL-3.0-or-later；其中 Blockbench MCP plugin 为 GPL-3.0，rfxgen 与 FFmpeg MCP 也是 GPL 系列；其他子项目保留 MIT/Apache 等原许可证。不能把整个组合拆出来当作 MIT 或无许可证 Skill。
2. GitHub API 的 license 元数据标 GPL-3.0，而 toolkit.json/COPYRIGHT 标 GPL-3.0-or-later；虽然两者都指向 GPLv3 系列，但 SPDX 表述需维护者确认。
3. 仓库覆盖多个引擎和美术领域，和当前技能库的 Cocos、Unity MCP、AI Game Art Pipeline、DSH 插件开发等存在高语义重叠。
4. 上游主提交日期为 2026-07-30，最后推送 2026-10-01；检索时未发现 tests/ 目录或 GitHub Actions workflow。
5. setup / verify 脚本会执行安装、构建、子进程和服务探测；未审阅全部子项目之前不能执行。

## 阅读与验证边界

已实际阅读 README、toolkit.json、CREDITS、安装指南、AGENTS.md、三个核心 Skill、COPYRIGHT、Aseprite 子目录 LICENSE 和 verify_toolkit.py。没有运行任何 setup/verify 脚本，没有复制上游内容。C 级拒绝候选。
