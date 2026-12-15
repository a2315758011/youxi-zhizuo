---
candidate_id: GSH-002-C007
task_id: GSH-002
agent_id: GPT6-GSH-002-20261215
name: Cocos MCP Server multi-project Manager/Worker
upstream:
  repository: lmznhq/cocos-mcp-server
  url: https://github.com/lmznhq/cocos-mcp-server/tree/develop
  author: repository owner
  default_branch: develop
  commit_or_version: 6e14388be248582ed166173df8d9ee2e23aaa379 / 0.0.1-dev.0
  checked_at: 2026-12-15
license:
  type: UNLICENSED
  file: package.json ("license": "UNLICENSED"); no redistribution grant
  redistribution: NOT_ALLOWED
target:
  engines: [Cocos Creator]
  versions: [3.8.8 exact]
  platforms: [single-machine loopback Manager + project Worker]
  agent_tools: [MCP clients with explicit projectId routing]
dependencies:
  - "@modelcontextprotocol/sdk 1.30.0"
  - "TypeScript 7, Vitest 4, Node.js"
  - "Cocos Creator 3.8.8"
reviewed_files:
  - README.md
  - package.json
  - CHANGELOG.md
  - SECURITY.md
  - docs/cocos-mcp/contract-summary.md
  - docs/cocos-mcp/specs/2026-07-16-cocos-mcp-v0.0.1-live-acceptance-matrix.md
  - source/core/permissions.ts
  - source/core/path-policy.ts
  - source/manager/loopback-guard.ts
  - source/manager/manager-authorization.ts
  - source/manager/project-router.ts
duplicate_check:
  related_existing_paths:
    - Funplay MCP for Cocos candidate
    - dekaic/cocos-mcp candidate
  overlap: PARTIAL
  unique_delta: "多项目 Manager/Worker 注册、显式 projectId 路由、权限/路径策略、revision 对比、ChangeManifest 和 Creator Live 验收矩阵。"
recommendation: REJECT
quality_grade: C
verification:
  commands:
    - "只读检查 develop 分支 README、package、security、contract summary、live acceptance matrix 与核心 policy/router"
  actual_output:
    - "package version 0.0.1-dev.0, private=true, releaseStatus=development, Creator 3.8.8 exact"
    - "package.json license=UNLICENSED；GitHub license=null"
    - "contract summary: 13 tools / 155 actions / 110 callable live cases / 148 active negative subcases"
    - "README explicitly says no transactions, no automatic rollback, no MCP operation audit log"
  user_project_test: NOT_RUN
proposed_path: null
sha256_manifest: []
unverified:
  - "没有执行 CI、unit、integration、e2e 或 Creator Live。"
  - "文档中的 live case 数量与验收门槛是分支当前声明，不代表正式发布通过。"
  - "没有正式 release 或可再分发许可证。"
decision_reason: "多项目 Manager/Worker 与显式 projectId 路由很有研究价值，但项目处于开发版、private=true、UNLICENSED，禁止复制/再分发。并且无事务、无自动回滚、无操作审计日志，当前不适合作为可复用生产技能导入。"
---

# 候选评估：lmznhq/cocos-mcp-server

## 独特架构

单机 Manager 汇总多个 Creator 项目 Worker；Agent 只连接 Manager，每次项目调用必须显式传 `projectId`。包含项目注册/路由、loopback guard、权限策略、路径策略、revision 比较和 ChangeManifest。README 与 Live acceptance matrix 将真实 Creator 3.8.8 Live 验收列为发布门槛。

## 重要限制

- 当前 `0.0.1-dev.0`，`private=true`，`releaseStatus=development`，无正式发行版本。
- package.json 明确 `license: UNLICENSED`，GitHub 也无 SPDX license。
- README 明确不提供事务、自动回滚、文件备份或 MCP 操作审计日志。
- Live matrix 中的 110 个成功用例、148 个负向子用例属于当前开发分支契约与验收声明，不等于本轮已通过。

结论：拒绝导入和复制；保留其 Manager/Worker 多项目架构作为未来自研设计参考，但不能把其源码带入正式技能库。