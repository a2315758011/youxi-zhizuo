---
name: game-release-performance-crash-evidence
description: >
  Prepare reproducible performance captures and symbolicated crash evidence
  for game release candidates. Connect build identity, frame-time budgets,
  debug symbols/source maps, crash reports, privacy review, and release gates.
  Use alongside existing performance-budget, game-qa, gameplay-validation,
  and ship-checklist skills; do not replace them.
---

# Game Release Performance & Crash Evidence — 候选技能草案

> 状态：候选草案；未正式导入、未在用户游戏工程运行。
> 本文为原创流程，不复制 CapFrameX、Sentry 或其他上游技能/源码。

## 1. 边界与职责

- `performance-optimization`：负责定位、解释和优化性能问题。
- `performance-budget`：负责帧时间/内存/CPU/GPU 预算和阈值。
- `game-qa` / `gameplay-validation`：负责测试策略、真实运行、问题分类和验收。
- `ship-checklist`：负责发行前的整体交付检查。

本技能只负责把性能 capture、崩溃符号、release identity 和数据隐私连成可审计的发布证据链。

## 2. 固定构建身份

每次候选构建必须记录：
- Git commit、branch、build ID、semantic version、release channel。
- 引擎版本、构建配置、目标平台、架构、资产 manifest/hash。
- OS build、CPU/GPU、驱动、内存、分辨率、刷新率、图形 API。
- 性能工具版本、驱动/overlay 版本、采集配置和场景/关卡/种子。
- Debug symbols/source maps 的 artifact ID 和存放位置。

性能比较只能在相同设备、驱动、画质、分辨率、场景、种子和测试脚本条件下进行；条件不一致时必须标记为不可直接比较。

## 3. 性能采集流程

1. 使用固定 build 和固定场景；记录冷启动、预热和正式测量阶段。
2. 先跑单次 smoke，确认采集工具只观察目标游戏，不向错误窗口注入输入。
3. 采集至少多次独立运行；记录 p50/p95/p99 frame time、1% low、stutter/freeze、CPU/GPU active time、内存和温度/功耗（设备支持时）。
4. 保存原始 capture 文件和工具配置，不只保留截图或平均 FPS。
5. 与同设备的已知基线比较；把差异映射到现有 performance-budget 阈值。
6. 如果出现异常，使用引擎 profiler、Tracy、RenderDoc、PIX 等既有工具继续定位，不在本技能里重写 profiling 方法。

### Windows 进程级工具参考

CapFrameX/PresentMon 可对 Windows 游戏进程做进程级帧呈现捕获，无需游戏内 Probe；但其 MCP server 存在安全前置条件：
- 默认 MCP 开关和 README 说明存在不一致，必须以实际安装版本和配置文件复核。
- 源码中的 HTTP server 使用 wildcard host，启用 MCP 后没有认证，且 CORS 开启；不要把服务暴露到 LAN/公网。
- 只有维护者修复/确认 loopback bind，或防火墙严格限制入站后，才允许接入本机 MCP Gateway。
- MCP 工具可启动/停止 capture、读取本地记录、修改 OSD/config；写操作需显式审批。
- 核对签名、版本和 PresentMon 二进制 SHA-256；不要执行未审阅的安装脚本。

## 4. 崩溃符号化准备

### Native builds
- 为每个 release 保留 PDB、ELF/DWARF、dSYM 和 build manifest。
- Debug symbols 必须与发布二进制一一对应；不能用“同版本号”替代 build ID/UUID 校验。
- 如果使用 Crashpad/native handler，确认 handler 与游戏二进制版本一致，并纳入包体/安装测试。
- 上传符号到受控符号服务器或经批准的 crash 服务；符号文件不能随客户端公开分发。

### JavaScript / HTML5 builds
- 构建时生成 source maps，记录 release/dist 与 commit。
- 通过 Vite/webpack/Rollup 插件或受控 CLI 上传 source maps。
- 生产 CDN 不应公开暴露 source map，除非明确批准。
- 确认压缩产物的 Debug ID/release 能对应到正确 source map。

## 5. Crash event 与数据过滤

- 设置 release、environment、platform、device、build hash。
- 添加最少必要的 breadcrumbs 和诊断上下文。
- 默认不上传玩家存档、聊天内容、账号标识、完整录屏、访问令牌或本地绝对路径。
- 对用户名、设备标识、文件路径和用户输入做 scrub；审查附件大小和保留期限。
- 任何云端 DSN、SaaS、符号上传或 session replay 必须经过项目数据政策批准。
- 若必须离线，使用本地 minidump/日志与离线 symbolication；不要把 SDK MIT 误解为云服务免费或可自托管。

## 6. Synthetic crash 验证

在 staging/test build 中制造一个受控 crash：
1. 记录 build ID、release 和 debug artifact。
2. 确认 crash event 到达受控接收端。
3. 确认栈帧能解析到正确模块、函数和源码行。
4. 确认事件版本、平台、设备和 commit 标签正确。
5. 确认 PII scrub 生效、附件无敏感数据。
6. 删除测试事件/测试项目数据按服务条款执行；保留验证报告。

没有完成这条链，不得宣称 crash symbolication 已接通。

## 7. 发布门禁

- 性能：与项目预算比较，记录任何超标项和复测证据。
- 稳定性：无未处理 Blocker/Major crash；已知 crash 有 owner、复现步骤和修复版本。
- 符号：每个 release artifact 都有匹配的 PDB/dSYM/ELF/source map。
- 隐私：符号和 crash 数据的上传范围、权限、保留和删除策略已审查。
- 产物：build hash、安装包 hash、符号 artifact ID 和 release notes 对齐。
- 发布动作仍由项目负责人批准；本技能不得自动推送商店、上传公开渠道或替换生产版本。

## 8. 证据包

提交：
- build manifest、环境/设备清单、场景/种子和测试步骤。
- 原始 performance capture、工具配置、基线比较和预算结论。
- crash event ID、symbolicated stack、debug artifact ID/source map ID。
- PII scrub 检查结果、服务端数据保留策略引用。
- 未验证项、复测要求和发布阻塞。

## 9. 未验证事项

- 未在用户 Cocos/Phaser 项目中集成 CapFrameX 或 Sentry。
- 未建立 PDB/source map/debug ID 的真实发布流水线。
- 未执行 synthetic crash 或上传任何符号文件。
- 未确认 CapFrameX MCP 网络绑定问题是否已由维护者修复。
