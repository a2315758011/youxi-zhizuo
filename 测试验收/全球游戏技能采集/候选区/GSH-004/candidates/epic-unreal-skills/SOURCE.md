# Source provenance — Epic Unreal Engine Skills for Claude Code Plugin

- Upstream: https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin
- Source branch: `main`
- Pinned commit: `0e27bde2b55c5d3f6948532f4296aaa3654d8f4b`
- Commit date: 2026-10-23T17:54:46Z
- Repository pushed_at: 2026-10-27T21:36:42Z
- Plugin version: `3.1.2`
- License: MIT (original `LICENSE` preserved)
- Scope copied: complete small upstream plugin package — 3 Skills, 2 references, plugin manifest, hook metadata/script, original README and LICENSE.
- Source file count copied: 10 (plus this provenance file).
- No NOTICE file was present in the upstream tree.

## Included skills

1. `skills/unreal-mcp/SKILL.md` — Epic native Unreal MCP setup, toolset discovery, safe tool invocation, editor/session routing, and operations. Preserves `references/setup.md` and `references/operations.md`.
2. `skills/create-toolset/SKILL.md` — authoring an Unreal MCP Toolset, discovery/registration, compilation and verification.
3. `skills/unreal-skill/SKILL.md` — authoring Unreal AgentSkill UAssets and integrating them with the native AgentSkillToolset.

## Runtime dependencies and compatibility

- Requires an Unreal Editor build that includes/enables Epic's `ModelContextProtocol` plugin and the relevant native toolsets. Epic's 5.9 release notes document the native Unreal MCP and expanded AI/Editor toolsets.
- The source is distributed as a Claude Code plugin (plugin metadata and SessionStart hook are Claude-specific). The Skill bodies are standard `SKILL.md` files, but their `call_tool`/toolset routing instructions assume Epic's native MCP meta-tools.
- `hooks/unreal-context.sh` requires Bash. It was copied for provenance only; it was not executed and must not be installed into CodeBuddy CN as-is.
- The official plugin config examples do not list CodeBuddy CN. A manually configured local MCP endpoint may be possible, but CodeBuddy CN v4.12.4 compatibility is unverified.

## Import recommendation

`PARTIAL_ADAPT`: preserve and import the three Skill bodies and both references; adapt the client setup instructions for the target MCP client and do not install the Claude-specific hook/plugin metadata into CodeBuddy. Keep the original package in this candidate directory as the immutable provenance copy.

## Verification limits

- Upstream LICENSE and all selected source files were read.
- No third-party installer, hook, Unreal Editor plugin, build, or MCP server was executed.
- No UE 5.9 editor or user game project was available for live acceptance.
