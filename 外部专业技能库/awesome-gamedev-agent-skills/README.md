# Awesome GameDev Agent Skills（上游游戏开发技能库）

本目录保存第三方游戏开发 Skills 的固定版本镜像，供游戏资料库统一索引和按需调用。

## 来源与版本

- 上游：https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- 固定提交：`93d39af1870675611f2542b4aa417cd42b2314a0`
- 同步日期：2026-12-02
- 许可证：Apache-2.0，见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)
- 上游规模：79 项专业 Skills + 1 个 Router，覆盖 12 个引擎方向。

## 目录入口

- [统一技能路由器](router/SKILL.md)：识别项目引擎、任务类型并挑选最少技能。
- [引擎、任务与版本支持](docs/VERSION-SUPPORT.md)
- [安装与调用兼容性](docs/INSTALLATION.md)
- [Agent 兼容表](docs/COMPATIBILITY.md)
- [Skill 文件格式](docs/SKILL-FORMAT.md)
- [上游同步记录](UPSTREAM.md)
- `skills/`：引擎、游戏系统、游戏类型和发布工作流的原始技能正文。

## 技能分类

| 分类 | 数量 | 范围 |
|---|---:|---|
| 引擎技能 | 50 | Godot、Unity、Unreal、Phaser、PixiJS、three.js、Bevy、Roblox 等 |
| 通用游戏系统 | 15 | AI、美术资产、动画、存档、音频、UI、关卡、性能等 |
| 游戏类型 | 9 | RPG、塔防、卡牌、Roguelike、生存建造等 |
| 制作与发布工作流 | 5 | 快速原型、Game Jam、游戏文档、Steam、itch.io |
| **合计** | **79** | 由 Router 按项目与任务按需加载 |

## 本次新增

- `skills/unity/unity-build-size/`：Unity 构建体积分析、平台预算、GLTF/纹理资源检查与报告。
- `skills/workflows/game-docs/`：GDD、架构、功能规格与项目文档维护。

## 调用规则

1. 游戏开发任务先读取 [Router](router/SKILL.md)。
2. 根据项目实际配置识别唯一引擎，并核对 lockfile/编辑器版本。
3. 只加载当前阶段需要的最少技能，不要一次性加载全部 79 项。
4. 保留目标项目已有引擎与版本；技能基线不构成自动升级授权。
5. 第三方技能默认“已导入、未在具体项目验证”；执行脚本前先审阅内容与副作用。
6. 本目录与用户自编写的 [AI 游戏美术流水线](../ai-game-art-pipeline/SKILL.md) 并列互补，不覆盖自编写技能。

## 相关自有技能

- [AI 游戏美术流水线](../ai-game-art-pipeline/SKILL.md)：风格一致性、资产生产、处理和运行时交付。
- [2D 美术资产与运行时交付规范](../../程序开发/2D美术资产与运行时交付规范.md)
- [小游戏开发工作室技能](../../程序开发/小游戏开发工作室技能/SKILL.md)
- [专业游戏技能库来源与中文调度索引](../../程序开发/专业游戏技能库来源与中文调度索引.md)
