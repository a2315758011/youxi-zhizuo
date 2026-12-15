---
candidate_id: GSH-002-C006
task_id: GSH-002
agent_id: GPT6-GSH-002-20261215
name: Cocos MCP Server (caravanglory)
upstream:
  repository: caravanglory/cocos-mcp-server
  url: https://github.com/caravanglory/cocos-mcp-server
  author: repository owner
  default_branch: main
  commit_or_version: 232ab65463ebcbd3d8a600d64f60801af4450ff4 / initial commit
  checked_at: 2026-12-15
license:
  type: NOASSERTION
  file: "No LICENSE file and GitHub API license=null"
  redistribution: UNKNOWN
target:
  engines: [Cocos Creator]
  versions: ["3.8.x"]
  platforms: [Editor extension, local HTTP MCP server]
  agent_tools: [MCP clients]
dependencies: [Cocos Creator extension runtime, Node.js/TypeScript toolchain, local HTTP endpoint]
reviewed_files:
  - README.md
  - README.EN.md
  - package.json
  - source/main.ts
  - source/mcp-server.ts
  - source/tools/tool-manager.ts
  - source/tools/validation-tools.ts
  - source/tools/prefab-tools.ts
duplicate_check:
  related_existing_paths:
    - Funplay MCP for Cocos candidate
    - harady/cocos-creator-mcp candidate
  overlap: HIGH
  unique_delta: "约 130 个工具、面板工具开关、场景/节点/组件/Prefab/AssetDB/截图与验证工具；未发现独立 Skills 管理、显著新算法或可复现项目验收证据。"
recommendation: REJECT
quality_grade: C
verification:
  commands:
    - "只读检查 GitHub tree、README、package 与 MCP/tool manager 核心源码"
  actual_output:
    - "仓库创建于 2026-02-26，最后推送 2026-02-26"
    - "GitHub license=null，根目录无 LICENSE"
    - "未发现 test/、tests/ 或 .github/workflows/ 自动化验证目录"
    - "MCP server 绑定 127.0.0.1"
  user_project_test: NOT_RUN
proposed_path: null
sha256_manifest: []
unverified:
  - "未执行源码构建或工具调用。"
  - "README 的工具数量未逐项统计/运行。"
  - "没有用户工程测试或自动化测试证据。"
decision_reason: "虽然公开仓库和工具面较完整，但无明确许可证、更新较早、与其他 Cocos MCP 高度重叠，且没有可见自动化测试/实测证据。拒绝复制和导入。"
---

# 候选评估：caravanglory/cocos-mcp-server

README 描述面向 Cocos Creator 3.8.x，包含场景、节点、组件、Prefab、项目、调试、资源、截图和工具开关。核心源码确认它是嵌入编辑器的本地 HTTP MCP server，默认监听 `127.0.0.1`。

但仓库无 LICENSE、无测试目录/CI workflow，最近更新停留在 2026-02-26；能力与 Funplay、Harady 两个较新 MCP 插件高度重叠。无法证明可合法再分发，也没有足够独特增量。结论：拒绝导入，仅在检索记录中保留来源。