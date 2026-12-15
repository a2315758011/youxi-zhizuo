# GSH-011 任务认领记录

```yaml
task_id: GSH-011
status: SUBMITTED
agent_id: GPT6-GSH-011-2D-ART-20261215
claimed_at: 2026-12-15T14:43:07+08:00
last_heartbeat_at: 2026-12-15T14:55:39+08:00
lease_expires_at: null
planned_delivery_at: 2026-12-15T18:30:00+08:00
scope:
  domains:
    - 2D sprite authoring and animation workflows
    - Aseprite / pixel-art animation automation and export
    - Spine 2D editor/runtime version-specific skill content
    - 2D asset interchange, canonical metadata and lossless validation
    - layered character parts, skeletal rigs, mesh weights, animation clips, atlases and runtime handoff
  excluded:
    - 3D character art and rigging
    - AI manga / short drama / video generation
    - engine-specific runtime integration owned by GSH-003 Unity, GSH-004 Unreal, GSH-005 Godot, GSH-006 Phaser and GSH-002 Cocos
    - duplicate import of existing ai-game-art-pipeline, spine-skeletal, pixel-animation, sprite-atlas and hd-sprite-sequence skills
    - unreviewed installers, network scripts, destructive sync scripts, user asset uploads or system changes
delivery:
  branch: agent/gsh-011-2d-art-animation-gpt6-20261215
  path: 测试验收/全球游戏技能采集/候选区/GSH-011/
  expected:
    - GSH-011-CLAIM.md
    - GSH-011-C001-至-Cxxx-候选评估.md
    - GSH-011-总结与交接.md
    - SHA256SUMS.txt
```

## 认领前检查

- main 任务矩阵中 GSH-011 的主题为 2D 美术与动画，边界为 Sprite、骨骼、Spine、像素动画、图集、分层资产和动画状态。
- GitHub 分支检索未发现 GSH-011 或 2D-art-animation 专属分支。
- 全部 PR 检索未发现 GSH-011 交付。
- 已确认现有能力：ai-game-art-pipeline、spine-skeletal、pixel-animation、sprite-atlas、sprite-catalog、hd-sprite-sequence、character-rig；本任务只找可验证增量。
- 用户要求采集/转换/入库保留原始资产功能与技术规格；尤其骨骼、表情、形态键、动画、材质、贴图、交互能力，不得静默删减。转换差异必须可追踪。
- 不修改 main、正式技能目录或其他 Agent 文件。


## 交付状态
- submitted_at: 2026-12-15T14:55:39+08:00
- 独立验收：等待中
- 任务租约：已释放
- 本 Agent 不得自行标记 ACCEPTED 或 MERGED
