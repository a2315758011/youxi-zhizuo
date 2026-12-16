# GSH-007-C001 — bevy-performance 评估

## 结论
- recommendation: PARTIAL_ADAPT
- quality_grade: B
- candidate status: 已完成文档与许可证审阅；等待独立验收和具体 Bevy 项目验证。

## 来源
- repository: https://github.com/thedivergentai/Game-Dev-Agentic-Skills
- author: Divergent AI / thedivergentai
- default_branch: main
- commit: db004d74c40686ca2f7a35fe067b119a9cda593e
- checked_at: 2026-12-15
- upstream file: skills/bevy-performance/SKILL.md
- license: LGPL-3.0，根目录 LICENSE；允许有条件再分发，须保留许可证并遵守 LGPL 条款。

## 能力与独特增量
解决 Bevy 0.20 游戏运行时性能观察与资产生命周期问题。涵盖并行系统与 .chain() 的取舍、FixedUpdate、FrameTimeDiagnosticsPlugin、DiagnosticsStore、Changed<T>，以及强 Handle 保持资源存活、最后一个强引用释放后资源回收、Assets::add 不负责去重等行为。

最接近本库的能力是通用 performance-optimization 与 open-game-skills 的 performance-budget，以及已有 Bevy ECS 技能。新增价值是 Bevy 0.20 的诊断 API 和 Handle 资源生命周期；不是新的通用性能预算框架。

## 目标与依赖
- engine/version: Bevy 0.20.x；示例使用 bevy = "0.20"。
- platforms: Bevy 可支持的平台；本技能没有提供平台专项保证。
- tools: Rust / Cargo / Bevy；Agent Skills 兼容性未在本环境实测。
- dependencies: 无额外第三方 profiler；Bevy 内置 diagnostics API。系统信息采集需 sysinfo_plugin 特性，见配套 debugging-profiling 评估。
- network/paid/permissions: 运行时不需要付费服务或额外网络权限。

## 阅读与完整性
实际阅读：skills/bevy-performance/SKILL.md、skills/bevy-performance/references/ecs-ownership.md、根 README、CHANGELOG、LICENSE、Bevy 主技能库现有 bevy-ecs/SKILL.md；本候选目录保留完整入口和其唯一相对 reference。无脚本、无资产、无其他运行文件依赖。

## 与现有库的关系
- related paths: 外部专业技能库/awesome-gamedev-agent-skills/skills/other-engines/bevy-ecs/SKILL.md；通用 performance-optimization；open-game-skills/performance-budget。
- overlap: PARTIAL。
- unique_delta: Bevy diagnostics 插件、DiagnosticsStore、Handle 强引用与资源回收语义。

## 风险与验证
未执行任何上游脚本。上游示例未在本地 Bevy 工程编译；官方 docs.rs 0.20 API 页面已核对 FrameTimeDiagnosticsPlugin / DiagnosticsStore / FixedUpdate 的存在。上游仓库最后提交为 2026-10-16，维护活跃度不能视为当前持续活跃。

- verification commands: 无（未执行 cargo 命令）。
- actual output: 无。
- user_project_test: NOT_RUN。
- unverified: 实际 cargo check、运行时采样稳定性、低端设备开销、真实项目资源释放行为。

## 推荐
只选择性导入本技能；保留 LGPL-3.0 LICENSE 与 references。正式建议路径：外部专业技能库/Game-Dev-Agentic-Skills-Bevy/bevy-performance/。不导入整个上游 4,484 文件 skills 树。
