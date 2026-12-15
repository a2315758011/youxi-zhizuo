# 候选评估：Anthropic skill-creator

- Task: GSH-001
- Candidate: GSH001-C02
- Grade: B（上游含完整评测流程与工具；无用户具体游戏工程实测）
- Recommendation: PARTIAL_ADAPT（吸收技能评测闭环，不复制 Claude 专属脚本）
- Source: https://github.com/anthropics/skills/tree/main/skills/skill-creator
- Upstream commit: `c82f95bc9d46711013adb11f692bcd915f559ce0`
- Skill file SHA-1: `65b3a402dbd09b8e83f9d637c6b553875189085c`
- License: `skills/skill-creator/LICENSE.txt` 为 Apache-2.0；仓库没有统一根 LICENSE，必须逐技能核对。

## 1. 解决的问题
为技能创建、改进和触发准确率提供完整的评测闭环：明确意图与边界、写 SKILL.md、构造真实用户测试 prompt、同时运行 with-skill 与 baseline、按 assertions 评分、展示结果、迭代并扩大测试集。

## 2. 与本库现有能力的关系
本库已有 `程序开发/自动化测试与真实游戏验收/SKILL.md` 和游戏开发工作室技能，强调真实工程运行和证据；但技能自身的触发准确率、与无技能 baseline 的对照、迭代历史格式尚未形成统一可复用模板。

## 3. 独特增量
- evals/evals.json 测试用例格式，包含 prompt、预期输出、输入文件和可验证 expectations。
- 同轮启动 with-skill 与 without-skill 对照，避免时间/模型差异污染比较。
- grading.json 记录通过率、证据、工具调用、错误、耗时和待改进项。
- history.json 记录版本迭代和 pass rate，可用于技能质量回归。
- eval-viewer 将结果可视化，支持人工复核。

## 4. 目标与依赖
- 引擎：无关；可用于 Phaser、Godot、Cocos、Unity 等游戏技能。
- Host：主要面向 Claude Code/Claude CLI；不是跨 Agent 通用测试执行器。
- 依赖：Python 脚本、PyYAML、Claude Code CLI；模型评测需要可用的 Claude 账号/API，可能产生调用成本。
- 权限：脚本会创建临时 `.claude/commands/` 文件、启动 `claude -p` 子进程并清理文件；不应在正式项目中未经审阅直接执行。
- 版本：上游 main commit 固定如上；无独立语义版本。

## 5. 许可与再分发
- `skills/skill-creator/LICENSE.txt`: Apache-2.0。
- 其他技能分别有独立 LICENSE.txt，不得因该技能为 Apache-2.0 就推定整个仓库都适用相同许可证。
- 本轮只做摘要和链接，没有复制脚本或正文。

## 6. 实际阅读文件
- `skills/skill-creator/SKILL.md`
- `scripts/run_eval.py`
- `scripts/quick_validate.py`
- `scripts/package_skill.py`
- `references/schemas.md`
- `LICENSE.txt`

## 7. 测试与证据
上游提供 eval、grader、viewer 和打包脚本；本 Agent 实际阅读了核心文件，没有执行脚本。尤其 `run_eval.py` 会在项目中写入临时命令文件并调用 Claude CLI，故本轮不运行。用户游戏工程实测：未进行。

## 8. 决策
建议把测试用例 schema、baseline 对照、评分证据和迭代历史吸收到本库现有游戏技能验收体系；不导入完整 Claude 专属工具链，不创建第二套游戏测试引擎。  
建议正式落点：`程序开发/自动化测试与真实游戏验收/SKILL.md` 的后续独立增强任务。

## 9. 未验证事项
- 未在 Cocos/Unity/Godot/Phaser 用户工程运行 with-skill/baseline 对照。
- 未验证 Claude CLI、API 费用和并行评测上限。
- 未评估 viewer 在本库现有报告系统中的集成成本。
