# GSH-004-C002：edemaistre/unreal-expert-skills 评估

- 候选 ID：GSH-004-C002
- 上游：https://github.com/edemaistre/unreal-expert-skills
- 作者：edemaistre；main；固定 commit：4ef81d118962342463f2f21ae015610737fcc49b
- 版本：v0.2.1，2026-10-22
- 许可证：UNKNOWN；公开 Git tree 未发现 LICENSE、LICENSE.md、LICENSE.txt 或 COPYING。
- 建议：REGISTER_ONLY；等级：C（许可未知；仅静态审阅，不复制正文或脚本）。

## 解决的问题与独特增量

面向 UE 5.8.3 的技术总控和执行通道，涵盖 Epic MCP toolset 路由、headless Editor Python、Python Remote Execution、Remote Control、Interchange 批量导入、性能/截图度量与自动化工作流。公开树有 10 项技能、73 份 references、22 个脚本。

## 目标环境与依赖

- 引擎：UE 5.8.3；作者实际验证环境为 macOS 26.5 / Apple Silicon。
- Agent：Claude Code、Codex、MCP 客户端。
- 依赖：UE Editor、Epic Unreal MCP 插件/toolsets、宿主 system Python；部分资产生成流程可选 Scenario for Unreal 插件或 Scenario MCP。
- 未确认 Windows/Linux 实际支持；不得从通用 Python 代码推断跨平台。
- README/CHANGELOG 报告部分 UE 5.8.3 live run；多个阶段明确标记 not yet run。
- README 和脚本文档引用 tests/code 测试套件，但这些测试目录不在公开 Git tree 中，降低独立复现性。

## 实际阅读文件

README.md、CHANGELOG.md、unreal-expert/SKILL.md、unreal-pipeline-automation/SKILL.md、unreal-gameplay/SKILL.md、unreal-expert/scripts/ue_run.py、ue_remote.py、agent_python_toolset.py。

## 风险与不采用原因

- 无 LICENSE，不能复制其 Skill、references、脚本或教程转录内容。
- agent_python_toolset.py 使用 exec() 在 Editor 内执行任意 Python，具有完整 Editor API 权限；上游也标注 opt-in and unsafe。
- ue_remote.py 包含 Python Remote Execution、Remote Control、network socket 和 MCP health-check；注释明确建议保持 loopback，通道默认无认证。
- ue_run.py 能启动/停止 Unreal Editor、运行 commandlet/UAT 和项目 Python job；未经目标工程审查不能直接执行。
- 本任务未运行任何上游脚本、安装器、Editor 或网络服务。
- GSH-017 负责跨引擎 MCP host；本来源中的 Epic Unreal Editor MCP 执行通道只作为 Unreal 专项线索，不重复采集 GSH-017 的通用 host。

建议只在来源与中文调度索引中登记链接、版本、许可证未知和风险摘要；不复制文件。
