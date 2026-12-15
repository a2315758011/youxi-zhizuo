---
candidate_id: GSH-002-C003
task_id: GSH-002
agent_id: GPT6-GSH-002-20261215
name: cocos-mcp (dekaic)
upstream:
  repository: dekaic/cocos-mcp
  url: https://github.com/dekaic/cocos-mcp
  author: dekaic
  default_branch: main
  commit_or_version: a100d4ea184c2ac1a1351a91f8337acd5a3b2ceb / v2.0.0
  checked_at: 2026-12-15
license:
  type: Apache-2.0
  file: LICENSE
  redistribution: ALLOWED
target:
  engines: [Cocos Creator]
  versions: [">=3.8.0", "source docs target 3.8.x"]
  platforms: [Editor extension, local CLI]
  agent_tools: [MCP clients; project-specific router/CLI]
dependencies:
  - "Pinned Git submodule dekaic/universal-mcp-sdk at 6c2775abf25bec5f18cdbde1ee4a416f6ec9db91; submodule also Apache-2.0"
  - "Node.js for CLI and local router"
  - "Cocos Creator editor for live scene/asset-db operations"
reviewed_files:
  - AGENTS.md
  - package.json
  - .gitmodules
  - doc/cli.md
  - server/tools.js
  - router/src/offline-tools.js
  - CLI source entry and operation modules (tree reviewed)
  - CLI and router test directories (tree reviewed)
  - mcp-sdk submodule metadata and LICENSE
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/Cocos Creator Skill/references/best-practices.md
    - Funplay MCP for Cocos candidate
  overlap: PARTIAL
  unique_delta: "CLI 可离线查询/修改 Creator .prefab 与 .anim，支持字段级 diff、dry-run、批量 glob、Prefab 提取/压缩、AnimationClip 操作；Router 支持多编辑器实例项目绑定。"
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - "GitHub tree 检查源码/测试/子模块"
    - "只读检查 AGENTS.md、CLI 规则、tool registry 与安全策略"
  actual_output:
    - "package.json version 2.0.0, license Apache-2.0, editor >=3.8.0"
    - "mcp-sdk 为 Git submodule，固定 commit 6c2775abf25bec5f18cdbde1ee4a416f6ec9db91；上游 universal-mcp-sdk 亦 Apache-2.0"
    - "CLI 文档明确要求先 --dry-run；meta_fix 默认 dryRun:true，实际写入必须显式 dryRun:false"
    - "AGENTS.md 要求先按 projectPath 绑定当前项目 MCP 实例"
  user_project_test: NOT_RUN
proposed_path: "程序开发/专业游戏技能库来源与中文调度索引.md（登记离线 Prefab/AnimationClip CLI 工具源）"
sha256_manifest: []
unverified:
  - "未执行 CLI 或 MCP 工具。"
  - "未在用户项目上运行 dry-run 或落盘验证。"
  - "没有把该仓库作为独立 SKILL 导入；它是 Creator 扩展 + CLI + router。"
decision_reason: "Apache-2.0 与固定子模块许可证可核验，离线 prefab/anim CLI 是相对独特增量。但工具具有直接修改结构化资源能力，且不属于独立 Skill。本轮只登记来源与操作规则，待隔离 fixture 验证后再决定是否包装成专项 Skill。"
---

# 候选评估：dekaic/cocos-mcp

## 1. 解决的问题

把 Cocos Creator 的场景、AssetDB、Preview、Prefab/AnimationClip 离线编辑和本机多项目路由能力暴露给 Agent。

## 2. 独特增量

- `cocos-mcp-cli` 对 Creator 序列化的 `.prefab`、`.anim` 进行离线查询和编辑。
- 支持 `--dry-run`、字段级 diff、批量 glob、Prefab extract/compact、AnimationClip 查询/写入。
- AGENTS.md 明确要求先通过注册文件的 projectPath、PID、更新时间绑定当前工程，再访问 MCP；避免多开 Creator 时误写项目。
- 结构化文件修改后要求通过 AssetDB reimport/refresh，并重新验证运行态。

## 3. 安全与限制

`AGENTS.md` 明确列出删除节点、删除资源、清理 dev 目录等变更工具。CLI 的 dry-run 是默认推荐工作流；`meta_fix` 省略 dryRun 时默认不写盘，实际写入必须显式设置 `dryRun:false` 并获得具体授权。不可直接对用户工程执行未审阅的批量操作。

仓库通过 Git submodule 引用 `dekaic/universal-mcp-sdk`，固定 SHA；子模块自身也标注 Apache-2.0，需在完整导入时同时保留其许可证与来源。

## 4. 与现有能力的关系

现有 Cocos Creator Skill 有 prefab 基础规范，但没有完整的离线序列化文件操作 CLI。与 Funplay MCP 的编辑器内 MCP 互补：一个更偏 offline file-level mutation，一个更偏 live editor context。

## 5. 建议

本轮登记为工具源，不复制代码、不运行 CLI。若后续形成 `cocos-prefab-animation-offline` Skill，应围绕 dry-run → diff review → explicit write → AssetDB refresh → editor readback 建立强制闭环，并先在 disposable Creator 3.8.x fixture 验证。