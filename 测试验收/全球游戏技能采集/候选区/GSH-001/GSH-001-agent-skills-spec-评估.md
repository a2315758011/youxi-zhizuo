# 候选评估：Agent Skills 开放规范与 skills-ref

- Task: GSH-001
- Candidate: GSH001-C01
- Grade: B（无用户具体游戏工程实测，不得评 A）
- Recommendation: PARTIAL_ADAPT（采用规范约束；不直接把参考库作为生产依赖）
- Source: https://agentskills.io/specification
- Upstream: https://github.com/agentskills/agentskills
- Checked commit: `83021e2be457a9b6679148719c1f6074f0ad975e`
- Components: spec + `skills-ref` reference library
- License: source code Apache-2.0；`docs/` 文档 CC BY 4.0；`skills-ref` Apache-2.0。不得把两类许可混为一谈。

## 1. 解决的问题
统一 Agent Skill 目录、SKILL.md 元数据、渐进式加载和资源组织，使同一技能目录能被多个 Agent host 读取。规范规定至少包含 SKILL.md，可选 scripts/references/assets；name 1–64 字符、description 1–1024 字符、name 与父目录同名；allowed-tools 为实验性字段，支持差异明显。

## 2. 与本库现有能力的关系
本库已有 221 份左右 SKILL.md，并有 `tools/validate_game_repo.py`。该脚本检查 frontmatter 基础结构/字段存在性，但未覆盖 YAML 完整解析、规范字段白名单、name 与目录匹配、长度和 Unicode 规则。仓库根目录当前没有 `.agents/skills/` 统一发现目录。

## 3. 独特增量
- 官方跨 Agent 共同格式，而非某个模型厂商的专属提示词。
- 规范明确区分 metadata、正文和按需 references/scripts/assets。
- `skills-ref` 提供验证、读取属性和生成可用技能清单的参考实现。
- 规范明确指出 allowed-tools 仍属实验性，不能当作通用权限边界。

## 4. 目标与依赖
- 引擎：无关；适用于游戏开发技能目录。
- Host：Claude Code、Codex、GitHub Copilot、Gemini CLI、OpenCode、Grok Build 等实现。
- 运行依赖：规范本身无依赖；skills-ref 需 Python 环境及项目声明依赖（建议隔离安装）。
- 权限/网络：本地验证不需要网络；脚本执行权限由宿主决定。
- 精确引擎版本：不适用。

## 5. 许可与再分发
- `LICENSE`: Apache-2.0。
- `docs/LICENSE`: CC BY 4.0。
- `skills-ref/LICENSE`: Apache-2.0。
- 可在遵守对应许可证、保留版权/许可与修改声明的前提下复用代码或文档；本候选没有复制上游文件。

## 6. 实际阅读文件
- `docs/specification.mdx`
- `skills-ref/README.md`
- `skills-ref/src/skills_ref/validator.py`
- `skills-ref/tests/test_validator.py`
- `skills-ref/pyproject.toml`
- `LICENSE`、`docs/LICENSE`、`skills-ref/LICENSE`
- 当前仓库 `tools/validate_game_repo.py`、`程序开发/自动化测试与真实游戏验收/SKILL.md`

## 7. 测试与证据
上游仓库存在 validator 测试；本 Agent 阅读了测试和验证器源码，但没有执行上游脚本或测试。用户游戏工程实测：未进行。  
静态兼容风险已确认：本库现有 `程序开发/自动化测试与真实游戏验收/SKILL.md` 使用顶层 `version: 1.0.0`，而规范 validator 的允许字段仅为 name、description、license、allowed-tools、metadata、compatibility；直接套用会报未知字段。建议迁移到 `metadata.version`，或在本库自建兼容层后再全库启用。

## 8. 决策
建议采用规范作为新技能的默认作者约定；将 skills-ref 当作参考，不作为生产运行依赖。未来新增本库验证器时，吸收 name/description/目录匹配和许可检查，并先对现有 221 份文件做只读兼容审计。  
建议正式落点：现有 `tools/validate_game_repo.py` 的独立增强任务；本轮不修改该文件。

## 9. 未验证事项
- 未在所有目标 Agent host 上逐个安装/加载同一技能。
- 未执行 skills-ref 测试套件。
- 未完成现有全部 SKILL.md 的规范兼容扫描。
