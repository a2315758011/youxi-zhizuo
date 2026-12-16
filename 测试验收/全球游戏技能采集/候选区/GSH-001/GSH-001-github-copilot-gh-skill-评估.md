# 候选评估：GitHub Copilot Agent Skills 与 gh skill

- Task: GSH-001
- Candidate: GSH001-C03
- Grade: B（官方 CLI 文档清楚；本机未验证 gh 版本和命令）
- Recommendation: PARTIAL_ADAPT（采纳来源固定、预览、pin 与 provenance 流程）
- Official docs: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills
- gh skill guide: https://cli.github.com/manual/gh_skill
- Existing source repo: https://github.com/github/awesome-copilot
- Checked upstream head: `ecb02268b515947916b88e818aa253de7cab48e0`
- License: awesome-copilot 根 LICENSE 为 MIT；各技能可能另带 LICENSE/NOTICE，逐技能优先。

## 1. 解决的问题
让 Copilot CLI、Cloud Agent、Code Review、GitHub Copilot app 和 IDE Agent Mode 发现并调用任务型技能；`gh skill` 可搜索、预览、安装、更新和发布技能。

## 2. 与本库现有能力的关系
本库来源索引已登记 `github/awesome-copilot`，并已有部分技能导入；该上游仓库不能再次整库导入。新增部分是 GitHub CLI 的技能治理工作流，而不是新的游戏开发技能正文。

## 3. 独特增量
- 安装时可指定 `@TAG` 或 `@SHA`，并用 `--pin` 锁定版本。
- 安装时写入 provenance 元数据：来源仓库、ref、tree SHA。
- `gh skill update` 自动扫描已知 host 的项目/用户技能目录，根据本地 tree SHA 和 provenance 检查上游变更；支持 `--dry-run`。
- `gh skill publish --dry-run` 会按 Agent Skills 规范验证并检查 GitHub 远端安全设置；`--fix` 可清除安装时注入的 metadata。
- 项目级多个 host 共用 `.agents/skills`；CLI 也会按目标 host 安装到各自路径。使用本地目录安装时文件是复制而非 symlink，并注入 local-path tracking metadata。
- 自动发现主要识别 `skills/*/SKILL.md`、`skills/{scope}/*/SKILL.md`、`*/SKILL.md` 和插件内 skills 结构；非标准嵌套目录可用精确 `.../SKILL.md` 路径安装。当前本库的 `程序开发/`、`外部专业技能库/` 布局不能假设会被一次性完整自动发现。

## 4. 目标与依赖
- 引擎：无关；可用于本库各引擎技能的发现和分发。
- Host：GitHub Copilot CLI、Cloud Agent、Copilot app、VS Code/Visual Studio/JetBrains Agent Mode（IDE 版本能力需核验）。
- 依赖：GitHub CLI 2.90.0+；`gh skill` 处于 public preview，需网络及 GitHub 访问。
- 权限：安装会写入目标 Agent 技能目录；预览不会安装。GitHub 明确警告技能内容未经平台验证，可能含提示注入或恶意脚本。官方文档说明 `@VERSION` 与 `--pin` 不能同时使用。
- 许可：CLI 本身不作为本轮复制对象；awesome-copilot MIT，但每个技能的许可证/NOTICE 仍需单独检查。

## 5. 实际阅读文件
- GitHub Copilot CLI 添加技能官方文档
- GitHub Copilot Agent Skills 概念文档
- GitHub CLI `gh skill` 管理、pin、provenance、publish 文档
- `github/awesome-copilot` README、根 LICENSE
- 本库 `程序开发/专业游戏技能库来源与中文调度索引.md`

## 6. 测试与证据
官方文档明确支持上述命令和 provenance 字段。本 Agent 未在用户工作站执行 `gh --version`、`gh skill --help` 或安装操作，因此本机可用性未验证。用户游戏工程实测：不适用/未进行。

## 7. 决策
建议将来源仓库、tag/commit、tree SHA、许可证和更新时间纳入本库候选登记，并采用 preview → 人工审阅 → SHA pin → 定期 update 的流程。不要自动执行未经审阅的 skill install。  
建议正式落点：协同采集规则与候选登记模板的后续增强；不重复导入 awesome-copilot 内容。

## 8. 未验证事项
- 本机 GitHub CLI 是否达到 2.90.0。
- gh skill public preview 后续命令和元数据是否变化。
- 当前仓库已导入的 awesome-copilot 技能是否需要逐项上游更新。
