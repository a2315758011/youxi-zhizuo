# GSH-016-C002｜Sentry Native + JavaScript SDK 崩溃符号化评估

## A. 任务与候选
- candidate_id: GSH-016-C002
- task_id: GSH-016
- agent_id: GPT6-GSH016-GAME-PERF-RELEASE-20261215
- Native SDK：https://github.com/getsentry/sentry-native
- JavaScript SDK：https://github.com/getsentry/sentry-javascript
- Native 版本：0.17.8；tag commit `3a75314cf1549faf24ba34e63162687469d57b69`；release 2026-12-10
- JavaScript 版本：11.27.0；tag commit `3498d8e505b9b8c78436c176f9085c06a6de9d2c`；release 2026-12-11
- 核查日期：2026-12-15

## B. 解决的问题
Sentry SDK 为游戏/客户端捕获未处理异常、native crash、breadcrumbs、日志和性能事件，并将 release/build 标识与事件绑定。发布流水线可上传 Windows PDB、ELF、dSYM 等 debug information files，或上传 JavaScript source maps，使崩溃栈从地址/压缩行号恢复为可读源码位置。

## C. 与本仓库现有能力的关系
- `game-qa`、`gameplay-validation` 已覆盖 crash 检测、严重度和复现证据。
- `ship-checklist` 已覆盖版本、构建和发行前检查。
- 当前已读技能未形成完整的“release ID → debug symbols/source maps → 上传 → synthetic crash → symbolicated stack 验证 → release health”工作流。
- 独特增量是发布后 crash 分组/符号化、版本健康和 source map 管理，而不是替代现有 QA。

## D. 独特增量
1. Native SDK 支持 C/C++，Windows/macOS/Linux；可选择 Native、Crashpad 等 crash backend，Crashpad handler 需要与应用一起分发。
2. Native SDK 提供 crash context、breadcrumbs、attachments、release、logs 和 metrics；官方文档明确要求上传 debug information files 才能获得符号化 native stack trace。
3. JavaScript Browser SDK 可用于 HTML5/浏览器游戏，支持 Vite、Webpack、Rollup、esbuild 和 Sentry CLI source-map upload。
4. 可以把 release/dist、build hash、环境、设备和错误事件关联起来，定位“只发生在某个版本/设备”的回归。
5. 对 Phaser HTML5 build，Browser SDK + Vite plugin/source maps 是较低侵入路径；Cocos 原生构建可研究 Native SDK，但本轮没有官方 Cocos adapter 实测。

## E. 版本、平台与依赖
- Native SDK：C/C++，CMake；官方支持 Windows、macOS、Linux，Crashpad backend 支持这些平台。
- JavaScript SDK：浏览器/Node 等 JS 运行环境；本轮核对 Browser package 和 Vite/webpack source-map 文档。
- 依赖：Sentry project/DSN 或兼容自托管端点；Native 需选择 crash backend 并随包分发 handler；source map/debug symbols 需由 release pipeline 上传。
- SDK 会将事件发送到 DSN；不是默认离线本地日志工具。若不允许外发，需要自托管或禁用 transport 并自行处理上传。
- `sentry_close()` 对 native 事件 flush 很重要；release version 需要显式设置。

## F. 许可证与数据边界
- `sentry-native` LICENSE：MIT。
- `sentry-javascript` LICENSE：MIT；但 LICENSE 明确说明 Sentry CLI 不属于该仓库，且采用 FSL-1.1-Apache-2.0，不受 SDK MIT 许可覆盖。
- Crashpad/Breakpad 等 vendored/submodule 依赖有各自许可证；Sentry hosted service 和 server 产品条款不由 SDK 的 MIT 许可覆盖。
- 事件、breadcrumbs、attachments、source maps 和 debug symbols 可能包含内部路径、玩家标识、存档信息或源码映射。必须配置 `before_send`/过滤器、去除 PII/凭据/玩家存档，不上传完整源码或无关资产。
- 本轮没有创建账号、配置 DSN、上传符号文件或发送任何游戏事件。

## G. 实际阅读文件与官方文档
固定版本下已打开：
- Native：README.md、LICENSE、CMakeLists.txt、`include/sentry.h`、`src/backends/sentry_backend_crashpad.cpp`、`src/backends/native/sentry_crash_handler.c`、`src/backends/native/minidump/sentry_minidump_windows.c`、`examples/crash.c`、CI workflow。
- JavaScript：LICENSE、`packages/browser/src/index.ts`、`packages/core/src/client.ts`、CI workflow。
- 官方 Native docs：https://docs.sentry.io/platforms/native/
- 官方 JavaScript source maps：https://docs.sentry.io/platforms/javascript/sourcemaps/uploading/

## H. 测试证据与未验证
- Native v0.17.8 tag CI：License Compliance、E2E Integration Tests、Console Compatibility、CI 均通过。
- JavaScript v11.27.0 tag CI：License Compliance 与 Build & Test 均通过。
- 最新 Native/JS main 上有额外的非 release CI 任务；本评估以固定 release tag 的 CI 为准。
- 这些是上游 SDK CI，不是用户 Cocos/Phaser 工程集成测试。
- 未验证：用户工程 SDK 接入、release/debug ID 对齐、PDB/source map 上传、synthetic crash 符号化、数据过滤、自托管成本和数据保留条款。

