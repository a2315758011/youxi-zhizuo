# GSH-011-C001：Spine-SKILL（Spine 4.3 动画制作）评估

## 候选元数据

- candidate_id：GSH-011-C001
- 来源：https://github.com/zxzAndyMAC/Spine-SKILL
- 作者：zxzAndyMAC
- 固定 commit：046495249897f5f4dcf16ee516f176d5f72d71d8
- commit 日期：2026-10-11T14:51:52Z
- 目标版本：Spine Editor 4.3.26；运行时应与编辑器导出版本匹配
- 许可证：MIT；LICENSE 明确覆盖技能说明和仓库文档。ASSET-NOTICES 另外排除示例美术资产。
- 建议：PARTIAL_ADAPT
- 评级：B（完整正文和 references 已审阅；上游记录一个可复核制作案例，但未在用户工程实测）

## 解决的问题与独特增量

这是面向 Spine 动画制作与交付的专用 Skill，不只是骨骼绑定说明。它提供：

- Spine 4.3 版本特性索引与 Editor 工作流。
- 动作节奏、预备/发力/回弹、呼吸、次级运动与镜头阅读。
- 动画、Rig、Skin、Attachment、约束、导出和运行时预览之间的交付检查。
- 编辑器工程保存、导出数据回读、HTML 预览与运行时播放核验。
- 常见错位、穿插、混合、循环、事件和交付问题的诊断记录。

现有 spine-skeletal 更偏向 Rig、网格权重、变形、绑定质量和技术审计；本候选偏向动画表演、Spine 4.3 Editor 操作与交付，两者可按职责拆分，不必合并成一个超长 Skill。

## 目标环境与依赖

- 目标：Spine Editor 4.3.26；具体 runtime 需与导出版本匹配。
- Agent：遵循 Agent Skills 目录约定的兼容客户端。
- 依赖：Spine Editor 项目、匹配版本的 runtime/导出器；不包含 Spine 二进制、付费运行时或引擎插件。
- 无可执行脚本；本轮没有安装或运行 Spine。
- Skill 正文 71 行；4 份 references 分别 47–56 行；另有 4,439 行的 4.3 中文手册作为索引引用目标。

## 实际审阅文件

- README.md、LICENSE、ASSET-NOTICES.md。
- skills/spine-animation/SKILL.md。
- references/editor-delivery.md。
- references/diagnosis-and-lessons.md。
- references/motion-and-rig.md。
- references/spine-4.3-feature-index.md。
- docs/Spine-4.3-complete-manual.zh-CN.md。
- 所有 Skill 引用的 4 份 references 和本地手册均存在；候选包完整保留这些依赖。

## 真实项目证据与限制

上游 diagnosis-and-lessons 记录一个 Hog Rider 风格角色的 v008 动画制作案例，提到原生导出、多个步态/呼吸阶段、项目重开和浏览器播放检查。这是作者/项目记录，不是用户游戏工程实测。ASSET-NOTICES 明确该示例是第三方 IP 的 fan art，不受仓库 MIT 许可覆盖。本候选包不复制任何示例图像、Spine 工程或动画资产，只复制文档与许可文件。

手册自述是对 Spine 4.3.26 的整理，不是 Esoteric Software 官方替代文档；功能和版本行为仍需回到官方文档及目标 Editor 验证。

## 与现有库的差异和建议

- 现有 spine-skeletal 已覆盖骨骼/权重/变形审计，但当前仓库中它引用的 references/source-elements.md、references/weighting.md、references/audit-contract.md 以及 scripts/bind_joint.py、audit_skin.py、measure_surface.py 未找到，存在本地引用闭包缺口。
- 本候选不能被宣称为修复了上述缺口；它补充的是 Spine 4.3 动画创作、Editor 操作和运行时交付。
- 建议正式路径：外部专业技能库/open-game-skills/skills/2d/spine-animation/，与 spine-skeletal 明确分工。
- 建议采用方式：PARTIAL_ADAPT；保留当前 71 行 Skill 与 4 个 references，手册作为版本化参考，导入前增加本仓库要求的元数据、来源路由和验收标准。
- 候选包保留原始 MIT LICENSE 与 ASSET-NOTICES；不复制 fan-art 示例资产。

## 未验证

- 未在 Spine 4.3.26 Editor 中重新打开、导出、回读或播放案例。
- 未在用户工程的 Unity/Godot/Phaser/Cocos runtime 中验证版本兼容。
- 未对 4.3 中文手册逐条与官方文档做完整事实核验。
- 无 A 级证据。
