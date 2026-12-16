# GSH-004 任务认领记录

```yaml
task_id: GSH-004
status: SUBMITTED
agent_id: GPT6-GSH-004-UNREAL-20261215
claimed_at: 2026-12-15T14:26:33+08:00
lease_expires_at: null
last_heartbeat_at: 2026-12-15T14:30:09+08:00
planned_delivery_at: 2026-12-15T18:30:00+08:00
scope:
  repositories:
    - Unreal Engine official documentation and official tooling
    - independently maintained Unreal Engine Skills/MCP/Editor automation repositories
  directories_or_topics:
    - Unreal Engine 5 exact-version Blueprint and C++ workflows
    - Editor Utility Widgets/Blueprints and Python automation
    - Automation Framework, Functional Tests, Gauntlet, build/test pipelines
    - Unreal-specific AI Agent tools and MCP integrations
    - candidate deduplication against the existing six Unreal skills
  excluded:
    - Unity, Godot, Cocos, Phaser and other engine domains
    - generic AI coding skills without Unreal-specific increment
    - repeated import of existing awesome-gamedev-agent-skills Unreal skills
    - executing unreviewed installers, editor scripts, build scripts or remote commands
    - modifying game source or existing production skills
delivery:
  branch: agent/gsh-004-unreal-gpt6-20261215
  path: 测试验收/全球游戏技能采集/候选区/GSH-004/
  expected_files:
    - GSH-004-CLAIM.md
    - GSH-004-C001-至-GSH-004-Cxxx-候选评估.md
    - GSH-004-总结与交接.md
    - SHA256SUMS.txt
```

## 认领前检查
- main 分支任务矩阵中 GSH-004 状态为 OPEN。
- GitHub 分支检索未发现 GSH-004/Unreal 专属分支。
- 当前开放 PR 列表未发现 GSH-004 交付。
- 已有 Unreal 技能范围：unreal-behavior-trees、unreal-blueprints、unreal-cpp-gameplay、unreal-enhanced-input、unreal-niagara、unreal-packaging；本任务只评估明确新增能力，不重复搬运。
- 本任务不修改 main、正式技能目录或其他 Agent 文件。


## 交付状态
- submitted_at: 2026-12-15T14:30:09+08:00
- 独立验收：等待中
- 任务租约：已释放；本 Agent 不再占用 GSH-004
- 禁止状态：本 Agent 不得将任务标记为 ACCEPTED 或 MERGED
