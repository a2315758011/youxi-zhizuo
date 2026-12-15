# GSH-001-C002｜skills-ref 官方参考验证库评估

```yaml
candidate_id: GSH-001-C002
task_id: GSH-001
agent_id: GPT6-GSH-001-AGENT-SKILLS-ECOSYSTEM-20261215
name: skills-ref
upstream:
  repository: agentskills/agentskills
  url: https://github.com/agentskills/agentskills/tree/83021e2be457a9b6679148719c1f6074f0ad975e/skills-ref
  author: Agent Skills Project
  default_branch: main
  commit_or_version: 83021e2be457a9b6679148719c1f6074f0ad975e / 0.1.0
  checked_at: 2026-12-15
license:
  type: Apache-2.0
  file: skills-ref/LICENSE
  redistribution: ALLOWED (subject to Apache-2.0 notices and modification marking)
target:
  engines: []
  versions: [Python >=3.11]
  platforms: [Windows, macOS, Linux]
  agent_tools: [Agent Skills authoring and validation pipelines]
dependencies:
  - Python >=3.11
  - click >=8.0
  - strictyaml >=1.7.3
  - development only: pytest >=7.0, ruff >=0.8.0
reviewed_files:
  - skills-ref/README.md
  - skills-ref/pyproject.toml
  - skills-ref/src/skills_ref/validator.py
  - skills-ref/src/skills_ref/parser.py
  - skills-ref/tests/test_validator.py
  - skills-ref/LICENSE
duplicate_check:
  related_existing_paths:
    - tools/validate_game_repo.py
    - 外部专业技能库/awesome-gamedev-agent-skills/docs/SKILL-FORMAT.md
  overlap: PARTIAL
  unique_delta: "严格 YAML 解析、字段允许列表、name 与父目录匹配、字符长度和兼容性字段检查；现有仓库验证器目前未覆盖。"
recommendation: PARTIAL_ADAPT
quality_grade: B
verification:
  commands: []
  actual_output: []
  user_project_test: NOT_RUN
proposed_path: "后续任务 GSH-021：仅在现有 tools/validate_game_repo.py 中实现经确认的验证规则，不 vendoring skills-ref"
sha256_manifest: []
unverified:
  - "未安装 skills-ref；未运行其 pytest。"
  - "官方 README 明确该库仅用于演示，不适合作为生产依赖。"
  - "规范与参考实现对 Unicode name 字符集的表述存在需确认的歧义。"
decision_reason: "参考实现提供了当前仓库验证器缺失的检查规则，但官方声明其仅用于演示。应部分采用验证需求并在现有验证器中补齐测试，不直接引入新 Python 依赖或将其作为生产工具。"
```

## 1. 解决的问题

验证 Skill 目录与 `SKILL.md` 的 YAML frontmatter 是否符合 Agent Skills 规范，避免仅凭字符串存在就把格式错误的 Skill 标记为有效。

## 2. 代码审阅与独特增量

已实际阅读 validator、parser 和测试：
- 使用 StrictYAML 解析 frontmatter，缺少或错误 YAML 会返回 ParseError。
- 检查 `name`、`description` 非空和类型。
- 检查 name 长度、大小写、字符、连字符规则及父目录同名。
- 检查 description 长度 1,024 字符。
- 检查可选 `compatibility` 长度 500 字符。
- 检查 frontmatter 允许字段集合。
- 测试包含无效目录、缺失 SKILL.md、非法 name、过长 description、可选字段、Unicode 名称等用例。

与当前 `tools/validate_game_repo.py` 对比：
- 当前仓库检查器用正则检测 `name` 和 `description` 行，不做 YAML 语法解析。
- 不校验目录名与 name 一致、字符集、长度、可选字段和 compatibility 上限。
- 当前检查器还负责 README 技能数量、核心文档本地链接，这些职责不由 skills-ref 替代。

## 3. 依赖和风险

- Python >=3.11。
- 运行依赖：click、strictyaml。
- 开发依赖：pytest、ruff。
- 验证本地目录时不需要网络；安装包需要从 Python 包源获取依赖。
- 本轮没有执行安装或任何脚本。
- 官方 README 明确写明该库仅为演示用途，不建议生产使用；不应忽略此限制。

## 4. 许可

Apache-2.0，已核验 `skills-ref/LICENSE`。若未来复制代码，必须保留许可证、版权/归属声明，并按 Apache-2.0 对修改文件做显著修改标记。本轮不复制代码。

## 5. 重要规范差异

规范网页对 name 字符集写有 “Unicode lowercase alphanumeric characters (a-z)”；validator 和测试则明确接受中文、俄文等 Unicode 名称。不能只依据其中一处推断最终规则。建议 GSH-021 先将仓库 slug 政策明确为 ASCII lowercase kebab-case（与现有 221 项目录命名一致），并把这一政策作为仓库更严格的本地规则，而不是宣称规范本身已完全禁止 Unicode。

## 6. 建议

**PARTIAL_ADAPT**：只采纳验证规则和测试需求，不复制官方演示库，不新增 click/strictyaml 生产依赖。由独立任务在现有验证器中补充：
1. YAML 解析与错误定位；
2. 必需字段和类型；
3. name 规则与目录名一致；
4. description 与 compatibility 长度；
5. frontmatter 可选字段/扩展字段策略；
6. 现有 README 数量和链接检查的回归测试。
