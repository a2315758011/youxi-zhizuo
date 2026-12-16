# GSH-011-C002：img2game2d AssetIR 与 2D 资产流水线评估

## 候选元数据

- candidate_id：GSH-011-C002
- 来源：https://github.com/MrFaraidun/img2game2d
- 作者：MrFaraidun
- 固定 commit：aad3b73026eba631c47a3e674c98d048362cc6f0
- commit 日期：2026-09-10T11:25:33Z
- 许可证：Apache-2.0，根目录 LICENSE 存在。
- 版本注意：SKILL.md frontmatter 为 2.0.0；README、配置和 CHANGELOG 标记 3.0.0；仓库描述仍写 v2.0.0。可能是 Skill 版本与框架版本分离，但没有明确说明。
- 建议：REGISTER_ONLY
- 评级：C（架构增量明显，但静态审阅发现数据模型缺项和导出缺陷；未执行上游测试）

## 解决的问题与独特增量

提供 2D 游戏资产的多阶段生成、检查、图集和多引擎导出流水线。最有价值的不是 AI 生成，而是 AssetIR：包含来源、画布、图层、帧、动画片段、骨骼、骨骼约束、网格、顶点权重、碰撞体、材质、图集、诊断和 provenance 等结构化字段；另有 schema/validation/versioning/transforms 与转换测试。

这为现有 ai-game-art-pipeline 和 sprite-atlas 增加了“规范化资产中间表示 + 可验证转换”的架构参考。引擎 exporter 属于 GSH-002 Cocos、GSH-003 Unity、GSH-005 Godot、GSH-006 Phaser 的边界，本任务不采集或导入这些适配器。

## 目标环境与依赖

- Python 3.9+；依赖涉及 Pillow、NumPy 等图像处理包，仓库未提供清晰完整的锁定依赖清单。
- OpenAI Provider 需要 OPENAI_API_KEY 并会调用外部图像服务；Local/Stub Provider 可减少网络依赖。
- 公开树约 698 个文件、1 个 Skill、约 79 个脚本；整库复制会引入大量与本任务无关的工具和引擎 exporter。
- README 声称 51/51 tests。静态统计可见 forge/tests 和 tests 两组测试；pytest.ini 默认 testpaths 只包含 forge/tests，根 tests/ 下的测试不会由默认 pytest 自动发现。本 Agent 未运行测试。

## 实际阅读文件

- LICENSE、SKILL.md、README.md、CHANGELOG.md。
- core/asset_ir/types.py、schema.py、validation.py、versioning.py、transforms.py、converter.py。
- forge/stage2_spec/build_rig.py、forge/stage3_build/generate_frames.py、forge/stage4_review/validate_continuity.py、forge/stage5_atlas/pack_atlas.py、forge/stage6_export/export.py。
- forge/tests/test_all.py、tests/test_asset_ir.py、tests/test_converter.py、tests/test_transforms.py、pytest.ini、img2game2d.config.json。

## 与无损资产要求的差距

AssetIR 比单纯扁平化为 PNG 更好，但不能直接视为全功能无损交换格式：

- 没有专门的 BlendShape/MorphTarget/ShapeKey 结构。
- 没有完整建模 Spine Skin/Slot/Attachment、Draw Order、Deform Timeline、Event Timeline、Physics Constraint 等高级数据。
- MaterialIR 是有限字段集合，不等同于任意材质节点图、着色器参数和混合模式。
- 通用 AnimationCurve 可表达部分属性曲线，但不能证明能无损保存上述专有时间线和运行时语义。
- build_rig.py 主要按图层名称/位置生成启发式骨骼，不等于自动恢复原始 Rig。
- 因此，若将源工程转成 AssetIR，必须保存原始文件、源 hash、转换日志和丢失项清单；未经 round-trip 测试不得替代原始资产。

## 静态代码缺陷与测试证据边界

1. forge/stage5_atlas/pack_atlas.py 使用 atlas.paste(frame_img, position, frame_img)。独立 Pillow 行为复现显示，RGBA 源像素 (200,100,50,128) 经同图作 mask 后变为 (100,50,25,64)，半透明边缘会被再次乘 alpha。
2. 图集尺寸受 max_height 限制时，超出画布的帧会跳过 paste，但仍追加 frame metadata，可能生成指向空白/越界区域的条目。
3. forge/stage6_export/export.py 捕获单引擎导出异常后继续汇总并打印 Export complete；没有可靠的非零失败退出码，自动化可能把部分失败误判成功。
4. pytest.ini 的 testpaths 只指向 forge/tests；README 的 51 项测试统计包含根 tests/ 下的测试，默认 pytest 路径不能代表全部 51 项。
5. 本 Agent 只做了代码静态审阅和 Pillow mask 语义的独立小样本复现，没有运行上游代码或测试。

## 建议

REGISTER_ONLY：将 AssetIR 作为未来 2D 资产无损转换架构的研究来源，不复制整库、不导入现有正式技能。先建立独立任务，对形态键、Spine 高级时间线、材质图、图集 alpha/overflow、导出失败码做 round-trip 和回归测试，再决定是否局部适配。
