# GSH-008-C004：GameMaker Biblioteca

## B. 候选技能评估记录

```yaml
candidate_id: GSH-008-C004
task_id: GSH-008
agent_id: GPT6-GSH008-LONGTAIL-20261215
name: GameMaker Biblioteca + gamemaker-biblioteca Agent Skill
upstream:
  repository: SwonDev/gamemaker-biblioteca
  url: https://github.com/SwonDev/gamemaker-biblioteca
  author: Adrián Perera Delgado
  default_branch: main
  commit_or_version: d636574ecf0cf088c84a275547740185db22d430
  checked_at: 2026-12-15
license:
  type: "MIT for _indice/ and skill/tool files; CC-BY-SA-4.0 for numbered documentation; third-party downloaded code retains its own licenses"
  file: LICENSE
  redistribution: CONDITIONAL
target:
  engines: [GameMaker]
  versions: [GameMaker LTS 2026.1.1; IDE 34 / Runtime 30; beta 2026.100 separately]
  platforms: [Windows, macOS, Linux]
  agent_tools: [Codex, Claude Code, Agent Skills-compatible agents]
dependencies:
  - GameMaker IDE/runtime and project metadata
  - Python 3.10+
  - complete local BIB library root and generated runtime/API indexes
  - optional local embedding model/search service for semantic lookup
  - install bootstrap uses network to fetch a pinned public revision; do not run without separate review
reviewed_files:
  - README.md
  - LICENSE
  - PUBLICAR.md
  - _indice/skills/gamemaker-biblioteca/SKILL.md
  - _indice/skills/gamemaker-biblioteca/references/sourcing-y-vigencia.md
  - _indice/skills/gamemaker-biblioteca/references/consulta-api.md
duplicate_check:
  related_existing_paths:
    - 程序开发/专业游戏技能库来源与中文调度索引.md
    - 外部专业技能库/awesome-gamedev-agent-skills/
  overlap: NONE
  unique_delta: "GameMaker/GML 专项知识库与技能；API 每个符号必须核对完整签名；运行时版本索引与官方手册路由；项目级未知符号检查；证据化构建/测试流程。"
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - GitHub repo metadata, recursive tree and latest commit inspection
    - Read README, LICENSE, PUBLICAR.md, core SKILL.md and two key references
  actual_output:
    - Skill r52, dated 2026-12-06
    - README identifies GameMaker LTS 2026.1.1 (IDE 34 / RT 30)
    - GitHub metadata reports NOASSERTION; custom LICENSE explicitly scopes MIT to _indice and CC BY-SA 4.0 to documentation
    - skill references depend on BIB root, local index/search/validation scripts and runtime metadata
    - repository describes 608 third-party code repositories; those do not inherit the project license
  user_project_test: NOT_RUN
proposed_path: "先保留来源记录；未来单独建立 GameMaker 适配任务，隔离 skill、references、索引工具和第三方代码目录"
sha256_manifest: []
unverified:
  - 未在用户 GameMaker 工程执行 GML validator 或构建
  - 未运行 installer、index builder、semantic search 或 runtime index generator
  - 未逐一审核 608 个第三方仓库许可；不应复制这些代码
  - 需要确认目标用户 Agent 能否满足 BIB 路径与本地索引依赖
decision_reason: "这是当前来源索引中明确缺失的引擎方向，且 GML API 精确签名核验有独特价值。但技能并非自包含：依赖完整本地知识库、版本化索引和工具脚本；仓库许可证为路径分层的双许可证，第三方下载代码另有许可。先登记并建议独立深审，不在本任务直接导入。"
```

## C. 人类可读交付摘要

- GameMaker 专项技能版本 r52，2026-12-06。
- 核心特色：API 符号先核验完整签名再写代码，避免“函数名猜对但参数签名错”的错误；对项目整体执行未知 API 检查。
- License：`_indice/`（含 Skill 与 references）MIT；编号文档 CC BY-SA 4.0；`11 - Código descargado/` 的第三方代码各自授权，且有商业游戏代码明确不自由。
- 因依赖 BIB 根目录、Python 索引工具、GameMaker Runtime 和本地库，当前只登记。建议后续新任务：`GSH-008-GAMEMAKER-DEEPDIVE`。
