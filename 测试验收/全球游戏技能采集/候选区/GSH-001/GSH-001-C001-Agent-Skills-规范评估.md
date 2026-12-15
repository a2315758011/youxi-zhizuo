# GSH-001-C001｜Agent Skills 开放规范与治理评估

```yaml
candidate_id: GSH-001-C001
task_id: GSH-001
agent_id: GPT6-GSH-001-AGENT-SKILLS-ECOSYSTEM-20261215
name: Agent Skills Specification and Governance
upstream:
  repository: agentskills/agentskills
  url: https://github.com/agentskills/agentskills
  author: Agent Skills Project (GOVERNANCE.md adopted 2026-11-04; states planned establishment under LF Projects)
  default_branch: main
  commit_or_version: 83021e2be457a9b6679148719c1f6074f0ad975e
  checked_at: 2026-12-15
license:
  type: Apache-2.0 for code/specification; CC-BY-4.0 for documentation
  file: LICENSE and docs/LICENSE
  redistribution: CONDITIONAL (preserve the correct license for each file category)
target:
  engines: []
  versions: [Agent Skills open specification]
  platforms: [cross-platform]
  agent_tools: [Claude Code, OpenAI Codex, GitHub Copilot, CodeBuddy, Gemini CLI, Cline, others]
dependencies: []
reviewed_files:
  - https://agentskills.io/specification
  - https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/GOVERNANCE.md
  - https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/LICENSE
  - https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/docs/LICENSE
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/docs/SKILL-FORMAT.md
    - 外部专业技能库/awesome-gamedev-agent-skills/docs/COMPATIBILITY.md
    - 外部专业技能库/awesome-gamedev-agent-skills/docs/INSTALLATION.md
  overlap: HIGH
  unique_delta: "规范官方治理在 2026-11-04 增补；明确 Apache 规范/代码与 CC-BY 文档的许可分层；统一核心字段与实验字段边界。"
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands: []
  actual_output: []
  user_project_test: NOT_RUN
proposed_path: "不复制；在 GSH-001 生态地图中保留官方规范和治理链接"
sha256_manifest: []
unverified:
  - "未逐个验证所有客户端的每个规范字段实现。"
  - "未在用户游戏工程做真实 Skill 加载测试。"
decision_reason: "本仓库已有标准格式与兼容文档，当前核心格式已基于 Agent Skills；复制规范正文会产生重复维护与许可分层负担。建议仅登记官方规范、治理与许可证链接。"
```

## 1. 解决的问题

为跨 Agent Skill 定义共同目录结构、必需元数据、渐进披露和可选资源约定；减少每个 Agent 重新发明独立技能文件格式的成本。

## 2. 核心能力与独特增量

- 必需字段：`name`、`description`。
- 可选字段：`license`、`compatibility`、`metadata`、实验性 `allowed-tools`。
- 可选资源目录：`scripts/`、`references/`、`assets/`。
- 规定按需加载的基本思路：元数据 → Skill 主体 → 附属资源。
- 2026-11-04 的 Governance 文档将规范变更、维护者职责和项目决策机制明确化，并区分规范/代码与文档许可。

与现有仓库最接近的内容是 `awesome-gamedev-agent-skills/docs/SKILL-FORMAT.md`、`COMPATIBILITY.md` 和 `INSTALLATION.md`。现有文档已直接引用官方规范，故不存在值得复制的独特游戏开发 Skill。

## 3. 目标与依赖

- 游戏引擎：无。
- 目标对象：支持 Agent Skills 的 AI Agent、IDE 和 CLI。
- 运行依赖：无；实现端自行决定解析器和工具系统。
- 网络：查阅规范/客户端文档时需要网络；规范文件本身可离线存档。
- 付费服务：规范无强制付费要求；具体 Agent 产品的使用权限另行决定。

## 4. 许可与再分发

- 仓库 LICENSE：Apache-2.0，适用于代码和规范文件。
- `docs/LICENSE`：CC-BY-4.0，适用于文档（规范除外）。
- 不应将仓库根 LICENSE 自动套用到 docs 下所有内容。
- 本候选不复制原文，仅保留准确 URL、固定 commit 和非侵权性事实摘要。

## 5. 验证与未验证

- 已读取规范正文、治理文件及两类 LICENSE。
- 已与本仓库现有格式和兼容文档对照。
- 未在任何用户游戏工程执行 Skill 运行测试。
- 客户端字段支持差异见主报告兼容矩阵。

## 6. 建议

**REGISTER_ONLY**。正式目录不新增文件；后续更新时按固定 commit 对比官方规范和治理变更即可。
