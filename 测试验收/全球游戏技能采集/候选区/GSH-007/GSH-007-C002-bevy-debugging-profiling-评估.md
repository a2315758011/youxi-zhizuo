# GSH-007-C002 — bevy-debugging-profiling 评估

## 结论
- recommendation: PARTIAL_ADAPT
- quality_grade: B
- candidate status: 已完成文档、API 与许可证审阅；等待独立验收。

## 来源
- repository: https://github.com/thedivergentai/Game-Dev-Agentic-Skills
- author: Divergent AI / thedivergentai
- default_branch: main
- commit: db004d74c40686ca2f7a35fe067b119a9cda593e
- checked_at: 2026-12-15
- upstream file: skills/bevy-debugging-profiling/SKILL.md
- license: LGPL-3.0，根目录 LICENSE；允许有条件再分发。

## 能力与独特增量
解决 Bevy 应用日志过滤、FPS/帧时间、实体数量、CPU/内存诊断和自定义 DiagnosticPath 采样问题。最接近本库的通用 performance-optimization 与已有 Bevy ECS 技能。独特增量是 Bevy 的 LogPlugin、FrameTimeDiagnosticsPlugin、DiagnosticsStore、RegisterDiagnostic、Diagnostics API 及官方诊断插件组合。

## 目标与依赖
- engine/version: Bevy 0.20.x。
- platforms: Bevy 目标平台；SystemInformationDiagnosticsPlugin 官方支持 Linux、Windows、Android、macOS；不支持 bevy/dynamic 组合。
- tools: Rust / Cargo / Bevy。
- dependencies: 基础日志与帧时间诊断使用 Bevy 内置模块；SystemInformationDiagnosticsPlugin 由 sysinfo_plugin feature 门控。Bevy 0.20.1 顶层默认 profile 通过 default_platform 启用它；使用 default-features=false 或直接依赖 bevy_diagnostic 时需显式启用。
- network/paid: 无付费或运行时网络依赖。

## 实际审阅文件
skills/bevy-debugging-profiling/SKILL.md、其 references/ecs-ownership.md、上游 README、CHANGELOG、LICENSE，以及 docs.rs Bevy 0.20.0 的 bevy_diagnostic API 页面。

## 与现有库的关系
- related paths: 外部专业技能库/awesome-gamedev-agent-skills/skills/other-engines/bevy-ecs/SKILL.md；通用 performance-optimization。
- overlap: PARTIAL。
- unique_delta: Bevy 专属日志与诊断插件、诊断路径及自定义测量 API。

## 发现的问题与本地修正
上游示例直接导入 SystemInformationDiagnosticsPlugin，却未说明 sysinfo_plugin feature gate。官方文档确认该类型受此 feature 控制；但 Bevy 0.20.1 顶层默认 profile 已通过 default_platform 启用它。只有 default-features=false 或直接使用 bevy_diagnostic 的配置需要显式启用。本候选适配稿补充这一条件，并说明缺少 feature 时移除插件及 import；上游原文另存为 SKILL.md.upstream。

## 验证
未运行 Cargo、未在用户工程编译。API 核验来源：https://docs.rs/bevy_diagnostic/latest/bevy_diagnostic/struct.SystemInformationDiagnosticsPlugin.html 与 https://docs.rs/bevy_diagnostic/latest/bevy_diagnostic/struct.Diagnostics.html。上游示例和官方文档均不是用户项目测试。
- commands/output: 无。
- user_project_test: NOT_RUN。
- unverified: 两种 Cargo feature 配置的真实编译、诊断数据采样频率与设备开销。

## 推荐
PARTIAL_ADAPT，导入适配稿和原始 LICENSE；不要将可选 sysinfo 插件当作默认功能。正式建议路径：外部专业技能库/Game-Dev-Agentic-Skills-Bevy/bevy-debugging-profiling/。
