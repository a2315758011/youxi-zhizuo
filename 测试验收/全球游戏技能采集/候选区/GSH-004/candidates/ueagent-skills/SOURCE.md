# Source provenance — UEAgent selected Skills

- Upstream: https://github.com/CarlxsMG/UEAgent
- Source branch: `main`
- Pinned commit: `7a438cd4c8d0e70bff5a342ecf49c1c827e0283c`
- Commit date: 2026-11-28T14:04:26Z
- Repository pushed_at: 2026-12-09T21:44:32Z
- Plugin version: `2.13.0`
- Engine target: Unreal Engine `5.7/5.8`; `Win64` only in the inspected plugin descriptor.
- License: MIT (original `LICENSE` preserved)
- Scope copied: three non-duplicative Skill directories plus the Skill Builder template, original README, and plugin descriptor.
- Source files copied: 7 (plus this provenance file).
- No NOTICE file was present in the upstream tree.

## Included skills

1. `Resources/Skills/ueagent-project-audit/SKILL.md` — read-only project audit, issue classification, evidence and non-destructive reporting.
2. `Resources/Skills/ueagent-skill-builder/SKILL.md` — skill authoring with a mandatory real rehearsal, output verification and evidence requirements; preserves `template.md`.
3. `Resources/Skills/ueagent-tool-map/SKILL.md` — maps 1,585 plugin tools across 57 domains and directs discovery to the tool catalog.

## Deliberately excluded upstream skills

- `ueagent-blueprint-actor`: overlaps the local `unreal-blueprints` skill and is tightly bound to UEAgent's actor creation tool names.
- `ueagent-level-lighting`: useful but narrower than the selected project-audit/tool-discovery/skill-authoring increment; can be a separate future task.
- `ueagent-contribute-fix` and `ueagent-report-issue`: repository/plugin maintenance rather than reusable game-development capabilities.

## Runtime dependencies and compatibility

- Requires the UEAgent Editor plugin and its Streamable HTTP MCP endpoint. README states any MCP client can connect; client-specific config helpers are documented for several clients but CodeBuddy CN is not explicitly listed.
- The plugin includes per-tool preconditions, readback verification, undo support and a serialized editor queue. These are plugin capabilities, not guarantees provided by the Skill files alone.
- The inspected CI commit has successful static/catalog, docs-link/Agent-Skills-format, and Python-lint jobs. It does not prove live Unreal Editor runtime acceptance.
- No UEAgent plugin was installed or executed; CodeBuddy CN v4.12.4 connectivity remains unverified.

## Import recommendation

`IMPORT` the three selected Skills as a separate plugin-bound pack, retaining their explicit UEAgent dependency metadata in the library index. Do not import the UEAgent C++ plugin or its large generated catalog as Skill content.

## Verification limits

- Original MIT LICENSE, README, plugin descriptor, selected Skill bodies and template were read.
- Upstream CI run `46152770055`: CI, Docs, CodeQL completed successfully. CI checks generated catalog consistency, copyright notices and outcome honesty; Docs checks relative links and Agent Skills format; Python tools lint passed.
- No third-party installer, editor plugin, build, MCP server or user project was executed.
