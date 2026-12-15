# GSH-002-C001：Funplay MCP for Cocos 评估

## B. 候选技能评估记录

- candidate_id：GSH-002-C001
- task_id：GSH-002
- agent_id：chatgpt-gpt6-gsh-002-cocos-20261215
- name：Funplay MCP for Cocos（含两个内置 Project Skills）
- upstream：https://github.com/FunplayAI/funplay-cocos-mcp
- author：Funplay；default_branch：main
- commit_or_version：v0.7.9；commit d76310bc650460235fbb96bb4a28a4f413c96e77（2026-12-07）
- checked_at：2026-12-15

### 许可证
- type：MIT
- file：https://github.com/FunplayAI/funplay-cocos-mcp/blob/main/LICENSE
- redistribution：ALLOWED（保留 2026 Funplay 版权与 MIT 条款）
- 本次不复制插件源码或内置技能。

### 目标与依赖
- engines：Cocos Creator
- versions：package.json 声明 editor >=3.8.0；具体工具/API仍需按目标编辑器补丁版本核验。
- platforms：Cocos Creator Editor；工具操作当前打开项目。
- agent_tools：MCP Streamable HTTP 客户端。README 列出 Claude Code、Cursor、Codex、VS Code Copilot、Trae、Antigravity、Pi、Kiro、Qoder、Kimi Code、OpenCode、CodeBuddy、DeepSeek Harness 等。
- dependencies：Cocos Creator 扩展；可选 npm stdio wrapper 要求 Node.js >=18。扩展内嵌 MCP Server；AI 客户端和模型服务另行安装。GitHub Release 更新需要网络，本地 MCP 调用不依赖插件提供外部模型服务。
- permissions/network：场景、节点、Prefab、资产、文件、输入、脚本执行等读写能力；execute_javascript 可在 scene/editor context 执行代码。默认安全检查不等于沙箱，必须按工具权限审阅。MCP 本地监听；更新器访问 GitHub。

### 实际阅读文件
README.md、LICENSE、package.json、CHANGELOG.md、lib/server.js、lib/javascript-safety.js、lib/path-safety.js、lib/project-instructions.js、lib/project-skill-references.js、lib/project-skills.js、test/server.test.js、test/javascript-safety.test.js、test/project-skills.test.js。

### 解决的问题与独特增量
- 将 Cocos 活动项目、Editor 实例、场景、节点、资产和运行时上下文暴露给 MCP 客户端。
- 通过 project-scoped endpoint / expected_context 固定目标项目与 Editor 实例，避免把任意响应服务器当成目标工程。
- 提供 scene/editor 两种 JavaScript 执行上下文、聚焦工具、工具配置档、资源/提示词、日志、截图、预览和输入模拟。
- 两个内置 Project Skills：funplay-cocos-mcp-workflow 与 funplay-cocos-ui-composition；references 覆盖 project readiness、project identity/input、Prefab/AssetDB 持久性、UI layout、Sprite importer、文本本地化、真实输入与图像到 Prefab。
- Project Skill 管理包含版本/哈希元数据、差异预览、备份/恢复；测试明确覆盖本地修改保护和更新备份。
- 与现有 hsiaozzz Cocos Creator Skill 的 API/生命周期/资源基础内容部分重叠；增量主要是 MCP 调用纪律、项目身份固定、真实输入证据和 Skill 管理机制。

### 去重
- related_existing_paths：外部专业游戏技能库/Cocos Creator Skill/SKILL.md；外部专业游戏技能库/Cocos Creator Skill/VERSION-ROUTING.md
- overlap：PARTIAL
- unique_delta：MCP 项目/实例身份固定、工具调用与回读、预览/输入证据、可保护用户修改的 Project Skills 生命周期。

### 建议
- recommendation：REGISTER_ONLY
- quality_grade：B
- proposed_path：如协调者批准，在来源索引登记为 Cocos Creator 3.8+ MCP 工具来源；不复制插件代码。仅当项目实际采用 Funplay MCP 时，再按需使用其内置 Project Skills。
- decision_reason：项目和测试结构较完整，MIT 许可证明确，版本与工具依赖可读；内置 Skill 有独特增量。但它本质是完整 Editor MCP 插件而非独立通用技能库，技能正文由插件代码生成且引用大量 Funplay 专属工具。脱离插件导入会产生无法执行的工具名与假能力；当前仓库没有该插件的本地运行/项目验证，因此只登记来源，不导入正式技能库。

### 验证记录
- commands：未执行 npm test / npm run check；未安装插件；未启动 Cocos Creator；未修改游戏项目。
- actual_output：已阅读 package.json 中 test=node --test、check=多文件 node --check 的定义；已阅读 server、path-safety、javascript-safety、project-skills 实现及测试断言。没有将源码断言冒充本地测试通过。
- user_project_test：NOT_RUN
- unverified：未在目标 Creator 3.8.x 工程安装/连接；未运行上游 Node 测试；未验证所有客户端一键配置；未在真实工程做场景写入、Prefab 持久性、真实鼠标输入与构建对照；工具数量以实际 tools/list 为准。
