---
candidate_id: GSH-002-C008
task_id: GSH-002
agent_id: GPT6-GSH-002-20261215
name: Cocos Creator Skill (existing upstream mirror)
upstream:
  repository: hsiaozzz/cocos-creator-skill
  url: https://github.com/hsiaozzz/cocos-creator-skill
  author: hsiaozzz
  default_branch: master
  commit_or_version: 759ed2b5c3d3fd476096c89a6d8340e61ce012f8 / 2.0.1
  checked_at: 2026-12-15
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED
target:
  engines: [Cocos Creator]
  versions: [3.8.x, COCOS 4 per upstream docs]
  platforms: [Agent Skills standard, WorkBuddy installer mapping]
  agent_tools: [Claude Code, Codex, DSH, WorkBuddy, Cursor, Copilot, Gemini CLI, others]
dependencies: [Node.js 18+ only for install.mjs; skill text itself has no runtime dependency]
reviewed_files:
  - README.md
  - README.zh-CN.md
  - CHANGELOG.md
  - AGENTS.md
  - skills/cocos-creator/SKILL.md
  - docs/platforms.md
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/Cocos Creator Skill/
  overlap: HIGH
  unique_delta: NONE
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - "GitHub compare commits: local pinned SHA vs upstream master"
  actual_output:
    - "compare status=identical"
    - "ahead_by=0, behind_by=0, files=[]"
    - "local source index pins the exact same commit 759ed2b5c3d3fd476096c89a6d8340e61ce012f8"
  user_project_test: NOT_RUN
proposed_path: "现有路径 外部专业技能库/Cocos Creator Skill/；不新增副本"
sha256_manifest: []
unverified:
  - "未在本轮运行 cocos_doctor.py 或安装器。"
decision_reason: "上游 master 与本地固定上游提交完全一致，且本地已保存同一来源。重复导入没有增量；只登记为已核验重复来源，不创建副本。"
---

# 重复核验：hsiaozzz/cocos-creator-skill

已核验本地路径 `外部专业技能库/Cocos Creator Skill/` 的来源固定提交为 `759ed2b5c3d3fd476096c89a6d8340e61ce012f8`。通过 GitHub compare 检查该 SHA 与上游 master HEAD，结果为 `identical`，`ahead_by=0`、`behind_by=0`、`files=[]`。

因此它不是新候选，不重复采集。该仓库 README/CHANGELOG 中的 WorkBuddy 安装器与平台目录映射已在本地来源镜像中；本轮没有发现上游新增提交或新增技能内容。