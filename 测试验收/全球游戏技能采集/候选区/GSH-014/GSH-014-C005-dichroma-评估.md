# GSH-014-C005｜dichroma 评估

## A. 任务与候选
- candidate_id: GSH-014-C005
- task_id: GSH-014
- agent_id: GPT6-GSH014-GAME-ACCESSIBILITY-20261215
- 上游仓库：https://github.com/didrod205/dichroma
- 作者：didrod205
- 默认分支：main
- 版本：npm / GitHub Release v0.2.0
- 固定审阅提交：`b8cd41422a84e4594699519a8bbb81235e762095`
- 提交时间：2026-06-29
- 核查日期：2026-12-15

## B. 解决的问题
为颜色、调色板和截图提供本地色觉缺陷模拟与颜色可区分性检查。除了生成模拟视图，还能计算两种颜色在模拟缺陷视觉下的 CIE76 ΔE，扫描调色板中的易混淆色对，并通过 CLI 返回非零退出码，可用于自动化检查。

## C. 与本仓库现有能力的关系
- 与 `game-ui-ux` 的颜色独立表达和对比度要求互补。
- 与 `game-qa` / `gameplay-validation` 的视觉验收流程互补。
- 与 Ubisoft Chroma 相比：Chroma 主要做运行时屏幕滤镜；dichroma 主要做离线图片/颜色/调色板计算和 CI 自动检查。
- 本仓库现有技能未提供同等的色觉模拟 CLI 与 palette audit 接口。

## D. 独特增量
1. 支持 8 种色觉缺陷类型（protanopia/deuteranopia/tritanopia/achromatopsia 及较轻变体）。
2. 以 Machado et al. 2009 模型在 linear RGB 中进行矩阵模拟。
3. 提供 `simulateImage`、`distinguish`、`auditPalette`、CIE76 ΔE 等 API。
4. `dichroma check` 可在发现低可区分性颜色对时返回非零退出码，便于 CI 对调色板做守护。
5. README 声明浏览器、Node、Deno、Bun 本地运行，无图片上传；PNG CLI 使用 Node 内置 zlib。

## E. 版本、平台与依赖
- npm 版本：0.2.0。
- Node 要求：>=18；支持 ESM/CJS、TypeScript 类型；网页端可本地运行。
- 运行时依赖：0。
- 开发依赖：TypeScript、tsup、Vite、Vitest。
- 输入：hex 颜色或 PNG；输出：模拟图、颜色差异结果、调色板问题对。
- 网络：工具核心计算本地执行；仓库网页可用静态页面。README 声明无上传/无遥测。

## F. 许可证
- LICENSE：MIT，允许复制、修改、再分发，须保留版权与许可声明。
- package.json 的 license 字段为 MIT。
- 本轮没有复制任何源码文件。

## G. 实际阅读文件
固定提交下已打开：
- README.md
- LICENSE
- package.json
- src/index.ts
- src/distinguish.ts
- src/matrices.ts
- test/dichroma.test.ts
- test/distinguish.test.ts
- .github/workflows/ci.yml
另检查了 `src/png.ts` 文件目录项与 release 说明；本轮没有执行 npm install / npm test / npm run build。
CI workflow 声明在 Node 18/20/22 上运行 typecheck、test、build、build:web 和 CLI smoke；未取得该固定提交的实际 Actions run 结果，因此不标记 CI 已通过。

## H. 证据与未验证
- 已验证：代码结构、测试用例、MIT LICENSE、v0.2.0 release 和 CLI 非零退出机制。
- 未验证：本地安装、测试实际运行、Windows/Node 环境兼容、PNG 边界样本、算法阈值与真实玩家感知的相关性。
- CIE76 ΔE=10 是工具默认启发式阈值，不是普遍适用的医学/可访问性合规标准；必须允许项目调整并结合人工判断。
- 该工具只模拟色觉差异，不负责自动修正调色板，也不覆盖字幕、运动、光敏风险和输入可访问性。

## I. 建议
- recommendation: REGISTER_ONLY
- quality_grade: B（内容、测试结构、版本、许可证和依赖已审阅；未运行）
- 建议路径：来源登记至 `程序开发/专业游戏技能库来源与中文调度索引.md` 的“工具参考”区域。
- 理由：作为可选开发工具有真实增量，但当前没有理由向所有项目增加 npm 依赖。若某个游戏项目需要调色板 CI 检查，再单独建立受控依赖和回归测试。
## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-014-C005
task_id: GSH-014
agent_id: GPT6-GSH014-GAME-ACCESSIBILITY-20261215
name: dichroma
upstream:
  repository: didrod205/dichroma
  url: https://github.com/didrod205/dichroma
  author: didrod205
  default_branch: main
  commit_or_version: v0.2.0; commit b8cd41422a84e4594699519a8bbb81235e762095
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED
target:
  engines: [engine-neutral]
  versions: [npm 0.2.0; Node >=18]
  platforms: [browser, Node, Deno, Bun]
  agent_tools: [CLI, TypeScript library, local web app]
dependencies: [zero runtime dependencies; dev dependencies TypeScript, tsup, Vite, Vitest]
reviewed_files: [README.md, LICENSE, package.json, src/index.ts, src/distinguish.ts, src/matrices.ts, test/dichroma.test.ts, test/distinguish.test.ts, .github/workflows/ci.yml]
duplicate_check:
  related_existing_paths: [game-ui-ux/SKILL.md]
  overlap: PARTIAL
  unique_delta: local 8-type simulation, ΔE palette audit, CLI nonzero exit for CI guard
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands: []
  actual_output: [source and tests reviewed; npm install/test/build not executed]
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md#工具参考
sha256_manifest: [../SHA256SUMS.txt]
unverified: [npm install, test results, CLI on Windows, threshold calibration, player validation]
decision_reason: Useful optional tool but not a skill; do not add dependency without a concrete project need.
```
