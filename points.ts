const POINTS_KEY = 'ht10_points';
const CLAIM_KEY = 'ht10_points_claims';

export interface PointsState {
  balance: number;
  total_earned: number;
}

function read(): PointsState {
  try {
    const raw = localStorage.getItem(POINTS_KEY);
    if (raw) return JSON.parse(raw) as PointsState;
  } catch { /* ignore */ }
  return { balance: 0, total_earned: 0 };
}

function write(s: PointsState) {
  localStorage.setItem(POINTS_KEY, JSON.stringify(s));
}

export function getPoints(): PointsState {
  return read();
}

export function addPoints(amount: number): PointsState {
  const s = read();
  if (amount > 0) {
    s.balance += amount;
    s.total_earned += amount;
  } else {
    s.balance = Math.max(s.balance + amount, 0);
  }
  write(s);
  window.dispatchEvent(new CustomEvent('ht10-points-changed'));
  return s;
}

export function spendPoints(amount: number): boolean {
  const s = read();
  if (s.balance < amount) return false;
  s.balance -= amount;
  write(s);
  window.dispatchEvent(new CustomEvent('ht10-points-changed'));
  return true;
}

// Activity log for daily missions (per-date list of action ids done today)
const ACTIVITY_KEY = 'ht10_points_activity';

export function recordActivity(actionId: string) {
  const today = todayKey();
  let all: Record<string, string[]> = {};
  try {
    const raw = localStorage.getItem(ACTIVITY_KEY);
    if (raw) all = JSON.parse(raw) as Record<string, string[]>;
  } catch { /* ignore */ }
  // keep only today to avoid growth
  const trimmed: Record<string, string[]> = { [today]: all[today] ?? [] };
  if (!trimmed[today].includes(actionId)) trimmed[today].push(actionId);
  localStorage.setItem(ACTIVITY_KEY, JSON.stringify(trimmed));
  window.dispatchEvent(new CustomEvent('ht10-points-changed'));
}

export function hasActivity(actionId: string): boolean {
  try {
    const raw = localStorage.getItem(ACTIVITY_KEY);
    if (!raw) return false;
    const all = JSON.parse(raw) as Record<string, string[]>;
    return all[todayKey()]?.includes(actionId) ?? false;
  } catch {
    return false;
  }
}

/** Daily missions: one-time claimable rewards keyed by date */
export interface DailyMission {
  id: string;
  label: string;
  reward: number;
  claimed: boolean;
}

export function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function readClaims(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(CLAIM_KEY);
    if (raw) return JSON.parse(raw) as Record<string, string[]>;
  } catch { /* ignore */ }
  return {};
}

function writeClaims(c: Record<string, string[]>) {
  localStorage.setItem(CLAIM_KEY, JSON.stringify(c));
}

export function isMissionClaimed(missionId: string): boolean {
  const c = readClaims();
  return c[todayKey()]?.includes(missionId) ?? false;
}

export function isMissionEarned(missionId: string): boolean {
  if (missionId === 'daily_login') return true; // always claimable once/day
  return hasActivity(missionId);
}

export function claimMission(missionId: string, reward: number): boolean {
  if (isMissionClaimed(missionId)) return false;
  const c = readClaims();
  const list = c[todayKey()] ?? [];
  list.push(missionId);
  c[todayKey()] = list;
  writeClaims(c);
  addPoints(reward);
  return true;
}

export const MISSIONS: { id: string; label: string; reward: number }[] = [
  { id: 'daily_login', label: 'Đăng nhập mỗi ngày', reward: 10 },
  { id: 'daily_quiz', label: 'Làm 1 bài ôn nhanh', reward: 15 },
  { id: 'daily_exam', label: 'Hoàn thành 1 bài thi thử', reward: 25 },
  { id: 'daily_game', label: 'Chơi 1 lượt trò chơi', reward: 15 },
  { id: 'daily_doc', label: 'Đọc 1 tài liệu ở Kho tài liệu', reward: 10 },
];
