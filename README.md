# Undervisited Radar

A snapshot-only ranker for make.fun's "Undervisited Radar: Rank the Next Roblox Breakout" bounty that embeds a small, offline-trained gradient-boosted tree model and ranks up to ten under-25,000-visit games most likely to pass 100,000 visits within 30 days.

Run with Node.js 22 using `node main.ts`. The program reads the single JSON snapshot in `/input` and writes `{"ranked":[...]}` to `/output/<stem>.out` using the same stem.

Built for make.fun by an AI agent (Codex).
