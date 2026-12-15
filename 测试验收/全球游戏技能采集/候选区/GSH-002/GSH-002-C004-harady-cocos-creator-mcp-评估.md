---
candidate_id: GSH-002-C004
task_id: GSH-002
agent_id: GPT6-GSH-002-20261215
name: Cocos Creator MCP
upstream:
  repository: harady/cocos-creator-mcp
  url: https://github.com/harady/cocos-creator-mcp
  author: Yusuke Harada
  default_branch: main
  commit_or_version: a25ebd9952dbb766a0e77855befba509025d35da / v2.0.2
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED
target:
  engines: [Cocos Creator]
  versions: [">=3.8.0"; "compat fix verified by upstream for 3.8.3"]
  platforms: [Editor extension]
  agent_tools: [Claude Code, Cursor, Cline, other HTTP/stdio MCP clients]
dependencies:
  - "Node.js >=18 for build/test tooling; installed extension uses Creator embedded Node runtime"
  - "TypeScript 5.8, @cocos/creator-types 3.8.6, Vue 3.1, wasm-vips"
reviewed_files:
  - README.md
  - package.json
  - CHANGELOG.md
  - LICENSE
  - source/mcp-server.ts
  - source/tools/debug-tools.ts
  - source/tools/builder-tools.ts
  - source/tools/prefab-tools.ts
  - source/tools/scene-tools.ts
  - docs/design/tool-topology.md
  - test/scene-create-compat.cjs
  - test/resource-uri-compat.cjs
duplicate_check:
  related_existing_paths:
    - Funplay MCP for Cocos candidate
    - 外部专业技能库/Cocos Creator Skill/
  overlap: HIGH
  unique_delta: "约 73 Tools、12 MCP Resources、execute_editor_script、read_console、preview/video recording/game command control、357+ regression assertions；没有 Funplay 的内置多平台 Skills 管理与 CodeBuddy 一键配置。"
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - "只读检查 package、server/tool source、Builder/Prefab/Debug tools、compat tests"
  actual_output:
    - "package.json version 2.0.2, editor >=3.8.0, MIT"
    - "README 声明约 73 tools、12 resources、357+ regression assertions"
    - "CHANGELOG 记录 Creator 3.8.3 scene_create/UUID/resource URI 兼容修复"
    - "上游提供 test:compat；本 Agent 未执行"
  user_project_test: NOT_RUN
proposed_path: "程序开发/专业游戏技能库来源与中文调度索引.md（备选 Cocos MCP 实现）"
sha256_manifest: []
unverified:
  - "未运行 test:compat 或完整构建。"
  - "未安装到用户 Creator 工程。"
  - "README 中的 357+ assertions 是上游声明，不是本轮实测。"
decision_reason: "MIT 许可清楚、测试覆盖说明较完整，是高质量替代 MCP 插件。但与 Funplay 高度重叠，缺少内置 Skills 管理/CodeBuddy 配置，暂不重复导入。其 README 提供 dummy OAuth endpoints；只允许受信任 localhost 使用，不能误认为提供真实身份认证。"
---

# 候选评估：harady/cocos-creator-mcp

## 1. 解决的问题与能力

Cocos Creator 3.8+ 编辑器 MCP 扩展。README 列出约 73 个工具、12 个只读 MCP Resources、`execute_editor_script`、统一 Editor/Scene/Game Console、预览、截图、视频录制和 Game Command Control。

## 2. 核心源码与验证证据

已阅读 MCP server、Debug、Builder、Prefab 等核心实现，以及 package、CHANGELOG、README 和 LICENSE。上游声明 357+ regression assertions；`test:compat` 提供不依赖实时编辑器的 scene-create 与 resource URI 兼容检查。CHANGELOG v2.0.2 记录对 Creator 3.8.3 的 UUID、scene JSON 和资源 URI 修复。

## 3. 与 Funplay 的差异

两者都把编辑器能力暴露给 MCP，重叠度高。Harady 的特色是资源 URI、12 个 Resources、视频录制、游戏命令控制和较完整的回归测试说明；Funplay 的优势是内置项目 Skill 管理、多 Agent 客户端配置、CodeBuddy/DSH 适配和项目级连接身份。

## 4. 风险

README 说明提供 dummy OAuth endpoints 以兼容某些客户端；这不是身份认证。只允许 loopback 受信任环境，不得把它暴露到公网或不可信网络。

## 5. 建议

仅登记为备选实现，不与 Funplay 重复导入。若 Funplay 在目标 CodeBuddy 版本不兼容，可另开对比测试任务，在同一 disposable Cocos fixture 上比较工具调用、Prefab 保存、构建与回读验证。