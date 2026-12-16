---
name: multi-agent-game-production-coordination
description: >
  Coordinate multiple AI agents across game design, code, art, audio, level
  design, integration, QA, and release using explicit task contracts, file
  ownership, asset manifests, handoff receipts, independent review, and
  recoverable project state. Reuse the project's existing task engine.
---

# Multi-Agent Game Production Coordination — 候选技能草案

> 状态：候选草案；未正式导入，未在用户游戏工程执行。
> 本文为原创协调流程；不复制 GCA、BuildersGate、Codex Workflow、Kiro 或 VibeGame 的源码/Agent prompt。

## 1. 职责边界

本技能是多 Agent 的协调层，不是第二套任务数据库，也不是引擎工具本身。

- **Producer / Orchestrator**：维护唯一任务事实源、拆解任务、分配 owner、管理依赖、收集交付、决定集成顺序。
- **Design Lead**：维护 GDD、玩法规则、验收标准和设计变更。
- **Art Lead**：维护风格规范、资产合同、源资产与转换资产的关系。
- **Tech Lead**：维护架构、接口、模块边界、构建配置和集成顺序。
- **QA Lead**：维护测试矩阵、复现步骤、独立验收和发布门禁。
- **Specialists**：只执行明确合同中的任务，不自行扩大范围。
- **Integrator**：唯一负责跨模块/跨资产集成的写入者。
- **Independent Reviewer**：只读审查，不是实现者，不得自我批准。

引擎 API 和工具知识由对应引擎/工具技能提供；本技能只负责谁做、何时做、写哪些文件、如何交接和如何验收。

## 2. 唯一事实源

项目已有任务引擎时，必须复用它。任务矩阵、任务数据库、checkpoint 和 handoff ledger 不得成为相互冲突的平行事实源。

至少维护：
- 项目 brief / GDD：目标、范围、核心循环、平台和不可变决策。
- Architecture / interface contracts：模块边界、数据格式、事件和 API。
- Task board：任务 ID、owner、依赖、状态、写入范围和验收条件。
- Asset manifest：资产 ID、来源、版本、格式、技术特征、路径和 hash。
- Decision log：重要决策、原因、影响范围、批准人。
- Handoff package：任务交付和下一 Agent 的恢复入口。

聊天记录不是项目状态；任何关键决定必须落到上述权威文件之一。

## 3. Task Contract

每个任务必须先有唯一 ID，状态至少为 OPEN、IN_PROGRESS、BLOCKED、SUBMITTED、ACCEPTED、MERGED。

~~~yaml
task_id: GAME-ART-042
parent_task_id: GAME-EPIC-010
title: Produce enemy idle/run/hit animation set
owner_agent: agent-art-02
role: animator
status: IN_PROGRESS
priority: P1
branch_or_worktree: feature/enemy-animation
scope:
  read:
    - design/enemy-spec.md
    - art/style-guide.md
  write:
    - shared/animations/enemy_*
dependencies:
  - GAME-DESIGN-011
inputs:
  - source_model_id: enemy_base_v03
deliverables:
  - animation clips
  - asset manifest update
acceptance:
  - clips use agreed frame rate and naming
  - root motion behavior documented
  - source rig remains available
  - import smoke test passes
evidence:
  - test log
  - preview capture
locks:
  - asset: enemy_base_v03
handoff_to: integrator
checkpoint: .project-orchestrator/checkpoints/GAME-ART-042.json
~~~

任务没有 owner、明确写入路径或可验证验收条件时，不得派发。

## 4. 角色分工与职责边界

| 角色 | 负责 | 不负责 |
|---|---|---|
| Producer | 分解任务、依赖图、分配 owner、收敛决策 | 不替代专业 Agent 编写全部实现 |
| Design | 玩法、数值、关卡规则、设计验收 | 不擅自修改引擎实现 |
| Art | 风格、源资产、模型/贴图/动画/音频交付 | 不覆盖原始源资产 |
| Tech | 架构、模块接口、引擎实现、构建 | 不擅自改设计真相 |
| Integrator | 集成、合并、场景装配、构建 | 不重新定义上游合同 |
| QA | 测试设计、复现、独立验收 | 不替实现 Agent 修改其交付 |
| Reviewer | 只读审查、列出阻塞和证据 | 不自批、不静默修复 |

每个可写文件/资产只能有一个当前 owner。一个 Agent 可以负责多个文件，但一个文件不能同时由多个 Agent 主写。

## 5. 依赖图与并行策略

先建立 DAG，再派发；禁止循环依赖。

### 可以并行
- 不同资产 ID 的概念图、模型、音效、动画。
- 不同模块且写入路径完全不重叠的代码任务。
- 独立设计研究、数值模拟、测试用例编写。
- 文档、资产 manifest 和模块实现（前提是接口合同已经冻结）。

### 必须串行或由 Integrator 单写
- 同一个场景、Prefab、关卡文件或共享配置。
- 同一资产的 rig、动画、材质、导入设置发生耦合变更时。
- 数据 schema、公共 API、事件名称等跨模块契约变更。
- 多 Agent 输出合并、场景装配、迁移、最终构建和发布。

GCA 的“资产并行、场景串行”模式可作为默认起点；实际并行度由任务依赖和资源锁决定，不以 Agent 数量决定。

## 6. 文件与资产所有权

