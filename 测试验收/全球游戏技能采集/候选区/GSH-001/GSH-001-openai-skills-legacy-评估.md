# 候选评估：OpenAI 旧 openai/skills 仓库

- Task: GSH-001
- Candidate: GSH001-C04
- Grade: C（仓库已明确废弃）
- Recommendation: REJECT（不作为新技能采集源；仅保留历史引用）
- Source: https://github.com/openai/skills
- Checked commit: `49f948faa9258a0c61caceaf225e179651397431`
- README blob: `c205d307226b98189c28cbcce6ff792cbb7b2d05`
- License: 无统一根 LICENSE；各技能目录有独立 LICENSE.txt/NOTICE，逐技能判定。

## 1. 解决的问题
历史上为 Codex 提供可安装的 curated/experimental/system skills，并展示 SKILL.md、scripts、references 的组织方式。

## 2. 与本库现有能力的关系
本库已有多来源游戏技能库，且本候选不是游戏开发专属。更重要的是，该仓库 README 当前明确标记 deprecated，要求新 Codex skill/plugin 示例转到 `openai/plugins`。

## 3. 独特增量
历史增量包括 Codex skill-installer、系统技能/精选技能分类和每技能独立许可证。但这些不是继续使用旧仓库的理由；当前应转向新插件分发模型。

## 4. 目标与依赖
- Host：历史 Codex CLI/IDE skill-installer。
- 引擎/平台：无关。
- 依赖：Codex CLI；旧 installer 机制。
- 网络/权限：从 GitHub 下载技能并写入本地技能目录。
- 当前状态：仓库 README 明确标记 deprecated。

## 5. 实际阅读文件
- 根目录 `README.md`
- 根目录递归树和各技能许可证文件清单
- 官方当前 Build Skills 文档：https://learn.chatgpt.com/docs/build-skills
- 官方 Plugin packaging 文档：https://developers.openai.com/plugins/build/plugins

## 6. 测试与证据
未执行旧 installer。README 原文明确声明仓库已废弃，并指向 OpenAI Plugins 仓库和 Build plugins 指南。用户游戏工程实测：未进行。

## 7. 决策
拒绝作为新技能导入来源。保留历史链接用于追溯旧技能来源；如旧技能有独特能力，必须转到当前插件仓库逐项复核版本、许可证和文件完整性，不得直接复制旧仓库。

## 8. 未验证事项
- 旧技能 installer 在当前 Codex 版本是否仍可用。
- 旧 curated skill 是否已迁移到新插件仓库。
