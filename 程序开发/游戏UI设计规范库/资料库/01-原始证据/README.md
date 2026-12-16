# 01 原始证据索引

只保存可回访证据的元数据和定位信息，不将未经许可的商业媒体批量复制到仓库。

每条证据一份 Markdown 文件，建议包含：

```yaml
evidence_id: EVD-PUBG-HUD-20261216-001
game: 和平精英
game_version: unknown
release_channel: live
platform: Android
device_priority: MOBILE_PRIMARY
orientation: landscape
input_method: touch
screen_class: phone_large
ui_module: combat_hud
ui_state: default
evidence_type: gameplay_video
source_url: https://example.com/source
source_title: ""
author: ""
published_at: ""
collected_at: 2026-12-16
video_timestamp: ""
media_locator: ""
is_actual_gameplay: unknown
source_tier: B
confidence: C
limitations:
  - 当前版本号未核实
  - 仅能证明可见布局，未证明交互结果
status: DISCOVERED
collector_agent: ""
related_analysis: []
```

状态从 DISCOVERED 开始。确认页面和内容可访问、版本与平台上下文后才可升 CAPTURED。图片只支持静态观察；交互必须有视频时间戳、官方说明或独立来源佐证。
