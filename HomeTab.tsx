import { useState, useEffect } from 'react';
import { Plus, Check, Trash2, ListTodo, BookMarked, FileText, Brain, Sparkles, Clock, Coins } from 'lucide-react';
import type { TodoItem, DocItem, ScheduleItem } from '../types';
import { DAYS, SUBJECT_MAP } from '../subjects';
import StatsPanel from '../components/StatsPanel';
import DailyMissions from '../components/DailyMissions';
import Leaderboard from '../components/Leaderboard';
import ProfileShopModal from '../components/ProfileShopModal';
import { nextSession, minutesOf, computeStreak } from '../utils/studyStats';
import { getPoints } from '../utils/points';
import { getProfile, bgClass } from '../utils/profile';

interface Props {
  todos: TodoItem[];
  setTodos: React.Dispatch<React.SetStateAction<TodoItem[]>>;
  docs: DocItem[];
  schedule: ScheduleItem[];
  quizDoneCount: number;
  onGoLibrary: () => void;
}

function greeting() {
  const h = new Date().getHours();
  if (h < 11) return 'Chào buổi sáng';
  if (h < 14) return 'Chào buổi trưa';
  if (h < 18) return 'Chào buổi chiều';
  return 'Chào buổi tối';
}

function todayLabel() {
  const d = new Date().getDay();
  return DAYS[(d + 6) % 7];
}

