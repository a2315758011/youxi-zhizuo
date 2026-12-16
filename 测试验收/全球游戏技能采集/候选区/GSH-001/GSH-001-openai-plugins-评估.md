# 候选评估：OpenAI Plugins / Agent Plugins 分发模型

- Task: GSH-001
- Candidate: GSH001-C05
- Grade: B（官方新文档和仓库结构完整；未进行实际安装验收）
- Recommendation: REGISTER_ONLY（登记为 Codex/ChatGPT 分发层，不当作通用 Agent Skill 格式）
- Repository: https://github.com/openai/plugins
- Checked commit: `b81fd9eb0c96f5cfa06cab4479560bdec4c52592`
- Official packaging guide: https://developers.openai.com/plugins/build/plugins
- License: 无统一根 LICENSE；各 plugin 按自身 manifest/许可证文件确定。不能整库视为单一许可证。

## 1. 解决的问题
把一个或多个 Skills 与 MCP server 配置、资源和可选 hooks 打包成可安装插件，形成从单个 SKILL.md 到可分发能力包的上层结构。

## 2. 与本库现有能力的关系
本库已有 SKILL.md 和多来源索引，但没有统一插件 manifest、插件目录、marketplace catalog 和可安装分发层。Agent Skills 与 Agent Plugins 是不同层：前者描述工作流，后者把技能和连接器打包分发。

## 3. 独特增量
- 新式可移植布局：根目录 `plugin.json`、`skills/`、可选 `mcp.json`、assets。
- `extensions.com.openai` 放 OpenAI 特定 UI、已注册 MCP 映射和 hooks。
- `.codex-plugin/plugin.json` 仍兼容，但官方文档称它是 compatibility fallback；新包应使用根 `plugin.json`。
- ChatGPT 与 Codex 共用 universal plugin directory；repo/personal marketplace 可用 `.agents/plugins/marketplace.json` 管理。
- Marketplace 支持 Git ref/SHA pin 和本地测试。

## 4. 目标与依赖
- Host：ChatGPT Web/Desktop/Mobile、Codex Desktop/CLI 等官方支持面。
- 引擎：无关；适用于将游戏技能与引擎 MCP/资源工具一起分发。
- 依赖：plugin.json schema；若捆绑 MCP，需 MCP endpoint、transport、认证配置。
- 权限：MCP 连接需用户确认和授权；禁止把凭据或 client secret 放入 ZIP。
- 网络/付费：安装和远程 MCP 需网络；第三方 MCP 服务可能有独立费用。

## 5. 许可与再分发
- 仓库没有根级统一许可证；每个插件的 manifest 和 LICENSE 文件需逐项检查。
- 本轮不复制 plugin-creator 或其他插件内容，只记录格式与官方文档。

## 6. 实际阅读文件
- OpenAI Plugins 根 README 和递归文件树
- `.agents/skills/plugin-creator/SKILL.md`
- `.agents/skills/plugin-creator/references/plugin-json-spec.md`
- `plugins/game-studio/.codex-plugin/plugin.json`
- 官方 Build Skills 与 Package your plugin 文档

## 7. 测试与证据
官方文档提供本地 marketplace、安装和 CLI 操作流程。本 Agent 未创建/安装测试插件，也未连接 MCP。用户游戏工程实测：未进行。

## 8. 决策
仅登记为 OpenAI/Codex/ChatGPT 分发层。不要把 plugin manifest 混入普通 SKILL.md；也不要把插件目录等同于所有 Agent host 的通用插件格式。若未来需要跨客户端分发，应先验证 Agent Plugins schema 的实际兼容 host。

## 9. 未验证事项
- 同一插件在 ChatGPT、Codex Desktop、Codex CLI 的完整一致性。
- 新式根 plugin.json 与旧 `.codex-plugin/plugin.json` fallback 的迁移细节。
- 本库正式插件 marketplace 的维护成本。
