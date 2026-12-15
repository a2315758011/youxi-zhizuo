# GSH-011-C003：Aseprite Skill / CLI 自动化评估

## 候选元数据

- candidate_id：GSH-011-C003
- 来源：https://github.com/CeejayChen/aseprite-skill
- 作者：CeejayChen
- 固定 commit：6403eea2a1a7e77f11755a71311bef45d60f44a7
- commit 日期：2026-09-08T06:23:46Z
- 许可证：UNKNOWN。Skill frontmatter 声明 MIT，但公开仓库没有 LICENSE/COPYING 文件，GitHub license metadata 也为 UNKNOWN。
- 建议：REGISTER_ONLY
- 评级：C（工具增量明确，但许可文件缺失，不能复制）

## 解决的问题与独特增量

Aseprite 专项 Skill 把 Aseprite CLI、Lua API、批处理导出、脚本探测和本地二进制路径发现组合起来，补充现有 pixel-animation 的通用像素动画方法。独特能力是可执行的 Aseprite Editor 自动化，而不是新的像素艺术原理。

## 目标环境与依赖

- Aseprite 1.3+ CLI/Lua API。
- 需要用户本机已合法安装的 Aseprite 二进制；Skill 包本身不提供编辑器。
- 通过 shell wrapper 定位 Windows/macOS/Linux 上的 Aseprite 可执行文件；具体路径需按本机验证。
- Lua API 文档由同步脚本维护；API 版本需要随 Aseprite 版本锁定。

## 实际阅读文件

- README.md、skill/aseprite-skill/SKILL.md。
- scripts/ase.sh、aseprite-lib.lua、api-probe.lua、test-flood.lua、sync-api-docs.sh。
- references/api.md、references/api/INDEX.md、references/api/SYNC-MANIFEST.md。
- 该仓库还有其他像素艺术 Skill，但本任务没有越界展开它们。

## 风险与不采用原因

- 没有 LICENSE 文件，不能仅凭 frontmatter 的 MIT 声明就复制 Skill、references 或脚本。
- sync-api-docs.sh 会先删除本地 API 文档目标目录，再同步远端内容；未经路径审阅和备份不能执行。
- Lua API 可以读写工程文件；CLI 批处理脚本需要明确输入/输出目录并限制作用范围。
- test-flood.lua 是单个手工 smoke test，不等于完整自动化测试套件；未发现测试目录或 CI。
- 本 Agent 没有运行任何 Aseprite CLI、Lua 脚本或同步脚本。

建议只登记来源、版本、许可证待确认和脚本风险；待上游补齐可核验 LICENSE 后再评估局部导入。
