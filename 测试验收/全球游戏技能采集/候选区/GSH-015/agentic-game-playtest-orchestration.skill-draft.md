---
name: agentic-game-playtest-orchestration
description: >
  Coordinate parallel AI agents to play a real game build toward distinct goals,
  isolate each session, capture reproducible evidence, validate reports, and
  aggregate findings without allowing test agents to modify the game.
  Use for exploratory playtesting, multi-agent QA, UX discovery, and balance
  observations; do not use as a replacement for deterministic unit/regression tests.
---

# Agentic Game Playtest Orchestration — 候选技能草案

> 状态：候选草案，尚未正式导入，也未在用户游戏工程验证。
> 本文为原创方法稿；没有复制 Playtester、Aura、Qaping 或商业工具的技能正文/代码。

## 1. 与现有技能的边界

- `game-qa`：定义测试层级、严重度、风险和报告分类。
- `gameplay-harness`：负责确定性时钟、语义输入、状态回放和可复现运行。
- `gameplay-validation`：负责游戏真实启动、输入、观察和通过/失败验收。
- `test-matrix`：负责需求/功能覆盖矩阵。
- `balance-design`：负责平衡目标、指标和调参依据。

本技能只负责多 Agent 探索试玩的编排、会话隔离、报告聚合和证据交接；不重写上述测试规则，也不让试玩 Agent 直接修复代码。

## 2. 核心约束

1. 一次构建，多组试玩；所有报告必须绑定相同 build/version/commit。
2. 每个 Agent 一个独立 session、存档、日志、截图目录和随机种子；禁止共享可写临时目录。
3. Agent 只玩、观察和报告；默认禁止修改源码、资产、配置、存档模板和测试脚本。
4. 自动汇总不是事实裁判；每个严重问题都必须回看截图/日志并尝试复现。
5. 多 Agent 重复报告提高优先级，但报告数量不等于真实影响；单个高严重度且可复现问题也必须保留。
6. AI 试玩不能替代真实玩家试玩，尤其不能单独判断“有趣、易懂、愿意继续玩”。
7. 不将 Agent 自述、作者演示或上游 CI 当作用户工程实测。

## 3. 预检：确定可观测、可控制、可复现

在启动并行试玩前，为目标游戏建立 profile：
- build 命令、启动命令、目标进程/窗口、分辨率、目标帧率。
- 输入映射：键盘、鼠标、手柄、触控或项目自定义动作。
- 初始场景、存档/重置方式、随机种子、难度和必要启动参数。
- 可观测信息：截图、日志、事件、状态快照；可选 Probe 暴露状态和事件。
- 每个试玩目标的成功条件、时间预算和停止条件。

如果无法安全重置游戏状态或不能确认目标窗口，先停止；不要让 Agent 在未知状态下注入输入。

## 4. 建立基线与 Smoke

1. 记录 Git commit、构建 ID、构建时间、引擎版本、平台和设备。
2. 只构建一次；所有 Agent 使用同一构建产物。
3. 运行单会话 smoke：启动、进入主场景、完成一条确定性动作、记录截图/日志、正常停止。
4. Smoke 失败时先修环境/配置，不启动 N 个 Agent。
5. 记录 CPU、内存、GPU、帧率和单会话资源成本，按实测容量决定并行数。

## 5. 分配目标与并行会话

每个 Agent 只拿一个具体目标，例如：
- 首次启动和教程是否可理解。
- 主循环是否能完成、玩家是否知道下一步。
- 资源获取/消耗、死亡、失败恢复和存档。
- 关键 HUD/交互反馈是否及时且一致。
- 边界条件、软锁、卡死、无效输入和异常场景。
- 指定难度/种子下的进度与挑战观察。

目标必须可观察、可测量、有时间预算。多个 Agent 可以覆盖同一目标，但需要不同种子或不同路线以降低相同路径偏差。

启动时为每个 Agent 生成独立会话路径、prompt、seed 和环境变量；在并行前检查没有共享 display/input lock、共享存档或共享文件。

## 6. Agent 试玩协议

