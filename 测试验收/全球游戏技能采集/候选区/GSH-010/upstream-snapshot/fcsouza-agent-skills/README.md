# fcsouza/agent-skills narrative candidate snapshot

- Upstream: https://github.com/fcsouza/agent-skills
- Fixed commit: `04cfec4986166886d2970efe335e7ba0517de4bd`
- Checked: 2026-12-15
- License: MIT; original LICENSE retained.
- Included source files are stored as `SKILL.md.upstream` so repository skill-count validation does not treat candidate snapshots as active skills. Included skills: `worldbuilding`, `story-structure-game`, `character-design-narrative`.
- Included complete references and templates for those skills, plus the `world-lore.md` template referenced by worldbuilding.
- Not included for direct adoption: `quest-narrative-coherence` checker and `quest-mission-design` code. They are evaluated separately because their cross-skill dependencies and quest completion semantics need additional validation.
- Optional related dependencies mentioned upstream: `game-economy-design`, `game-localization`, `quest-narrative-coherence`. These are not bundled as required runtime dependencies.
- This snapshot is a source review package, not an engine-specific tested integration.