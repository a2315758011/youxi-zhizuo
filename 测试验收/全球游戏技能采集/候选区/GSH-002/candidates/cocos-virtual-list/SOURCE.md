# Source provenance

- Upstream: https://github.com/VaJoy/cocos-virtual-list
- Author: VaJoy Lan
- Default branch: main
- Pinned commit: `4bb99e3681fdbd74472adb46f784bbb36e9fa83b`
- Commit date: 2026-08-18T10:44:27Z
- License: MIT (original upstream `LICENSE` is included beside this file)
- Original skill root: `skills/` (contains `SKILL.md`, `references/`, and `examples/`)
- Imported layout: `skill/cocos-virtual-list/` (the source `skills/` folder is normalized to the Agent Skills conventional named-skill directory; all 28 upstream files under `skills/` are preserved byte-for-byte)
- Original README: `SOURCE-README.md`

## Import notes

The original repository places `SKILL.md` directly under `skills/`, not under `skills/cocos-virtual-list/`. This candidate package normalizes the directory name to `cocos-virtual-list` without editing the skill body or its relative references.

The example project is retained in full, including Creator `.meta` files, scene, settings, source scripts, and tsconfig. No demo files were removed or rewritten.

## Review caveats

- The skill's general `VirtualListView.ts` example documents equal-height O(1), variable-height prefix-sum/binary-search O(log n), multi-template pools, slot rotation, and measured-size correction.
- The included runnable demo project uses a separate simpler fixed-size `VirtualList.ts`; it does not demonstrate or test every advanced feature in `VirtualListView.ts`.
- The example project declares Creator version 3.8.6; its package name contains `3.8.5`, a naming inconsistency only.
- No automated test suite or CI workflow was found in the upstream tree. The example was not run in this task or in the user's project.
