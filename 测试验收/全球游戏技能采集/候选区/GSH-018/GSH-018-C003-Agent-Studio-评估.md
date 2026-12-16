# GSH-018-C003：Agent Studio 多 Agent Game Studio 评估

## 候选元数据

- candidate_id：GSH-018-C003
- 来源：https://github.com/smashandclash/agent-studio
- 作者：smashandclash
- 固定 commit：98e794d3f58e361a9504ea2b9fa0edf3fe179378
- commit 时间：2026-04-24T04:33:40Z
- 许可证：MIT
- 仓库规模：521 个文件、47 个 canonical skills、47 个 Claude Skill mirrors、51 个 Agent definitions。
- 建议：REGISTER_ONLY
- 评级：C（内容静态审阅；无测试、无 CI，更新较早）

## 解决的问题与独特增量

- 以 .agents/ 作为 canonical source，生成 .claude/ 等 Host adapter。
- 提供 freeze/unfreeze、guard、scope-check、gate-check、project-stage-detect、sprint-plan、team-combat 等项目控制技能。
- team-combat 支持按角色分工和并行子 Agent 工作；freeze/guard 可限制部分路径修改。
- 兼容性矩阵和 adapter parity 脚本用于检查不同 Agent Host 的技能分发。

## 实际阅读文件

README.md、LICENSE、.agents/README.md、.agents/shared/core-protocol.md、compatibility-matrix.md、freeze、unfreeze、gate-check、guard、scope-check、project-stage-detect、sprint-plan、team-combat 等 Skill，以及 verify-skills-parity.sh、generate-all-adapters.sh。

## 风险与缺口

- 仓库最近提交为 2026-04-24；无 GitHub Actions workflow，无测试目录。
- 47 个 Skill 与 51 个 Agent 数量大，整库复制会带来明显重复和维护成本。
- team-combat 依赖 Claude Task / AskUserQuestion 等 Host 工具；不能直接宣称 Codex、Gemini、WorkBuddy、CodeBuddy 同等支持。
- freeze/guard 是路径/阶段约束，不是带租约的文件锁；没有任务 ID、lease/heartbeat 或可复现的并发冲突回放。
- adapter parity 脚本检查文件分发，不代表各 Host 的真实执行语义一致。

建议 REGISTER_ONLY：只记录 canonical source、路径 guard、团队协作和 adapter 生成思路；不复制 521 文件仓库，也不把它当作已验证的跨 Host 多 Agent 调度系统。
