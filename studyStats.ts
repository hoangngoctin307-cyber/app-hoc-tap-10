import type { ScheduleItem } from '../types';
import { SUBJECT_MAP } from '../subjects';
import { DAYS } from '../subjects';

export const DAY_INDEX: Record<string, number> = {
  'Thứ 2': 0,
  'Thứ 3': 1,
  'Thứ 4': 2,
  'Thứ 5': 3,
  'Thứ 6': 4,
  'Thứ 7': 5,
  'Chủ nhật': 6,
};

export function dateKey(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function minutesOf(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

/** Streak = consecutive days (ending today or yesterday) with at least one done schedule */
export function computeStreak(schedule: ScheduleItem[]): number {
  const doneDates = schedule
    .filter((s) => s.status === 'done')
    .map((s) => {
      const today = new Date();
      const monday = new Date(today);
      monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
      monday.setDate(monday.getDate() + DAY_INDEX[s.day]);
      return dateKey(monday);
    });
  const unique = new Set(doneDates);

  let streak = 0;
  const cursor = new Date();
  // Allow streak to start from yesterday if today has no study yet
  if (!unique.has(dateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!unique.has(dateKey(cursor))) return 0;
  }
  while (unique.has(dateKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export interface WeekDayStat {
  day: string;
  date: Date;
  done: number;
  total: number;
  isFuture: boolean;
  isToday: boolean;
}

export function weekStats(schedule: ScheduleItem[]): WeekDayStat[] {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  monday.setHours(0, 0, 0, 0);

  return DAYS.map((day, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    const items = schedule.filter((s) => s.day === day);
    const done = items.filter((s) => s.status === 'done').length;
    return {
      day,
      date,
      done,
      total: items.length,
      isFuture: date.getTime() > today.getTime(),
      isToday: date.toDateString() === today.toDateString(),
    };
  });
}

export interface Countdown {
  item: ScheduleItem;
  minutesLeft: number;
  label: string;
}

/** Next upcoming session (within the current week) with relative time */
export function nextSession(schedule: ScheduleItem[]): Countdown | null {
  const now = new Date();
  const todayIdx = (now.getDay() + 6) % 7;
  const nowMin = now.getHours() * 60 + now.getMinutes();

  const candidates: { item: ScheduleItem; idx: number; startMin: number }[] = [];
  for (const s of schedule) {
    if (s.status === 'done') continue;
    const idx = DAY_INDEX[s.day] ?? 0;
    const start = minutesOf(s.start);
    // today but already past start time → skip
    if (idx === todayIdx && start < nowMin) continue;
    candidates.push({ item: s, idx, startMin: start });
  }
  if (candidates.length === 0) return null;

  candidates.sort((a, b) => {
    // same week ordering: today later first, then future days, then next week Monday
    const aOffset = a.idx - todayIdx + (a.idx < todayIdx ? 7 : 0);
    const bOffset = b.idx - todayIdx + (b.idx < todayIdx ? 7 : 0);
    if (aOffset !== bOffset) return aOffset - bOffset;
    return a.startMin - b.startMin;
  });

  const next = candidates[0];
  const dayOffset = next.idx - todayIdx + (next.idx < todayIdx ? 7 : 0);

  let minutesLeft: number;
  if (dayOffset === 0) minutesLeft = next.startMin - nowMin;
  else minutesLeft = dayOffset * 24 * 60 - nowMin + next.startMin;

  const item = next.item;
  let label: string;
  if (dayOffset === 0) {
    if (minutesLeft < 60) label = `còn ${minutesLeft} phút nữa`;
    else label = `còn ${Math.round(minutesLeft / 60)} giờ nữa`;
  } else if (dayOffset === 1) label = 'ngày mai';
  else label = `còn ${dayOffset} ngày nữa`;

  return { item, minutesLeft, label };
}
