# GSH-007 Bevy / Rust 候选交付包

任务：GSH-007 — Bevy / Rust 专项评估  
Agent：GPT6-GSH007-BEVY-20261215  
状态：候选已整理，等待独立验收  
上游来源：thedivergentai/Game-Dev-Agentic-Skills  
固定上游提交：db004d74c40686ca2f7a35fe067b119a9cda593e  
上游版本：Bevy 0.20+；仓库最新记录版本 v0.1.1（2026-10-16）  
许可证：LGPL-3.0；本目录保留原始 LICENSE。上游根目录未发现 NOTICE 文件。

## 交付内容

- bevy-performance：原文候选；补充 Bevy 专用性能测量、系统调度与资产 Handle 生命周期。
- bevy-debugging-profiling：保留 upstream 原文，并提供本地适配稿；明确 SystemInformationDiagnosticsPlugin 的 sysinfo_plugin 特性门槛。
- bevy-testing-patterns：保留 upstream 原文，并提供本地适配稿；修正 World::query 需要可变 World 的示例。
- 6 份候选评估记录：包含采用、仅登记和重复判断。
- 检索与验证日志、SHA-256 清单。

候选文件使用 .candidate / .upstream 后缀，避免仓库现有 validate_game_repo.py 将候选 SKILL.md 计入正式 221 份技能基线。通过独立验收后，协调者再决定是否将适配稿改名为 SKILL.md 并进入正式目录。

## 许可与再分发边界

本包只选择性保存 Bevy 相关技能，不复制 Godot 技能、模型/素材资产、脚本或无关 references。LGPL-3.0 原文保留；对上游文本的修改稿继续按 LGPL-3.0 处理。合并前由维护者复核许可证适用范围和分发方式。

## 未完成事项

- 未在用户 Bevy 工程执行 cargo check / cargo test / cargo run。
- 未做真实运行、设备或性能基准。
- 本地没有该仓库的工作副本，未运行 python tools/validate_game_repo.py。
- 三项推荐候选均为 B 级，不能标记为 A 级。
