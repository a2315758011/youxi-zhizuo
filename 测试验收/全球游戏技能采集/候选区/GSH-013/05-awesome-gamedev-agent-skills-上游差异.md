# 已有来源更新差异：awesome-gamedev-agent-skills

~~~yaml
type: EXISTING_SOURCE_UPDATE
task_id: GSH-013
local_source_path: 外部专业技能库/awesome-gamedev-agent-skills/
local_pinned_commit: 93d39af1870675611f2542b4aa417cd42b2314a0
local_sync_date: 2026-12-02
upstream_repository: gamedev-skills/awesome-gamedev-agent-skills
upstream_current_commit: b673603e9cbb12c02bf8efe8f21881bbfeeae2e5
upstream_commit_date: 2026-12-15T03:24:57Z
license: Apache-2.0 (local mirror contains LICENSE and NOTICE)
recommendation: REGISTER_ONLY
proposed_followup_task: GSH-021-AGDS-UPSTREAM-SYNC-2026-12-15
~~~

## 1. 结论

这不是新来源或新技能。本仓库已有该上游的 79 项技能固定版本镜像；当前上游 main 已比本地固定提交更新。GSH-013 范围内至少四份技能正文和对应 references 有实质变化。不得重复导入，也不应只替换这四个文件，否则会破坏“固定版本镜像”的版本一致性。

## 2. 版本差异

| 文件 | 本地镜像 SHA | 当前上游 SHA | 本地/上游行数 |
|---|---|---|---|
| camera-systems/SKILL.md | df9af28277ee78f21837f462438a09f86803dddd | dd67c959ad25aa3d922be9c533c76b3b8ee8aeea | 164 / 182 |
| camera-systems/references/follow-and-framing.md | f848145d86a183aabec544cb0d88307325f03dce | c7d414c0563ee054ce6543b47a5d7dd18005ab9f | 101 / 107 |
| physics-tuning/SKILL.md | 4f22e28ebd21d74a40b52951a41f57c73a46d964 | 0eae2290cd40bf0d677675ee5ebcf822717fcd99 | 165 / 235 |
| physics-tuning/references/timestep-and-ccd.md | b689f435934d72394eb12d59b74a0a9e5a1f28bb | 80878ffd8074aef1f1288ba200c5c5e5549f8907 | 124 / 127 |
| audio-design/SKILL.md | 37996996f5d9fe438a43d39bfe58004dc0b1e6d8 | 2c1671f011ae42ed38decae740abfda294e6f5d5 | 191 / 223 |
| game-feel/SKILL.md | 3dafb5b3f2d9a56f9e9eb8c3bae1805800de6fda | a2bffff20e9f7d3d62bd48615b5af199d2b07c3a | 175 / 244 |

## 3. 有价值的新增内容

### camera-systems
- 将“clamp camera center”明确升级为 clamp viewport，处理 zoom 和 viewport size。
- 新增可复现的 30 FPS 与 144 FPS follow lag 对照。
- 增加 split-screen、cinematic blend/transition 和更完整的 group framing 说明。
- 更新 Godot 4.7、Unity 6.3 LTS/Cinemachine 3.1.8、PhantomCamera v0.12 版本说明。

### physics-tuning
- 从通用调参建议扩展到可执行验证：headless tunnel test、30/144 FPS rate probe。
- 补充固定步长、渲染插值、CCD、薄墙穿透、碰撞层矩阵的检查流程。
- 新增的测试代码目前以内嵌示例形式出现在 Skill 正文；本次未执行。

### audio-design
- 增加 Godot 4.7 AudioServer、AudioEffectCompressor sidechain、attack_us/release_ms、AudioStreamRandomizer、AudioStreamSynchronized、AudioStreamInteractive 和 bar-quantized transition 说明。
- 增加 Unity 6.3 Audio Random Container、AudioSettings.dspTime/PlayScheduled 等对应做法。
- 更明确地处理 beat boundary、pre-roll、音频流同步和资源释放。

### game-feel
- 新增 small/medium/large 反馈 tier。
- 改进重叠 hit-stop：一个时间所有者、延长 deadline、恢复原始 time scale，避免新 hit 反向加速已有慢动作。
- 使用 real-time/unscaled clock 处理 hit-stop，覆盖 Godot 4.7–4.8 和 Unity 6.3 LTS 的实现差异。
- 明确把视觉缩放放在碰撞体之外，避免反馈改变碰撞判定。

## 4. 去重和处理建议

- 以上四个技能均已存在于本地固定版本，不计入新候选数量。
- 不在 GSH-013 分支中改写正式技能或替换镜像文件。
- 建议由独立维护任务核验上游 79 项完整差异、Apache-2.0 LICENSE/NOTICE、所有相对引用和版本兼容，再整体更新固定版本镜像。
- 建议新任务 ID：GSH-021-AGDS-UPSTREAM-SYNC-2026-12-15。
- 本报告仅为差异记录；本次未复制上游文件，也未更新正式来源 README、技能目录或调度索引。
