# GSH-015-C005｜Obvra Visual AI QA 评估

## A. 任务与候选
- candidate_id: GSH-015-C005
- task_id: GSH-015
- agent_id: GPT6-GSH015-GAME-QA-20261215
- 官方入口：https://obvra.com/
- 官方定价：https://obvra.com/pricing
- 核查日期：2026-12-15；页面未列出可审阅的源代码 commit 或开源版本。

## B. 解决的问题
Obvra 提供视觉驱动的游戏 QA Agent：通过录制真实试玩、视觉识别游戏状态、让 AI 解释目标和执行操作、保存可重复测试，并做视觉状态/回归检查。供应商声称可用于 Unity、Unreal、Godot、Roblox、HTML5 和自定义引擎，不需要在游戏里加入专用 SDK；具体项目兼容性仍需试用确认。

## C. 与本仓库现有能力的关系
- 与 `gameplay-harness`、`gameplay-validation` 和 `gamedev-game-testing` 的自动化测试、回放和视觉回归有重叠。
- 独特增量：纯视觉/黑盒方式，无需引擎对象树或游戏内 Probe；通过录制示例建立可重复的 AI 测试。
- 与 Playtester 的差别：Playtester 偏多 Agent 并行 headless + 可选 Probe；Obvra 偏视觉 AI 自主操作与视觉回归产品化。

## D. 独特增量
1. 视觉状态识别与自然语言目标驱动的 AI 操作。
2. 录制试玩后生成可复用测试，并验证视觉结果。
3. 多实例并行与测试结果管理。
4. 对没有源码/不方便加 Probe 的游戏，提供潜在黑盒回归入口。

## E. 版本、平台与依赖
- 供应商提供 Capture、Desktop 和 Cloud 产品层级。
- 免费 Capture：可录制/分析游戏过程，但录制文件会进入 Web Workspace；不是完整自动化回放方案。
- Desktop Starter 页面列价约 USD 44/月，包含每月 AI credits 和本地执行；Cloud 层级价格更高（页面列价约 USD 349/月）。
- 需要供应商账号与 AI credits；无开源代码/CLI 可审阅。
- Desktop 产品声称游戏构建可留在本地，但 AI 视觉分析/服务端处理的数据边界需要以正式协议确认。

## F. 许可证与数据处理
- 未发现开源许可证或可再分发代码。
- 商业专有服务；不得复制程序、素材或供应商文档。
- 免费 Capture 会将录制内容保存到 Web Workspace；未发布游戏画面不应直接上传，除非项目负责人明确批准。
- 本轮没有创建账号、上传视频或运行服务。

## G. 实际阅读页面
- 官方主页：https://obvra.com/
- 官方定价：https://obvra.com/pricing
- Record Playtests、AI Interpretation、Test Builder、Visual Targets、Automated Test Runs、Visual Validation、Regression Testing 产品文档/页面。
- 只阅读供应商页面，无源代码可读。

## H. 测试证据与未验证
- 证据仅为供应商功能说明和公开定价；没有第三方独立测试。
- 未验证：自定义引擎支持、Cocos/Phaser、视觉识别稳定性、离线/本地模式的数据边界、AI credits 实际消耗、跨版本回归准确率。

## I. 建议
- recommendation: REGISTER_ONLY
- quality_grade: C
- 建议路径：`程序开发/专业游戏技能库来源与中文调度索引.md` 的 Visual AI QA / Commercial tools 区域。
- 理由：黑盒视觉 Agent 对没有 Probe 的游戏有价值，但自动化能力需要付费，免费层会上传录制内容，且没有可审阅代码或独立测试；不适合直接引入默认工作流。
## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-015-C005
task_id: GSH-015
agent_id: GPT6-GSH015-GAME-QA-20261215
name: Obvra Visual AI QA
upstream:
  repository: null
  url: https://obvra.com/
  author: Obvra
  default_branch: commercial product
  commit_or_version: current product pages checked 2026-12-15
  checked_at: 2026-12-15
license:
  type: proprietary commercial service
  file: no public source license
  redistribution: NOT_ALLOWED
target:
  engines: [vendor claims Unity, Unreal, Godot, Roblox, HTML5 and custom engines]
  versions: [not specified on reviewed pages]
  platforms: [desktop/browser/cloud]
  agent_tools: [Obvra visual AI QA service]
dependencies: [account, AI credits; paid automation plan]
reviewed_files: [official home, pricing, record playtests, AI interpretation, test builder, visual targets, automated test runs, visual validation, regression pages]
duplicate_check:
  related_existing_paths: [gameplay-harness, gameplay-validation, gamedev-game-testing]
  overlap: PARTIAL
  unique_delta: visual-only black-box AI playtesting and visual regression without game SDK
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands: []
  actual_output: [Vendor pages and public pricing reviewed; no source or independent CI]
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md#Visual-AI-QA
sha256_manifest: [../SHA256SUMS.txt]
unverified: [Cocos/Phaser support, local data boundaries, AI credits consumption, visual regression accuracy]
decision_reason: Paid proprietary tool; free Capture uploads recordings to a web workspace; no user build or source validation.
```
