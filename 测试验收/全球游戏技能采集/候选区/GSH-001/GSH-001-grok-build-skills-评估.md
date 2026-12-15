# 候选评估：Grok Build（原 Cursor 文档入口）Agent Skills

- Task: GSH-001
- Candidate: GSH001-C09
- Grade: B（官方文档完整且近期更新；未在实际客户端加载验证）
- Recommendation: PARTIAL_ADAPT（采用路径兼容矩阵和云端同步限制）
- Docs: https://docs.grok.com/build/agents-window/skills
- Legacy URL redirect: https://cursor.com/docs/skills
- Last updated in docs: 2026-11-23
- License: 文档页面未提供可再分发许可证；仅引用链接和摘要。

## 1. 解决的问题
Grok Build 的 Agent Window 和 Terminal UI 发现、加载、同步、发布和管理 Agent Skills。

## 2. 与本库现有能力的关系
本库没有 `.agents/skills` 根目录，也没有针对不同 Agent surface 的路径/同步适配说明。该文档能补足跨主机路径矩阵和云端/本地差异。

## 3. 独特增量
- Agent Window 项目路径支持 `.agents/skills`、`.cursor/skills`；兼容 `.claude/skills`、`.codex/skills`。
- Terminal UI 使用 `.grok/skills`、插件技能和自定义 paths；`~/.agents/skills` 是两个 surface 共同读取的目录。
- Cloud Agents 不会自动同步 `~/.agents/skills` 或未同步的本地技能；Sync Skills 只同步 `~/.cursor/skills`。
- 从 GitHub 导入技能需要包装为插件并通过 marketplace 发布/安装；不能假设单纯放入仓库就能导入到 Cloud Agents。
- 嵌套 monorepo 技能可按目录范围生效。

## 4. 目标与依赖
- 引擎：无关；可用于游戏开发技能。
- Host：Grok Build Agents Window、Terminal UI、Cloud Agents。
- 依赖：Grok Build 客户端/账号；云端同步和团队 marketplace 可能受套餐/管理员策略限制。
- 权限/网络：插件安装、marketplace 和 Cloud Agents 需要平台授权与网络。
- 版本：文档未给出最低支持版本；不据此推断旧 Cursor 版本兼容。

## 5. 许可与再分发
仅使用官方文档和链接；没有发现可供复制的独立技能仓库许可证。不得把官方文档整段复制进本库。

## 6. 实际阅读文件
- 官方 Agent Skills 文档完整页（目录、frontmatter、Cloud Agent sync、GitHub repository import、monorepo）
- 页面最后更新时间 2026-11-23

## 7. 测试与证据
已实际打开并阅读官方页面；未在客户端加载技能、同步云端或发布 marketplace。用户游戏工程实测：未进行。

## 8. 决策
建议纳入 host compatibility matrix；未来为 Cloud Agent 分发时，采用 plugin/marketplace 或明确同步路径，不把 `.agents/skills` 自动等同于云端可用。

## 9. 未验证事项
- 当前产品品牌和不同客户端版本是否继续沿用相同目录。
- 团队 marketplace 的权限和同步时延。
- Windows、macOS、Linux 客户端差异。
