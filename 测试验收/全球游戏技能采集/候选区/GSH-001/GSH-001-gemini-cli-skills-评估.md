# 候选评估：Google Gemini CLI Agent Skills

- Task: GSH-001
- Candidate: GSH001-C07
- Grade: B（官方实现和命令文档明确；当前产品可用性存在版本/商业策略变化）
- Recommendation: PARTIAL_ADAPT（吸收目录兼容与用户确认机制；先核验可用 CLI 产品）
- Docs: https://geminicli.com/docs/cli/skills/
- Repository: https://github.com/google-gemini/gemini-cli
- Checked commit: `a637190d501a37d2d25982944c2454512a9c1fee`
- Repository license: Apache-2.0

## 1. 解决的问题
为 Gemini CLI 提供可发现、按需激活的 Agent Skills；支持内置、扩展、用户和工作区多层来源。

## 2. 与本库现有能力的关系
本库来源索引已记录部分 Gemini CLI 生态，但尚未把官方技能路径、优先级、安装命令和授权机制整理成统一适配表。

## 3. 独特增量
- 工作区路径 `.gemini/skills/` 与通用别名 `.agents/skills/`；用户路径 `~/.gemini/skills/`、`~/.agents/skills/`。
- 通过 `activate_skill` 激活，加载前展示技能用途和目录访问范围，需用户同意。
- `gemini skills install` 支持 Git 仓库/本地路径；`--path` 选择子目录；`--scope` 区分 user/workspace。
- `--consent` 可跳过交互确认，不应作为默认自动化参数。

## 4. 目标与依赖
- 引擎：无关；适用于游戏技能库。
- Host：Gemini CLI。
- 依赖：Gemini CLI 安装和可用的认证/模型服务；需要 Git/网络才能从仓库安装。
- 权限：技能激活时用户批准目录访问；技能可能携带脚本。
- 版本/可用性风险：官方技能文档最后更新 2026-04-30；当前仓库 README 对 Gemini 4 之后的 CLI 支持和可用套餐有新的限制说明，产品路径需复核。不能把旧 CLI 文档等同于当前所有 Gemini 产品都可用。

## 5. 许可与再分发
Gemini CLI 仓库代码 Apache-2.0；官方文档仅作为引用，不复制文档正文。本轮未复制上游代码。

## 6. 实际阅读文件
- 官方 Agent Skills 文档（Discovery tiers、consent、install、scope）
- `google-gemini/gemini-cli/README.md`
- `google-gemini/gemini-cli` 当前 main 递归树和 LICENSE

## 7. 测试与证据
官方文档提供目录、命令和授权流程。本 Agent 未安装 Gemini CLI，也未执行 `gemini skills install`。用户游戏工程实测：未进行。

## 8. 决策
建议将 `.agents/skills` 纳入跨 Agent 兼容路径清单，并保留“激活前授权”的安全原则；暂不建议为了技能功能单独安装 Gemini CLI，先核验用户实际可用的 Gemini 产品与套餐。

## 9. 未验证事项
- 当前 Gemini CLI 在非企业账号上的可用性与模型支持。
- Antigravity CLI 是否支持同一 Agent Skills 规范；本轮未找到足够官方证据。
- Windows 本地 CLI 安装和技能安装实测。
