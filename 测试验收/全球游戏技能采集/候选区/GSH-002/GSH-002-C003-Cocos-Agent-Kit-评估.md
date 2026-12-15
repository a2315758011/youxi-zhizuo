# GSH-002-C003：TeryR/cocos-agent-kit 评估

## B. 候选技能评估记录

- candidate_id：GSH-002-C003
- task_id：GSH-002
- agent_id：chatgpt-gpt6-gsh-002-cocos-20261215
- name：cocos-agent-kit（MCP 感知层与配套 Skill）
- upstream：https://github.com/TeryR/cocos-agent-kit
- author：TeryR；default_branch：main
- commit_or_version：latest inspected commit be2fbb286a0d825ebcd0dadaefb3ad351318ec41（2026-09-14）；extension/package.json version 0.6.5
- checked_at：2026-12-15

### 许可证
- type：README 声明 MIT
- file：仓库根 LICENSE、LICENSE.md、LICENSE.txt、COPYING 均未找到
- redistribution：UNKNOWN
- 处理：未取得原始许可证文本前，不复制、不改写、不再分发其 Skill 或代码。

### 目标与依赖
- engines：Cocos Creator
- versions：README 声明 3.8.x，验证于 3.8.6+，3.7 未测试。
- platforms：Cocos Creator Editor；MCP Streamable HTTP，本地 127.0.0.1:7420。
- agent_tools：支持 Streamable HTTP 的 MCP 客户端；README 举例 Claude Code、Cursor、Cline、ZCode。
- dependencies：extension package 声明 read-only perception MCP server；Skill 与 README 声称包含 scene/node/asset 感知和 act_* 写操作。需要实际 tools/list 核对。
- permissions/network：若当前包确为 read-only，则主要为读取场景/资产/日志；README/Skill 中 act_* 与 save_scene 描述存在写操作风险，但与 package 描述冲突，不能据文档推断真实权限。

### 实际阅读文件
README.md、AGENTS.md、skills/cocos-agent-kit/SKILL.md、docs/editor-protocol.md、docs/knowledge-cocos-format.md、docs/design.md、extension/package.json、experiments/doc_contract_test.py。

### 解决的问题与独特增量
- scene_summary 九宫格/百分比/尺寸/状态摘要，scene_tree、node_detail、component_props、selected_nodes 等结构化感知。
- 资产索引、Prefab/Scene 文件解剖、UUID 断链检测、反向引用。
- 编辑器进程归属纪律、真实状态回读、坐标与资源异常诊断。
- 单一知识源 knowledge.json、文档契约测试，避免 Skill 与实际 MCP tools/list 漂移。

### 去重与重大疑点
- related_existing_paths：外部专业游戏技能库/Cocos Creator Skill/SKILL.md；外部专业游戏技能库/Cocos Creator Skill/VERSION-ROUTING.md
- overlap：PARTIAL
- unique_delta：结构化场景感知、语义位置、资源引用诊断和编辑器进程所有权规程。
- 文档一致性风险：
  1. README 声称 0.4.1、28 tools；extension/package.json 当前版本为 0.6.5，描述却是“Read-only perception MCP server. Sense only, no act”。
  2. 配套 SKILL.md 声称 24 个工具，并引用 act_create_node、act_set_property、save_scene 等写操作。
  3. docs/design.md 的 ADR-1 明确决定只读；后续版本操作模块只是设计草图。
  4. 许可证只有 README 中 MIT 声明，没有可读取的许可证原文。
- 当前 Skill 的工具名/权限/版本不能视为与当前扩展一致。

### 建议
- recommendation：REGISTER_ONLY
- quality_grade：C
- proposed_path：仅在候选来源登记中记录链接和阻塞；不得进入正式技能目录。许可证及工具契约一致后另行复审。
- decision_reason：感知层设计与编辑器所有权纪律有价值，但版本、工具数量和读写权限存在明显冲突；许可证原文缺失，不能合法再分发；当前 Skill 可能描述尚未交付的 act 模块。登记仅用于追踪，不作为可调用技能。

### 验证记录
- commands：未执行 experiments/doc_contract_test.py；脚本会请求本地 127.0.0.1:7420 MCP，要求目标编辑器在线时才能完成 T3/T4。
- actual_output：已阅读测试源码；测试包含 T1 关键纪律、T2 单一源零漂移、T3 Skill 工具名与 tools/list 一致、T4 initialize instructions 非空等检查。未运行，不能声称通过。
- user_project_test：NOT_RUN
- unverified：当前 main 的真实 tools/list 与 Skill 工具名是否一致；0.6.5 是否只读；MIT 许可证原文与再分发授权；真实 Creator 3.8.6+ 工程验证。
