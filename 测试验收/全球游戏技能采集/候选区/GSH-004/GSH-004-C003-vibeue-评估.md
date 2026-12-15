# C003 — VibeUE (5.8 branch and 5.9 preview)

- **结论：REGISTER_ONLY**
- **质量等级：B**
- **来源：** https://github.com/kevinpbuckley/VibeUE
- **评估版本：** `5-8` branch commit `c5d65764205f36f5b1acc5ed3b43bcb635a5cdda`（2026-12-07）；plugin version 5.0 / EngineVersion 5.8.0。另核对 master commit `e198e0ed1675b1b75a3ec4be76b8ff775de3e3f3`，面向 UE 5.9 Preview。
- **许可证：** MIT。
- **候选包：** 未复制；只登记来源和精确 Skill 名称。

## 1. 解决的真实问题

提供 Unreal Editor MCP toolsets 和大量 Agent Skills，覆盖 PIE 测试、UMG Widgets、StateTree、资产管理、地形、动画、性能等编辑器工作流。5.8 分支 tree 中有 39 份 SKILL.md；README 声明 31 toolsets、554 tools。5.9 master 分支有 34 份 SKILL.md，目标为 5.9 Preview。

## 2. 与现有能力的最近邻

本库已有六项 UE 5.8 技能，尤其 Behavior Trees 与 Blueprints；但没有完整 PIE 自动测试证据循环、UMG Widget 创建/层级/绑定/回读工作流。StateTree 与 Behavior Tree 有部分重叠，不能直接整份重复导入。

## 3. 独特增量

实际阅读的重点 Skill：
- `pie-testing`：测试新鲜度、依赖哈希、断言数量、失败分类、截图/性能证据、PIE 生命周期和清理。
- `umg-widgets`：Widget Tree、属性、事件绑定、MVVM、动画与运行时/编辑器回读。
- `state-trees`：StateTree 结构、Evaluator/Task/Condition、编译和状态验证。
- 另读 `asset-management`，未选入本轮。

这些 Skill 的工具调用建立在 VibeUE 服务和 Epic native MCP toolsets 上；不是独立通用教程。

## 4. 引擎、平台与 Agent 工具

- `5-8` 分支：UE 5.8.0；`master`：UE 5.9 Preview。
- Win64/Linux/Mac；依赖 VibeUE Editor plugin、Epic native MCP、ToolsetRegistry/AgentSkillToolset 及对应引擎插件。
- 使用 MCP 客户端；CodeBuddy CN 未在官方配置生成器支持列表中验证。

## 5. 依赖、权限、网络与费用

- 需要构建/安装 VibeUE Editor plugin，启用 PythonScriptPlugin、EditorScriptingUtilities、StateTree、ModelContextProtocol 等相应模块。
- 本地 Editor MCP。部分 terrain/deep-research Skill 使用外部 API key/付费服务；本轮选读的 PIE/UMG/StateTree 工作流不需要这些服务。
- 编辑器自动化可修改项目资产，必须在 disposable project 先验证。

## 6. 许可证与再分发

MIT，允许再分发。没有复制源文件，因为所选 Skill frontmatter 含 `vibeue_classes`、`unreal_classes`、`engine_toolsets` 等自定义字段，且大量步骤依赖 VibeUE 服务；直接导入会产生不兼容/不可执行风险。

## 7. 实际阅读文件与引用完整性

已读：README、LICENSE、`VibeUE.uplugin`、5.8 分支的 `pie-testing`、`umg-widgets`、`state-trees`、`asset-management` Skill 正文及所选 references/scripts。PIE 测试循环脚本和 UMG/StateTree references 在源 tree 中存在。没有对 39 个 Skill 全量逐个阅读。

## 8. 示例、测试与证据

仓库包含 scripts/tests 回归脚本；本轮未执行。未发现 GitHub Actions 对应的成功 CI run；没有在本机 UE 5.8 Editor 或用户工程运行。故不评 A。

## 9. 建议与正式路径

**只登记，不直接导入**。后续若部署 VibeUE，再单独从 `5-8` branch 选 PIE/UMG/StateTree 技能，规范化 frontmatter、保留原始字段映射，并在隔离工程运行。不要误把 master 的 5.9 Preview Skill 与 5.8 稳定工程混用。
