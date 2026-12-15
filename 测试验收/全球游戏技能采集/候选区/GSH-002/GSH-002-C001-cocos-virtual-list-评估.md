---
candidate_id: GSH-002-C001
task_id: GSH-002
agent_id: GPT6-GSH-002-20261215
name: Cocos Virtual List Skill
upstream:
  repository: VaJoy/cocos-virtual-list
  url: https://github.com/VaJoy/cocos-virtual-list
  author: VaJoy Lan
  default_branch: main
  commit_or_version: 4bb99e3681fdbd74472adb46f784bbb36e9fa83b
  checked_at: 2026-12-15
license:
  type: MIT
  file: candidates/cocos-virtual-list/LICENSE
  redistribution: ALLOWED
target:
  engines: [Cocos Creator]
  versions: [3.8.6 baseline, 3.x stated]
  platforms: [Cocos Creator supported 2D targets; per-target runtime not tested]
  agent_tools: [Agent Skills compatible clients]
dependencies: [Cocos Creator 3.x, TypeScript, built-in cc engine APIs; no third-party runtime package declared]
reviewed_files:
  - skills/SKILL.md
  - skills/references/01-architecture-and-algorithms.md
  - skills/references/02-pitfalls-and-details.md
  - skills/references/03-method-b-and-layered-rendering.md
  - skills/examples/VirtualListView.ts
  - skills/examples/usage-example.ts
  - skills/examples/cocos-3.8.6-project-demo/README.md
  - skills/examples/cocos-3.8.6-project-demo/package.json
  - skills/examples/cocos-3.8.6-project-demo/assets/virtual-list/components/VirtualList.ts
  - skills/examples/cocos-3.8.6-project-demo/assets/virtual-list/js/VirtualListDemo.ts
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/Cocos Creator Skill/references/best-practices.md
  overlap: PARTIAL
  unique_delta: "现有仅有固定尺寸的基础示例；本候选增加槽位式旋转、等高 O(1)、不等高前缀和+二分 O(log n)、多模板池、动态实测回写、视口锚定/聊天贴底、速度自适应缓冲与完整 3.8.6 demo。"
recommendation: IMPORT
quality_grade: B
verification:
  commands:
    - "GitHub tree 检查 skills/ 文件清单"
    - "内部相对引用路径核对"
    - "上游源码与候选区复制文件逐项比对（见 SHA256SUMS.txt）"
  actual_output:
    - "上游 skills/ 共 28 个文件，候选区已复制 28/28 个文件。"
    - "保留 3 份 references、2 份示例 TS、完整 Cocos 3.8.6 demo（含 .meta、scene、settings、tsconfig）。"
    - "内部引用路径存在性检查通过。"
  user_project_test: NOT_RUN
proposed_path: 外部专业技能库/Cocos Virtual List Skill/cocos-virtual-list/
sha256_manifest: candidates/cocos-virtual-list/SHA256SUMS.txt
unverified:
  - "未在用户具体 Cocos 工程中运行。"
  - "上游没有发现自动化测试目录或 CI workflow。"
  - "100000 条演示是作者说明，不是本 Agent 的运行实测。"
  - "高级不等高实现与 demo 中的固定尺寸 VirtualList.ts 是两套不同示例；demo 并未覆盖所有高级特性。"
decision_reason: "MIT 许可清楚，技能正文和完整必要引用/示例已读，增量显著且补足现有库的简化虚拟列表示例。导入时仅规范化 skill 目录名，保留上游文件内容与完整 .meta/scene；B 级而非 A 级，因为没有用户工程实测。"
---

# 候选评估：Cocos Virtual List Skill

## 1. 解决的问题

针对 Cocos Creator ScrollView 中长列表造成的节点数量、渲染遍历、对象池复用、滚动空白、旧内容闪烁、动画/tween 泄漏、点击事件错绑等问题，提供可执行的虚拟列表设计与实现。

## 2. 与现有能力的关系

最接近：`外部专业技能库/Cocos Creator Skill/references/best-practices.md` 的“虚拟列表”小节（约 517–604 行）。现有代码是固定 itemHeight 的简化实现，按窗口计算后更新有限槽位；没有完整覆盖不等高、动态测量回写、多模板池、槽位旋转和聊天锚定。

## 3. 独特增量

- 等高列表 O(1) 窗口定位；不等高通过 prefix sums + binary search 定位，避免 O(n) 扫描。
- slot diff rotation：稳定滚动时只重绑新进入窗口的槽位。
- 多模板 typeIndex → Node[] 对象池。
- 动态实测尺寸回写，变化后重建前缀和，并维持视口锚点或聊天贴底。
- 速度自适应缓冲、停稳强制刷新兜底、回收时 tween/事件/状态清理。
- 完整 Cocos Creator 3.8.6 demo 工程和源码。

## 4. 技术适配与限制

- 目标引擎：Cocos Creator 3.x，正文以 3.8.6 为准。
- 示例工程 package.json 的 creator.version 为 3.8.6，但项目 name 字段含 3.8.5 字样，属于命名不一致。
- `VirtualListView.ts` 是高级通用实现；demo 内 `VirtualList.ts` 是更简单的等尺寸演示，不可把 100k demo 的作者说明误当成不等高、多模板等全部功能的实测证据。
- 无第三方依赖；依赖 Cocos Creator 的 `cc` 模块与 TypeScript 编译环境。
- 无付费服务或网络运行依赖。

## 5. 许可证与来源

MIT。原始 LICENSE 已随候选包保留。仅规范化目录：上游 `skills/SKILL.md` 被放到 `skill/cocos-virtual-list/SKILL.md`，文件正文、references、examples、demo、meta、scene 均不改写。来源与提交固定在候选包 `SOURCE.md`。

## 6. 验证边界

已实际读取 Skill 正文、全部 3 份 references、核心通用实现、用法示例、demo README、demo 组件、demo 脚本、package.json、tsconfig、scene 与 meta 文件。核对了相对引用目标存在。

没有运行 Cocos Creator，也没有在用户游戏工程中导入或运行。没有上游自动化测试/CI 证据。不得将 README 中“10 万条流畅滚动”描述为本轮实测。

## 7. 建议

建议导入为独立 Cocos Creator 专项 Skill，不覆盖原有 Cocos Creator Skill。正式导入前应在隔离 Cocos 3.8.6 fixture 中运行 demo，并分别测试：等高、多列、不等高测量、快速甩动、回收动画清理、滚动点击冲突、聊天贴底。