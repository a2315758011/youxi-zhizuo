# GSH-015-C003｜Qaping 人类试玩服务与本地 Replay Rig 评估

## A. 任务与候选
- candidate_id: GSH-015-C003
- task_id: GSH-015
- agent_id: GPT6-GSH015-GAME-QA-20261215
- 上游仓库：https://github.com/alex-durango/qaping
- 固定审阅提交：`d7cfdc82c3a456ac7c3a03ecbceed90f831ebe3e`
- 本地 Replay package：`@qaping/rig@0.2.4`
- Node 要求：>=20
- 根目录和 replay 子目录许可证：MIT
- 核查日期：2026-12-15

## B. 解决的问题
Qaping 的服务端产品把游戏团队的测试目标交给真实玩家试玩，并返回玩家反馈、问题与任务问卷；官方文档描述 MCP/Agent 工作流，支持 Claude Code、Codex、Cursor 等工具。其文档列出 11 个问题的试玩问卷、最长约 72 小时的回传目标、按分钟/测试者计费（页面列出 2 credits/minute）；具体每个 credit 的美元价格未在本轮资料中核实。

仓库同时包含独立的 Windows 本地 Replay Rig：录制实体手柄或键鼠输入，再对同一 Windows 游戏窗口回放；可采集视频、帧时间和 crash dump，生成带 build/session/输入摘要的 run receipt。

## C. 与本仓库现有能力的关系
- `gameplay-harness` 已覆盖语义输入、确定性时钟和内部状态回放；Qaping Rig 的增量是对黑盒 Windows 游戏录制物理键鼠/手柄输入，适合没有源码探针的 build。
- `game-qa` 与 `gamedev-game-testing` 已覆盖测试计划、严重度和回归；Qaping 服务的独特增量是外部真实玩家和统一问卷反馈。
- 本候选不是新通用 Skill；本地 Rig 与已有回放体系有部分功能重叠。

## D. 独特增量
1. 外部真人玩家在真实设备/真实游戏环境中的试玩反馈，可补足 AI Agent 对“有趣/易懂/愿意继续玩”的判断局限。
2. 真实输入录制可跨构建版本回放；receipt 记录 build/session/输入/视频/性能证据。
3. 本地 Rig 使用 Node CLI，包含键鼠、XInput/虚拟手柄、视频捕获、PresentMon 帧时间和截图。
4. 本地回放测试有明确的起始状态、目标进程和窗口焦点检查，避免在错误游戏窗口注入输入。

## E. 版本、平台与依赖
- Qaping 真人测试服务：远程服务，需要账号/credits；服务器端服务不在当前 GitHub 仓库中。
- 本地 Rig：Windows 10/11 x64；Node >=20；Python 3.12 用于 vgamepad；FFmpeg；PresentMon 2.3.0；ViGEmBus 虚拟手柄驱动（可选/手柄路径）。
- `replay/scripts/provision.ps1` 明确要求以管理员身份运行；会安装 Python/vgamepad（可能安装 ViGEmBus 内核驱动）、FFmpeg、PresentMon，并修改 Windows Error Reporting LocalDumps 注册表项。
- 下载工具使用 trust-on-first-use 哈希 pin；首次运行需 `-Trust` 记录本地哈希。
- 该脚本还要求禁用屏幕锁、切换高性能电源计划、使用交互桌面；RDP 会破坏 DXGI capture。
- 不执行该 provisioning 脚本；本轮只审阅源码。

## F. 许可证与再分发
- 根 LICENSE：MIT；`replay/LICENSE`：MIT；`replay/package.json` 也标注 MIT。
- 允许再分发源码，需保留许可证；Qaping 服务端和真人测试网络不包含在该仓库的可再分发范围内。
- 本轮未复制代码或下载包。

## G. 实际阅读文件
- 根 README.md、LICENSE
- `docs7/skill.mdx`、`docs7/replay.mdx`、`docs7/replay-controller.mdx`、`docs7/replay-keyboard-mouse.mdx`
- `replay/README.md`、`replay/LICENSE`、`replay/package.json`
- `replay/lib/kbmscript.js`、`replay/lib/scheduler.js`、`replay/lib/keyboard-mouse.js`、`replay/lib/pad.js`、`replay/lib/capture.js`、`replay/lib/build-fetch.js`、`replay/lib/receipt.js`
- `replay/scripts/provision.ps1`
- `replay/test/rig.test.js`
- `replay/.github/workflows/replay.yml`

## H. 测试证据与未验证
- GitHub Actions run #48721545297：`completed / success`。
- Ubuntu 和 Windows jobs 均执行 `npm test`、`npm pack --dry-run`、`node bin/rig.js version` 并通过。
- 这是上游 portable tests，不是用户 Windows 工作站实机测试。
- 未验证：本机 Windows 管理员安装、ViGEmBus 驱动兼容、不同游戏窗口焦点、HDR/多显示器、帧时间采集准确性、真人玩家服务质量。
- 远程服务的每 credit 美元价格、买方服务条款和玩家数据保留政策未完整核验。

## I. 建议
- recommendation: REGISTER_ONLY
- quality_grade: B
- 建议路径：`程序开发/专业游戏技能库来源与中文调度索引.md` 的 Human Playtest / Windows Replay 工具参考区域。
- 理由：真人试玩是当前技能库的重要外部增量；本地 Rig 也有完整 MIT 源码和跨平台 CI。但其 provisioning 会安装驱动并修改注册表，需要管理员权限；对用户工作站不可直接自动安装。优先登记远程真人测试方法，Rig 仅在独立测试机评估。
## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-015-C003
task_id: GSH-015
agent_id: GPT6-GSH015-GAME-QA-20261215
name: Qaping Human Playtest + Replay Rig
upstream:
  repository: alex-durango/qaping
  url: https://github.com/alex-durango/qaping
  author: Alex Durango
  default_branch: main
  commit_or_version: d7cfdc82c3a456ac7c3a03ecbceed90f831ebe3e; @qaping/rig 0.2.4
  checked_at: 2026-12-15
license:
  type: MIT (repository and replay package)
  file: LICENSE; replay/LICENSE
  redistribution: ALLOWED for code in repository; remote service separate
target:
  engines: [engine-neutral Windows game process]
  versions: [Node >=20; Python 3.12 for virtual pad]
  platforms: [Windows 10/11 x64]
  agent_tools: [Qaping MCP/service; local qaping-rig CLI]
dependencies: [FFmpeg, PresentMon, optional vgamepad/ViGEmBus; elevated PowerShell provisioning]
reviewed_files: [README.md, LICENSE, docs7 skill/replay/controller pages, replay README/LICENSE/package, input/scheduler/pad/capture/receipt modules, provision.ps1, rig tests, replay workflow]
duplicate_check:
  related_existing_paths: [gameplay-harness, gameplay-validation, game-qa]
  overlap: PARTIAL
  unique_delta: external human testers and physical-input black-box replay with build receipt
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands: []
  actual_output: [Upstream Ubuntu and Windows CI passed npm test, npm pack --dry-run and version command]
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md#Human-Playtest-Replay
sha256_manifest: [../SHA256SUMS.txt]
unverified: [credit USD cost, service data retention, Windows driver install, WER registry behavior on user workstation]
decision_reason: Human playtest service is unique; local rig provisioning is privileged and must not be installed by default.
```
