# GSH-004-C001：quodsoler/unreal-engine-skills 评估

- 候选 ID：GSH-004-C001
- 上游：https://github.com/quodsoler/unreal-engine-skills
- 作者：quodsoler；main；固定 commit：f3742d7b688690810df369802b90430324e380b9
- 版本：所选 Skill metadata 2.0.0；目标 Unreal Engine 5.8
- 核查日期：2026-12-15
- 许可证：MIT；原始 LICENSE 已随候选包保存，允许复制、修改和再分发，须保留声明。
- 建议：PARTIAL_ADAPT；等级：B（正文/许可/版本已审阅，未在用户工程实测）。

## 解决的问题与独特增量

本次只精选 8 项，避免整库重复搬运：

| Skill | 主要增量 | 与现有库关系 |
|---|---|---|
| ue-editor-tools | Editor 模块、Detail Customization、Editor Utility Widget、ToolMenus、Asset Definition、Data Validation | 新能力 |
| ue-testing-debugging | Automation Framework、CQTest、Functional Test、Profiling、日志与断言 | 与通用 QA 概念重叠，但 UE API/执行路径独特 |
| ue-gameplay-abilities | GAS、ASC、Ability/Effect/Attribute/Task/Cue、复制与预测 | 现有 C++ 入门不覆盖深度 GAS |
| ue-state-trees | StateTree Task/Condition/Evaluator/Transition、Context、Scheduled Tick | 与 Behavior Tree 不同，不重复替代 |
| ue-mass-entity | Mass ECS、Processors、Fragments、Observers、Archetypes、LOD/Crowd | 新能力 |
| ue-networking-replication | RPC、Dormancy、Fast Array、Push Model、Iris、Replication Graph | 现有 C++ 技能只有基础复制提示 |
| ue-serialization-savegames | USaveGame、FArchive、异步存档、版本迁移、平台存储 | 与通用 save-systems 部分重叠，UE API 深度不同 |
| ue-project-context | 从 .uproject、Build.cs、Target.cs、Plugins 和 Config 生成工程事实基线 | 新增工程上下文工作流 |

没有重复复制现有的 unreal-behavior-trees、unreal-blueprints、unreal-cpp-gameplay、unreal-enhanced-input、unreal-niagara、unreal-packaging。

## 目标环境、依赖与版本

- 引擎：Unreal Engine 5.8；README 声称支持 Claude Code、Cursor、Windsurf 和兼容 Agent Skills 规范的工具。
- 平台：未限制到单一桌面平台；未独立验证平台差异。
- 依赖：UE 5.8 Editor/headers/source、C++ 编译工具链；按任务启用 GameplayAbilities、GameplayTags、GameplayTasks、StateTree、GameplayStateTree、MassEntity、MassCore、MassAI、MassGameplay、AutomationController、FunctionalTesting、CQTest 和 Editor 模块。
- MassGameplay/MassAI 在 UE 5.8 技能正文中标为 Experimental；不能默认启用。
- 上游无可执行脚本；本次没有执行安装、构建或项目修改命令。

## 实际审阅文件

- README.md、LICENSE。
- 8 项 Skill 正文：ue-editor-tools、ue-testing-debugging、ue-gameplay-abilities、ue-state-trees、ue-mass-entity、ue-networking-replication、ue-serialization-savegames、ue-project-context。
- 14 份全部被选 Skill 正文引用的 references，已完整保留。
- 被选 Skill 入口行数：291–500 行，均未超过仓库单 Skill 500 行门槛；所有被引用 references 均存在。
- README 写 31 项，GitHub About 描述写 27 项；实际固定 commit Git tree 统计为 31 个 SKILL.md。以固定 commit 文件树为准，记录该元数据不一致。
- 上游树未发现测试/Spec 目录、CI 工作流或可执行脚本。作者称 API 已对照 UE 5.8 headers/source、示例可编译；该声明未由本 Agent 重建验证。

## 重叠、风险与建议路径

- ue-testing-debugging 与通用 game-qa/game-testing 有概念相似处，但本候选包含 Unreal Automation、CQTest、FunctionalTesting、Automation Driver 的具体实现和模块依赖。
- ue-state-trees 不是 Behavior Tree 的改名；两者执行模型不同。
- ue-gameplay-abilities 需按项目网络模型选择 ASC 所有者和复制策略，不能照搬为所有游戏默认架构。
- ue-networking-replication 中 Iris/ReplicationGraph 有版本和成熟度限制。
- ue-serialization-savegames 与通用存档技能部分重叠，只在需要 UE USaveGame/FArchive/平台存储细节时调用。
- ue-project-context 默认写入 .agents/ue-project-context.md；接入现有工程前按目标 Agent 目录约定适配，不强制创建第二套上下文事实源。
- 建议正式路径：外部专业技能库/quodsoler-unreal-engine-skills/skills/<skill>/，只导入验收通过的精选项。
- 候选包保存 8 个原始 Skill 正文、14 份必要 references 和 MIT LICENSE；入口以 SKILL.md.source 后缀保存，防止候选原文被全仓验证器计入正式技能数量。正文内容与上游 blob 完全一致，references 相对目录不变。
