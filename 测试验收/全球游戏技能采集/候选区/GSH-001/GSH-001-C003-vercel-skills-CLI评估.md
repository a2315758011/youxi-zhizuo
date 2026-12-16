# GSH-001-C003｜Vercel Skills CLI 跨 Agent 分发工具评估

```yaml
candidate_id: GSH-001-C003
task_id: GSH-001
agent_id: GPT6-GSH-001-AGENT-SKILLS-ECOSYSTEM-20261215
name: skills CLI
upstream:
  repository: vercel-labs/skills
  url: https://github.com/vercel-labs/skills
  author: Vercel Labs
  default_branch: main
  commit_or_version: 589a5553fa12fdb489a2b551c3a289f4db7ad4c4 / npm 1.11.0
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED (retain MIT notice)
target:
  engines: []
  versions: [Node.js >=22.20.0, skills CLI 1.11.0]
  platforms: [Windows, macOS, Linux; agent-specific path support varies]
  agent_tools: [Claude Code, Codex, Cursor, OpenCode, GitHub Copilot, CodeBuddy, Cline and 75+ listed clients]
dependencies:
  - Node.js >=22.20.0
  - npm/npx
  - Git for repository sources
  - network access for GitHub/URL/skills.sh operations
  - optional authenticated gh CLI or configured Git credentials for private repositories
reviewed_files:
  - README.md
  - package.json
  - docs/commands.md
  - docs/agents.md
  - LICENSE
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/docs/INSTALLATION.md
    - 外部专业技能库/awesome-gamedev-agent-skills/docs/COMPATIBILITY.md
  overlap: PARTIAL
  unique_delta: "统一多 Agent 发现/安装/更新/锁定；skills-lock.json 保存 commit 和内容 computedHash，提供 check/update/sync/use 等工作流。"
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands: []
  actual_output: []
  user_project_test: NOT_RUN
proposed_path: "仅在 GSH-001 来源地图登记；如需实测，另建 GSH-022 隔离试点"
sha256_manifest: []
unverified:
  - "未审阅 CLI 全部实现源码，未安装 npm 包，未执行安装器。"
  - "未验证 CodeBuddy/Codex/Claude/Cline 的实际发现和回滚行为。"
  - "第三方 Agent 路径表不等于各 Agent 官方兼容承诺。"
decision_reason: "工具对多 Agent 技能安装、版本锁定和完整性核验有明显增量，但它不是游戏开发 Skill；需要 Node.js、网络和文件写入，直接作用于正式游戏项目不符合本轮隔离原则。只登记，未来在临时仓库验证后再决定是否作为可选工具。"
```

## 1. 解决的问题

在多个 Agent 的不同技能目录间分发同一份 Skill，支持按名称筛选、发现、锁定版本、检查上游更新和本地修改，减少手工复制造成的漂移。

## 2. 独特能力

- `skills add`：从 Git、URL、本地路径安装，可指定 Agent、技能名称、排除项、重命名。
- `skills find`：通过 skills.sh 搜索候选。
- `skills use`：临时读取一个 Skill 并生成 Agent Prompt，不必永久安装。
- `skills list/check/update/install/sync/remove`：状态检查、更新、依赖同步和卸载。
- `skills-lock.json`：保存来源 commit 和 Skill 文件内容 computedHash；可用冻结锁文件恢复。
- 默认以一个规范副本加符号链接方式供多个 Agent 使用，也可用 `--copy` 复制。
- 支持 CodeBuddy 路径映射，但此映射仍需目标客户端实际验证。

## 3. 与现有库的关系

现有游戏技能仓库已有手工安装/路径兼容说明，但没有统一的跨 Agent 安装锁文件工具。该 CLI 的增量是**分发和版本管理**，不是新增游戏开发知识或 Skill 内容。

特别注意：Vercel 文档为 Cline 配置的目录与 Cline 官方文档存在差异。Vercel CLI 的 Agent 表把 Cline 归入 `.agents/skills/`；Cline 官方文档明确列出 `.cline/skills/` 与 `~/.cline/skills/`。安装后必须实际检查 `/skills`/Skills 面板，不能默认路径正确。

## 4. 依赖、权限与网络

- Node.js >=22.20.0；npm/npx。
- 从 Git 仓库安装需 Git；私有仓库使用已有 Git 凭据、gh 或 SSH。
- 需要网络访问 GitHub、URL、skills.sh。
- 默认安装会写入目标 Agent Skill 目录，可能创建符号链接；也可复制文件。
- 可修改项目 `.gitignore`、`skills-lock.json` 等文件；运行 update/remove/prune 会改变或移除技能目录。
- CLI 文档提供 `--bypass-audit`，可以跳过安全审计；不应默认使用。
- 文档说明不会把 GitHub CLI 凭据 Token 直接读入 Node 进程，但本轮没有对全部源码做独立安全审计。

## 5. 许可与验证

- MIT，允许修改和再分发，保留版权和许可证声明。
- 已核对 README、package.json、CLI 文档、Agent 路径表和 LICENSE。
- 未安装、未执行、未在用户项目测试；不将上游文档或 npm 版本声明视为本地实测。

## 6. 建议

**REGISTER_ONLY**。如后续需要多 Agent 安装管理，创建 GSH-022，在隔离临时仓库验证：
- CodeBuddy CLI、Codex、Claude、Cline 路径映射；
- 符号链接与复制模式；
- lockfile 固定 commit/hash 与本地修改保护；
- 安装、更新、卸载和回滚；
- 私有仓库认证和安全审计行为。
