import { useState, useEffect } from 'react';
import { BarChart3, Crown, Medal } from 'lucide-react';
import { getLeaderboard, type LeaderboardEntry } from '../utils/leaderboard';

interface Props {
  myStreak: number;
}

export default function Leaderboard({ myStreak }: Props) {
  const [rows, setRows] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    const refresh = () => {
      const list = getLeaderboard().map((e) => (e.name === 'Bạn' ? { ...e, streak: myStreak } : e));
      setRows(list.sort((a, b) => b.points - a.points));
    };
    refresh();
    window.addEventListener('ht10-points-changed', refresh);
    return () => window.removeEventListener('ht10-points-changed', refresh);
  }, [myStreak]);

  const myRank = rows.findIndex((r) => r.name === 'Bạn') + 1;

  return (
    <div className="card p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-3">
        <BarChart3 size={18} className="text-amber-600" />
        <h2 className="font-semibold text-slate-900">Bảng xếp hạng lớp</h2>
        {myRank > 0 && (
          <span className="ml-auto chip bg-amber-100 text-amber-700 shrink-0">
            <Crown size={12} /> Hạng {myRank}
          </span>
        )}
      </div>
      <ul className="space-y-1.5">
        {rows.slice(0, 8).map((r, i) => {
          const isMe = r.name === 'Bạn';
          return (
            <li
              key={r.name}
              className={`flex items-center gap-3 py-2 px-3 rounded-xl text-sm transition ${
                isMe ? 'bg-indigo-50 border border-indigo-200 font-semibold text-indigo-900' : 'bg-slate-50 text-slate-700'
              }`}
            >
              <span
                className={`grid place-items-center w-6 h-6 rounded-full text-xs font-bold shrink-0 ${
                  i === 0
                    ? 'bg-amber-400 text-white'
                    : i === 1
                      ? 'bg-slate-300 text-slate-700'
                      : i === 2
                        ? 'bg-orange-200 text-orange-700'
                        : 'bg-slate-100 text-slate-400'
                }`}
              >
                {i + 1}
              </span>
              <span className="flex-1 min-w-0 truncate">{r.name}</span>
              <span className="hidden sm:flex items-center gap-1 text-xs text-slate-400 shrink-0">
                <Medal size={12} /> {r.streak} ngày
              </span>
              <span className="tabular-nums font-semibold text-amber-600 shrink-0">{r.points} đ</span>
            </li>
          );
        })}
      </ul>
      <p className="text-xs text-slate-400 mt-3">
        Xếp theo tổng điểm thưởng tích lũy được trong app. Học, thi thử và chơi game nhiều để lên top nhé!
      </p>
    </div>
  );
}
