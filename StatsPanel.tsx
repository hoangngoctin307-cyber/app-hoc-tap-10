import { Flame, CalendarCheck, Trophy } from 'lucide-react';
import type { ScheduleItem } from '../types';
import { computeStreak, weekStats } from '../utils/studyStats';
import { DAYS } from '../subjects';

export default function StatsPanel({ schedule }: { schedule: ScheduleItem[] }) {
  const streak = computeStreak(schedule);
  const week = weekStats(schedule);
  const maxDone = Math.max(...week.map((w) => w.done), 1);
  const weekDone = week.reduce((a, w) => a + w.done, 0);
  const weekTotal = week.reduce((a, w) => a + w.total, 0);
  const pct = weekTotal > 0 ? Math.round((weekDone / weekTotal) * 100) : 0;

  return (
    <div className="grid sm:grid-cols-2 gap-3">
      {/* Streak card */}
      <div className="card p-4 sm:p-5 flex items-center gap-4 bg-gradient-to-br from-white to-amber-50/60">
        <span className="grid place-items-center w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 shrink-0">
          <Flame size={24} />
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-slate-900 leading-none">{streak}</span>
            <span className="text-sm font-medium text-slate-500">ngày liên tiếp</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {streak >= 3 ? <><Trophy size={12} className="inline text-amber-500" /> Tuyệt vời, giữ vững phong độ nhé!</> : 'Đánh dấu "Đã học" mỗi ngày để duy trì chuỗi!'}
          </p>
        </div>
      </div>

      {/* Weekly chart card */}
      <div className="card p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-3">
          <CalendarCheck size={17} className="text-indigo-600" />
          <h3 className="font-semibold text-slate-900 text-sm">Tuần này</h3>
          <span className="ml-auto text-xs font-medium text-indigo-600">{weekDone}/{weekTotal} buổi · {pct}%</span>
        </div>
        <div className="flex items-end gap-1.5 h-24">
          {week.map((w) => {
            const barH = w.done > 0 ? Math.round((w.done / maxDone) * 100) : 3;
            const todayStyle = w.isToday;
            return (
              <div key={w.day} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div
                  className={`w-full rounded-t-md transition-all ${todayStyle ? 'bg-indigo-500' : w.done > 0 ? 'bg-indigo-300' : 'bg-slate-200'}`}
                  style={{ height: `${barH}%` }}
                  title={`${w.day}: ${w.done}/${w.total} buổi`}
                />
                <span className={`text-[10px] ${todayStyle ? 'font-bold text-indigo-600' : 'text-slate-400'}`}>
                  {DAYS.indexOf(w.day) < 5 ? w.day.replace('Thứ ', 'T') : w.day === 'Thứ 7' ? 'T7' : 'CN'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
