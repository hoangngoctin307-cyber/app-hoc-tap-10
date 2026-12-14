import { useState } from 'react';
import { Plus, Check, Trash2, CalendarDays, Clock, CheckCircle2, Circle, Play, CalendarRange, List } from 'lucide-react';
import type { ScheduleItem, SubjectKey } from '../types';
import { SUBJECTS, DAYS } from '../subjects';
import SubjectIcon from '../components/SubjectIcon';
import Modal from '../components/Modal';
import { DAY_INDEX, minutesOf } from '../utils/studyStats';

interface Props {
  schedule: ScheduleItem[];
  setSchedule: React.Dispatch<React.SetStateAction<ScheduleItem[]>>;
}

function currentStatus(s: ScheduleItem): 'upcoming' | 'now' | 'past' {
  const now = new Date();
  const todayIdx = (now.getDay() + 6) % 7;
  if (DAY_INDEX[s.day] !== todayIdx) return 'upcoming';
  const nowMin = now.getHours() * 60 + now.getMinutes();
  if (nowMin >= minutesOf(s.start) && nowMin < minutesOf(s.end)) return 'now';
  return nowMin >= minutesOf(s.end) ? 'past' : 'upcoming';
}

function durationLabel(s: ScheduleItem): string {
  const mins = minutesOf(s.end) - minutesOf(s.start);
  if (mins <= 0) return '';
  if (mins < 60) return `${mins} phút`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m === 0 ? `${h} giờ` : `${h} giờ ${m} phút`;
}

