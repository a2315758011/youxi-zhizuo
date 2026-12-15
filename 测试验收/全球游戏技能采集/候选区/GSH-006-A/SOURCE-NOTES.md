# Phaser 4.3.0 官方 Skills 来源说明

- 上游仓库：[phaserjs/phaser](https://github.com/phaserjs/phaser)
- 固定标签：`v4.3.0`
- 固定提交：`8ae5a21b1791f766c4778fe3b664603a4658a566`
- 发布日期：2026-12-10
- 上游分支：`master`
- 许可证：MIT；完整原始 `LICENSE.md` 已逐字保留。
- 归档位置：本目录 `Phaser4官方技能/`
- 归档文件：36 个上游文件，包含 33 个 `SKILL.md`、1 个原始 `skills/README.md`、1 个 `custom-rendering/references/REFERENCE.md` 和 1 个原始 `LICENSE.md`。
- 本候选包不包含整个 Phaser 引擎源码、构建脚本或不相关 docs/assets；只收录 Agent Skills 及其随附的必要引用。
- 所有 33 个 Skill 的 `metadata.phaser-version` 均为 `4.3.0`；最大正文 353 行，没有超过 500 行的文件。
- 全部 33 个 Skill 正文的 315 个相对 Markdown 链接均已按 v4.3.0 tag tree 核对；无断链。所有链接目标都在 `skills/` 内。
- 上游 `skills/README.md` 说明：可用 `npx skills add phaser.io` 安装；可指定 `https://phaser.io/skills/v4.3.0` 固定版本；也可从 npm 包内 `node_modules/phaser/skills/` 读取；Claude Code plugin 是另一种入口。
- 本次只做 GitHub 原文归档与静态检查，没有执行 npm install、skills CLI、Claude plugin、构建或游戏运行。

## 与本地 4.2.1 归档差异

- 本地正式目录固定在 Phaser 4.2.1，保存 27 项 Skill。
- v4.3.0 上游有 33 项 Skill：新增 `custom-rendering`、`lighting`、`masks-and-stencils`、`phaser4-core`、`world3d` 五项；`input-keyboard-mouse-touch` 是本地未导入的第 28 项，现已从 501 行缩减为 284 行。
- 28 个现有 Skill 正文被上游修改；其中包含大幅重写、API 修订和 references 结构调整。不能只把五个新 Skill 追加到旧目录。
- 本地 Phaser 4 归档与 `awesome-gamedev-agent-skills` 中的 `phaser-core` / `phaser-arcade-physics` 存在职责重叠；后两项目前明确面向 Phaser 4.2。最终调度应按 lockfile 版本选用唯一主版本来源。

## 强制版本隔离

- 本目录所有 Skill 只适用于 Phaser 4.3.0 对应 API；使用时先读取项目 `package.json` 和 lockfile 的实际解析版本。
- 当前 PVZ-Complete-Game 项目声明 `phaser: ^3.90.0`，不得加载本目录任何 Phaser 4 Skill。
- Phaser 3.90 专项运行时资产集成 Skill 保持原样，不迁移、不覆盖、不混入 Phaser 4 目录。
- 4.2.1 → 4.3.0 变更应在独立 Phaser 4 测试项目中验证，不得对用户现有工程自动升级。

## 来源

- https://github.com/phaserjs/phaser/tree/v4.3.0/skills
- https://github.com/phaserjs/phaser/blob/v4.3.0/skills/README.md
- https://github.com/phaserjs/phaser/blob/v4.3.0/LICENSE.md
- https://github.com/phaserjs/phaser/compare/v4.2.1...v4.3.0