## I. 建议
- recommendation: PARTIAL_ADAPT
- quality_grade: B
- 建议路径：`程序开发/游戏崩溃符号化与发布健康/SKILL.md`
- 采用方式：写原创、工具无关的 release symbolication 工作流；Sentry 作为可选 SDK/服务参考，不复制 SDK 源码，不默认开启 session replay 或用户数据附件。
- 理由：现有技能覆盖测试时发现 crash，但缺少完整发布符号化和 release health 流程；SDK 许可证清晰且 release CI 通过，数据上传和 CLI/backend 许可需单独审查。

## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-016-C002
task_id: GSH-016
agent_id: GPT6-GSH016-GAME-PERF-RELEASE-20261215
name: Sentry Native + JavaScript SDK family
upstream:
  repositories:
    - getsentry/sentry-native
    - getsentry/sentry-javascript
  urls:
    - https://github.com/getsentry/sentry-native
    - https://github.com/getsentry/sentry-javascript
  author: Functional Software Inc. / Sentry contributors
  default_branch: master
  commit_or_version: Native 0.17.8 tag 3a75314cf1549faf24ba34e63162687469d57b69; JS 11.27.0 tag 3498d8e505b9b8c78436c176f9085c06a6de9d2c
  checked_at: 2026-12-15
license:
  type: MIT SDK; Sentry CLI FSL-1.1-Apache-2.0; server/service separate
  file: sentry-native/LICENSE; sentry-javascript/LICENSE
  redistribution: CONDITIONAL
target:
  engines: [C/C++ native, browser JavaScript; official wrappers Unity, Unreal, Godot]
  versions: [sentry-native 0.17.8; sentry-javascript 11.27.0]
  platforms: [Windows, macOS, Linux; browser]
  agent_tools: [CMake SDK, Vite/webpack/Rollup/esbuild plugins, Sentry CLI]
dependencies: [Sentry DSN/project or approved self-hosted endpoint, debug artifacts/source maps, native crash handler]
reviewed_files: [Native README/LICENSE/CMake/header/crashpad backend/Windows minidump/example/CI; JS LICENSE/Browser SDK/Core Client/CI; official source map and Native docs]
duplicate_check:
  related_existing_paths: [game-qa, gameplay-validation, ship-checklist]
  overlap: PARTIAL
  unique_delta: release-linked crash grouping, native debug symbol and JS source-map symbolication, release health
recommendation: PARTIAL_ADAPT
quality_grade: B
verification:
  commands: []
  actual_output: [Native release tag License/E2E/Console/CI passed; JS release tag License and Build/Test passed]
  user_project_test: NOT_RUN
proposed_path: 程序开发/游戏崩溃符号化与发布健康/SKILL.md
sha256_manifest: [../SHA256SUMS.txt]
unverified: [Cocos native adapter, Phaser production source maps, data retention/hosting terms, synthetic crash and symbolication]
decision_reason: Current skills classify crashes but lack the full release symbolication chain; write an original workflow and keep Sentry optional.
```

## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-016-C002
task_id: GSH-016
agent_id: GPT6-GSH016-GAME-PERF-RELEASE-20261215
name: Sentry Native + JavaScript SDK family
upstream:
  repositories:
    - getsentry/sentry-native
    - getsentry/sentry-javascript
  urls:
    - https://github.com/getsentry/sentry-native
    - https://github.com/getsentry/sentry-javascript
  author: Sentry contributors
  default_branch: master
  commit_or_version: Native 0.17.8 tag 3a75314cf1549faf24ba34e63162687469d57b69; JS 11.27.0 tag 3498d8e505b9b8c78436c176f9085c06a6de9d2c
  checked_at: 2026-12-15
license:
  type: MIT SDK; Sentry CLI FSL-1.1-Apache-2.0; server/service separate
  file: sentry-native/LICENSE; sentry-javascript/LICENSE
  redistribution: CONDITIONAL
target:
  engines: [C/C++ native, browser JavaScript; official wrappers Unity, Unreal, Godot]
  versions: [sentry-native 0.17.8; sentry-javascript 11.27.0]
  platforms: [Windows, macOS, Linux; browser]
  agent_tools: [CMake SDK, Vite/webpack/Rollup/esbuild plugins, Sentry CLI]
dependencies: [Sentry DSN/project or approved self-hosted endpoint, debug artifacts/source maps, native crash handler]
reviewed_files: [Native README/LICENSE/CMake/header/crashpad backend/Windows minidump/example/CI; JS LICENSE/Browser SDK/Core Client/CI; official source map and Native docs]
duplicate_check:
  related_existing_paths: [game-qa, gameplay-validation, ship-checklist]
  overlap: PARTIAL
  unique_delta: release-linked crash grouping, native debug symbol and JS source-map symbolication, release health
recommendation: PARTIAL_ADAPT
quality_grade: B
verification:
  commands: []
  actual_output: [Native release tag License/E2E/Console/CI passed; JS release tag License and Build/Test passed]
  user_project_test: NOT_RUN
proposed_path: 程序开发/游戏崩溃符号化与发布健康/SKILL.md
sha256_manifest: [../SHA256SUMS.txt]
unverified: [Cocos native adapter, Phaser production source maps, data retention/hosting terms, synthetic crash and symbolication]
decision_reason: Current skills classify crashes but lack the full release symbolication chain; write an original workflow and keep Sentry optional.
```
