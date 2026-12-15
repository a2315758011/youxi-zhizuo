# GSH-009 候选区

本目录只保存玩法规则/游戏系统方向的候选评估，不直接修改正式技能目录。

## 当前结论

- C001 MengTo/Skills：PARTIAL_ADAPT。保留 action-combat 规则合同和元素法术 chain planner；本地 Node 隔离测试 8/8 通过。
- C002 fcsouza/agent-skills：REGISTER_ONLY。TypeScript 状态同步代码和参考资料较完整，但无专项 runtime tests，且依赖 Bun/Elysia/Redis companion stack。
- C003 j4flmao/agent-skills：REGISTER_ONLY。传输协议参考有增量，但无配套实现/测试，且与 C002 部分重叠。
- C004 silentkamper/agent-skill-vault：REGISTER_ONLY / LICENSE_PENDING。卡牌 effect-resolution reference 能修复现有断链，但来源归属与 Apache/MIT 元数据冲突尚未解决。

## 目录

- `GSH-009-任务认领记录.md`：任务认领和状态。
- `GSH-009-检索与缺口报告.md`：现有能力去重、检索范围、候选统计和验证记录。
- `GSH-009-C00*-*-评估.md`：每个候选一份独立评估。
- `upstream-snapshot/`：只保存建议局部适配的 MengTo/Skills 原始文件、MIT LICENSE 和本地隔离测试。
- `SHA256SUMS.txt`：候选区文件 SHA-256 清单（不包含清单自身）。

## 提交

- PR：[#13](https://github.com/a2315758011/youxi-zhizuo/pull/13)，等待独立验收。

## 当前验证

- SHA-256：14/14 PASS。
- MengTo chain planner：8 项隔离断言 PASS。
- 用户具体游戏工程测试：未执行。

## 保护边界

没有复制整个上游仓库；没有执行任何上游安装/网络脚本；没有修改 main、正式技能库、来源索引、任务矩阵或其他 Agent 文件。未在用户具体游戏工程实测，所有候选最高为 B/C 级。
