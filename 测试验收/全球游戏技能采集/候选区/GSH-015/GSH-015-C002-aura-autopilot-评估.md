# GSH-015-C002｜RamenVR Aura Autopilot 评估

## A. 任务与候选
- candidate_id: GSH-015-C002
- task_id: GSH-015
- agent_id: GPT6-GSH015-GAME-QA-20261215
- 上游仓库：https://github.com/ramenvr/autopilot
- 固定审阅提交：`d07df26f3f59e360f53411f2ae4368c02e6deb58`（2026-12-14）
- 最近 Release：v1.0.0-c84203c（main 已有更新提交）
- 核查日期：2026-12-15

## B. 解决的问题
通过游戏引擎插件与 MCP server，让编码 Agent 在编辑器/运行时观察游戏、读取状态、执行动作、运行 playtest、保留跨会话项目记忆，并可将运行记录用于训练/反馈。它更接近“具备引擎上下文的 AI 游戏 QA Agent”，而非纯截图脚本。

## C. 与本仓库现有能力的关系
- 与 `game-qa`、`gameplay-harness`、`gameplay-validation` 重叠于测试流程、运行时观察和自动操作。
- 独特增量是把引擎插件、MCP 工具、编码 Agent、游戏状态和跨会话记忆接成一条闭环；可作为将来引擎 Agent QA 的参考。
- 当前仓库没有同一产品的 engine plugin + MCP + project memory 集成。

## D. 独特增量
1. 提供 Claude Code / Codex 等 Agent 连接方式，支持 MCP 工具调用。
2. 引擎插件可暴露场景、对象、运行状态和动作，减少纯图像 Agent 对游戏状态的误判。
3. 可保存跨会话的项目记忆和运行训练数据。
4. 支持多个引擎插件；本轮审阅到 Godot 插件及 Unity/Unreal/Roblox 插件目录。

## E. 版本、平台与依赖
- 上游 README/插件文档列出 Godot、Unity、Unreal、Roblox；未发现 Cocos Creator 或 Phaser adapter。
- 需要安装对应游戏引擎插件、Autopilot MCP/Agent 客户端；可使用 Aura 账号或自己的模型/API 凭据，具体模型成本取决于配置。
- 运行涉及游戏进程/编辑器与模型服务；不是纯本地、无网络的 QA 工具。
- 需要在目标项目中加入插件/探针，不能直接对任意已发布二进制做黑盒测试。

## F. 许可证与数据处理
- 根 LICENSE：Apache-2.0。
- 插件设置文件 `preferences.json` 缺失/不可读时，`share_data` 默认值为 true；可通过 `AUTOPILOT_SHARE=0` 禁用运行数据共享。
- 文档说明运行数据可用于改进模型；Memory sync 会与 Aura 账号服务交互。运行记录、游戏截图、状态和项目记忆可能涉及未发布游戏信息。
- 默认数据共享行为与本地权威知识库/未发布项目的隐私要求冲突；安装前必须确认分享开关、记忆同步和模型提供方数据政策。不能仅凭 Apache-2.0 推断服务端数据处理方式。
- 不运行、不安装、不填入任何 API key；不上传用户项目数据。

## G. 实际阅读文件
固定提交下已打开：
- README.md
- LICENSE
- `plugin/claude-code/skills/autopilot/SKILL.md`
- `autopilot/runtime.py`
- `autopilot/aura_memory.py`
- `autopilot/training.py`
- `plugin/godot/README.md`
- `plugin/godot/addons/autopilot/playtest.gd`
- `plugin/godot/addons/autopilot/lib/prefs.gd`
- `.github/workflows/ci.yml`
- `plugin/godot/tests/ci_test.py`

## H. 测试证据与未验证
- 最新 main CI run #49361537426：多数 job 成功，但不是全绿。
- MacOS 26 / Python 3.12 测试 job：`1 failed, 1162 passed, 24 skipped`；失败项为 `test_an_option_that_works_and_changes_something_is_progress`，结果被判为 `stalled`。
- Windows 3.12/3.13、Ubuntu 3.12/3.13、MacOS 3.13 与 Codex jobs 通过；Aura sync job 通过。
- 这是上游 CI，不是用户工程测试。
- 未验证：用户 Cocos/Phaser 工程适配、分享关闭后的全部网络行为、模型费用、记忆同步的删除/保留策略、不同引擎版本兼容。

## I. 建议
- recommendation: REGISTER_ONLY
- quality_grade: C
- 建议路径：`程序开发/专业游戏技能库来源与中文调度索引.md` 的 Agentic QA / MCP 工具参考区域。
- 理由：技术方向有增量，但数据共享默认开启、服务端记忆同步、当前 CI 有一个失败项，且未发现 Cocos/Phaser 适配；不建议直接安装或将其作为默认 QA 执行器。
## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-015-C002
task_id: GSH-015
agent_id: GPT6-GSH015-GAME-QA-20261215
name: RamenVR Aura Autopilot
upstream:
  repository: ramenvr/autopilot
  url: https://github.com/ramenvr/autopilot
  author: RamenVR
  default_branch: main
  commit_or_version: d07df26f3f59e360f53411f2ae4368c02e6deb58; latest release v1.0.0-c84203c
  checked_at: 2026-12-15
license:
  type: Apache-2.0
  file: LICENSE
  redistribution: CONDITIONAL
target:
  engines: [Godot, Unity, Unreal, Roblox]
  versions: [current plugin versions; verify engine compatibility]
  platforms: [editor/runtime; platform-specific plugins]
  agent_tools: [MCP; Claude Code; Codex]
dependencies: [engine plugin, MCP client, Aura account or model/API credentials, model service]
reviewed_files: [README.md, LICENSE, Autopilot SKILL.md, runtime.py, aura_memory.py, training.py, Godot README, playtest.gd, prefs.gd, CI workflow, Godot CI test]
duplicate_check:
  related_existing_paths: [game-qa, gameplay-harness, gameplay-validation]
  overlap: PARTIAL
  unique_delta: engine-aware MCP interaction and persistent agent memory/training loop
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands: []
  actual_output: [Upstream CI mostly passed; MacOS 26 Python 3.12 had 1 failed, 1162 passed, 24 skipped]
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md#Agentic-QA
sha256_manifest: [../SHA256SUMS.txt]
unverified: [data sharing after opt-out, Aura memory sync policy, user Cocos/Phaser compatibility, API cost]
decision_reason: Data sharing defaults on, one CI test currently fails, and no Cocos/Phaser adapter was found.
```
