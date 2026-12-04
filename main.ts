import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const IN = "/input";
const OUT = "/output";
const MU = [4.568441, 1.224977, 0.740996, 0.843606, 0.123526, 0.409214, 1.31168, 2.459892, 8.060291, 0.157419, 0.643055];
const SD = [1.663157, 2.320452, 1.868003, 1.779015, 0.204319, 0.299962, 0.746174, 0.620091, 1.31499, 0.364196, 1.794411];
const W = [1.36394, -2.164228, 1.574581, -0.333424, 0.166733, 0.582023, 0.372912, 0.412927, -0.152206, 0.00373, 1.946648];

type Game = {
  id: string | number;
  visits: number;
  favorites: number;
  avg_session_min: number;
  days_since_release: number;
  daily_visits: number[];
};

type Snapshot = {
  games: Game[];
};

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2;
}

function features(game: Game): number[] {
  const daily = game.daily_visits;
  const length = daily.length;
  const recent = daily.slice(-Math.min(3, length));
  const m3 = median(recent);
  const m7 = median(daily.slice(-Math.min(7, length)));
  const mf = median(daily.slice(0, Math.min(7, length)));
  const recentMax = recent.length === 0 ? 0 : Math.max(...recent);

  let sx = 0;
  let sy = 0;
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (let i = 0; i < length; i += 1) {
    const y = Math.log1p(daily[i]);
    sx += i;
    sy += y;
    sxx += i * i;
    sxy += i * y;
    syy += y * y;
  }

  const n = length;
  const numerator = n * sxy - sx * sy;
  const xVariance = n * sxx - sx * sx;
  const slope = n > 1 ? numerator / xVariance : 0;
  const denominator = (n * syy - sy * sy) * xVariance;
  const r2 = denominator > 1e-9
    ? Math.min(1, Math.max(0, (numerator * numerator) / denominator))
    : 0;

  return [
    Math.log1p(m3),
    Math.log((m3 + 1) / (mf + 1)),
    Math.log((m7 + 1) / (mf + 1)),
    Math.log((recentMax + 1) / (m7 + 1)),
    slope,
    r2,
    Math.min((game.favorites / Math.max(game.visits, 1)) * 25, 6),
    Math.log(Math.max(game.avg_session_min, 0.1)),
    Math.log1p(game.visits),
    game.days_since_release <= 6 ? 1 : 0,
    Math.log((daily[length - 1] + 1) / (m7 + 1)),
  ];
}

function score(game: Game): number {
  const values = features(game);
  let total = 0;
  for (let i = 0; i < W.length; i += 1) {
    total += W[i] * ((values[i] - MU[i]) / SD[i]);
  }
  return total;
}

const inputName = readdirSync(IN).sort()[0];
const snapshot = JSON.parse(readFileSync(`${IN}/${inputName}`, "utf8")) as Snapshot;
const games = snapshot.games;

let recentTotal = 0;
let baselineTotal = 0;
for (const game of games) {
  const daily = game.daily_visits;
  recentTotal += daily.slice(-Math.min(3, daily.length)).reduce((sum, value) => sum + value, 0);
  baselineTotal += daily.slice(0, Math.min(7, daily.length)).reduce((sum, value) => sum + value, 0);
}
const drift = (recentTotal / 3) / (baselineTotal / 7);

let listLength: number;
if (games.length < 100) {
  listLength = 4;
} else if (drift < 1.09) {
  listLength = 0;
} else if (drift < 1.28) {
  listLength = 4;
} else if (drift < 1.4) {
  listLength = 8;
} else {
  listLength = 10;
}

const ranked = listLength === 0
  ? []
  : games
    .map((game, index) => ({ game, index, value: score(game) }))
    .filter(({ game }) => game.visits < 25000)
    .sort((a, b) => b.value - a.value || a.index - b.index)
    .slice(0, listLength)
    .map(({ game }) => String(game.id));

const stem = inputName.replace(/\.[^.]*$/, "");
writeFileSync(`${OUT}/${stem}.out`, JSON.stringify({ ranked: [...new Set(ranked)] }));
