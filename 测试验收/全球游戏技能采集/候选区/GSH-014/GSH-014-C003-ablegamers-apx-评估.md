# GSH-014-C003｜AbleGamers Accessible Player Experiences（APX）评估

## A. 任务与候选
- candidate_id: GSH-014-C003
- task_id: GSH-014
- agent_id: GPT6-GSH014-GAME-ACCESSIBILITY-20261215
- 来源组织：The AbleGamers Foundation
- 官方入口：https://accessible.games/accessible-player-experiences/
- 核查日期：2026-12-15；网站页脚版权标记 © 2022，页面未列出版本号。

## B. 解决的问题
APX 是以玩家体验和障碍为中心的游戏无障碍设计模式语言。它不要求团队先按诊断类别给玩家贴标签，而是从玩家无法输入、无法感知信息、无法完成挑战等具体障碍出发，寻找解决方案。共 22 个模式：12 个 Access Patterns 和 10 个 Challenge Patterns。

## C. 与本仓库现有能力的关系
- 与 `game-ui-ux`、`input-systems` 部分重叠：例如 Clear Text、Flexible Controllers、Same Controls But Different、Second Channel。
- 与 `tutorial-design`、`gameplay-validation`、`save-systems` 部分重叠：例如 Training Ground、Total Recall、Save Early Save Often。
- 不同点：现有技能主要按系统/实现任务组织；APX 将输入与信息接收作为 Access 基础，再把游戏挑战的灵活性单独组织为 Challenge。

## D. 独特增量
1. “障碍优先”而非“诊断类别优先”的设计思路，可用于策划阶段发现跨玩家群体的共同阻碍。
2. Access 与 Challenge 分层：先确保玩家能输入、接收信息，再考虑速度、记忆、精度、失败恢复、训练、跳过非核心挑战等玩法弹性。
3. 模式页面包含设计问题、解决方向、设计驱动因素和商业游戏实例，可支持团队讨论。
4. APX 由玩家反馈形成；AbleGamers 官方 APX 总览进一步说明了其 22 个模式和 Access/Challenge 两类结构：https://ablegamers.org/our-programs/accessibility-unlocked/apx/

## E. 版本、平台与依赖
- 目标：跨引擎游戏策划、UI、输入、音频、玩法设计和 QA。
- 引擎/平台：无专属引擎 API；概念可跨平台使用。
- 依赖：网页阅读；认证培训为额外课程，不是运行依赖。
- 付费：APX Practitioner Training / 卡片套装可能涉及商业购买；本轮不购买、不下载。

## F. 许可证与再分发
- 官方页面明确标注 © 2022 The AbleGamers Foundation Inc.；AbleGamers、Accessible Player Experiences 等为注册商标，All Rights Reserved。
- 未发现允许复制/改写/再分发模式正文的开放许可证。
- 再分发：NOT_ALLOWED / 未获授权。不得复制 APX 卡片、模式正文、图片或商标图形；只记录来源链接并用原创语言概括设计价值。

## G. 实际阅读页面
- APX overview：https://accessible.games/accessible-player-experiences/
- AbleGamers APX summary：https://ablegamers.org/our-programs/accessibility-unlocked/apx/
- Second Channel：https://accessible.games/accessible-player-experiences/access-patterns/second-channel/
- Clear Text：https://accessible.games/accessible-player-experiences/access-patterns/clear-text/
- Slow It Down：https://accessible.games/accessible-player-experiences/challenge-patterns/slow-it-down/
- Total Recall：https://accessible.games/accessible-player-experiences/challenge-patterns/total-recall/
- AbleGamers APX summary：https://ablegamers.org/our-programs/accessibility-unlocked/apx/
已阅读页面的设计问题、解决方向、设计驱动因素和示例结构；没有复制其原文或图像。

## H. 证据与未验证
- 已验证：22 模式结构和代表性模式正文可访问；官网明确说明其以玩家反馈为基础。
- 未验证：完整 22 模式逐项研究、培训课程实际内容、卡片套装许可、不同项目中模式的实际效果。
- 未在用户游戏工程做玩家研究或真人测试。

## I. 建议
- recommendation: REGISTER_ONLY
- quality_grade: C（来源真实、方法有价值，但官网明确保留版权/商标权，不能复制原文；本轮只审阅代表性页面）
- 建议路径：来源登记至 `程序开发/专业游戏技能库来源与中文调度索引.md` 的“已评估参考来源”区域。
- 理由：其“障碍优先 + Access/Challenge”方法适合融入本仓库自研无障碍审查流程，但不得把 APX 模式卡片或名称体系复制成第三方技能。
## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-014-C003
task_id: GSH-014
agent_id: GPT6-GSH014-GAME-ACCESSIBILITY-20261215
name: AbleGamers Accessible Player Experiences (APX)
upstream:
  repository: null
  url: https://accessible.games/accessible-player-experiences/
  author: The AbleGamers Foundation
  default_branch: website-current
  commit_or_version: 22 design patterns; page footer copyright 2022
  checked_at: 2026-12-15
license:
  type: All Rights Reserved (copyright/trademark notice)
  file: official site footer
  redistribution: NOT_ALLOWED
target:
  engines: [engine-neutral]
  versions: [current website]
  platforms: [all game genres]
  agent_tools: [design pattern reference]
dependencies: []
reviewed_files: [APX overview, AbleGamers APX summary, Second Channel, Clear Text, Slow It Down, Total Recall]
duplicate_check:
  related_existing_paths: [game-ui-ux/SKILL.md, input-systems/SKILL.md, tutorial-design/SKILL.md]
  overlap: PARTIAL
  unique_delta: barrier-first design and Access/Challenge separation
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands: []
  actual_output: [APX overview and four pattern pages reviewed]
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md#已评估参考来源
sha256_manifest: [../SHA256SUMS.txt]
unverified: [complete review of all 22 patterns, card/training license, player validation]
decision_reason: Valuable conceptual method, but the official site reserves copyright and trademarks; do not reproduce patterns or card assets.
```
