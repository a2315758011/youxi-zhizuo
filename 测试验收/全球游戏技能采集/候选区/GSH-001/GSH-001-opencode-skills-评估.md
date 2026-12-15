# 候选评估：OpenCode Skills 与 MCP 远程技能扩展

- Task: GSH-001
- Candidate: GSH001-C08
- Grade: B（官方文档、核心实现和测试均已阅读；未运行上游测试）
- Recommendation: PARTIAL_ADAPT（吸收远程技能完整性与权限设计）
- Docs: https://opencode.ai/docs/skills
- Repository: https://github.com/anomalyco/opencode
- Checked branch/head: `dev` / `43985927da5b3dd39fc1a18f4bd1b87e2938f99e`
- License: MIT

## 1. 解决的问题
OpenCode 的本地技能发现、HTTP skill catalog、MCP server 提供远程技能，以及技能加载权限控制。

## 2. 与本库现有能力的关系
本库目前主要维护 Git 仓库内的本地技能，没有统一的远程技能目录版本、远程资源摘要验证和按技能 ID 的 ask/allow/deny 权限层。

## 3. 独特增量
- 同时发现 `.opencode/skills`、`.claude/skills`、`.agents/skills`，可配置额外本地目录或 HTTP catalog。
- HTTP catalog 通过 index.json 声明 skill version 和文件列表；内容变更需递增 version。
- MCP skills 使用 `io.modelcontextprotocol/skills` 扩展；每个文件按服务端声明的 size/digest 验证。
- MCP skill 的版本摘要由 server、URI 和全部文件 digest 生成；可用 `*@sha256:*` 权限规则要求用户确认新版本。
- 核心源码 `packages/core/src/plugin/mcp-skill.ts` 和测试覆盖路径安全、缺少 SKILL.md、摘要变化、文件篡改和权限审批。

## 4. 目标与依赖
- 引擎：无关；可服务游戏技能库和远程工具技能。
- Host：OpenCode CLI/Desktop；MCP 远程技能要求服务端实现对应 extension。
- 依赖：OpenCode、MCP server、远程 catalog；本地技能无需外部依赖。
- 权限：OpenCode skill permission 支持 allow/ask/deny；MCP 文件在读取时验证 size/digest。
- 版本：当前上游检查分支 dev，使用 commit 固定，不推测正式发布版本。

## 5. 许可与再分发
OpenCode 主仓库 MIT。文档和代码引用仅用于评估；若未来复用代码，需带上 MIT 许可与版权声明。

## 6. 实际阅读文件
- 官方 `services/site/src/docs/content/skills.mdx`
- `packages/core/src/plugin/mcp-skill.ts`
- `packages/core/test/mcp/skills.test.ts`
- 根 LICENSE

## 7. 测试与证据
已阅读上游测试源码，覆盖摘要计算、顺序无关性、文件篡改拒绝、unsafe path、无 manifest 拒绝、permission ask/allow 和缓存行为；本 Agent 未运行测试。用户游戏工程实测：未进行。

## 8. 决策
建议采纳远程技能的 digest/size/version/provenance 设计，作为未来跨 Agent 远程分发的质量要求；不需要复制 OpenCode 运行时。对本库现有 GitHub 来源，优先以 commit SHA + 文件 SHA-256 清单锁定即可。

## 9. 未验证事项
- 远程 MCP skill server 在真实游戏工具链中的可用性。
- 文件大于上游限制时的实际行为和并发刷新边界。
- OpenCode 当前 dev 分支接口的稳定性。