export default function HomeTab({ todos, setTodos, docs, schedule, quizDoneCount, onGoLibrary }: Props) {
  const [input, setInput] = useState('');
  const [shopOpen, setShopOpen] = useState(false);
  const [profileTick, setProfileTick] = useState(0);

  useEffect(() => {
    const refresh = () => setProfileTick((n) => n + 1);
    window.addEventListener('ht10-profile-changed', refresh);
    return () => window.removeEventListener('ht10-profile-changed', refresh);
  }, []);

  const profile = getProfile();

  const add = () => {
    const text = input.trim();
    if (!text) return;
    setTodos((prev) => [
      { id: crypto.randomUUID(), text, done: false, createdAt: Date.now() },
      ...prev,
    ]);
    setInput('');
  };

  const toggle = (id: string) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const remove = (id: string) => setTodos((prev) => prev.filter((t) => t.id !== id));

  const todayName = todayLabel();
  const todaySchedule = schedule.filter((s) => s.day === todayName);
  const doneCount = todos.filter((t) => t.done).length;
  const upcoming = nextSession(schedule);
  const nowMin = new Date().getHours() * 60 + new Date().getMinutes();
  const points = getPoints().balance;
  const streak = computeStreak(schedule);

  const stats = [
    { label: 'Lịch học hôm nay', value: todaySchedule.length, icon: FileText, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'Tài liệu đã lưu', value: docs.length, icon: BookMarked, color: 'bg-pink-50 text-pink-600' },
    { label: 'Bài trắc nghiệm đã làm', value: quizDoneCount, icon: Brain, color: 'bg-green-50 text-green-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Hero greeting */}
      <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${bgClass(profile.bg)} text-white p-6 sm:p-8 shadow-sm`}>
        <div className="absolute -right-6 -top-6 w-40 h-40 rounded-full bg-white/10" />
        <div className="absolute -right-12 bottom-0 w-28 h-28 rounded-full bg-white/10" />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-xs font-medium">
              <Sparkles size={13} /> {todayName}, {new Date().toLocaleDateString('vi-VN', { day: 'numeric', month: 'long' })}
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-xs font-medium">
              <Coins size={13} /> {points} điểm
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShopOpen(true)}
              className="grid place-items-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 text-3xl shadow-inner hover:bg-white/30 transition shrink-0"
              title="Sửa hồ sơ, đổi avatar và nền"
            >
              {profile.avatar === 'sprout' ? '🌱' : profile.avatar === 'star' ? '⭐' : profile.avatar === 'rocket' ? '🚀' : profile.avatar === 'cat' ? '🐱' : profile.avatar === 'bird' ? '🐦' : profile.avatar === 'ghost' ? '👻' : profile.avatar === 'bot' ? '🤖' : '👑'}
            </button>
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold leading-tight truncate">{greeting()}, {profile.name}!</h1>
              <p className="text-white/80 mt-1.5 text-sm sm:text-base flex items-center gap-2">
                Cùng học tập hiệu quả mỗi ngày nhé.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ProfileShopModal open={shopOpen} onClose={() => setShopOpen(false)} />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="card p-3.5 sm:p-4 flex flex-col gap-2">
              <span className={`grid place-items-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${s.color}`}>
                <Icon size={18} />
              </span>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900 leading-none">{s.value}</div>
                <div className="text-[11px] sm:text-xs text-slate-500 mt-1 leading-tight">{s.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Streak + weekly chart */}
      <StatsPanel schedule={schedule} />

      {/* Daily missions */}
      <DailyMissions />

      {/* Class leaderboard */}
      <Leaderboard myStreak={streak} />

      {/* Next session countdown */}
      {upcoming && (
        <div className="card p-4 flex items-center gap-3 border-l-4 border-l-amber-400 bg-gradient-to-r from-amber-50/60 to-white">
          <span className="grid place-items-center w-10 h-10 rounded-xl bg-amber-100 text-amber-600 shrink-0">
            <Clock size={19} />
          </span>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-slate-900">
              {SUBJECT_MAP[upcoming.item.subject].label} · {upcoming.item.day}, {upcoming.item.start}
            </div>
            <div className="text-xs text-amber-700 font-medium mt-0.5">
              {upcoming.item.day === todayName && upcoming.minutesLeft > 0 && upcoming.minutesLeft < 60
                ? `Sắp bắt đầu — ${upcoming.label}!`
                : upcoming.label.charAt(0).toUpperCase() + upcoming.label.slice(1)}
              {upcoming.item.day !== todayName && ` — ${upcoming.item.day}`}
            </div>
          </div>
          <span className="chip bg-amber-100 text-amber-700 shrink-0">Học ngay thôi!</span>
        </div>
      )}
      {todaySchedule.length > 0 && (
        <div className="card p-4 sm:p-5">
          <h2 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <FileText size={18} className="text-indigo-600" /> Lịch học hôm nay
          </h2>
          <div className="space-y-2">
            {todaySchedule.map((s) => (
              <div key={s.id} className="flex items-center gap-3 py-2 px-3 rounded-xl bg-slate-50">
                <div className="text-xs font-semibold text-slate-500 w-24 tabular-nums">{s.start} – {s.end}</div>
                <div className="text-sm font-medium text-slate-800 flex-1 truncate">{SUBJECT_MAP[s.subject].label}</div>
                {s.status !== 'done' && s.day === todayName && minutesOf(s.start) > nowMin && (
                  <span className="chip bg-amber-100 text-amber-700 hidden sm:inline-flex shrink-0">
                    Còn {minutesOf(s.start) - nowMin} phút
                  </span>
                )}
                <span className={`chip ${s.status === 'done' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                  {s.status === 'done' ? 'Đã học' : 'Chưa học'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Todo list */}
      <div className="card p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-4">
          <ListTodo size={18} className="text-indigo-600" />
          <h2 className="font-semibold text-slate-900">Việc cần làm hôm nay</h2>
          {todos.length > 0 && (
            <span className="ml-auto text-xs text-slate-500">{doneCount}/{todos.length} hoàn thành</span>
          )}
        </div>

        <div className="flex gap-2 mb-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
            placeholder="Thêm việc cần làm..."
            className="input-field"
          />
          <button onClick={add} className="btn-primary shrink-0">
            <Plus size={18} /> Thêm
          </button>
        </div>

        {todos.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-sm">
            <ListTodo size={28} className="mx-auto mb-2 opacity-50" />
            Chưa có việc nào. Thêm ngay để bắt đầu ngày học tập nhé!
          </div>
        ) : (
          <ul className="space-y-1.5">
            {todos.map((t) => (
              <li
                key={t.id}
                className="group flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-slate-50 transition"
              >
                <button
                  onClick={() => toggle(t.id)}
                  className={`grid place-items-center w-5 h-5 rounded-md border-2 transition shrink-0 ${
                    t.done ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 hover:border-indigo-400'
                  }`}
                  aria-label="Đánh dấu hoàn thành"
                >
                  {t.done && <Check size={13} strokeWidth={3} />}
                </button>
                <span className={`flex-1 text-sm ${t.done ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                  {t.text}
                </span>
                <button
                  onClick={() => remove(t.id)}
                  className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 transition"
                  aria-label="Xóa"
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Quick link */}
      <button
        onClick={onGoLibrary}
        className="w-full card p-4 flex items-center gap-3 text-left hover:shadow-md transition group"
      >
        <span className="grid place-items-center w-10 h-10 rounded-xl bg-pink-50 text-pink-600">
          <BookMarked size={20} />
        </span>
        <div className="flex-1">
          <div className="font-medium text-slate-900 text-sm">Mở kho tài liệu lớp 10</div>
          <div className="text-xs text-slate-500">Xem tài liệu các môn Toán, Văn, Anh, Lí, Hóa</div>
        </div>
        <span className="text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5 transition">→</span>
      </button>
    </div>
  );
}
