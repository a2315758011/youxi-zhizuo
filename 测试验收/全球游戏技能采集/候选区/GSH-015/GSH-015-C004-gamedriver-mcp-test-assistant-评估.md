# GSH-015-C004｜GameDriver Test Assistant / MCP 评估

## A. 任务与候选
- candidate_id: GSH-015-C004
- task_id: GSH-015
- agent_id: GPT6-GSH015-GAME-QA-20261215
- 官方网站：https://gamedriver.io/
- 官方文档：https://docs.gamedriver.io/
- 版本线索：2026.08.2 文档/发布说明；本轮未取得可固定的公开源代码 commit。
- 核查日期：2026-12-15

## B. 解决的问题
GameDriver 是商业游戏自动化测试平台。Test Assistant 可记录/生成游戏交互测试并导出 NUnit 测试；MCP server 将运行时对象树、游戏 API、输入设备和测试能力暴露给 AI Agent。它与仅靠截图的黑盒自动化不同，依赖 GameDriver Agent 接入目标游戏并提供引擎级上下文。

## C. 与本仓库现有能力的关系
- 与 `game-qa`、`gameplay-harness`、`gamedev-game-testing` 有测试流程重叠。
- 独特增量：游戏运行时对象树和 API 可由 MCP Agent 检索/调用；可对 Unity/Unreal 构建生成 NUnit 自动化测试，并面向实际硬件设备运行。
- 不是通用的无 SDK 黑盒测试工具，目标游戏需要受支持的 GameDriver Agent/插件。

## D. 独特增量
1. MCP 工具让 AI Agent 查询场景层级、对象、属性和可调用 API。
2. Test Assistant 将录制的游戏交互整理为可执行 NUnit 测试。
3. 支持 Unity 和 Unreal 的具体版本矩阵及真实设备测试。
4. 可将运行时观察、自动化输入和 CI 测试串联。

## E. 版本、平台与依赖
- 官方可用性矩阵列出 Unity 2022.2 至 Unity 6.4、Unreal 5.1 至 5.8（具体以供应商当前矩阵为准）。
- Windows/macOS 主机；Test Assistant 需要 .NET 8 Runtime。
- 需要 GameDriver license / license file；目标游戏需要相应 Agent/插件；MCP 文档示例主要面向 Claude Desktop/Claude Code。
- 价格：本轮未找到公开固定价格，需向供应商询价。
- 本轮未下载、安装或运行。

## F. 许可证
- 无可审阅的公开开源仓库或开源 LICENSE。
- 商业授权产品；不得复制其程序、文档或二进制。
- 再分发：NOT_ALLOWED / 未获授权。

## G. 实际阅读页面
- 官方产品与文档入口：https://gamedriver.io/
- 官方文档：https://docs.gamedriver.io/
- Test Assistant 介绍、MCP server getting started、MCP tool list、2026.08 release notes、产品可用性矩阵、Unity/Unreal CI 文档。
- 只阅读公开官方页面；无源代码可读。

## H. 测试证据与未验证
- 证据来自供应商官方文档和版本矩阵；不是独立实测。
- 未验证：购买授权、不同 Unity/Unreal 版本、MCP 与非 Claude 客户端兼容、测试稳定性、CI 执行成本、真实硬件支持范围。

## I. 建议
- recommendation: REGISTER_ONLY
- quality_grade: C
- 建议路径：`程序开发/专业游戏技能库来源与中文调度索引.md` 的 Commercial Game QA / MCP 工具区域。
- 理由：MCP + 运行时对象树是独特增量，但需商业授权、依赖特定引擎 Agent，且没有公开源代码/许可可导入；用户当前项目兼容性未验证。
## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-015-C004
task_id: GSH-015
agent_id: GPT6-GSH015-GAME-QA-20261215
name: GameDriver Test Assistant / MCP
upstream:
  repository: null
  url: https://gamedriver.io/
  author: GameDriver
  default_branch: commercial product
  commit_or_version: 2026.08.2 documentation
  checked_at: 2026-12-15
license:
  type: proprietary commercial license
  file: not publicly available
  redistribution: NOT_ALLOWED
target:
  engines: [Unity 2022.2-6.4, Unreal 5.1-5.8]
  versions: [vendor availability matrix]
  platforms: [Windows, macOS]
  agent_tools: [MCP; official examples Claude Desktop/Claude Code]
dependencies: [.NET 8 Runtime, GameDriver Agent/plugin, license file]
reviewed_files: [Test Assistant docs, MCP server guide, MCP tools list, 2026.08 release notes, availability matrix, Unity/Unreal CI docs]
duplicate_check:
  related_existing_paths: [game-qa, gameplay-harness, gamedev-game-testing]
  overlap: PARTIAL
  unique_delta: engine object tree/API inspection and NUnit generation through MCP
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands: []
  actual_output: [Official documentation and version matrix reviewed; no source or runnable test]
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md#Commercial-Game-QA
sha256_manifest: [../SHA256SUMS.txt]
unverified: [license price, non-Claude MCP client compatibility, runtime reliability, hardware coverage]
decision_reason: Commercial, engine-agent dependent and no public source or redistributable skill.
```
