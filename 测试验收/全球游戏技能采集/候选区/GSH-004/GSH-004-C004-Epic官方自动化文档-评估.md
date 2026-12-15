# GSH-004-C004：Epic 官方 Editor Automation / Testing / Gameplay 文档评估

- 候选 ID：GSH-004-C004
- 来源：Epic Games Developer Documentation
- 入口：https://dev.epicgames.com/documentation/en-us/unreal-engine/
- 版本：UE 5.8 与 UE 5.9 分开核验；核查日期 2026-12-15
- 许可证：官方文档站点条款；不复制文档原文。
- 建议：REGISTER_ONLY；等级：B（官方 API/插件文档已打开核验，未在用户项目执行）。

## 实际打开的官方页面

- UE 5.8 Python Editor Scripting：https://dev.epicgames.com/documentation/en-us/unreal-engine/scripting-the-unreal-editor-using-python?application_version=5.8
- UE 5.8 Editor Tests with Utility Blueprints：https://dev.epicgames.com/documentation/en-us/unreal-engine/write-editor-tests-with-utility-blueprints-in-unreal-engine
- UE 5.8 Automation Driver：https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-driver-in-unreal-engine
- UE 5.8 PythonAutomationTest API：https://dev.epicgames.com/documentation/unreal-engine/API/PluginIndex/PythonAutomationTest
- UE 5.8 GameplayAbilities API：https://dev.epicgames.com/documentation/unreal-engine/API/Plugins/GameplayAbilities?application_version=5.8
- UE 5.8 EditorScriptingUtilities API：https://dev.epicgames.com/documentation/unreal-engine/API/PluginIndex/EditorScriptingUtilities?application_version=5.8
- UE 5.9 Automation Test Framework：https://dev.epicgames.com/documentation/unreal-engine/automation-test-framework-in-unreal-engine
- UE 5.9 Run Automation Tests：https://dev.epicgames.com/documentation/en-us/unreal-engine/run-automation-tests-in-unreal-engine
- UE 5.9 StateTree Overview / Quick Start：https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-state-tree-in-unreal-engine 和 https://dev.epicgames.com/documentation/en-us/unreal-engine/statetree-quick-start-guide

## 核验结论

- UE 5.8 Python Editor Script Plugin 标为 Experimental；Python 只在 Editor 环境运行，不是 PIE/Standalone/cooked gameplay 脚本。
- UE 5.8 PythonAutomationTest 标为 Beta，依赖 Python Editor Script Plugin 与 Functional Testing Editor。
- Editor Utility Blueprint 测试要求启用 EditorTests 插件；Prepare Test/Start Test 生命周期必须正确完成，Finish Test 未调用会超时。
- Automation Driver 可模拟鼠标/键盘；启用后会拦截绝大多数真实平台输入。同步 API 不得在 GameThread 执行，以免死锁。
- UE 5.9 Automation Framework 文档描述 Unit、Feature、Content Stress、Screenshot Comparison 等测试类型，并支持 Editor/Client 会话。
- UE 5.8 GameplayAbilities 插件/API 存在；GAS 是插件和模块级能力，具体项目仍须检查 .uproject 与 Build.cs。
- UE 5.9 StateTree 文档可用于理解当前系统，但不能直接作为 UE 5.8 API 兼容证据。

只登记官方链接并保留版本标签；未来编写中文 Unreal 自动化技能时以目标项目实际 Editor 版本为准。
