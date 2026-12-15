# GSH-002-C004：ChrisLamDev/cocos-creator-debug-skills 评估

## B. 候选技能评估记录

- candidate_id：GSH-002-C004
- task_id：GSH-002
- agent_id：chatgpt-gpt6-gsh-002-cocos-20261215
- name：Cocos Creator Debug Skills（17 项）
- upstream：https://github.com/ChrisLamDev/cocos-creator-debug-skills
- author：Chris Lam；default_branch：main
- commit_or_version：commit 18cd3854c8dae009752389728677fcb119d915f0（2026-07-04）；index.json version 1.0.0
- checked_at：2026-12-15

### 许可证
- type：MIT
- file：https://github.com/ChrisLamDev/cocos-creator-debug-skills/blob/main/LICENSE
- redistribution：ALLOWED（须保留版权及 MIT 文本）

### 目标与依赖
- engines：Cocos Creator
- versions：README 声称 Creator 3.x、tested on 3.6+；若干条目具体写 3.8.8。
- platforms：主要 macOS；README 说明部分技能兼容 Windows。
- agent_tools：Hermes Agent、Claude Code、Codex、Cursor 及支持 Skills 的 Agent。
- dependencies：部分技能需要 Python 3、Cocos Creator CLI、TypeScript、浏览器工具；具体技能各异。
- permissions/network：包含 shell 命令和项目文件修改；个别技能含删除 scene/meta、清理 build/temp/library 的破坏性命令，不能直接运行。

### 实际阅读文件
README.md、LICENSE、index.json、skills/cocos-gray-screen-debug-flow/SKILL.md、skills/cocos-nirvana-rebuild-scene/SKILL.md、skills/cocos-standalone-test/SKILL.md、skills/cocos-creator-cli-build-debug/SKILL.md、skills/cocos-ts-compile-check-sop/SKILL.md。尝试读取 gray-screen 的 full-debug-flow.md、uuid-debug.md 与 CLI error-catalog.md，返回 404。

### 解决的问题与独特增量
- 灰屏/黑屏诊断、Scene JSON/UUID 排查、CLI build 故障、动态 UI、Scene 恢复、无 IDE 逻辑测试等具体问题。
- 某些条目记录特定项目遇到的故障症状，但 README 的“真实 bug”作者声明没有独立复现包、提交或用户工程测试证据支撑。

### 去重与质量问题
- related_existing_paths：外部专业游戏技能库/Cocos Creator Skill/SKILL.md；外部专业游戏技能库/Cocos Creator Skill/references/troubleshooting.md
- overlap：HIGH
- unique_delta：少量具体症状排查案例；但现有 troubleshooting 已覆盖一般排错，且候选文档质量风险高。
- 关键风险：
  1. cocos-nirvana-rebuild-scene 使用项目专属 MainScene、硬编码 UUID、路径和 bootstrapper 名称，不可移植。
  2. 该 Skill 指示删除 MainScene.scene / .meta，并 rm -rf build、temp、library；没有先备份、确认影响或要求用户批准。
  3. cocos-standalone-test 将 Cocos API/组件替换为 DOM/CSS，只能测抽离后的纯逻辑，不能证明 Cocos 场景、布局、输入、渲染或运行时正确。
  4. gray-screen 技能引用的 references 路径无法读取，存在断链。
  5. CLI build 技能包含 3.8.8 微信小游戏渲染 Bug 与模块裁剪建议，缺少对应官方 issue/commit/最小复现引用。
  6. cocos-ts-compile-check-sop 与现有 Cocos Skill 的 tsc 检查高度重复。

### 建议
- recommendation：REJECT
- quality_grade：C
- proposed_path：不导入。未来可针对单一已复现问题重写独立诊断条目，但必须去除项目专属 UUID/路径与危险命令，并补官方来源和最小复现。
- decision_reason：MIT 允许再分发不等于内容质量合格。现有重复较高，关键恢复技能含未经保护的删除操作，部分参考断链，且把 DOM 仿真与真实 Cocos 验证边界混淆。整体不适合作为可执行技能导入。

### 验证记录
- commands：未运行任何上游 shell、Python、Cocos build 或测试命令。
- actual_output：GitHub fetch 对上述 3 个 references 路径返回 NOT_FOUND/404；技能正文中的 rm、rm -rf 等命令仅审阅，未执行。
- user_project_test：NOT_RUN
- unverified：17 项技能其余 12 项未逐一阅读；README 声称的真实 bug 是否可复现；macOS 以外平台适配情况。
