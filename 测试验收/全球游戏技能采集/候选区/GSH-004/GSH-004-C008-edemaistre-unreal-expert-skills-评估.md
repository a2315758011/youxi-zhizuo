# C008 — edemaistre/unreal-expert-skills

- **结论：REJECT**
- **质量等级：C**
- **来源：** https://github.com/edemaistre/unreal-expert-skills
- **固定版本：** commit `4ef81d118962342463f2f21ae015610737fcc49b`（main，2026-10-22）
- **许可证：** 未提供 LICENSE，GitHub license metadata 为 null；不复制/再分发。

## 1. 解决的真实问题

提供约 10 个 Unreal 专家技能，覆盖 Gameplay、Blueprint、C++、Pipeline Automation、Performance 等；作者说明资料来自约 115 个视频和 82 份官方文档，并提供 14 个 blind-eval 任务的结果。

## 2. 与现有能力的最近邻

本库已有 Unreal Behavior Trees、Blueprints、C++ Gameplay、Enhanced Input、Niagara、Packaging 六项技能。该项目多数主题高度重叠；其 pipeline/performance 主题有少量增量，但不足以抵消平台和许可证限制。

## 3. 独特增量

- 专家工作流、离线模块和问题排查提示。
- 提供少量盲测样例与作者自评证据。
- 但评测样本规模有限，且不能当成用户游戏工程实测。

## 4. 引擎、平台与 Agent 工具

README 指定 Unreal Engine 5.8.3、macOS Apple Silicon，面向 Claude Code/Codex。用户工作站是 Windows；该项目未证明 Windows 兼容。

## 5. 依赖、权限、网络与费用

依赖本机 UE 5.8.3 和 macOS 环境；部分脚本面向本地工具。无明确付费服务，但平台约束强。

## 6. 许可证与再分发

没有 LICENSE 文件；不能复制其 Skill、reference 或脚本。

## 7. 实际阅读文件与引用完整性

已读 README、`unreal-expert/SKILL.md`、`unreal-pipeline-automation/SKILL.md`、`unreal-performance/SKILL.md` 及仓库 Skills 目录结构。因不再分发，未复制 references/scripts。

## 8. 示例、测试与证据

作者提供 14 个 blind-eval 任务结果；本轮未运行，且测试环境是 macOS UE 5.8.3，不适用于证明 Windows/CodeBuddy 可用。

## 9. 建议

**拒绝导入。** 主要原因：无许可证、平台仅 macOS Apple Silicon、与现有六项技能大面积重叠。仅保留来源记录；如果未来作者补齐许可证并提供 Windows 兼容证据，再重新评估。