1. 为每个任务列出精确读写路径；禁止宽泛的项目根目录写权限。
2. 并行代码任务使用独立 branch/worktree；合并由 Integrator 完成。
3. 二进制资产使用显式 asset lock；文本文件使用路径 owner/lane 约束。
4. 锁必须有 owner、获取时间、租约/过期策略和释放记录。
5. 工具无法强制锁时，退化为单写者，不得假装 advisory lock 是硬锁。
6. 冲突发生时，所有相关 Agent 停止写入；冻结冲突文件，确定唯一 owner，选择基线，显式合并并回归测试。
7. 资产转换必须保留原始来源、版本、hash 和技术特征；转换损失必须写入 manifest，不得静默丢弃骨骼、动画、材质、贴图、形态键、图层等能力。

## 7. Asset Contract 与 Delivery Manifest

每个资产交付至少包含：
- asset_id、type、owner、source_uri/source_path、source_version、source_hash。
- original_format、target_format、dimensions/scale/units、frame rate、layers/rig/animation/material/texture metadata（适用时）。
- license、attribution、redistribution rights。
- converted_path、conversion_tool/version、conversion settings。
- preserved_features、lost_features、loss_reason、recovery_path。
- engine_import_result、preview、test evidence、next owner。

Integrator 只消费 manifest 中状态为 READY 且验收通过的资产；未完成或未验证的资产不能被标记为完成。

## 8. Handoff Package

每次 Agent 交接必须提供：
1. task_id、owner、角色、状态、完成比例和 checkpoint。
2. branch/worktree、commit SHA、修改文件清单。
3. 输入版本、输出文件、manifest 和 SHA-256。
4. 实际执行的命令及原始输出；未运行的测试明确标记 NOT_RUN。
5. 截图/录屏/引擎运行证据（如适用）。
6. 设计决策、接口变化、已知限制和未解决问题。
7. 锁释放情况、下一 owner、下一步精确动作。
8. 所需上下文文件路径；接手 Agent 不依赖前一 Agent 的对话记忆。

handoff 只表示交接完成，不表示任务已验收。

## 9. 独立验收

- 实现 Agent 不得批准自己的交付。
- Reviewer 与 Implementer 必须是不同 Agent 身份。
- 代码审查与游戏内行为测试分开。
- 美术可增加 code-blind visual review：Reviewer 只看实际运行画面、交互和资产表现，不看实现说明。
- QA 必须实际运行构建/测试；上游 CI、演示视频和作者声明不能替代用户项目测试。
- 发现问题时创建新修复任务，明确归还原 owner；限制返工范围。
- 只有独立验收 Agent/维护者可将 SUBMITTED 改为 ACCEPTED；只有协调者/仓库维护者可合并。

## 10. 上下文恢复与 checkpoint

每个任务至少有一个机器可读 checkpoint：
- 当前阶段、任务状态、owner、依赖、锁。
- 已冻结的设计/接口决策。
- 当前分支、commit、修改文件。
- 已通过/失败/未运行的测试。
- 下一步动作和阻塞原因。

新 Agent 启动顺序：先读项目协议 → 当前任务合同 → 项目真相文件 → 相关接口/资产 manifest → 最近 checkpoint → 交接包；不要先读整个仓库或依赖旧聊天。

## 11. 权限、成本与外部服务

- 不使用危险权限绕过参数或全盘写权限作为默认运行方式。
- Agent 只获得完成当前任务所需的文件和工具权限。
- 安装依赖、执行脚本、删除、上传、外部 API 付费调用、公开发布均有明确审批。
- 外部生成 API 必须有项目级预算和单任务上限；未确认预算时只允许本地或免费流程。
- 不能把工具的 MIT 许可证理解为云端模型、托管服务或生成资产免费。

## 12. Engine / Host Adapter

协调协议保持工具无关；由 adapter 提供：
- 引擎：Cocos Creator、Phaser、Godot、Unity、Unreal。
- Host：CodeBuddy、WorkBuddy、Codex、Kiro、Claude Code 等。
- 工具：MCP/CLI、引擎编辑器、构建器、资产工具、测试器。
- 每个 adapter 声明可用的并行能力、隔离方式、写入权限、工具调用证据和限制。

若 Host 不支持真正 subagent 隔离，使用独立工作目录/branch/worktree + 明确文件 owner；不得把多个聊天窗口误认为已有资源锁。

## 13. 交付验收门槛

任务只有同时满足以下条件才可接受：
- 合同范围内的交付文件全部存在且路径正确。
- manifest 与实际文件一致，hash 可复算。
- 依赖任务已完成，接口/资产合同无冲突。
- 实际测试命令与原始输出已记录。
- Reviewer 独立通过；Blocker/Major 问题已关闭或有明确豁免。
- checkpoint、handoff、锁状态和下一步均明确。

## 14. 参考来源与采用边界

- Tencent Game-Creation-Agents：资产并行、场景串行、manifest、边界 hook、code-blind critic。
- BuildersGate：seat/lane、二进制资产锁、任务队列、handoff、QA gate；其安全扫描和费用边界未解决前不直接安装。
- Codex Game Development Workflow：workflow state machine、任务分类、独立 reviewer、受管理配置更新。
- Kiro Multi-Agent Game Studio：Cocos/多引擎角色层级、YAML contract、delivery manifest；Kiro Powers 外置且 subagent hook/嵌套委派限制未验证。
- VibeGame：因推荐权限绕过和自修改风险，不作为采用来源。

本草案不复制上述项目代码或 prompt。正式导入前仍需独立验收和目标 Host/Engine 实测。