export default function ScheduleTab({ schedule, setSchedule }: Props) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<'week' | 'day'>('week');
  const todayName = DAYS[(new Date().getDay() + 6) % 7];
  const [selectedDay, setSelectedDay] = useState(todayName);
  const [form, setForm] = useState<{ day: string; subject: SubjectKey; start: string; end: string }>({
    day: 'Thứ 2',
    subject: 'toan',
    start: '19:00',
    end: '20:00',
  });

  const addSchedule = () => {
    const item: ScheduleItem = {
      id: crypto.randomUUID(),
      day: form.day,
      subject: form.subject,
      start: form.start,
      end: form.end,
      status: 'pending',
    };
    setSchedule((prev) => [...prev, item].sort(sortSchedule));
    setOpen(false);
  };

  const toggleStatus = (id: string) =>
    setSchedule((prev) => prev.map((s) => (s.id === id ? { ...s, status: s.status === 'done' ? 'pending' : 'done' } : s)));

  const remove = (id: string) => setSchedule((prev) => prev.filter((s) => s.id !== id));

  const byDay: Record<string, ScheduleItem[]> = {};
  for (const d of DAYS) byDay[d] = [];
  for (const s of schedule) {
    if (byDay[s.day]) byDay[s.day].push(s);
  }
  for (const d of DAYS) byDay[d].sort(sortSchedule);

  const doneCount = schedule.filter((s) => s.status === 'done').length;
  const visibleDays = view === 'week' ? DAYS : [selectedDay];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Lịch học cá nhân</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {schedule.length > 0 ? `${doneCount}/${schedule.length} buổi đã hoàn thành trong tuần` : 'Lên thời gian biểu học tập theo tuần'}
          </p>
        </div>
        <button onClick={() => setOpen(true)} className="btn-primary shrink-0">
          <Plus size={18} /> <span className="hidden xs:inline sm:inline">Thêm lịch</span>
        </button>
      </div>

      {/* View toggle + day selector */}
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex bg-slate-100 rounded-xl p-1">
          <button
            onClick={() => setView('week')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${view === 'week' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            <CalendarRange size={14} /> Cả tuần
          </button>
          <button
            onClick={() => setView('day')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${view === 'day' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            <List size={14} /> Theo ngày
          </button>
        </div>
        {view === 'day' && (
          <div className="flex gap-1.5 overflow-x-auto pb-0.5">
            {DAYS.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDay(d)}
                className={`chip shrink-0 transition ${selectedDay === d ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'} ${d === todayName && selectedDay !== d ? 'ring-1 ring-indigo-300' : ''}`}
              >
                {d}{d === todayName ? ' ·nay' : ''}
              </button>
            ))}
          </div>
        )}
      </div>

      {schedule.length === 0 ? (
        <div className="card p-10 text-center text-slate-400">
          <CalendarDays size={32} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">Chưa có lịch học nào. Nhấn "Thêm lịch" để bắt đầu lên thời gian biểu.</p>
        </div>
      ) : (
        <div className="space-y-5">
          {visibleDays.map((day) => {
            const items = byDay[day];
            if (items.length === 0) return null;
            return (
              <section key={day}>
                <h2 className="font-semibold text-slate-700 text-sm mb-2.5 flex items-center gap-2">
                  {day}
                  {day === todayName && <span className="chip bg-indigo-100 text-indigo-700">Hôm nay</span>}
                </h2>
                <div className="space-y-2">
                  {items.map((s) => {
                    const sub = SUBJECTS.find((x) => x.key === s.subject)!;
                    const done = s.status === 'done';
                    const status = currentStatus(s);
                    return (
                      <div
                        key={s.id}
                        className={`card p-3.5 flex items-center gap-3 group transition ${
                          done ? 'opacity-70' : status === 'now' ? 'ring-2 ring-green-400 bg-green-50/50' : ''
                        }`}
                      >
                        <span className={`grid place-items-center w-10 h-10 rounded-xl ${sub.bg} ${sub.text} shrink-0`}>
                          <SubjectIcon subject={sub} size={18} />
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className={`font-medium text-sm ${done ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                            {sub.label}
                          </div>
                          <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5 flex-wrap">
                            <span className="flex items-center gap-1"><Clock size={12} /> {s.start} – {s.end}</span>
                            {durationLabel(s) && <span className="text-slate-400">· {durationLabel(s)}</span>}
                          </div>
                        </div>
                        {status === 'now' && !done && (
                          <span className="chip bg-green-100 text-green-700 shrink-0 hidden sm:inline-flex">
                            <Play size={12} /> Đang học
                          </span>
                        )}
                        <button
                          onClick={() => toggleStatus(s.id)}
                          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition shrink-0 ${
                            done ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                          }`}
                        >
                          {done ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                          {done ? 'Đã học' : 'Chưa học'}
                        </button>
                        <button
                          onClick={() => remove(s.id)}
                          className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-slate-300 hover:bg-red-50 hover:text-red-500 transition shrink-0"
                          aria-label="Xóa lịch"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      <Modal open={open} title="Thêm lịch học mới" onClose={() => setOpen(false)}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Ngày trong tuần</label>
            <div className="grid grid-cols-4 gap-2">
              {DAYS.map((d) => (
                <button
                  key={d}
                  onClick={() => setForm((f) => ({ ...f, day: d }))}
                  className={`px-2 py-2 rounded-xl text-sm font-medium border-2 transition ${
                    form.day === d ? 'bg-primary-50 text-primary-700 border-primary-300' : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Môn học</label>
            <div className="grid grid-cols-3 gap-2">
              {SUBJECTS.map((s) => (
                <button
                  key={s.key}
                  onClick={() => setForm((f) => ({ ...f, subject: s.key }))}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-sm font-medium border-2 transition ${
                    form.subject === s.key ? `${s.bg} ${s.text} border-current` : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <SubjectIcon subject={s} size={15} /> {s.label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Từ giờ</label>
              <input
                type="time"
                value={form.start}
                onChange={(e) => setForm((f) => ({ ...f, start: e.target.value }))}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Đến giờ</label>
              <input
                type="time"
                value={form.end}
                onChange={(e) => setForm((f) => ({ ...f, end: e.target.value }))}
                className="input-field"
              />
            </div>
          </div>
          <div className="flex gap-2 pt-1">
            <button onClick={() => setOpen(false)} className="btn-ghost flex-1">Hủy</button>
            <button onClick={addSchedule} className="btn-primary flex-1">
              <Check size={18} /> Lưu lịch học
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function sortSchedule(a: ScheduleItem, b: ScheduleItem) {
  const dayOrder = (d: string) => DAYS.indexOf(d);
  if (dayOrder(a.day) !== dayOrder(b.day)) return dayOrder(a.day) - dayOrder(b.day);
  return a.start.localeCompare(b.start);
}
