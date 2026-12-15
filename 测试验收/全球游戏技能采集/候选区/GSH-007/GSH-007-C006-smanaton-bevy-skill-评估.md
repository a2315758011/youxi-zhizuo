# GSH-007-C006 — smanaton/bevy-skill 评估

## 结论
- recommendation: REGISTER_ONLY
- quality_grade: C

## 来源
- repository: https://github.com/smanaton/bevy-skill
- author: Shane Manaton
- commit: 0bfd6c0e793627c091ce81a1a65820eb63fb0153
- last commit: 2026-07-18
- license: MIT；根目录 LICENSE，允许复制、修改和再分发，须保留版权与许可声明。

## 能力与增量
Bevy 0.19 ECS、UI、常见陷阱，以及 Bevy 0.18.1 → 0.19.0 迁移记录。独特价值是按真实项目迁移经验整理的历史兼容注意事项与 prompt/expectation 评估思路。

## 现有能力与版本差距
本库已拥有 Bevy 0.20 的 bevy-ecs 技能；该来源明确针对 Bevy 0.19，README 仍称 0.19 为 current。Bevy 0.20 已于 2026-10 发布，因此 API 内容不能作为当前 0.20 技能使用。README 声明 bevy/evals/evals.json，但实际 bevy 目录 listing 只包含 SKILL.md 和 references，未找到该 evals 文件；可复现评测材料完整性存疑。

## 实际审阅文件
README.md、LICENSE、bevy/SKILL.md、bevy/references/bevy_specific_tips.md、common_pitfalls.md、ecs_patterns.md、project_structure.md、ui_development.md；检查 bevy 目录 listing，未发现 evals 子目录。

## 依赖、许可与验证
Rust/Cargo/Bevy 0.19；无已审阅的付费或外部运行服务。MIT 允许再分发。未运行其评估文件或任何真实迁移工程；README 的 battle-tested 声明没有在本次复现。

## 推荐
REGISTER_ONLY，仅作为 Bevy 0.18 → 0.19 历史迁移参考；不复制进 0.20 主技能集。若未来需要 Bevy 0.19 兼容任务，再创建独立版本专属子任务。
