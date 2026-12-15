# GSH-001-C004｜OpenAI 旧版 skill-creator 评估

```yaml
candidate_id: GSH-001-C004
task_id: GSH-001
agent_id: GPT6-GSH-001-AGENT-SKILLS-ECOSYSTEM-20261215
name: skill-creator (legacy Codex catalog copy)
upstream:
  repository: openai/skills
  url: https://github.com/openai/skills/tree/main/skills/.system/skill-creator
  author: OpenAI
  default_branch: main
  commit_or_version: 49f948faa9258a0c61caceaf225e179651397431
  checked_at: 2026-12-15
license:
  type: Apache-2.0 for this skill directory (repository root has no declared license)
  file: skills/.system/skill-creator/LICENSE.txt
  redistribution: CONDITIONAL (only this skill's own license was verified; do not infer a repo-wide license)
target:
  engines: []
  versions: [Codex-specific legacy catalog workflow]
  platforms: [Codex local skill environment]
  agent_tools: [OpenAI Codex; other clients not verified]
dependencies:
  - Python 3 for scripts
  - quick_validate.py imports PyYAML
  - init_skill.py imports the bundled generate_openai_yaml.py
reviewed_files:
  - README.md
  - skills/.system/skill-creator/SKILL.md
  - skills/.system/skill-creator/references/openai_yaml.md
  - skills/.system/skill-creator/scripts/init_skill.py
  - skills/.system/skill-creator/scripts/quick_validate.py
  - skills/.system/skill-creator/LICENSE.txt
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/docs/SKILL-FORMAT.md
    - tools/validate_game_repo.py
  overlap: PARTIAL
  unique_delta: "提供 Codex 专用 agents/openai.yaml UI 元数据、MCP 工具依赖声明和初始化脚本；但整个上游仓库已官方标记 deprecated。"
recommendation: REJECT
quality_grade: B
verification:
  commands: []
  actual_output: []
  user_project_test: NOT_RUN
proposed_path: "不导入；使用当前 OpenAI Build Skills 与 Plugins 官方文档"
sha256_manifest: []
unverified:
  - "未执行 Python 初始化器或校验器。"
  - "未对其全部模板、依赖和输出做实际生成测试。"
decision_reason: "openai/skills README 明确标记仓库已弃用，并要求新建/分发流程转向 OpenAI Plugins 仓库和当前 Build Plugins 文档。该 Skill 具有产品专属价值，但不应把旧仓库作为新跨 Agent 工作流来源。"
```

## 1. 解决的问题

帮助 Codex 用户设计、初始化和维护可复用 Skill，提供结构模板、自由度选择原则、附属资源目录、OpenAI UI 元数据和简单 frontmatter 验证。

## 2. 实际阅读与能力

- `SKILL.md`：介绍 Skill 的核心原则、自由度等级、标准目录、主文件与可选资源。
- `references/openai_yaml.md`：定义 `agents/openai.yaml` 的 UI 显示字段、默认 Prompt、图标、颜色和 MCP 依赖。
- `scripts/init_skill.py`：生成 Skill 目录、主文件和可选资源模板。
- `scripts/quick_validate.py`：用 YAML 解析检查 frontmatter 和字段长度/名称格式。
- Skill 目录附带 Apache-2.0 LICENSE.txt。

独特增量是 OpenAI 产品 UI 元数据和 Codex 生态工具脚手架；这不是 Agent Skills 通用标准，也不是游戏开发领域能力。

## 3. 上游状态与兼容性

`openai/skills` 根 README 明确写明该仓库已 deprecated，并建议新建 Skill 或 Plugin 使用当前 OpenAI Plugins 仓库及 Build Plugins 指南。不能因历史 Skill 仍可读取，就把旧仓库当作当前产品路线。

当前 OpenAI Build Skills 文档说明：独立 Skill 用于 ChatGPT 桌面、Codex CLI、IDE 扩展；Plugin 内 Skill 可分发到 ChatGPT Web、桌面和移动端。旧 `agents/openai.yaml` 仍是 OpenAI 产品专属旁车元数据，不能当作跨 Agent 标准字段。

## 4. 许可证与依赖

- 仓库 API 未声明根级 license。
- 被审阅的 skill-creator 目录有独立 Apache-2.0 LICENSE.txt。
- 只可在该 Skill 自身许可范围内评估复制，不能将它推断为整个 `openai/skills` 仓库的许可证。
- `quick_validate.py` 使用 PyYAML；本轮未读取完整依赖锁或安装配置。
- `init_skill.py` 引用同目录 `generate_openai_yaml.py`，单独复制入口脚本会断依赖。

## 5. 建议

**REJECT** 作为当前正式导入来源。不是因为 Apache-2.0 不允许再分发，而是因为上游仓库已被官方弃用，且功能可由当前 OpenAI 官方文档和新 Plugin 构建流程替代。保留官方文档链接即可。
