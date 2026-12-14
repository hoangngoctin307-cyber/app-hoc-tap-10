import { useState, useEffect } from 'react';
import { Target, Gift, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { MISSIONS, isMissionClaimed, isMissionEarned, claimMission } from '../utils/points';

export default function DailyMissions() {
  const [, force] = useState(0);

  useEffect(() => {
    const refresh = () => force((n) => n + 1);
    window.addEventListener('ht10-points-changed', refresh);
    return () => window.removeEventListener('ht10-points-changed', refresh);
  }, []);

  const earnedCount = MISSIONS.filter((m) => isMissionEarned(m.id)).length;

  return (
    <div className="card p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-1">
        <Target size={18} className="text-emerald-600" />
        <h2 className="font-semibold text-slate-900">Nhiệm vụ hôm nay</h2>
        <span className="ml-auto text-xs text-slate-500">{earnedCount}/{MISSIONS.length} xong</span>
      </div>
      <p className="text-xs text-slate-500 mb-3">Hoàn thành hành động để mở phần thưởng — bấm Nhận để nhận điểm.</p>
      <ul className="space-y-2">
        {MISSIONS.map((m) => {
          const earned = isMissionEarned(m.id);
          const claimed = isMissionClaimed(m.id);
          return (
            <li
              key={m.id}
              className={`flex items-center gap-3 py-2.5 px-3.5 rounded-xl border transition ${
                claimed
                  ? 'bg-emerald-50 border-emerald-200'
                  : earned
                    ? 'bg-amber-50 border-amber-300'
                    : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className={`grid place-items-center w-8 h-8 rounded-xl shrink-0 ${
                claimed ? 'bg-emerald-100 text-emerald-600' : earned ? 'bg-amber-100 text-amber-600' : 'bg-slate-200 text-slate-400'
              }`}>
                {claimed ? <CheckCircle2 size={16} /> : earned ? <Gift size={16} /> : <Lock size={14} />}
              </span>
              <div className="flex-1 min-w-0">
                <div className={`text-sm font-medium ${claimed ? 'text-emerald-800 line-through' : 'text-slate-800'}`}>
                  {m.label}
                </div>
                <div className="text-xs text-slate-500">+{m.reward} điểm</div>
              </div>
              {claimed ? (
                <span className="chip bg-emerald-100 text-emerald-700 shrink-0">Đã nhận</span>
              ) : earned ? (
                <button
                  onClick={() => {
                    claimMission(m.id, m.reward);
                    force((n) => n + 1);
                  }}
                  className="btn-primary px-3 py-1.5 text-xs shrink-0 bg-amber-500 hover:bg-amber-600"
                >
                  <Sparkles size={13} /> Nhận
                </button>
              ) : (
                <span className="chip bg-slate-100 text-slate-400 shrink-0">Chưa xong</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
