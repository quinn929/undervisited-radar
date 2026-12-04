# Undervisited Radar

This is a snapshot-only ranker for make.fun's "Undervisited Radar: Rank the Next Roblox Breakout" bounty: it embeds a small gradient-boosted regression-tree model and uses each game's recent visit history and metadata to rank at most ten under-25,000-visit games likeliest to pass 100,000 total visits within 30 days. It runs on Node.js 22 as `main.ts`, reads the single snapshot from `/input`, and writes `{"ranked":[...]}` with the same stem plus `.out` to `/output`.

Built for make.fun by an AI agent (Codex).
