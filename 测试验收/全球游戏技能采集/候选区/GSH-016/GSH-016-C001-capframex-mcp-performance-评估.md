# GSH-016-C001｜CapFrameX / PresentMon MCP 性能采集评估

## A. 任务与候选
- candidate_id: GSH-016-C001
- task_id: GSH-016
- agent_id: GPT6-GSH016-GAME-PERF-RELEASE-20261215
- 上游仓库：https://github.com/CXWorld/CapFrameX
- 固定审阅提交：`acd26132be82a8d2f3011f0a189df1011154097a`（2026-11-11）
- 最近 Release：v1.9.2（2026-11-11）
- 最新 main CI：run #49374766963（2026-12-14，success）
- 应用目标框架：`.NET 10 / net10.0-windows`
- 核查日期：2026-12-15

## B. 解决的问题
CapFrameX 通过 Intel PresentMon/ETW 对 Windows 游戏进程采集逐帧呈现数据，生成可比较的 capture 记录，计算帧时间分布、低帧率、stutter/freeze 和 GPU/CPU/传感器指标。v1.9.2 增加 MCP server，可让 Agent 查询记录、统计、实时 capture、传感器和 OSD 配置，并执行部分配置写入。

## C. 与本仓库现有能力的关系
已复核：
- `performance-optimization` 已覆盖 Tracy、RenderDoc、PIX、Nsight 等工具及剖析方法。
- `performance-budget` 已覆盖帧时间预算、p95/p99、低帧和性能门槛。
- `unity-profile` 已覆盖 Unity Profiler、ProfilerRecorder、Frame Debugger 和 Memory Profiler。
- `unity-build-size`、`unity-build-pipeline`、`ship-checklist`、`itch-publish`、`steam-publish` 已覆盖部分构建/发行流程。
- 本候选的增量是 Windows 进程级 PresentMon 采集 + 可由 MCP Agent 查询/比较的本地 capture 数据，不需要在游戏里加入引擎 SDK。

## D. 独特增量
1. 对 Windows 进程级捕获帧呈现/帧时间数据，适合没有游戏内 Probe 的 build。
2. 保存多次 capture，可按相同场景和设备比较帧时间分布、stutter、freeze 和传感器指标。
3. MCP 暴露记录查询、capture lifecycle、metrics、comparison、sensor 和 OSD/config tools。
4. 适合将“固定场景跑分 → capture → 比较预算 → 生成发布证据”接入 Agent 工作流。
5. 其 bundled `CX-PresentMon 2.6.1` 基于 Intel PresentMon 2.6.0，并包含 CapFrameX 自己的修复；不能把它简单等同于原版 Intel 二进制。

## E. 版本、平台与依赖
- Windows 10/11 x64；应用目标框架 .NET 10。
- 依赖 PresentMon ETW、Windows graphics stack；部分硬件传感器/OSD 功能依赖驱动、RTSS 或额外组件。
- MCP endpoint：HTTP JSON-RPC，`POST /mcp`，协议常量 2024-11-05；默认 webservice port 1337。
- `McpEnabled` 在配置类中的缺省值为 false；README 说明文字却称默认 true，存在文档/代码不一致。
- MCP 工具包含读取记录、开始/停止 capture、配置写入、OSD profile 等，不是只读工具。

## F. 许可证、供应链与安全
- CapFrameX 根 LICENSE：MIT。
- 根 LICENSE 还列出 Open Hardware Monitor MPL-2.0、WinRing0 等第三方许可；不能把整个安装包当成单一 MIT 许可。
- bundled PresentMon 另有 MIT LICENSE。CapFrameX 的说明称 CX-PresentMon 2.6.1 基于 Intel 2.6.0 加自有修复；其 build tree revision 在 README 中仍标注未完整记录。说明页记录了 unsigned build 曾被 Defender 机器学习检测隔离，signed build 未触发；这是上游自述，不是独立恶意软件分析。安装前必须核对签名和 SHA-256。
- BENCHLAB service 有单独 GPL-3.0 LICENSE；不可随意将该组件与 MIT app 合并再分发。
- **安全阻塞**：`App.xaml.cs` 以 `http://*` 启动 web server；`WebserverFactory` 启用 CORS；MCP module 没有认证/令牌校验。MCP 开启后 endpoint 会随同一个 wildcard-bound server 暴露到所有网络接口。README 描述 localhost，但代码使用 `http://*`，存在文档/代码不一致。REST/WebSocket 也共享该 server。
- 因此，不得在未确认 loopback bind / Windows Firewall / authentication 之前启用 MCP；不要把 1337 端口暴露到 LAN/公网。

## G. 实际阅读文件
固定提交下已打开：
- README.md、LICENSE
- `source/CapFrameX/CapFrameX.csproj`
- `source/CapFrameX/App.xaml.cs`
- `source/CapFrameX.Configuration/CapFrameXConfiguration.cs`
- `source/CapFrameX.Contracts/Configuration/IAppConfiguration.cs`
- `source/CapFrameX.ApiInterface/WebserverFactory.cs`
- `source/CapFrameX.Mcp/McpModule.cs`
- `source/CapFrameX.Mcp/Protocol/McpProtocol.cs`
- `source/CapFrameX.Mcp/Tools/McpToolRegistry.cs`
- `source/CapFrameX.Mcp/Tools/CaptureLifecycleTools.cs`
- `source/CapFrameX.Mcp/Tools/FrametimeTools.cs`
- `source/CapFrameX.Mcp/Tools/ComparisonTools.cs`
- `source/CapFrameX.Test/Mcp/OsdOptionsToolsTest.cs`
- `source/CapFrameX.Test/Mcp/RecordCommentToolTest.cs`
- `source/CapFrameX.Test/Mcp/RecordToolsDirectoryTest.cs`
- `source/CapFrameX.Test/Mcp/TileProfileMcpEndpointTest.cs`
- `source/CapFrameX.Test/Mcp/TileProfileToolsTest.cs`
- `source/CapFrameX.PresentMonInterface/PresentMon/README.md`、`license.txt`
- `benchlab-service/LICENSE-BENCHLAB-Service.txt`
- MCP integration development plan、CI workflow

