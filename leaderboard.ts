export interface LeaderboardEntry {
  name: string;
  points: number;
  streak: number;
  games: number;
  exams: number;
}

const NAMES = [
  'Minh Anh', 'Quốc Bảo', 'Thu Hà', 'Đức Anh', 'Khánh Linh',
  'Gia Hân', 'Tuấn Kiệt', 'Ngọc Mai', 'Hữu Phước', 'Bảo Trân',
  'Trung Đức', 'Lan Chi', 'Phương Anh', 'Công Minh', 'Hải Yến',
];

/** Deterministic pseudo-random from string seed */
function seeded(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

/** Stable "classmates" leaderboard — same every day for a given week so
 *  the ranking feels alive but doesn't jump around every render. */
export function getLeaderboard(): LeaderboardEntry[] {
  const now = new Date();
  const weekNum = Math.floor(now.getTime() / (7 * 24 * 3600 * 1000));
  const rand = seeded(String(weekNum));
  const entries = NAMES.map((name) => {
    const points = Math.round(80 + rand() * 420);
    const streak = Math.round(1 + rand() * 14);
    const games = Math.round(3 + rand() * 30);
    const exams = Math.round(1 + rand() * 12);
    return { name, points, streak, games, exams };
  });
  // Insert real player from points system if available
  try {
    const raw = localStorage.getItem('ht10_points');
    if (raw) {
      const s = JSON.parse(raw) as { balance: number };
      const rawStats = localStorage.getItem('ht10_player_stats');
      const st = rawStats ? (JSON.parse(rawStats) as { games?: number; exams?: number }) : {};
      const rawStreak = localStorage.getItem('ht10_streak');
      const streak = rawStreak ? (JSON.parse(rawStreak) as number) : 1;
      entries.push({
        name: 'Bạn',
        points: s.balance,
        streak,
        games: st.games ?? 0,
        exams: st.exams ?? 0,
      });
    }
  } catch { /* ignore */ }
  entries.sort((a, b) => b.points - a.points);
  return entries;
}

export function bumpPlayerStat(key: 'games' | 'exams') {
  try {
    const raw = localStorage.getItem('ht10_player_stats');
    const st = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    st[key] = (st[key] ?? 0) + 1;
    localStorage.setItem('ht10_player_stats', JSON.stringify(st));
  } catch { /* ignore */ }
}
