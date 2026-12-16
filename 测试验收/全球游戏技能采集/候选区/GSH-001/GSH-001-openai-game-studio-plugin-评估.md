# 候选评估：OpenAI Game Studio 插件（游戏技能包）

- Task: GSH-001
- Candidate: GSH001-C06
- Grade: C（内容较完整，但无上游测试/用户工程实测，版本未锁定）
- Recommendation: REGISTER_ONLY（只登记，禁止整包重复导入）
- Source: https://github.com/openai/plugins/tree/main/plugins/game-studio
- Repository commit: `b81fd9eb0c96f5cfa06cab4479560bdec4c52592`
- Plugin version: `0.1.2`
- Manifest blob: `5e44d10c60c6415130c5f8442e60577be257979c`
- License: manifest 声明 MIT；已检查该插件目录 63 个文件，未发现 LICENSE/NOTICE 文件。再分发前需补齐许可文本/版权归属核验。

## 1. 解决的问题
为浏览器游戏提供入口路由和专用工作流，覆盖 Phaser 2D、Three.js、React Three Fiber、GLB/glTF 资产、UI 和浏览器 Playtest。

## 2. 与本库现有能力的关系
本库已有 `程序开发/小游戏开发工作室技能/SKILL.md`、`程序开发/自动化测试与真实游戏验收/SKILL.md` 和 2D 资产管线内容。Game Studio 默认 Phaser，3D 默认 Three.js/R3F；与本库的通用游戏工作室、自动化测试、sprite pipeline 有明显重叠。

## 3. 独特增量
- 9 个专用技能：game-studio、game-playtest、game-ui-frontend、phaser-2d-game、react-three-fiber-game、sprite-pipeline、three-webgl-game、web-3d-asset-pipeline、web-game-foundations。
- 浏览器游戏视觉 QA：Canvas/WebGL 截图、HUD/Playfield 分层、Pointer Lock、WebGL context loss、SpectorJS。
- Sprite pipeline 有实际 Python 脚本：`normalize_sprite_strip.py`、`build_sprite_edit_canvas.py`、`render_sprite_preview_sheet.py`，依赖 Pillow。
- 3D 资产流程偏向 GLB/glTF、压缩、LOD、Web 交付。

**分发格式补充：** 该插件当前只含 `.codex-plugin/plugin.json`，没有根 `plugin.json`；OpenAI 当前插件文档把它定义为兼容 fallback，新插件应使用根目录 portable manifest。因此它不是新式可移植插件布局的示例。

## 4. 目标与依赖
- 引擎：Phaser、Three.js、React Three Fiber；未明确精确版本。
- 平台：浏览器桌面/移动端；不是原生 Cocos/Unity/Godot 游戏运行时技能。
- 依赖：Pillow（sprite 脚本）；Playwright 或等价浏览器自动化；WebGL 调试可用 SpectorJS；具体版本未锁定。
- 权限/网络：脚本会读写本地图片并创建输出目录；浏览器测试需要启动本地游戏和浏览器环境。
- 上游没有提供可复现的用户项目测试报告或该插件自己的测试套件。

## 5. 实际阅读文件
- `.codex-plugin/plugin.json`
- `skills/game-studio/SKILL.md`
- `skills/game-playtest/SKILL.md`
- `skills/phaser-2d-game/SKILL.md`
- `skills/sprite-pipeline/SKILL.md`
- `skills/web-game-foundations/SKILL.md`
- `references/engine-selection.md`、`references/playtest-checklist.md`、`references/sprite-pipeline.md`
- 3 个 sprite Python 脚本
- 递归树确认 9 个 SKILL.md、63 个插件文件；插件目录没有 LICENSE/NOTICE。

## 6. 测试与证据
阅读了核心技能、必要 references 和脚本；未运行脚本，避免在未建立隔离测试环境前写入文件。未发现插件级自动化测试。用户游戏工程实测：未进行。

## 7. 决策
不导入完整插件。若后续专门评估浏览器游戏，可单独对 sprite normalization 和 WebGL visual QA 做差异化测试；必须先解决许可证文件缺失、依赖版本锁定和与本库现有技能的重复。  
建议新任务边界：只评估 sprite-strip normalization 与 browser visual QA 的增量，不重复导入 Phaser/Three.js 工作流。

## 8. 未验证事项
- Pillow 版本兼容和图片边界条件。
- Playwright/SpectorJS 的真实项目效果。
- 插件 MIT 声明缺少对应 LICENSE/NOTICE 文件的问题。
- 该路径最近一次提交为 2026-06-08（commit `cd0fccd4ed62dded584c16246685b232d7bfe7f6`），内容是 172 个插件的统一 patch-version/category 更新；此前 2026-04-21 的校验修复为 9 个技能补齐 `agents/openai.yaml`。因此 0.1.2 不代表 2026-12 的新功能版本，维护频率需持续观察。
