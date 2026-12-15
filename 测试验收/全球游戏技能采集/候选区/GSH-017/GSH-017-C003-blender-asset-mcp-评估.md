# GSH-017-C003：Blender Asset MCP 评估

~~~yaml
candidate_id: GSH-017-C003
task_id: GSH-017
agent_id: GPT6-GSH-017-GAME-MCP-TOOLS-20261215
name: Blender Asset MCP
upstream:
  repository: yi00it/blender-asset-mcp
  url: https://github.com/yi00it/blender-asset-mcp
  author: Yiğit Özdamar
  default_branch: main
  commit_or_version: "1.0.0 / 0fb15af9243c529c8d67e3f88fee67772af78a8d"
  checked_at: 2026-12-15T13:46:00+08:00
license:
  type: MIT
  file: LICENSE
  redistribution: ALLOWED
target:
  engines:
    - Blender 5.2+ 作为游戏资产创作工具
    - 导出 GLB/glTF/FBX/OBJ，面向多种游戏引擎
  versions:
    - Blender 5.2+
    - Python 3.10+
    - MCP SDK >=2.2
  platforms:
    - Windows
    - macOS
    - Linux
  agent_tools:
    - 支持 stdio MCP 客户端
    - 支持 Claude Code、Claude Desktop、Cursor 等 MCP 客户端
dependencies:
  - Blender 5.2+，需安装 AI Bridge add-on
  - MCP server 使用独立 Python 3.10+ 环境
  - mcp >=2.2
  - uv（推荐）
  - pytest >=8（仅开发测试）
  - 无必需云 API 或付费生成服务
reviewed_files:
  - README.md
  - LICENSE
  - pyproject.toml
  - docs/AGENT_GUIDE.md
  - .github/workflows/tests.yml
  - server/blender_asset_mcp/paths.py
  - server/blender_asset_mcp/tools/advanced.py
  - blender_extension/const.py
  - blender_extension/protocol.py
  - blender_extension/bridge.py
  - blender_extension/workspace.py
  - blender_extension/handlers/advanced.py
  - blender_extension/handlers/files.py
  - tests/test_tools.py
  - tests/test_paths.py
  - tests/test_protocol.py
duplicate_check:
  related_existing_paths:
    - 外部专业技能库/ai-game-art-pipeline/
    - 程序开发/小游戏开发工作室技能/软件工具链清单.md
    - 程序开发/专业游戏技能库来源与中文调度索引.md
  overlap: PARTIAL
  unique_delta: "把运行中的 Blender 作为本地 MCP 工具端，提供渲染预览/转台图、游戏资产预算检查、碰撞体/LOD、材质/UV/导出和工作区 checkpoint。"
recommendation: REGISTER_ONLY
quality_grade: B
verification:
  commands:
    - "未在本 Agent 环境执行 pip install、Blender add-on 安装或 smoke_test.py。"
    - "查阅上游 tests.yml 与指定 commit 的 GitHub Actions 状态。"
  actual_output:
    - "上游 tests workflow 对 commit 0fb15af9243c529c8d67e3f88fee67772af78a8d：completed / success。"
    - "workflow matrix：Ubuntu、Windows、macOS × Python 3.10、3.13；运行 pytest。未取得逐条测试日志。"
    - "测试代码对 MCP tool layer 使用 stub client；协议与路径测试可不启动 Blender。README 提供 scripts/smoke_test.py，但本 Agent 未执行。"
  user_project_test: NOT_RUN
proposed_path: "程序开发/专业游戏技能库来源与中文调度索引.md（Blender Asset MCP / 3D 资产工具桥登记项；只登记链接和风险）"
sha256_manifest: []
unverified:
  - 用户 Blender 是否达到 5.2+ 未确认。
  - 未安装 AI Bridge add-on，未实际启动 127.0.0.1:9876 bridge。
  - 未在用户项目执行 GLB/FBX 导出与目标引擎导入。
  - 真实 Blender 运行时、渲染和 checkpoint 恢复未由本 Agent 验证。
decision_reason: "MIT 许可、跨平台 CI 和明确的游戏资产校验能力使其值得登记；但它是 MCP server/add-on，不是独立 Skill，且当前没有用户项目实测。最重要风险是 execute_blender_python 明确执行可信本地 Python（内置 exec/eval，不是沙箱），默认 token 为空时本机连接无需认证。只登记为受控可选工具，不复制源码，不作为无审批的通用执行器。"
~~~

## 真实解决的问题

它让 Agent 在用户正在运行的 Blender 会话中创建、编辑、渲染、检查和导出游戏资产。与只提供远程控制的 Blender MCP 不同，它将渲染反馈、游戏资产预算和回滚操作纳入工具闭环。

## 独特增量

- README 声明 126 个 typed MCP tools，覆盖场景、对象、mesh、modifier、材质、纹理、UV、相机、灯光、渲染、checkpoint、导出、验证、碰撞和 LOD。
- render_preview / render_turntable 返回真实渲染图，要求 Agent 查看图片后再判断外观。
- analyze_game_asset / validate_game_asset 检查三角面、材质数、尺寸、UV、应用变换、非流形和预算。
- create_lod 生成 LOD 链；collision tools 生成 UCX 碰撞体。
- Blender add-on 通过 TCP localhost bridge 与 MCP server 通信；socket 线程只解析请求并入队，bpy 操作由 Blender 主线程 timer 执行。
- workspace 默认有 previews/checkpoints/exports/logs/temp 子目录；输出路径做工作区约束。

## 安全审阅

- 默认监听 127.0.0.1:9876；协议层支持 access token，但 token 为空时 check_token 明确放行所有请求。部署前应配置 token。
- execute_blender_python 在 Blender 主线程执行 Python，namespace 含 __builtins__、bpy、bmesh 等，并使用 exec/eval。源代码明确声明它不是 sandbox；AST 检测到 subprocess/socket/urllib 等 notable imports 只会在响应中提示，并不阻止执行。
- 因此不能把这个 MCP 连接到不可信 Agent，也不能把 bridge 暴露到局域网/公网后仍保持默认空 token。优先使用结构化 tools；任意 Python 执行必须有明确审批。
- cancel_operation 恢复 checkpoint 会丢弃 begin_operation 之后的所有变更，包括该时间窗口内用户自己做的修改；不可把它当成无损撤销。
- 本 Agent 只静态审阅源码，未执行任何安装脚本或运行时命令。

## 与现有库的关系

现有 AI Game Art Pipeline 已包含 Blender 辅助脚本和图像测量脚本，但没有发现 Blender Asset MCP 的同一上游来源。它的新增点是 live editor MCP、渲染证据、游戏预算验证和 checkpoint，而不是重复一个 Blender 入门 Skill。

## 阅读与验证边界

实际阅读 README、MIT LICENSE、pyproject、Agent Guide、MCP server path/tool code、Blender bridge/protocol/workspace/handler 代码、测试文件和 CI workflow。上游 Actions 对该 commit 显示成功，matrix 覆盖 Windows；但 CI 中的 tool tests 使用 stub，不能证明 Blender 编辑器真实运行。未执行 smoke_test.py、未安装 Blender add-on、未在用户项目验证。B 级，不是 A 级。
