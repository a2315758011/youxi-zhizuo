# GSH-014-C001｜Microsoft Xbox Accessibility Guidelines / GADPEG 评估

## A. 任务与候选
- candidate_id: GSH-014-C001
- task_id: GSH-014
- agent_id: GPT6-GSH014-GAME-ACCESSIBILITY-20261215
- 名称：Xbox Accessibility Guidelines（XAG）+ Gaming and Disability Player Experience Guide（GADPEG）+ Game Accessibility Workshop Toolkit（GAWT）
- 上游组织：Microsoft Xbox Research Accessibility Team
- 核查日期：2026-12-15
- 固定版本：XAG v3.2（2023-06-08 发布）；当前 docs.xbox.com 页面最后修改 2026-12-07；GADPEG 与 GAWT 页面最后修改 2026-11-11。
- 官方入口：https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines

## B. 解决的问题
为游戏策划、程序、UI、美术、音频和 QA 提供结构化的无障碍设计与验收依据。XAG 当前列出 23 个主题，覆盖文本、对比度、多通道提示、字幕/说明文字、音频、屏幕朗读、输入、难度、对象清晰度、触觉、导航、焦点、时间限制、视觉运动、光敏风险、交流、功能文档和心理健康等。GADPEG 从运动、视觉、听觉、认知、言语等玩家障碍类别反向组织问题；GAWT 提供工作坊流程与团队练习材料。

## C. 与本仓库现有能力的关系
最接近：
- `外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/game-ui-ux/SKILL.md`：已有响应式 UI、焦点导航、文本大小、颜色/对比度、减少动态效果的简要要求。
- `外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/input-systems/SKILL.md`：已有重映射、设备切换、hold/toggle、灵敏度等输入无障碍。
- `外部专业技能库/open-game-skills/skills/disciplines/game-localization/SKILL.md`：已有多语言排版、字幕字符串和字体 fallback。
本仓库尚无单独的游戏无障碍审查技能；来源索引中也没有完整 XAG/GADPEG 评估记录。

## D. 独特增量
1. 把字幕、音频线索、视觉线索、屏幕朗读、触觉、光敏风险、动态/镜头运动纳入统一的游戏功能验收。
2. 给每个指导项提供适用范围问题、目标区域、实现指导、受影响玩家和资源链接，适合转成可追溯测试项。
3. GADPEG 将“玩家障碍 → 辅助技术 → 对应指南”串起来，补足仅按 UI/输入组件组织的现有技能。
4. GAWT 提供从玩家访谈/面板到团队练习、功能映射和目标设定的协作流程。

## E. 版本、平台与依赖
- 目标：Xbox 游戏开发 / GDK / MGATS 测试流程；部分设计原则可作为其他平台游戏的参考，但不得把 Xbox 指南当作其他平台认证规范。
- 引擎：不限；具体 API、系统辅助功能和认证要求仍需按引擎/平台核验。
- 运行依赖：无通用运行时依赖。
- 平台专属依赖：MGATS 与 Xbox 开发者/认证环境；GAWT 下载资源需从 Microsoft Gaming for Everyone Product Inclusion Hub 获取。
- 付费/权限：未发现 XAG 页面要求购买；MGATS、Xbox 开发者项目和工作坊资源的实际访问权限需另行核实。

## F. 许可证与再分发
- 已检查页面未发现明确的开放内容许可证声明。
- Microsoft 页面可能包含平台专有示例、截图和第三方素材；本候选不复制正文、图像、视频或下载材料。
- 再分发：UNKNOWN / 未获明确授权。只记录官方链接和原创摘要。
- XAG 自述为最佳实践/设计和测试参考，不是法律合规清单；不得宣传为法律认证。

## G. 实际阅读文件/页面
- XAG Overview：https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines
- XAG 101 Text display：https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-101-text-display
- XAG 102 Contrast：https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-102-contrast
- XAG 103 Additional cues：https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues
- XAG 104 Subtitles & captions：https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-104-subtitles-captions
- XAG 107 Input：https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input
- XAG 112 UI navigation：https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-112-ui-navigation
- XAG 113 UI focus handling：https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-113-ui-focus-handling
- XAG 117 Motion & distractions：https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-117-visual-distractions-motion
- XAG 118 Photosensitivity：https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-118-photosensitivity
- GADPEG：https://docs.xbox.com/build/game-principles/accessibility/gadpeg
- Game Accessibility Workshop Toolkit：https://docs.xbox.com/build/game-principles/accessibility/accessibility-workshop-toolkit

未下载 GADPEG PDF、GAWT workshop zip；其文件内部内容未审阅。没有执行 MGATS 或平台测试。

## H. 证据与未验证
- 已验证：官方文档可访问；XAG 版本与页面更新时间可见；结构、适用范围和多个核心指南正文已逐页阅读。
- 上游证据：Microsoft 文档内容和示例；不是本仓库、用户游戏工程或真实玩家实测。
- 未验证：下载资源内容、MGATS 可用权限、Unity/Godot/Phaser/Cocos 的平台 API 适配、真实设备与玩家测试。

## I. 建议
- recommendation: PARTIAL_ADAPT
- quality_grade: C（来源内容已审阅，但页面未明确开放再分发许可；当前只做原创摘要与链接引用）
- 建议路径：`程序开发/游戏无障碍审查/SKILL.md`
- 采用方式：只采用原创的障碍审查流程和测试结构；不复制 XAG 原文、截图、GAWT 素材或 GADPEG PDF。将 XAG v3.2 作为 Xbox 平台参考，不设为所有游戏通用的强制阈值。
- 理由：对现有 UI/输入技能有明确增量，但许可证未明确，且尚无用户工程实测。
## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-014-C001
task_id: GSH-014
agent_id: GPT6-GSH014-GAME-ACCESSIBILITY-20261215
name: Microsoft Xbox Accessibility Guidelines / GADPEG / GAWT
upstream:
  repository: null
  url: https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines
  author: Microsoft Xbox Research Accessibility Team
  default_branch: docs.xbox.com-current
  commit_or_version: XAG v3.2; pages checked 2026-12-15
  checked_at: 2026-12-15
license:
  type: UNKNOWN
  file: no explicit content license found on reviewed pages
  redistribution: UNKNOWN
target:
  engines: [engine-neutral guidance]
  versions: [XAG v3.2]
  platforms: [Xbox; general design references only]
  agent_tools: [documentation reference; MGATS requires Xbox developer access]
dependencies: []
reviewed_files: [XAG overview, XAG 101, 102, 103, 104, 107, 112, 113, 117, 118, GADPEG, GAWT]
duplicate_check:
  related_existing_paths: [game-ui-ux/SKILL.md, input-systems/SKILL.md, game-localization/SKILL.md]
  overlap: PARTIAL
  unique_delta: full-game accessibility criteria, sensory alternatives, photosensitivity and disability-barrier mapping
recommendation: PARTIAL_ADAPT
quality_grade: C
verification:
  commands: []
  actual_output: [No install or build executed; official documentation pages reviewed]
  user_project_test: NOT_RUN
proposed_path: 程序开发/游戏无障碍审查/SKILL.md
sha256_manifest: [../SHA256SUMS.txt]
unverified: [content redistribution license, downloadable GADPEG/GAWT contents, MGATS access, user project tests]
decision_reason: Create original audit workflow only; do not copy Microsoft text, images, PDFs or workshop assets.
```
