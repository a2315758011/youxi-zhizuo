# GSH-018-C002：Codex Game Feature Workflow 评估

## 候选元数据

- candidate_id：GSH-018-C002
- 来源：https://github.com/coicy/codex-game-development-workflow
- 作者：coicy
- 版本：0.2.0
- 固定 commit：cd67fdce51b542357b0e0ecc3aae9afd0734b3de
- commit 时间：2026-09-23
- 许可证：MIT
- 建议：REGISTER_ONLY
- 评级：B（核心 Skill、工具、测试和 CI 已审阅；Codex Host 专用，未在用户项目运行）

## 解决的问题与独特增量

以单个游戏 Feature 为单位，使用机器可检查的工作流状态：需求/设计、架构、验收标准、冻结规格、实现、测试、独立 Review。配套能力包括：

- workflow manifest 作为单一事实源。
- task classifier 将自然语言任务路由到工作流类别。
- workflow_state 与 JSON Schema 验证当前阶段，防止跳过 Spec Freeze / Acceptance。
- 限制重试次数、失败分类和独立 Reviewer。
- 生成 release bundle 与 SHA-256 sidecar。
- 5 个测试文件覆盖 classifier、state、manifest、templates、release compatibility。

相较现有 gamedev-orchestrator 的阶段 Gate，它新增“可机器验证的 Feature 状态、冻结规格和独立 Review”。但它不是多 Agent 并行调度系统：主要是一个父 Codex Thread 按阶段调用专用 Agent，未定义多 Agent 同时写入不同文件的 ownership/lock。

## 目标环境与依赖

- Host：Codex CLI + Codex custom agents；依赖 Codex 项目配置、Agent 定义和 parent thread。
- Engine：提供 engine-independent、Godot、Unity、Unreal profiles；实际 Feature 任务需按目标工程选择。
- 依赖：Python 标准库、Codex CLI/custom-agent 配置；release bundle 使用 Python 打包和校验。
- 模型路由配置使用 GPT-6 系列 Codex Agent profile；模型配置不等于跨 Host 兼容。

## 实际阅读文件

README.md、LICENSE、VERSION、workflow-manifest.yaml、game-feature-workflow/SKILL.md、workflow-state-machine.md、acceptance-guidelines.md、task_classifier.py、workflow_state.py、schema、validate.py、build-release.py、test_task_classifier.py、test_workflow_state.py、test_release_compatibility.py、部分 Agent TOML 与 engine-independent profile。

## 上游 CI 证据

Workflow validate，Job 107011099199，completed/success：
- VALIDATION PASSED。
- PASS: manifest schema and references。
- PASS: agent templates。
- PASS: workflow and managed block。
- PASS: release bundle and checksum。
- Ran 26 tests；OK (skipped=1)。

其中 release compatibility 测试有 1 项 skip，因为其外部 installer repository 未在测试 checkout 中提供；不得把它计为通过。

## 与本仓库关系和边界

- 与 gamedev-orchestrator 的阶段门禁部分重叠；与现有通用代码审查/测试技能也有交集。
- 独特增量是 Feature 状态机、Spec Freeze、Acceptance Gate、bounded retry 和 release bundle 校验。
- Codex-specific parent-thread 与 Agent 配置不能直接移植到 WorkBuddy、CodeBuddy、OpenClaw 或普通聊天 Agent。
- 任务流是单 Feature 顺序推进，不支持并行 Agent 文件所有权/锁。

建议只登记来源和测试证据。未来若需要，可以单独抽取其状态机/schema/独立验收模式，改写为 Host-neutral 的游戏 Feature 工作流；不导入 Codex 安装配置。