Agent 每次关键动作记录：
- 观察到的屏幕/状态。
- 采取的动作与参数。
- 预期结果和实际结果。
- 游戏状态变化、事件、资源/目标进度。
- 截图、日志或视频证据路径。
- 若遇到问题，给出最短复现步骤、种子、时间点和发生频率。

禁止：
- 为了“修复”而修改游戏代码或资源。
- 删除/覆盖他人会话、日志或存档。
- 把不确定猜测写成确认 Bug。
- 在未授权时自动创建 Issue、PR、上传录像或修改线上数据。

## 7. 统一报告 Schema

每份报告至少包含：
- build/version/commit/platform/device/engine。
- session_id/agent_id/goal/seed/start/end/duration。
- outcome：completed / partial / blocked / crashed / inconclusive。
- findings：title、severity、category、confidence、repro_steps、expected、actual、frequency。
- evidence：截图、视频、日志、事件或状态快照的相对路径与时间点。
- player_questions：游戏目标、控制理解、困惑点、难度反馈；无法回答时明确标记。
- limitations：未覆盖内容、Agent 工具问题、环境问题。

报告先过 JSON Schema 和证据路径检查；缺少截图、种子或复现步骤的发现不能自动升为已确认问题。

## 8. 聚合与人工复核

1. 将报告按 build、目标和种子归组。
2. 对相似标题做候选去重，但保留所有原始报告和 session 引用。
3. 按严重度、复现性、影响面和跨 Agent 重复次数排序。
4. 对每个 Blocker/Major 打开原始截图、日志和状态；必要时在干净会话中重跑。
5. 把问题分类为 game / player / setup / harness / agent-tool；工具故障不能误报为游戏 Bug。
6. 记录无法复现、证据不足和 Agent 分歧，不强行给出单一结论。

## 9. 真人试玩与平衡分析

- AI Agent 适合探索路径、发现状态异常和重复性问题；不能代替真人对趣味、理解、挫败感和长期动机的判断。
- 需要玩家体验证据时，单独组织目标玩家试玩并记录参与者授权、设备、任务、问卷、访谈和隐私边界。
- 平衡问题要绑定种子、玩家策略、资源曲线、胜率/通关率、死亡/失败点和样本量；少量 Agent 试玩不能证明全局平衡。
- 如果只观察到“太难/太简单”，先拆成具体可测量的失败点和策略差异。

## 10. 证据包与交接

提交：
- build manifest（commit、构建参数、引擎/平台/设备）。
- smoke 结果和并行资源测量。
- 每个 Agent 的原始报告、session 元数据、动作/事件日志和必要截图。
- 聚合 summary、去重映射、人工复核记录和未验证事项。
- 不提交无关游戏日志、用户隐私、API keys、完整录屏或大体积存档；按项目政策处理。

交接给游戏 QA / 项目负责人：
- 已确认问题及最短复现。
- 待复核问题和证据缺口。
- 环境/工具问题。
- 下一轮目标、种子、预算和并行数建议。

## 11. 工具适配参考

- Playtester：开源 MIT 的多 Agent 并行试玩与 profile/probe/aggregate 参考；当前 coordinator skill 原生路径偏 Claude Code，其他 Agent 需适配。
- Aura Autopilot：MCP + 引擎插件参考；默认运行数据共享需关闭并审查服务端记忆同步，当前未发现 Cocos/Phaser adapter。
- Qaping：真人试玩服务和 Windows 本地输入回放参考；Rig provisioning 需要管理员权限和虚拟手柄驱动，不默认安装。
- GameDriver：商业 Unity/Unreal MCP 测试参考。
- Obvra：商业视觉黑盒 AI QA 参考，需审查录制上传和订阅成本。

## 12. 未验证事项

- 未在用户的 Cocos/Phaser/Windows 工程建立 profile 或 Probe。
- 未启动并行 Agent、未采集真实游戏试玩数据。
- 未测量并行资源上限、回放确定性或报告去重准确率。
- 未做真人玩家测试和正式平衡统计。