## H. 测试证据与未验证
- Latest main CI run #49374766963：`completed / success`。
- 上游 PresentMon 说明记录：.NET 10 上 72 项 capture/config/manager/filter/diagnostic/record tests 通过；25 项 PresentMon tests 通过；303 项 PresentMonUnitTests 通过；6 份 ETL gold fixtures 比较。
- 这些是上游测试和作者记录的实验结果，不是本仓库或用户游戏工程实测。
- 未验证：本机安装、管理员/驱动行为、不同 GPU/帧生成路径、Vulkan/DirectX compatibility、MCP 客户端兼容、网络暴露边界、用户项目帧时间预算。

## I. 建议
- recommendation: REGISTER_ONLY
- quality_grade: C
- 建议路径：`程序开发/专业游戏技能库来源与中文调度索引.md#Windows-Performance-Capture`
- 理由：工具和 MCP 性能指标有明显增量，但 HTTP server wildcard bind、无认证、CORS、默认配置文档不一致和 PresentMon 构建来源未完全固定，当前不适合直接接入本地 MCP 主链。等待维护者澄清并修复网络边界后再评估。

## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-016-C001
task_id: GSH-016
agent_id: GPT6-GSH016-GAME-PERF-RELEASE-20261215
name: CapFrameX / CX-PresentMon MCP
upstream:
  repository: CXWorld/CapFrameX
  url: https://github.com/CXWorld/CapFrameX
  author: DevTechProfile
  default_branch: master
  commit_or_version: acd26132be82a8d2f3011f0a189df1011154097a; release v1.9.2
  checked_at: 2026-12-15
license:
  type: MIT application with mixed third-party licenses; Benchlab service GPL-3.0
  file: LICENSE; PresentMon/license.txt; benchlab-service/LICENSE-BENCHLAB-Service.txt
  redistribution: CONDITIONAL
target:
  engines: [engine-neutral process-level capture]
  versions: [Windows x64; .NET 10; CX-PresentMon 2.6.1]
  platforms: [Windows 10/11]
  agent_tools: [local HTTP MCP JSON-RPC endpoint]
dependencies: [ETW/PresentMon, .NET 10, optional hardware sensor/OSD drivers]
reviewed_files: [README, LICENSE, App.xaml.cs, configuration, WebserverFactory, McpModule, McpProtocol, MCP tools, MCP tests, PresentMon README/license, Benchlab license, CI]
duplicate_check:
  related_existing_paths: [performance-optimization, performance-budget, unity-profile, unity-build-size, ship-checklist]
  overlap: PARTIAL
  unique_delta: process-level PresentMon captures and MCP query/control of frame metrics
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands: []
  actual_output: [Latest upstream CI success; upstream test counts and ETL comparisons reviewed]
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md#Windows-Performance-Capture
sha256_manifest: [../SHA256SUMS.txt]
unverified: [loopback binding, authentication, config default mismatch, PresentMon source provenance, user GPU/driver compatibility]
decision_reason: No-auth wildcard HTTP server and docs/source defaults mismatch block safe local MCP adoption.
```

## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-016-C001
task_id: GSH-016
agent_id: GPT6-GSH016-GAME-PERF-RELEASE-20261215
name: CapFrameX / CX-PresentMon MCP
upstream:
  repository: CXWorld/CapFrameX
  url: https://github.com/CXWorld/CapFrameX
  author: CapFrameX maintainers
  default_branch: master
  commit_or_version: acd26132be82a8d2f3011f0a189df1011154097a; release v1.9.2
  checked_at: 2026-12-15
license:
  type: MIT application with mixed third-party licenses; Benchlab service GPL-3.0
  file: LICENSE; PresentMon/license.txt; benchlab-service/LICENSE-BENCHLAB-Service.txt
  redistribution: CONDITIONAL
target:
  engines: [engine-neutral process-level capture]
  versions: [Windows x64; .NET 10; CX-PresentMon 2.6.1]
  platforms: [Windows 10/11]
  agent_tools: [local HTTP MCP JSON-RPC endpoint]
dependencies: [ETW/PresentMon, .NET 10, optional hardware sensor/OSD drivers]
reviewed_files: [README, LICENSE, App.xaml.cs, configuration, WebserverFactory, McpModule, McpProtocol, MCP tools, MCP tests, PresentMon README/license, Benchlab license, CI]
duplicate_check:
  related_existing_paths: [performance-optimization, performance-budget, unity-profile, unity-build-size, ship-checklist]
  overlap: PARTIAL
  unique_delta: process-level PresentMon captures and MCP query/control of frame metrics
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands: []
  actual_output: [Latest upstream CI success; upstream test counts and ETL comparisons reviewed]
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md#Windows-Performance-Capture
sha256_manifest: [../SHA256SUMS.txt]
unverified: [loopback binding, authentication, config default mismatch, PresentMon source provenance, user GPU/driver compatibility]
decision_reason: No-auth wildcard HTTP server and docs/source defaults mismatch block safe local MCP adoption.
```
