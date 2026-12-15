# GSH-013-C002：Forgewright game-asset-vfx 评估

~~~yaml
candidate_id: GSH-013-C002
task_id: GSH-013
agent_id: GPT6-GSH-013-VFX-AUDIO-CAMERA-20261215
name: game-asset-vfx
upstream:
  repository: buiphucminhtam/forgewright
  url: https://github.com/buiphucminhtam/forgewright
  author: forgewright
  default_branch: main
  commit_or_version: skill version 5.0.0 / main commit 34c0c9e6f3514859995ce9109e1e529f0a5da313
  checked_at: 2026-12-15T13:54:54+08:00
license:
  type: UNKNOWN
  file: 未发现 LICENSE 文件；GitHub repository metadata license=null
  redistribution: UNKNOWN
target:
  engines: [Three.js, Phaser 3/4, PixiJS, Canvas, Capacitor WebView, Unity, Unreal Engine 5, Godot 4, Roblox]
  versions: [Phaser 4.2.1; PixiJS v8; Unity 6000.0; Godot 4; Unreal 5; 其他 API 版本需逐项核验]
  platforms: [Web, mobile WebView, desktop/console/移动端由目标引擎决定]
  agent_tools: [Forgewright skill/runtime；未找到独立的通用 Agent 兼容矩阵]
dependencies:
  - Python 3 shader/flipbook validators
  - Bash temporal visual-review scripts
  - Forgewright shared protocols, root scripts, schemas and sibling skills
  - 目标引擎及真实设备 profiling 工具
reviewed_files:
  - skills/game-asset-vfx/SKILL.md
  - skills/game-asset-vfx/references/vfx-craft-and-antislop.md
  - skills/game-asset-vfx/references/procedural-shaders-and-flipbooks.md
  - skills/game-asset-vfx/references/profiling-and-acceptance.md
  - skills/game-asset-vfx/references/lifecycle-and-accessibility.md
  - skills/game-asset-vfx/references/art-and-recipes.md
  - skills/game-asset-vfx/references/glsl-studies-recipe-map.md
  - skills/game-asset-vfx/references/sources.md
  - skills/game-asset-vfx/references/web-rendering.md
  - skills/game-asset-vfx/references/unity.md
  - skills/game-asset-vfx/references/unreal.md
  - skills/game-asset-vfx/references/godot.md
  - tests/unit_tests/test_game_vfx_skill.py
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/open-game-skills/skills/disciplines/juice-vfx/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/game-feel/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/shader-programming/SKILL.md
    - 外部专业技能库/awesome-gamedev-agent-skills/skills/disciplines/create-game-assets/SKILL.md
  overlap: HIGH
  unique_delta: 多引擎 VFX 生产契约、事件 revision/generation/play-token 生命周期、独立 active admission cap、可访问性/减少闪烁降级、真实设备 p95/p99/热状态/overdraw 验收方法。
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands:
    - 上游测试文件：pytest tests/unit_tests/test_game_vfx_skill.py
    - 技能建议的 shader/flipbook 验证命令见正文
    - 本 Agent 未执行任何上游脚本或测试
  actual_output:
    - 已读取 test_game_vfx_skill.py；其断言覆盖路由正反例、包导出文件一致性、相对链接完整性和隔离安装
    - 未读取到本次可核验的实际 CI job 输出；不宣称测试通过
  user_project_test: NOT_RUN
proposed_path: 外部专业技能库/forgewright/game-asset-vfx/（仅在获得明确许可证后）
sha256_manifest: []
unverified:
  - 许可证与再分发权利
  - Forgewright 内部协议/脚本/兄弟技能的完整依赖闭包
  - 目标引擎 API 与版本声明需回官方文档复核
  - 未运行测试，未在用户项目或真实设备验证
~~~

## 1. 解决的问题

提供跨引擎实时 VFX 设计、实现、生命周期和性能验收方法。内容覆盖粒子、程序化 shader、flipbook、slash ribbon/trail、combat impact、combo/win celebration，并强调表现层只观察已提交的游戏事件，不得拥有伤害、奖励或模拟权威。

## 2. 与现有库的关系

与 juice-vfx、game-feel、shader-programming、vfx-generate、create-game-assets 有较高重叠。不是简单换名：它将 effect spec、事件 revision、scene generation、per-play token、active cap、资源所有权、Reduced Motion 和真实设备验收整合成更严格的交付契约。

## 3. 独特增量

- 区分对象复用池与 active concurrency cap，明确过载时 drop/coalesce 装饰性效果。
- 处理重启、后台恢复、场景切换、旧 callback、对象复用和 stale event。
- 把 VFX 关闭/取消/失败时的玩法与奖励正确性纳入验收。
- 用真实设备 CPU/GPU、p95/p99、thermal、overdraw 和重复生命周期证据评估，不用桌面 FPS 冒充移动性能。
- 包含 Phaser、PixiJS、Three.js、Unity、Unreal、Godot、Roblox 等分引擎参考。

## 4. 版本与依赖

技能声明 version 5.0.0。参考文件出现 Phaser 4.2.1、PixiJS v8、Unity 6000.0、Godot 4、Unreal 5 等版本边界。执行依赖包括 Python、Bash、Forgewright 内部共享协议/脚本和目标引擎工具。由于该仓库规模较大，本次只读取本任务相关 Skill、references 和测试文件，没有克隆或复制整个仓库。

## 5. 许可证与风险

GitHub 仓库 metadata 未声明 license，树中未发现 LICENSE。无许可证不等于允许复制、改写或再分发，因此禁止将正文、references、脚本或测试复制进正式库。只能记录来源 URL、版本和非侵权性事实摘要，等待权利人明确许可。

该技能链接到 Forgewright 的共享协议、animation-engineer、unity-shader-artist、unreal-technical-artist、根目录 scripts 和 schemas。其 glsl-studies-recipe-map 还固定引用 gokayfem/glsl-studies commit f5bfb61914e9eb20db411891d9414ac0b6b24b83（MIT），但该上游 VFX collections 缺少逐文件署名/credit 记录，原文建议只作技术参考、优先重新推导，不直接复制代码。只复制单个 SKILL.md 会造成依赖断链；即使未来获得许可，也必须先评估完整依赖闭包和嵌套第三方声明。

## 6. 决策

REGISTER_ONLY，等级 C。它是本轮最值得持续跟踪的跨引擎 VFX 研究来源之一，但许可证未知，不能复制。建议维护者先联系上游确认许可证，再决定是否建立完整包导入任务。