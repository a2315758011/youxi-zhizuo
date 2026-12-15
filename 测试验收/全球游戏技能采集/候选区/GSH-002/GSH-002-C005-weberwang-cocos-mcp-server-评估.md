---
candidate_id: GSH-002-C005
task_id: GSH-002
agent_id: GPT6-GSH-002-20261215
name: Cocos Creator MCP Server Plugin (weberwang)
upstream:
  repository: weberwang/cocos-mcp-server
  url: https://github.com/weberwang/cocos-mcp-server
  author: MinkoWang
  default_branch: main
  commit_or_version: b9466908cea5c05c10fb6ed6ae420d271c1d9e38 / v1.6.0
  checked_at: 2026-12-15
license:
  type: NOASSERTION
  file: "No LICENSE file and GitHub API license=null"
  redistribution: UNKNOWN
target:
  engines: [Cocos Creator]
  versions: [">=3.8.6"]
  platforms: [Editor extension, stdio adapter]
  agent_tools: [Codex, OpenCode per README]
dependencies:
  - "Node.js >=18, npm, TypeScript 5.8"
  - "Network access to GitHub and npm registry for install/build/update"
reviewed_files:
  - README.md
  - README.EN.md
  - package.json
  - source/tools/project-build-tools.ts
  - source/tools/prefab-edit-save.ts
  - source/test/android-build-tools-test.ts
  - source/test/prefab-edit-save-test.ts
  - install.ps1
duplicate_check:
  related_existing_paths:
    - Funplay MCP for Cocos candidate
    - harady/cocos-creator-mcp candidate
  overlap: HIGH
  unique_delta: "新增 Creator 原生 Builder 导出任务、进度/日志查询、跨平台工程导出、Prefab 编辑模式保存回读校验、Codex/OpenCode 配置写入。"
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - "只读检查 README、package、Builder/Prefab source、tests 与 installer"
  actual_output:
    - "package.json version 1.6.0, editor >=3.8.6, no license metadata"
    - "GitHub repo metadata license=null; root tree has no LICENSE"
    - "installer uses GitHub API, downloads default branch archive, installs dependencies/builds in temp dir, then swaps plugin directory"
    - "installer removes pre-existing __new__ and __backup__ directories before/after swap; no installer execution performed"
  user_project_test: NOT_RUN
proposed_path: "程序开发/专业游戏技能库来源与中文调度索引.md（仅登记；禁止复制源码）"
sha256_manifest: []
unverified:
  - "未运行构建、tests 或 install.ps1。"
  - "无明确许可证，不得复制、修改或再分发代码。"
  - "未在 Creator 3.8.6+ 用户工程验证。"
decision_reason: "功能增量真实且源码/测试可读，但没有明确 LICENSE。不能因公开可见或有 README 就推定允许再分发。只保留来源链接供研究，不复制任何代码；安装脚本涉及网络下载、依赖安装和目录替换，本轮未执行。"
---

# 候选评估：weberwang/cocos-mcp-server

## 1. 独特能力

当前 v1.6.0，README 声明 Creator 3.8.6+。源码提供 Creator 原生 Builder 任务提交、状态与日志查询；`project_export_android_project`、`project_export_platform_project` 等平台导出；Prefab 编辑模式保存后通过 AssetDB URL、UUID 与根节点引用回读校验。测试源码覆盖参数验证、任务状态、Prefab 焦点切换与保存回读。

## 2. 许可证结论

GitHub 仓库元数据 `license=null`，仓库根目录未发现 LICENSE。按无许可证处理：**不得导入或再分发源码**。本报告只保留公开来源和功能摘要。

## 3. 安装风险

PowerShell 安装器会请求 GitHub API、下载默认分支源码、在临时目录安装依赖并构建，再把插件目录切换到项目扩展目录。脚本会删除旧的 `__new__` / `__backup__` 目录并执行目录替换。本轮没有运行安装器，也没有把 `irm | iex` 当成安全证据。

## 4. 建议

仅登记来源，不复制源码、不执行安装器。若作者补充明确许可证，再单独评估其 Builder 与 Prefab 保存功能是否比 Funplay/Harady 有足够增量。