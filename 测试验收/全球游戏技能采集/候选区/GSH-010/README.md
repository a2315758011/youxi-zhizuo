# GSH-010 候选区

本目录只保存关卡、叙事与内容生产方向的候选评估，不直接修改正式技能目录。

## 当前结论

- C001 fcsouza Narrative Design Pack：PARTIAL_ADAPT。worldbuilding、story-structure-game、character-design-narrative；完整 MIT LICENSE、references 和 templates。
- C002 mattstruble Narrative + Spatial Level Design：PARTIAL_ADAPT。game-narrative、level-design；完整 MIT LICENSE 和 6 个 references。
- C003 fcsouza Quest Mission/Coherence：REGISTER_ONLY。QuestStateMachine.complete() 未验证 required objectives。
- C004 fcsouza Procedural Gen：REGISTER_ONLY。420 行 BSP dungeon generator 有 corridorWidth 语义和 options validation 问题。
- C005 MengTo Author Game Levels：REGISTER_ONLY。Three.js 单平面关卡专用。
- C006 NVlabs Game Narrative Director：REJECT。角色化、模型/工具绑定、缺少独立 reference。

## 提交

- PR：[#15](https://github.com/a2315758011/youxi-zhizuo/pull/15)，等待独立验收。

## 目录

- `GSH-010-任务认领记录.md`：任务认领和状态。
- `GSH-010-检索与缺口报告.md`：现有能力去重、候选统计和验证边界。
- `GSH-010-C00*-*-评估.md`：每个候选一份独立记录。
- `upstream-snapshot/fcsouza-agent-skills/`：三项叙事技能、原始 MIT LICENSE、全部来源 references 和模板。
- `upstream-snapshot/mattstruble-skills/`：game-narrative、level-design、原始 MIT LICENSE 和全部六个 references。
- `SHA256SUMS.txt`：所有候选区交付文件的 SHA-256 清单 36 条（不包含清单自身）。

## 候选文件命名

上游 Skill 正文在候选区使用 `.upstream` 后缀，避免仓库校验器把候选快照计入正式技能数量。

## 保护边界

只写入本任务独立候选区；未修改 main、正式技能目录、来源索引、任务矩阵或其他 Agent 文件。未在用户具体游戏工程实测，所有推荐最高 B 级。
