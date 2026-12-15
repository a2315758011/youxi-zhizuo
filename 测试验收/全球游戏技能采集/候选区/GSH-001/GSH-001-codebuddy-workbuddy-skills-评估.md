# 候选评估：腾讯 CodeBuddy Code / WorkBuddy Skills

- Task: GSH-001
- Candidate: GSH001-C10
- Grade: B（腾讯官方文档详细；用户工作站未执行加载/权限测试）
- Recommendation: PARTIAL_ADAPT（建立腾讯宿主适配层，不污染通用 SKILL.md）
- CodeBuddy docs: https://www.codebuddy.cn/docs/cli/skills
- WorkBuddy docs: https://www.codebuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market
- CodeBuddy docs currently list: v2.191.1（这是文档导航所列版本，不代表用户本机版本）
- License: 官方文档未提供可复制再分发许可；仅引用和摘要，不复制正文。

## 1. 解决的问题
CodeBuddy Code 提供本地 Skills、插件、子代理、Hooks 和 A2A 产物交接；WorkBuddy 提供技能市场、上传 ZIP、安装/启停和跨设备用户配置同步。

## 2. 与本库现有能力的关系
本库需要同时服务通用 Agent Skills 和用户实际使用的 CodeBuddy/WorkBuddy。两者的宿主路径、权限、产物交接不同，不能仅以 Agent Skills 标准声明“完全兼容”。

## 3. 独特增量
- CodeBuddy 项目路径 `.codebuddy/skills/`，用户路径 `~/.codebuddy/skills/`。
- CodeBuddy 支持 `allowed-tools`、`context: fork`、`agent`、`hooks`、变量占位符和 `!command` 动态命令；allowed-tools 示例采用逗号分隔，不能假设与 Agent Skills 的空格语法完全一致。
- CodeBuddy 的 `$CODEBUDDY_ARTIFACTS` 可将生成文件声明为 A2A artifact，解决被其他 Agent 调用时产物无法回传的问题。
- 非内置 Skill 的 frontmatter hooks 默认不注册；只有显式启用 `allowUntrustedFrontmatterHooks` 才会放开。不要把它设为默认值。
- WorkBuddy 提供 Skill 市场/SkillHub、ZIP 上传、启停、使用量和安装量；从 `.agents` 等目录复制安装时保留原始 SKILL.md，不改源文件；启停状态在用户全局配置中同步。
- WorkBuddy 官方文档提醒第三方技能可能收集数据、调用外部 API、执行本地命令，安装前需审阅来源、权限和脚本。

## 4. 目标与依赖
- 引擎：无关；适用于本库游戏技能。
- Host：CodeBuddy Code CLI/IDE、WorkBuddy Desktop/Enterprise。
- 依赖：相应客户端和其工具权限；WorkBuddy 市场/上传需账号与平台网络。
- 权限：CodeBuddy skill 可执行 shell 和 hooks；WorkBuddy skill 按安装/启用权限执行。
- 精确最低版本：官方技能文档未说明所有字段的最低版本；frontmatter hooks 标记 Beta。

## 5. 许可与再分发
腾讯官方文档只用于引用；未发现授予文档正文再分发的许可。没有复制官方示例代码或技能文件。

## 6. 实际阅读文件
- CodeBuddy Code Skills 文档：目录、frontmatter、Shell、artifact、context fork、Hooks 和 admin-trusted 安全闸门
- WorkBuddy Skills Market 文档：市场、ZIP 上传、启停同步、第三方技能安全注意事项

## 7. 测试与证据
已实际打开并阅读两份腾讯官方文档；未在用户本机运行 `/skills`、加载 `.codebuddy/skills`、A2A artifact 或 Hook。用户游戏工程实测：未进行。

## 8. 决策
建议采用独立 CodeBuddy adapter：生成/安装到 `.codebuddy/skills`，只在该 adapter 中加入 CodeBuddy 专有字段；通用技能正文保持 Agent Skills 标准字段。对 WorkBuddy 提供 ZIP 导出，并保留来源 commit、license、SHA-256 和文件树。默认不启用非可信 frontmatter hooks。

## 9. 未验证事项
- 用户当前 CodeBuddy CN 实际版本和其技能路径是否与最新官方 CLI 文档完全一致。
- WorkBuddy 上传 ZIP 的最大大小、更新/版本锁定和文件夹保留细节。
- A2A artifact 在用户真实多 Agent 流程中的回传行为。
