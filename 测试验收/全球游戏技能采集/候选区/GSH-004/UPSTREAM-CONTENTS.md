# GSH-004 C001 上游文件清单

本目录仅保存 quodsoler/unreal-engine-skills 中与本任务新增能力直接相关的精选子集。

- 上游仓库：https://github.com/quodsoler/unreal-engine-skills
- 固定 commit：f3742d7b688690810df369802b90430324e380b9
- 上游版本：选中技能 metadata.version = 2.0.0；engine = 5.8
- 许可证：MIT，原始文件见本目录 LICENSE
- 选择范围：8 个技能正文 + 14 份被引用 references + LICENSE。
- 未复制：其他 23 个 SKILL.md 及无关 references，避免整库重复搬运。
- 所有源文件通过固定 commit 获取，创建 Git blob 后其 Git blob SHA 与上游 SHA 一致。

## 目录映射

上游原始入口 SKILL.md 在候选区保存为 SKILL.md.source。这是有意的候选隔离标记：仓库质量检查通过 rglob("SKILL.md") 统计正式技能数量，因此不能让候选原文混入正式技能计数。文件内容保持原样，references 相对路径不变。正式验收通过后再按需将入口文件恢复为正式目录中的 SKILL.md。

精选技能：
- skills/ue-editor-tools/
- skills/ue-testing-debugging/
- skills/ue-gameplay-abilities/
- skills/ue-state-trees/
- skills/ue-mass-entity/
- skills/ue-networking-replication/
- skills/ue-serialization-savegames/
- skills/ue-project-context/

原始 MIT LICENSE 必须随任何后续正式复制保留。
