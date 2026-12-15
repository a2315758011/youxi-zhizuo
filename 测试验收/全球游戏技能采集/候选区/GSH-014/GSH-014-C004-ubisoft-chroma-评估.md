# GSH-014-C004｜Ubisoft Chroma 评估

## A. 任务与候选
- candidate_id: GSH-014-C004
- task_id: GSH-014
- agent_id: GPT6-GSH014-GAME-ACCESSIBILITY-20261215
- 上游仓库：https://github.com/ubisoft/Chroma
- 作者/组织：Ubisoft
- 默认分支：main
- 固定审阅提交：`713f0c34d6d816a414a0cd7acc14b18e0dac4ac6`
- 最新 Release：v1.0.0，2025-11-21
- 核查日期：2026-12-15

## B. 解决的问题
在真实游戏运行窗口上实时叠加色觉缺陷模拟滤镜，帮助团队在不修改游戏工程的情况下检查关键颜色信息是否容易混淆；支持截图记录问题。上游说明支持 Protanopia、Deuteranopia、Tritanopia，并提供灰度模式。

## C. 与本仓库现有能力的关系
- 与 `game-ui-ux` 的“颜色不能单独表达关键信息/提供色盲安全配色”要求相关。
- 与 `create-game-assets`、`game-qa` 的资产和视觉检查流程互补。
- 不同点：现有技能提供设计原则；Chroma 是跨引擎、运行时窗口级的实时模拟工具，不依赖游戏代码接入。

## D. 独特增量
1. 实时覆盖正在运行的游戏窗口，比只对静态截图做模拟更适合观察动态战斗 HUD、状态变化和场景颜色。
2. 可选游戏窗口、截图留证、快捷键配置；不需要为每个引擎单独集成。
3. 可作为色觉测试工具链中的一个人工检查步骤。

## E. 版本、平台与依赖
- 平台：Windows 10/11 x64；项目为 Visual Studio C++ 工程。
- 构建配置：C++17、Windows SDK 10.0、v142 toolset；README 建议使用 Visual Studio 2022 以避免 CPPWinRT 兼容问题。
- 技术：Windows.Graphics.Capture、Direct3D 11、DXGI、Windows Composition、GDI+。
- 附带二进制：ManagedWrapper.dll/.lib、Microsoft.Identity.Client.dll；需分别核对其再分发条件。
- 无游戏引擎 API 依赖；需要桌面窗口捕获能力。
- 权限/行为：枚举并捕获用户选择的游戏窗口；截图默认保存至用户 Documents 目录，可配置路径。已阅读的核心源文件中未发现明显 HTTP/上传调用，但未完成全依赖网络审计。

## F. 许可证
- 根 LICENSE：Apache-2.0，允许复制/修改/再分发，但必须保留 LICENSE、版权/归属声明，并标注修改。
- THIRDPARTYNOTICES.txt：包含 Color Oracle Java 相关 MIT 声明，需随相应部分保留。
- 二进制依赖的单独授权需另外核验；不得假定都由根 Apache-2.0 覆盖。

## G. 实际阅读文件
固定提交下已打开：
- README.md
- LICENSE
- THIRDPARTYNOTICES.txt
- source/UbiChroma.vcxproj
- source/UbiChroma.sln
- source/source/UbiChroma.cpp
- source/source/SimpleCapture.cpp
- source/source/App.cpp
- source/headers/Helper.h
- source/headers/SimpleCapture.h
未下载/阅读 PDF Userguide；未运行安装包或构建脚本。

## H. 证据与未验证
- 已验证：源代码实现窗口捕获与 D3D11 shader 滤镜；工程目标为 Windows x64；LICENSE/NOTICE 文件存在。
- 上游 Release v1.0.0 包含 Windows 安装程序（约 20.8 MB），但本轮未下载。
- 未验证：Windows 10/11 实际安装、不同显卡/显示缩放、多显示器、HDR、全屏独占、反作弊/捕获保护窗口、性能开销。
- 无本仓库 CI/用户项目测试证据；未在用户电脑运行。

## I. 建议
- recommendation: REGISTER_ONLY
- quality_grade: B（源码和许可证已审阅，运行未验证）
- 建议路径：来源登记至 `程序开发/专业游戏技能库来源与中文调度索引.md` 的“工具参考”区域；本候选阶段不导入源代码或二进制。
- 理由：有明确独特增量，但它是 Windows 桌面工具而非 Skill；仅在 Windows 游戏视觉验收需要实时色觉模拟时考虑安装，安装前先做独立运行和安全审查。
## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-014-C004
task_id: GSH-014
agent_id: GPT6-GSH014-GAME-ACCESSIBILITY-20261215
name: Ubisoft Chroma
upstream:
  repository: ubisoft/Chroma
  url: https://github.com/ubisoft/Chroma
  author: Ubisoft
  default_branch: main
  commit_or_version: 713f0c34d6d816a414a0cd7acc14b18e0dac4ac6; release v1.0.0
  checked_at: 2026-12-15
license:
  type: Apache-2.0
  file: LICENSE; THIRDPARTYNOTICES.txt includes Color Oracle MIT
  redistribution: CONDITIONAL
target:
  engines: [engine-neutral screen overlay]
  versions: [v1.0.0]
  platforms: [Windows 10/11 x64]
  agent_tools: [desktop game QA]
dependencies: [Visual Studio C++ toolchain for build, Windows Graphics Capture, Direct3D 11, DXGI, WinRT, GDI+, bundled binary dependencies]
reviewed_files: [README.md, LICENSE, THIRDPARTYNOTICES.txt, source/UbiChroma.vcxproj, source/UbiChroma.sln, source/source/UbiChroma.cpp, source/source/SimpleCapture.cpp, source/source/App.cpp, source/headers/Helper.h, source/headers/SimpleCapture.h]
duplicate_check:
  related_existing_paths: [game-ui-ux/SKILL.md, game-qa/SKILL.md]
  overlap: PARTIAL
  unique_delta: real-time color-vision simulation on a running game window without engine integration
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands: []
  actual_output: [source inspection only; no installer or build executed]
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md#工具参考
sha256_manifest: [../SHA256SUMS.txt]
unverified: [binary dependency licenses, runtime compatibility, performance, HDR, fullscreen and anti-cheat interactions]
decision_reason: This is a Windows desktop utility rather than a reusable Skill; register its source and license, do not vendor the software.
```
