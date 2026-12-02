# What this capability file still needs

Written 2026-12-02 while Ava's hub (`avadisabelle/avadisabelle/.miadi/repository-mapping/`) was first indexed.
Read with `mw-repomap capabilities show .`

## Current reality

- `.miadi/capabilities.jsonl` lists the package, its two command lines and 14 enrolled `cnarrative` commands.
- The package row is stated `released` from `npm:coaia-narrative@0.26.1`.
- The MCP server (`coaia-narrative` command line) names its four tool groups in its statement. The format has no row kind for an MCP tool, so single tools are not rows.
- Every row is `pending`. None has been read by a person.

## Desired outcome

Every row `affirmed` by Guillaume or Ava's steward, and the agent skill visible to the scan.

## Next steps

0. The capability file was written on branch `claude/ava-soul-observability-thcn42`. Merge it into `main` once Guillaume has read it, then re-index Ava's hub from `main`.
1. A person reads each row and affirms it: `mw-repomap capabilities state <kind>/<name> --by <person>`.
2. The skill text lives in `src/skill.ts` as a string, so the scan cannot see it. Move it to `skills/coaia-narrative/SKILL.md`, add `skills` to `files` in `package.json`, have `src/skill.ts` read the file, rescan. The skill row then appears by itself.
3. On each release, rescan (`mw-repomap capabilities scan . --check`), then re-index the hub: `mw-repomap capabilities index avadisabelle <this clone> --write` from Ava's profile repo.
4. When the formal bridge to ontology-core's `StructuralTensionChart` is built (miadisabelle/workspace-openclaw#28), state it with `--consumer` on the package row.
