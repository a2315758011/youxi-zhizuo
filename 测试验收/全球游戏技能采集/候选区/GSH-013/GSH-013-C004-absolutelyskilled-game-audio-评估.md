# GSH-013-C004：AbsolutelySkilled game-audio 评估

~~~yaml
candidate_id: GSH-013-C004
task_id: GSH-013
agent_id: GPT6-GSH-013-VFX-AUDIO-CAMERA-20261215
name: game-audio
upstream:
  repository: kareyanne/absolutelyskilled
  url: https://github.com/kareyanne/absolutelyskilled/tree/main/skills/game-audio
  author: AbsolutelySkilled fork; original parent dhruvjainin/absolute
  default_branch: main
  commit_or_version: skill version 0.1.0; fork latest commit 3b8a8bcb50e910420ed68389ea560c83aa2789a8 (2026-03-20)
  checked_at: 2026-12-15T13:54:54+08:00
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED
target:
  engines: [Unity, Unreal Engine, FMOD, Wwise, engine-native audio]
  versions: [未声明精确 Unity/Unreal/FMOD/Wwise 版本]
  platforms: [未声明]
  agent_tools: [Claude Code, Gemini CLI, OpenAI Codex, MCP（frontmatter 声明）；skills CLI]
dependencies:
  - Unity 或 Unreal 音频运行时
  - FMOD Studio 或 Audiokinetic Wwise（按项目选择）
  - npx skills CLI 用于安装
reviewed_files:
  - skills/game-audio/SKILL.md
  - skills/game-audio/evals.json
  - skills/game-audio/references/fmod-guide.md
  - skills/game-audio/references/wwise-guide.md
  - skills/game-audio/references/spatial-audio.md
  - skills/game-audio/references/adaptive-music.md
  - LICENSE
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/audio-design/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/engines/godot-audio/SKILL.md
    - GSH-013-C003（Forgewright game-audio-engineer）
  overlap: HIGH
  unique_delta: HRTF/ambisonics、FMOD/Wwise 配置指南、空间音频遮挡/混响和 adaptive music 参考。
recommendation: REJECT
quality_grade: C
verification:
  commands:
    - evals.json 含 14 个提示词断言；本 Agent 未运行 eval harness
  actual_output:
    - SKILL.md 与 4 份 references 已实际读取
    - 上游 fork 最近提交为 2026-03-20；父仓库 dhruvjainin/absolute 当前 main 中不存在 skills/game-audio 路径
    - 未发现上游实际执行 eval 的 CI 输出
  user_project_test: NOT_RUN
proposed_path: 不导入
sha256_manifest: []
unverified:
  - FMOD/Wwise 当前价格、授权和 API 版本未核验
  - HRTF/Meta Quest 3 相关表述由作者标注 VERIFY，未核验
  - evals.json 仅为测试定义，不等于已通过的测试结果
~~~

## 1. 解决的问题与增量

覆盖 event-driven audio、adaptive music、spatial audio、HRTF、ambisonics、FMOD/Wwise、bus hierarchy、ducking、SFX variation 和音频性能优化。相较 audio-design，它的独特部分是 spatial audio 和 middleware 操作指南。

## 2. 质量问题

- 正文要求首次回复必须以 🧢 开头，与本仓库技能调用规范无关。
- “团队大于一人就必须使用 middleware”属于过度绝对化的建议。
- “重复两次以上的声音都需要随机化”没有区分语义稳定的 UI/警告音与装饰性 SFX。
- FMOD/Wwise 价格/授权比较没有精确核验日期和官方来源。
- HRTF/Meta Quest 3 说明自身标记 VERIFY。
- 示例没有精确引擎/middleware 版本；14 项 eval 只定义关键词断言，未提供执行结果。

## 3. 来源维护性

该技能位于 fork，而不是父仓库的当前正式目录。fork 最后提交为 2026-03-20；父仓库 dhruvjainin/absolute 的 main 最新提交为 2026-10-26，但其 skills/game-audio 路径返回 404。无法证明该技能仍被上游维护。

## 4. 决策

虽然 MIT 允许再分发，但内容质量、版本准确度和维护证据不足，且已有 audio-design 覆盖大部分通用职责。本轮拒绝导入，等级 C。后续若需要空间音频，可优先从 FMOD、Wwise、Godot 和 Unity 官方文档建立有版本依据的自研补充，而不是直接复制该 Skill。