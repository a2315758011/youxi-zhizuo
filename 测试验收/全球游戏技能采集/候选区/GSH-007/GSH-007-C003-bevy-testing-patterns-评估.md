# GSH-007-C003 — bevy-testing-patterns 评估

## 结论
- recommendation: PARTIAL_ADAPT
- quality_grade: B
- 状态：已完成源码审阅并修正一个示例；未编译。

## 来源
- repository: https://github.com/thedivergentai/Game-Dev-Agentic-Skills
- author: Divergent AI / thedivergentai
- commit: db004d74c40686ca2f7a35fe067b119a9cda593e
- upstream file: skills/bevy-testing-patterns/SKILL.md
- license: LGPL-3.0，根目录 LICENSE；允许有条件再分发。

## 能力与独特增量
提供 Bevy 0.20 下使用 cargo test、MinimalPlugins、App.update() 测试系统调度、Resource、Startup 生成和 .chain() 顺序的无窗口测试模式。最接近现有 game-qa、gameplay-validation、gameplay-harness；新增的是 Bevy headless App 测试方法和直接检查 World 的 API。
边界：不做窗口帧捕获、鼠标/键盘注入、设备测试或完整游戏可玩性测试；不能替代已有测试体系。

## 目标与依赖
- engine/version: Bevy 0.20.x；Rust/Cargo。
- platforms: 主机上运行 Rust 测试；无窗口 ECS 逻辑测试。
- dependencies: Bevy MinimalPlugins；无额外第三方测试 crate。
- permissions/network/paid: 无额外权限、网络或付费服务。

## 实际审阅文件
skills/bevy-testing-patterns/SKILL.md、references/ecs-ownership.md、上游 README、CHANGELOG、LICENSE；核对 docs.rs Bevy 0.20.0 的 App::world / App::world_mut 和 World::query API。

## 与现有库的关系
- related paths: 程序开发/自动化测试与真实游戏验收/SKILL.md；open-game-skills 的 game-qa、gameplay-harness、gameplay-validation；已有 Bevy bevy-ecs。
- overlap: PARTIAL。
- unique_delta: MinimalPlugins + App.update() 的 Bevy 无窗口调度测试方法。

## 发现的问题与本地修正
上游 Startup 生成测试调用 app.world().query::<&Marker>()，但 App::world() 返回 &World，而 Bevy 0.20 的 World::query() 需要 &mut self。官方 API 页面已确认这一签名。候选适配稿改为通过 app.world_mut() 创建 QueryState，再用该 World 迭代；原始版本保存在 SKILL.md.upstream。

## 验证
仅完成 API 静态核验；没有 cargo test、cargo check 或真实游戏项目运行。
- commands/output: 无。
- user_project_test: NOT_RUN。
- unverified: 适配代码在 Bevy 0.20.x 实际编译；真实项目测试覆盖率与稳定性；测试资产目录/集成测试工作目录。

## 推荐
PARTIAL_ADAPT，修正示例后可作为 Bevy 专用单元/调度测试参考。正式建议路径：外部专业技能库/Game-Dev-Agentic-Skills-Bevy/bevy-testing-patterns/。不得将其描述为设备级或完整 E2E 测试框架。
