# MengTo/Skills candidate snapshot

- Upstream: https://github.com/MengTo/Skills
- Fixed commit: `f83641b8d988b3fb63e20365fd3d47d9cb29dbb7`
- Checked: 2026-12-15
- License: MIT; original LICENSE retained.
- Included only: `design-action-combat` and `build-elemental-spells` plus the pure chain-target helper.
- Excluded: combat animation, VFX, skill-polish, art assets and their installation/tooling (GSH-013 / asset-art boundary).
- The candidate helper is Three.js Vector3-shaped; adapt to Cocos `Vec3` and the project's physics/line-of-sight query before production use.
- Local test: `node tests/plan-chain.test.mjs` on Node v22.16.0; 8 assertions pass. This is an isolated helper test, not a user-game test.
