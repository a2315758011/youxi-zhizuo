# GSH-018-C005｜Kiro Multi-Agent Game Studio 评估

## A. 来源与版本
- 上游：https://github.com/hoycdanny/kiro-multi-agent-game-studio
- 固定审阅 commit：`2c12268a5c97925b82162bce8f622cc35ceee1da`（2026-08-03）
- 最近更新：2026-08-14
- 许可证：MIT。
- 目标：Kiro IDE 的多 Agent 游戏工作室组织层。

## B. 解决的问题
用 Producer → 5 Leads → 40 Specialists 的层级分工，覆盖设计、美术、工程、音频、QA、发行；Agent 之间通过 Task Contract、Asset Contract、Delivery Manifest 和共享文件沟通，而不是假设不同 context 自动共享记忆。

## C. 与现有能力的关系
- 本仓库已有 gamedev-orchestrator 和独立验收制度，但没有 Cocos Creator 角色团队与如此细的跨职能合同样例。
- 本仓库已安装的 game-director/art-director skills 提供单 Agent 的流程编排和艺术验收，不等于 48 个 Agent 的角色组织。
- 该仓库的 29 个 Kiro Powers 不在主仓库内，不能视为当前交付包的一部分。

## D. 独特增量
1. 明确支持 Unity、Godot、Unreal、Cocos Creator 四种引擎。
2. 48 个 Agent 分为 Producer、5 Leads 和 Specialists；每次委派都必须携带完整 Contract。
3. Agent 通过 `.kiro/steering/project/gdd.md`、`shared/` 和 `.kiro/state/handoffs/*.delivery.yaml` 交接。
4. Asset Standards 统一命名、格式、poly budget、UV、音频/动画交付规格。
5. Powers Registry 把组织层和领域知识层分离，减少 Agent prompt 中过时 API。

## E. 目标环境与依赖
- Kiro IDE 专用；Agent、Power、Steering 均由 Kiro 加载。
- 依赖 29 个外部 Kiro Powers（约 323 个 steering 文件、约 4.9 MB），未包含在本仓库。
- Git + Git LFS；依引擎需要 Unity/Godot/Unreal/Cocos MCP、Blender、ComfyUI、Figma 等。
- README 明确说明 subagent 运行于隔离 context，靠文件交接；但 nested subagent delegation 没有官方保证。
- 示例 MCP 配置包含绝对 macOS 路径和空 PAT/API token 占位符，不能直接跨机器使用。

## F. 许可证与边界
- 仓库组织层 MIT。
- 外部 Powers 是独立仓库/全机安装，不自动继承本仓库 MIT；各 Power 需单独检查许可证和版本。
- 本轮不复制任何 Agent prompt、Powers、工具配置或用户凭据。

## G. 实际阅读文件
- README_CN.md、LICENSE。
- `.kiro/agents/orchestration/producer.md`。
- `.kiro/steering/global/contracts.md`、`asset-standards.md`、`powers-registry.md`。
- `.kiro/steering/project/gdd.md`、`.kiro/state/tasks.yaml`。
- `.kiro/settings/mcp.json`。
- 多个 Lead/engine agent 文件；未发现 tests 或 GitHub Actions workflows。

## H. 测试证据与未验证
- 仓库未发现测试目录或 CI workflows。
- README 自述支持 Cocos Creator MCP，但未提供本轮可复现的 Cocos 项目实测证据。
- 文档明确承认 nested subagent dispatch 未获 Kiro 官方保证；若失败需退化为 Producer 直接派发。
- 文档也承认 subagent 执行环境不触发部分 Power hooks，某些 steering-first/边界检查只能靠 prompt 自律。
- 未验证 29 个外部 Powers 当前可用性、版本和费用。

## I. 建议
- recommendation: REGISTER_ONLY
- quality_grade: C
- 建议路径：`程序开发/专业游戏技能库来源与中文调度索引.md#Cocos-Multi-Agent-Workflow`
- 理由：Cocos 角色组织与 Contract/Manifest 设计值得参考，但 Kiro 强绑定、Powers 外置、无 CI/测试、nested subagent 和 hook 边界未验证；不建议整包导入。

## J. 结构化登记
```yaml
candidate_id: GSH-018-C005
task_id: GSH-018
agent_id: GPT6-GSH018-MULTIAGENT-GAMEDEV-20261215
name: Kiro Multi-Agent Game Studio
upstream:
  repository: hoycdanny/kiro-multi-agent-game-studio
  url: https://github.com/hoycdanny/kiro-multi-agent-game-studio
  commit_or_version: 2c12268a5c97925b82162bce8f622cc35ceee1da
  checked_at: 2026-12-15
license:
  type: MIT organization layer; external Kiro Powers separate
  file: LICENSE
  redistribution: CONDITIONAL
target:
  engines: [Unity, Godot, Unreal, Cocos Creator]
  platforms: [Kiro-supported environments]
  agent_tools: [Kiro IDE subagents, Kiro Powers, MCP]
dependencies: [Kiro IDE, 29 external Powers, Git LFS, engine/DCC MCP servers]
reviewed_files: [README_CN, LICENSE, producer, contracts, asset standards, powers registry, GDD, tasks.yaml, MCP config]
duplicate_check:
  related_existing_paths: [gamedev-orchestrator, game-director, 2d-game-art-director]
  overlap: PARTIAL
  unique_delta: multi-engine role hierarchy, YAML contracts, delivery manifests, Cocos team
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands: []
  actual_output: [No tests or CI workflows found in reviewed repository tree]
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md#Cocos-Multi-Agent-Workflow
unverified: [Power availability/licenses, nested subagent dispatch, Cocos MCP operation, host compatibility]
```
