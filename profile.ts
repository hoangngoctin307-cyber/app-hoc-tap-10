import { spendPoints } from './points';

export interface Profile {
  name: string;
  avatar: string;
  bg: string;
  unlockedAvatars: string[];
  unlockedBgs: string[];
}

const KEY = 'ht10_profile';

const DEFAULT_PROFILE: Profile = {
  name: 'Học sinh lớp 10',
  avatar: 'sprout',
  bg: 'sky',
  unlockedAvatars: ['sprout'],
  unlockedBgs: ['sky'],
};

export interface ShopItem {
  id: string;
  label: string;
  price: number;
  className?: string;
}

export const AVATARS: ShopItem[] = [
  { id: 'sprout', label: 'Mầm non', price: 0 },
  { id: 'star', label: 'Ngôi sao', price: 50 },
  { id: 'rocket', label: 'Tên lửa', price: 100 },
  { id: 'cat', label: 'Mèo con', price: 150 },
  { id: 'bird', label: 'Chim Non', price: 150 },
  { id: 'ghost', label: 'Bóng ma', price: 200 },
  { id: 'bot', label: 'Robot', price: 250 },
  { id: 'crown', label: 'Vương miện', price: 500 },
];

export const BACKGROUNDS: ShopItem[] = [
  { id: 'sky', label: 'Bầu trời', price: 0, className: 'from-sky-400 to-blue-600' },
  { id: 'mint', label: 'Bạc hà', price: 80, className: 'from-emerald-400 to-teal-600' },
  { id: 'sunset', label: 'Hoàng hôn', price: 120, className: 'from-amber-400 to-orange-600' },
  { id: 'rose', label: 'Hoa hồng', price: 150, className: 'from-pink-400 to-rose-600' },
  { id: 'night', label: 'Đêm sao', price: 250, className: 'from-slate-700 to-slate-900' },
];

export function getProfile(): Profile {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...DEFAULT_PROFILE, ...(JSON.parse(raw) as Partial<Profile>) };
  } catch { /* ignore */ }
  return { ...DEFAULT_PROFILE };
}

export function saveProfile(p: Profile) {
  localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new CustomEvent('ht10-profile-changed'));
}

export function buyAvatar(id: string): boolean {
  const item = AVATARS.find((a) => a.id === id);
  const p = getProfile();
  if (!item || p.unlockedAvatars.includes(id)) return false;
  if (!spendPoints(item.price)) return false;
  saveProfile({ ...p, avatar: id, unlockedAvatars: [...p.unlockedAvatars, id] });
  return true;
}

export function buyBackground(id: string): boolean {
  const item = BACKGROUNDS.find((b) => b.id === id);
  const p = getProfile();
  if (!item || p.unlockedBgs.includes(id)) return false;
  if (!spendPoints(item.price)) return false;
  saveProfile({ ...p, bg: id, unlockedBgs: [...p.unlockedBgs, id] });
  return true;
}

export function equipAvatar(id: string) {
  const p = getProfile();
  if (!p.unlockedAvatars.includes(id)) return;
  saveProfile({ ...p, avatar: id });
}

export function equipBackground(id: string) {
  const p = getProfile();
  if (!p.unlockedBgs.includes(id)) return;
  saveProfile({ ...p, bg: id });
}

export function bgClass(id: string): string {
  return BACKGROUNDS.find((b) => b.id === id)?.className ?? 'from-sky-400 to-blue-600';
}
