# C004 — db-lyon/ue-mcp

- **结论：REGISTER_ONLY**
- **质量等级：B**
- **来源：** https://github.com/db-lyon/ue-mcp
- **固定版本：** 1.4.16；commit `68470fbb87043cceca1dd02434b21b414e356000`（2026-12-14）
- **许可证：** MIT。
- **候选包：** 未复制；仓库约 2,212 文件 / 52MB，不复制大型插件仓库。

## 1. 解决的真实问题

提供跨版本 Unreal MCP 控制层：32 个 MCP 工具、4,337+ actions（README/包描述），将 Epic native tools 与自定义 action/flow 合并，支持多 Editor、任务流程、资产/Blueprint/动画/关卡操作。

## 2. 与现有能力的最近邻

与 Epic 官方 Unreal MCP、UEAgent、EngineWire 属同一层的 Editor 工具平台；不是单独的游戏开发 Skill。它的增量主要是工具覆盖、任务编排、检查点与回滚，而不是新增一种游戏设计能力。

## 3. 独特增量

- 本地任务/Flow 编排、session checkpoints、rollback/undo。
- 路径保护、session token、操作 guard/consent、multi-editor 路由。
- 约 2,705 个 Epic native tool actions 加约 1,632 个自定义 actions（按上游 README 描述）。
- Skills 目录中有工具路由/工作流 Skill，但与官方 Epic MCP/UEAgent 工具绑定。

## 4. 引擎、平台与 Agent 工具

- README 描述支持 UE 5.4–5.9；Node.js >=20。
- Windows/macOS/Linux 的 MCP host；Studio 能力标注为 Windows，UE 5.7–5.9。
- MCP client 通过本地 bridge/HTTP 或配置入口连接；CodeBuddy CN 未列入已验证客户端。

## 5. 依赖、权限、网络与费用

- Node.js >=20；需要安装 UE Editor plugin，可能使用预构建 binaries 或本机 C++ 编译环境。
- 本地 Editor 端点；操作会修改 Editor/项目资产。具备路径 guard、checkpoint/rollback 和 consent 能降低风险，但不能代替隔离工程测试。
- 核心仓库 MIT；README 描述主工具免费，Studio/外部模型或服务依配置而异。

## 6. 许可证与再分发

MIT。允许再分发，但本轮不复制约 52MB / 2,212 文件的完整仓库，避免超出任务边界和引入不必要的二进制/依赖。

## 7. 实际阅读文件与引用完整性

已读：README、LICENSE、package.json、SECURITY.md、`skills/` 中工作流/路由核心 Skill、bridge、checkpoint service、path guard，以及 Blueprint/Asset 删除测试源码。未发现已读 references 断链。

## 8. 示例、测试与证据

package scripts 声明 unit、multi-editor、integration、live test 和多项 audit。最新可见 CI Run `49322569764` 的 publish job 成功，但 unit/integration/build jobs 在该 run 中被 skipped；不能将 README 的测试数量当成本轮已运行证据。没有本地 Editor 实测。

## 9. 建议与正式路径

**只登记来源**，建议正式索引中作为“UE 5.4–5.9 大型 MCP 平台/事务与回滚方案”备选。若未来需要统一 MCP Gateway，可在 disposable project 对比 UEAgent、Epic native MCP 和 EngineWire 后再选；不要直接复制整个仓库或默认安装。
