# GSH-013-C003：Forgewright game-audio-engineer 评估

~~~yaml
candidate_id: GSH-013-C003
task_id: GSH-013
agent_id: GPT6-GSH-013-VFX-AUDIO-CAMERA-20261215
name: game-audio-engineer
upstream:
  repository: buiphucminhtam/forgewright
  url: https://github.com/buiphucminhtam/forgewright
  author: forgewright
  default_branch: main
  commit_or_version: skill version 2.0.0 / main commit 34c0c9e6f3514859995ce9109e1e529f0a5da313
  checked_at: 2026-12-15T13:54:54+08:00
license:
  type: UNKNOWN
  file: 未发现 LICENSE 文件；GitHub repository metadata license=null
  redistribution: UNKNOWN
target:
  engines: [Wwise/FMOD middleware, Unity Audio, Unreal Audio, Godot, Web Audio/engine-native audio]
  versions: [未声明精确引擎、middleware 或 Web Audio 版本]
  platforms: [依目标引擎和音频 middleware]
  agent_tools: [Forgewright skill/runtime；未找到独立通用 Agent 兼容矩阵]
dependencies:
  - 目标引擎音频系统
  - 如选择 Wwise/FMOD，需安装对应 middleware 和授权
  - 音频资产、混音总线和运行时事件集成
reviewed_files:
  - skills/game-audio-engineer/SKILL.md（720 行）
  - 关联 game-feel action card 引用
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/audio-design/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/engines/godot-audio/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/game-feel/SKILL.md
  overlap: HIGH
  unique_delta: 语音 voice admission、mute/accessibility fallback、AudioContext/node disposal、平台混音、音画同步和音频资源生命周期。
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands:
    - 本 Agent 未执行上游测试或音频播放测试
  actual_output:
    - 核心正文 720 行已读取；只发现对 game-designer/references/game-feel.md 的本地引用
    - 本次检索树中未发现与该 Skill 对应的独立自动化测试文件
  user_project_test: NOT_RUN
proposed_path: 外部专业技能库/forgewright/game-audio-engineer/（仅在获得明确许可证后）
sha256_manifest: []
unverified:
  - 许可证与再分发权利
  - Wwise/FMOD/Unity/Godot/Web Audio 的 API 版本和代码示例正确性
  - middleware 的付费/授权边界需按实际产品和项目规模核验
  - 未在任何用户游戏项目或目标设备试听/测试
~~~

## 1. 解决的问题

覆盖游戏音频设计文档、SFX catalog、空间音频、HRTF、遮挡/混响、Wwise/FMOD、动态音乐、环境音、mix/ducking、语音录制与处理、平台混音和音频交付。

## 2. 与现有库的关系

与 audio-design 和 godot-audio 高度重叠。现有 audio-design 已覆盖总线、dB、sidechain、动态音乐、SFX variation 和 beat sync；godot-audio 覆盖 Godot 的具体音频节点/流和播放实现。

## 3. 独特增量

本 Skill 额外强调 voice admission pooling、静音与无障碍回退、AudioContext/node disposal、移动端平台混音、AV sync 和音频资产交付结构。若获得许可，适合提取这些增量，而不是整份重复导入。

## 4. 版本与证据

Skill 声明 version 2.0.0，但没有给出 Wwise、FMOD、Unity、Godot 或 Web Audio 的精确版本矩阵。正文虽包含代码和检查清单，但本次没有找到与该 Skill 对应的自动化测试文件，也没有执行播放/性能测试。

## 5. 许可证与决策

仓库未声明许可证且没有找到 LICENSE。按仓库规则，不得复制原文、改写后再分发或把 references/脚本移入正式库。建议 REGISTER_ONLY，等级 C；只有权利人补充明确许可后，才继续审查版本、依赖和可复现测试。