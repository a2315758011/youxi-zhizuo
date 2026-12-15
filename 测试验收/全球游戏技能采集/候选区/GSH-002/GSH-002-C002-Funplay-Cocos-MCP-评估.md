---
candidate_id: GSH-002-C002
task_id: GSH-002
agent_id: GPT6-GSH-002-20261215
name: Funplay MCP for Cocos
upstream:
  repository: FunplayAI/funplay-cocos-mcp
  url: https://github.com/FunplayAI/funplay-cocos-mcp
  author: Funplay
  default_branch: main
  commit_or_version: d76310bc650460235fbb96bb4a28a4f413c96e77 / v0.7.9
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED
target:
  engines: [Cocos Creator]
  versions: [">=3.8.0"]
  platforms: [Editor extension; game targets are not directly changed by this editor-only plugin]
  agent_tools: [Claude Code, Cursor, Codex, VS Code Copilot, Trae, Antigravity, Pi, Kiro, Qoder, Kimi Code, OpenCode, CodeBuddy IDE 4.0+ per upstream, DeepSeek Harness]
dependencies:
  - "Cocos Creator extension runtime"
  - "Node.js >=18 for package CLI/build/test tooling"
  - "MCP-compatible AI client"
  - "GitHub/npm network for release/update flows; no paid service stated"
reviewed_files:
  - README_CN.md
  - package.json
  - CHANGELOG.md
  - LICENSE
  - lib/skill-platforms.js
  - lib/client-config.js
  - lib/project-instructions.js
  - lib/project-skills.js
  - lib/project-skill-references.js
  - lib/javascript-safety.js
  - lib/path-safety.js
  - lib/server.js
  - test/skill-platforms.test.js
  - test/project-skills.test.js
  - test/client-config.test.js
  - test/project-isolation.test.js
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/Cocos Creator Skill/
    - 程序开发/专业游戏技能库来源与中文调度索引.md
  overlap: PARTIAL
  unique_delta: "不是纯 Skill，而是编辑器内嵌 MCP Server；额外提供项目身份隔离、39 core/106 full 工具、项目 Skills 管理、13 客户端目录适配、备份/差异/恢复、资源与构建流程。"
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - "源码与测试文件只读检查"
    - "官方 Cocos Store 版本与引擎要求核对"
    - "CodeBuddy 官方 MCP/Skills 配置路径核对"
  actual_output:
    - "package.json: version 0.7.9, editor >=3.8.0, license MIT, node >=18"
    - "上游 CHANGELOG: 0.7.8 新增 Creator Builder MCP 工具；0.7.9 修复 3.8.0 菜单与 Builder 运行时适配"
    - "test 目录存在 client config、skill platform、project isolation、project skills 等自动化测试文件；本 Agent 未运行"
  user_project_test: NOT_RUN
proposed_path: "程序开发/专业游戏技能库来源与中文调度索引.md（仅登记 MCP 工具源，不导入插件源码）"
sha256_manifest: []
unverified:
  - "未安装到任何 Cocos Creator 项目。"
  - "未执行 npm test / npm run check。"
  - "上游写明 CodeBuddy IDE 4.0+，但不能直接等同用户的 CodeBuddy CN v4.12.4。"
  - "官方当前 WorkBuddy Code IDE 5.0+ 文档说明用户级 MCP 配置为 ~/.codebuddy/mcp.json；上游 CodeBuddy 适配测试的是项目级 .mcp.json，具体版本/产品线兼容性需实测。"
decision_reason: "MIT 与测试结构清楚，编辑器自动化能力强，但它是完整 Cocos 编辑器插件，不是可直接导入的游戏 Skill。其内嵌 Skill 由 JS 模板生成，且 CodeBuddy 产品线/配置路径存在版本差异。本轮仅登记为候选工具，不复制或安装插件。"
---

# 候选评估：Funplay MCP for Cocos

## 1. 解决的问题

把正在运行的 Cocos Creator 项目上下文通过本地 MCP 暴露给 AI：场景、节点、组件、Prefab、AssetDB、日志、截图、预览、项目设置与 Builder 任务。它还提供内置项目 Skills 管理和多客户端配置。

## 2. 实际阅读与独特能力

- `lib/skill-platforms.js`：Codex、Claude Code、Cursor、VS Code/Copilot、Trae、Antigravity、Pi、Kiro、Qoder、Kimi、OpenCode、CodeBuddy、DSH 的 Skill 目录映射。
- `lib/client-config.js`：项目级 MCP 配置生成，支持 JSONC 保留与配置冲突检查。
- `lib/project-skills.js`：内置 Skill 状态、版本、manifest、备份、差异预览、恢复。
- `lib/project-instructions.js` / `lib/project-skill-references.js`：内嵌 Cocos MCP Workflow 与 Cocos UI Composition 两份 Skill 模板及按需 references。
- `lib/javascript-safety.js` / `lib/path-safety.js`：限制 shell、删除、越界路径与 home 目录写入。
- `lib/server.js`：MCP server、项目上下文与协议处理。
- 自动化测试文件覆盖 Skill 目录、CodeBuddy 配置、项目隔离、Skill 更新/备份等。

## 3. 与现有库关系

与现有 Cocos Creator Skill 是互补关系：现有 Skill 指导代码/场景开发，本插件把真实编辑器状态和编辑器操作提供给 Agent。它不是可直接复制到 `skills/` 的独立 SKILL.md 项目。

## 4. CodeBuddy 兼容性重点

上游 changelog 0.6.8 声明 CodeBuddy IDE 4.0+ 一键配置：项目级 `.mcp.json` 与 `.codebuddy/skills`。上游测试也断言项目根目录下 `.mcp.json` 与 `.codebuddy/skills`。

但当前腾讯官方文档对产品/版本区分更细：
- WorkBuddy Code IDE MCP 文档标注适用 IDE 5.0+，用户级配置为 `~/.codebuddy/mcp.json`。
- CodeBuddy Code SDK 文档列出项目级 `.mcp.json` 与 `.codebuddy/skills`。
因此，不能把“CodeBuddy IDE 4.0+”无条件等同于用户当前 CodeBuddy CN 4.12.4。安装前需针对实际产品构建、配置路径和 MCP 连接做实测。

## 5. 许可证、依赖与风险

MIT；Creator >=3.8.0；Node >=18 用于工具链；需要本地 MCP 客户端。上游官方 Cocos Store 页面列出 v0.7.9、Creator 3.8.0、免费、2026-12-07 发布。默认应保持 loopback；README 明确警告 wildcard/network host 可能暴露未认证编辑器能力。不要将 MCP 服务端口暴露到公网或不可信网络。

## 6. 建议

仅登记为 MCP 工具源，不导入整个插件源码。若以后需要从中提取 Cocos UI Composition Skill，应另开任务，只提取独立模板和完整 references，保留 MIT NOTICE，并先解决 CodeBuddy CN 的实际配置兼容问题。