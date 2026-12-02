# awesome-gamedev-agent-skills 上游同步记录

- 上游仓库：https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- 本仓库位置：`外部专业技能库/awesome-gamedev-agent-skills/`
- 上游固定提交：`93d39af1870675611f2542b4aa417cd42b2314a0`
- 同步日期：2026-12-02
- 上游声明：79 项专业 Skills + Router；12 个引擎方向；Apache-2.0。
- 本次同步：更新 Router、README、LICENSE、NOTICE、版本/安装/兼容/格式文档、校验器；保留原有 77 项技能文件的既有快照（本次未逐项刷新全部旧技能正文）；新增 `unity-build-size` 和 `game-docs` 两项 Skill 及其 references/scripts/agents 元数据。
- 保留原有：原仓库已有的 77 项 Skill、仓库既有的 `ai-game-art-pipeline`、`2D美术资产与运行时交付规范.md`、`小游戏开发工作室技能` 等均继续保留。
- 导入策略：原文保留；第三方技能默认 B 级（已导入、未在用户具体项目验证）；脚本只作为技能资产，不因导入自动执行。
- 更新策略：以本目录为仓库内固定快照；更新时先比较上游 commit、技能目录差异、许可证与脚本，再做校验；不得覆盖仓库已有的美术/制作技能。

## 新增技能

1. `skills/unity/unity-build-size/SKILL.md`：Unity 构建体积、平台预算、资源体积分析。
2. `skills/workflows/game-docs/SKILL.md`：游戏设计文档、架构文档、功能规格与自动化检查。

## 验收边界

- 上游同步内容以固定提交为准，文件可在 GitHub 仓库浏览。
- 上游 validator 需要在完整上游克隆目录执行；本仓库轻量校验器检查链接和元数据，不等于真实 Unity 构建或游戏文档业务验收。
- DSH 生产运行时是否自动从本仓库检索/加载，需单独执行 Bot 运行时验收，不以文件已提交代替。

## 仓库级检查记录

- 首次 GitHub Actions 检查发现根 README 的总 `SKILL.md` 数仍为 219，而实际新增两项后为 221；已修正根 README 为 221。
- 中文来源索引已补齐 `unity-build-size` 和 `game-docs` 条目及 Unity/工作流分类计数。
- 上游 README 中引用的赞助图片与评测目录未作为本次技能核心同步内容导入，因此本仓库使用中文入口 README，避免出现未导入资源的失效相对链接；完整上游说明请访问上游仓库。
