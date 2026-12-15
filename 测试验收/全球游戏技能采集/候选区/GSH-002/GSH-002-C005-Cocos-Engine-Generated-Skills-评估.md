# GSH-002-C005：kongshan001/cocos-engine-claude-skills 评估

## B. 候选技能评估记录

- candidate_id：GSH-002-C005
- task_id：GSH-002
- agent_id：chatgpt-gpt6-gsh-002-cocos-20261215
- name：Cocos Creator Engine - Claude Code Skills & Agents
- upstream：https://github.com/kongshan001/cocos-engine-claude-skills
- author：kongshan001；default_branch：main
- commit_or_version：commit 82a5d9c121c2d5b8375c65df6b9ca34ae748aadc（2026-03-28）；Project Skill Generator 1.0.0
- checked_at：2026-12-15

### 许可证
- type：UNKNOWN（README 只写 as-is，未找到 LICENSE 文件）
- file：根目录 LICENSE 返回 404
- redistribution：UNKNOWN
- 处理：禁止复制/改写/再分发上游技能正文，直至许可证明确。

### 目标与依赖
- engines：Cocos Creator Engine 源码模块
- versions：未固定 Cocos Creator engine commit/tag；README 仅指向当前 Cocos Creator Engine。
- platforms：引擎 TypeScript 模块知识；不提供运行时插件。
- agent_tools：Claude Code Skills/Agents；README 描述 /use-skill、/run-agent、/run-team，不能推断其他客户端原生兼容。
- dependencies：依赖 Project Skill Generator 的分析 JSON 和生成脚本；重新生成需读取完整引擎源码。
- permissions/network：生成过程需要本地引擎源码与 Python/生成脚本；本次未运行。

### 实际阅读文件
README.md、.claude/skills/animation/SKILL.md、VALIDATION_REPORT.md。尝试读取 LICENSE，返回 404。

### 解决的问题与独特增量
- 按 animation、core、physics、physics-2d、gfx、rendering、2d、3d 八个模块生成 Skills 和专家 Agent。
- 价值设想是让 Agent 按引擎源码模块获得领域上下文；但实际生成质量和可用性不足。

### 去重与质量问题
- related_existing_paths：外部专业游戏技能库/Cocos Creator Skill/SKILL.md；外部专业游戏技能库/Cocos Creator Skill/references/api-quick-ref.md
- overlap：HIGH
- unique_delta：模块级 Agent 路由和引擎源码模块目录视图；没有证明可复用的新增 API 实现。
- 关键风险：
  1. 示例 Skill 的导入示例为 import { AnimationClip, AnimationState } from 'animation'，不是正常 Cocos Creator 3.x 的 cc 模块导入方式。
  2. 代码示例明确写 Pattern usage examples would go here / Analyze actual code for specific implementations，说明真实示例并未提取。
  3. VALIDATION_REPORT 自承需要改进真实示例提取和深度分析；报告中的准确率/通过结论是生成器自评，不是独立 Cocos 项目测试。
  4. 362MB 引擎源代码分析的描述不能证明当前提交绑定了哪一个精确引擎版本。
  5. 未发现 LICENSE 原文；不能因 README 的 as-is 推断允许再分发。

### 建议
- recommendation：REJECT
- quality_grade：C
- proposed_path：不导入。若未来有价值，应以固定 Cocos Engine commit 为输入重新生成，并逐项人工核验 API、版本、真实示例与许可证。
- decision_reason：技能内容主要为自动生成的泛化模板，缺少真实实现示例；版本与许可证不明确，且存在错误 API 导入范例。现有 Cocos Skill 已覆盖更可靠的 API 与生命周期知识。

### 验证记录
- commands：未运行 Project Skill Generator；未克隆 362MB 引擎仓库。
- actual_output：读取的 Animation Skill 仅列出类名、函数名和模板说明；VALIDATION_REPORT 明确承认示例提取与深度分析待改进。
- user_project_test：NOT_RUN
- unverified：其余 7 个 Skill 与 8 个 Agent 未逐一审阅；上游是否存在另一个未被当前路径检出的许可证文件；与固定 Creator 版本的 API 一致性。
