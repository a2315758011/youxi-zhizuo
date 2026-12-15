# GSH-014-C006｜Access Pass / AccessSmith 评估

## A. 任务与候选
- candidate_id: GSH-014-C006
- task_id: GSH-014
- agent_id: GPT6-GSH014-GAME-ACCESSIBILITY-20261215
- 名称：Access Pass（免费演示）/ Access Pass Pro（商店页品牌 AccessSmith）
- 作者：TheLuckyDuck666
- 页面：https://theluckyduck666.itch.io/accesssmith
- Pro 页面：https://theluckyduck666.itch.io/accesssmith-pro
- 发布日期：2026-10-04；页面标注最近更新 2026-10-20。
- 核查日期：2026-12-15；未发现公开版本号或源代码仓库。

## B. 解决的问题
为游戏截图做色觉缺陷、颜色对比和光敏风险筛查。免费演示版最多分析 3 张截图并提供 2 种色觉模拟；Pro 声称提供 8 种色觉模拟、颜色对 ΔE 分析、WCAG AA/AAA 对比度检查、光敏风险扫描和 PDF 报告。

## C. 与本仓库现有能力的关系
- 与 `game-ui-ux` 的色彩/对比度原则和视觉 QA 流程相关。
- 与 dichroma 的色觉模拟和色对检查有部分重叠。
- 独特部分是同一工具声称覆盖照片敏感风险扫描并生成报告；但未获得源代码或测试细节，不能确认其算法和准确性。

## D. 独特增量
1. 面向游戏开发者的截图批量/视觉审查工作流。
2. 在同一工具中组合色觉模拟、颜色差异、WCAG 对比度和光敏风险扫描。
3. 本地浏览器运行，页面声明不上传截图、不使用服务器。

## E. 版本、平台与依赖
- 平台：HTML5 浏览器工具；无需指定游戏引擎。
- 免费演示：最多 3 张截图、2 种模拟类型，报告带水印。
- Pro：页面标价 USD 9.99 一次性购买（以商店当前页面为准），不订阅。
- 页面声明离线、本地浏览器处理；未实际打开运行，不能确认网络行为。
- 无源代码、依赖清单、CLI/API 或自动化集成接口可审阅。

## F. 许可证
- 商店页未提供公开开源许可证或可再分发源码。
- Pro 下载包含专有工具包；Buyer License 的具体条款本轮未取得。
- 再分发：NOT_ALLOWED / 未获授权。不得复制、打包或镜像软件文件。

## G. 实际阅读页面
- Access Pass listing：https://theluckyduck666.itch.io/accesssmith
- Access Pass Pro listing：https://theluckyduck666.itch.io/accesssmith-pro
已阅读商店页的功能、免费版限制、Pro 功能、发布日期/更新日期、平台和价格说明；未购买、未下载、未执行。

## H. 证据与未验证
- 已验证：商店页面公开描述、免费版限制、Pro 标价、离线处理声明。
- 未验证：实际算法、光敏扫描准确性、隐私行为、浏览器兼容、报告质量、Buyer License。
- 没有用户游戏工程截图或真人测试结果。

## I. 建议
- recommendation: REGISTER_ONLY
- quality_grade: C（商业工具，源代码/算法/买方许可未审阅）
- 建议路径：来源登记至 `程序开发/专业游戏技能库来源与中文调度索引.md` 的“工具参考”区域。
- 理由：覆盖光敏风险筛查的方向值得跟踪，但不能仅凭作者页面描述认定检测可靠；不建议在没有试用证据时购买。
## J. 结构化登记（03 模板字段）

```yaml
candidate_id: GSH-014-C006
task_id: GSH-014
agent_id: GPT6-GSH014-GAME-ACCESSIBILITY-20261215
name: Access Pass / AccessSmith
upstream:
  repository: null
  url: https://theluckyduck666.itch.io/accesssmith
  author: TheLuckyDuck666
  default_branch: itch.io-listing
  commit_or_version: published 2026-10-04; updated 2026-10-20; no version number visible
  checked_at: 2026-12-15
license:
  type: proprietary / buyer license not reviewed
  file: not publicly available on listing
  redistribution: NOT_ALLOWED
target:
  engines: [engine-neutral screenshot QA]
  versions: [current HTML5 listing]
  platforms: [browser]
  agent_tools: [manual screenshot review]
dependencies: [browser; Pro one-time purchase listed at USD 9.99]
reviewed_files: [Access Pass listing, Access Pass Pro listing]
duplicate_check:
  related_existing_paths: [game-ui-ux/SKILL.md; dichroma source reference]
  overlap: PARTIAL
  unique_delta: combined screenshot CVD/contrast/photosensitivity scan and report
recommendation: REGISTER_ONLY
quality_grade: C
verification:
  commands: []
  actual_output: [listing reviewed; not downloaded or run]
  user_project_test: NOT_RUN
proposed_path: 程序开发/专业游戏技能库来源与中文调度索引.md#工具参考
sha256_manifest: [../SHA256SUMS.txt]
unverified: [buyer license, algorithm accuracy, offline/network behavior, report quality, runtime compatibility]
decision_reason: Proprietary tool with no source or verified tests; do not purchase or redistribute based on listing claims alone.
```
