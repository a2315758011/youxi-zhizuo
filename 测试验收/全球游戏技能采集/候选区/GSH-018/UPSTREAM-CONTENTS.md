# GSH-018 C001 Game Dev Studio 候选源文件清单

- 上游：https://github.com/toilanguyen2910/game-dev-studio
- 固定 commit：df8c5490149456b5ed329c7f73b61ca5ac9110aa
- 版本：1.2.0（2026-09-21）
- 许可证：MIT；原始 LICENSE 已保留。
- 本候选包选择 37 个原始文件，围绕协作协议、角色、执行技能、模板和 Host 配置说明。
- 不复制：README.md（其中含大量安装/示例入口）、scripts/install/convert/list/validate、examples/godot、examples/unity、engine-refs、二进制和截图。

## 选择文件结构

- LICENSE
- AGENTS.md
- docs/collaboration.md
- docs/workflow.md
- docs/multi-platform.md
- agents/ 下全部 10 个角色定义
- skills/ 下全部 10 个 Skill 正文；入口保存为 SKILL.md.source
- templates/ 下全部 7 个 GDD/ADR/UX 模板
- studio-config/ 下 OpenClaw、Claude Code、Codex、Gemini、Cursor 五份 README

## 相对链接闭包

- docs/collaboration.md → docs/workflow.md
- docs/workflow.md → docs/multi-platform.md
- docs/multi-platform.md → docs/collaboration.md
- Skill 正文中的 game-design-doc section 文件名是生成目标，不是上游引用文件；architecture 的 on_[system]_[action](data) 是示例函数参数，不是相对文件链接。
- 不复制任何安装脚本或样例工程，避免将 Host 安装步骤误认为已在本机执行。
