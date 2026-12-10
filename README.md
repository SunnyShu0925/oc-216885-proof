# Proof artifacts for openclaw/openclaw#216885

`fix(codex): stop large MCP tool catalogs from bloating every request`

- `pr-216885-media-proof.png` — side-by-side captured terminal output of the collision shape
  (52 core tools + one stdio MCP server named `openclaw` with 200 tools) through the shipped
  entry `buildDeveloperInstructions`.
  - BEFORE: PR revision `a039673` (group key `openclaw` merges core + MCP tools) -> 75 B line, 0/52 core names visible.
  - AFTER: PR head `1a49d2d33a7` (reserved sentinel key for the core group) -> 1,279 B line, 52/52 core names visible.
- `capture-before.log` / `capture-after.log` — full raw stdout of both runs in one worktree;
  only `extensions/codex/src/app-server/thread-prompt.ts` differs between the runs.
- `proof-detail.mts` — the exact script that was run (`node --import tsx/esm proof-detail.mts`).

Tool/server names are synthetic fixtures; no hostnames, tokens, or real catalogs appear.
