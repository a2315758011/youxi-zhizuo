# GSH-002-C002：iEfoam/CocosMcp 评估

## B. 候选技能评估记录

- candidate_id：GSH-002-C002
- task_id：GSH-002
- agent_id：chatgpt-gpt6-gsh-002-cocos-20261215
- name：CocosMCP
- upstream：https://github.com/iEfoam/CocosMcp
- author：CocosMCP contributors；default_branch：main
- commit_or_version：commit 6f07e3855ad1a220fc1e203edef8b49581e2226d（2026-10-30）；package.json version 0.1.0（workspace 私有版本，非稳定发行版号）
- checked_at：2026-12-15

### 许可证
- type：MIT
- file：https://github.com/iEfoam/CocosMcp/blob/main/LICENSE
- redistribution：ALLOWED（须保留版权及 MIT 文本）
- 第三方 Cocos Creator、Spine、DragonBones、平台 SDK 等依赖各自遵循原许可证。

### 目标与依赖
- engines：Cocos Creator
- versions：明确适配基线 Creator 2.4.15 与 3.8.8；其他 2.x/3.x 不自动继承支持。文档称 3.x 大多数新增适配锁定 3.8.8。
- platforms：本地 Editor MCP；开发 Web Preview/runtime bridge。设备与 SDK 需单独验证。
- agent_tools：MCP Streamable HTTP 或 stdio 客户端。
- dependencies：Node.js >=24、pnpm 11.22.0；MCP SDK、Hono、AJV、Zod、TypeScript 等；需要对应 Cocos Creator 编辑器与项目。
- permissions/network：HTTP 仅绑定 127.0.0.1 并使用 Bearer token；任意项目代码与任意 Editor Message 需要显式 --allow-project-code。工具覆盖场景、节点、组件、Prefab、资源、运行时、输入、构建等。

### 实际阅读文件
README.md、LICENSE、package.json、docs/version-support.md、docs/capability-verification.md。

### 解决的问题与独特增量
- 将 Cocos Editor、资产、运行时、工作流与诊断能力作为可发现的 MCP 工具目录。
- 315 个能力入口、54 个功能模块；长尾能力通过 capability_search/describe/execute，而非把全部工具暴露给每个客户端。
- 版本适配分开记录 Creator 2.4.15 与 3.8.8，能力状态区分 source-only、unverified、contract-tested、adapter-tested、editor-verified、runtime-verified、device-verified。
- 提供 workflow plan/execute/status、operationId、场景快照/差异、资源引用检查、预览/输入/日志/构建任务。
- 文档明确“注册/实现/验证”分开统计；315 项不是 315 项已验证能力。

### 去重
- related_existing_paths：外部专业游戏技能库/Cocos Creator Skill/SKILL.md；外部专业游戏技能库/Cocos Creator Skill/VERSION-ROUTING.md
- overlap：PARTIAL
- unique_delta：版本化 MCP 能力目录、工作流编排、运行时状态/性能采样、证据级别和源码指纹机制。

### 建议
- recommendation：REGISTER_ONLY
- quality_grade：B
- proposed_path：来源索引中的 Cocos Creator MCP/工具链登记；若需实际集成，另建 GSH-017 子任务，避免把工具源码塞入 Skills 目录。
- decision_reason：能力面和版本边界记录详细，MIT 明确，独特增量大。但它是体量较大的完整 MCP 工具链，不是可直接导入的 SKILL.md。Node 24/pnpm 11 依赖显著；官方文档历史证据不等于当前源码或用户游戏验证。Creator 3.8.8 最近源码证据为 12/14，存在隐藏窗口输入后态未知与配方成功断言未通过；平台/设备仍未验证。应先在隔离工程评估安装和实际价值，不直接导入技能库。

### 验证记录
- commands：未运行 pnpm install、pnpm check、pnpm test、build 或 Cocos Editor。
- actual_output：package.json 声明 Node >=24、pnpm@11.22.0、pnpm check = typecheck → build → test → build。版本支持文档记录 2026-10-08 历史测试：333 项自动测试；最新源码 Creator 2 为 14/14、Creator 3 为 12/14。验收文档明确旧源码报告不能升级为 current-source 证据。
- user_project_test：NOT_RUN
- unverified：未安装依赖或拉取完整仓库；未在用户 Windows/Cocos 工程验证；未验证当前分支最新源码与文档历史证据指纹一致；未验证 Windows/移动设备/小游戏 SDK/真实 GPU 性能。
