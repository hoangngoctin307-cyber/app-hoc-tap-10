import { useState } from 'react';
import { Layers, RotateCcw, Trophy, CheckCircle2 } from 'lucide-react';
import type { SubjectKey } from '../types';
import { SUBJECT_MAP } from '../subjects';
import SubjectIcon from './SubjectIcon';
import { addPoints } from '../utils/points';
import { bumpPlayerStat } from '../utils/leaderboard';

interface MatchPair {
  left: string;
  right: string;
  subject: SubjectKey;
}

const PAIRS: MatchPair[] = [
  { left: 'Định lí Vi-ét', right: 'x₁ + x₂ = −b/a', subject: 'toan' },
  { left: 'Nghiệm phương trình bậc 2', right: 'Δ = b² − 4ac', subject: 'toan' },
  { left: 'Gia tốc', right: 'a = Δv/Δt (m/s²)', subject: 'ly' },
  { left: 'Rơi tự do', right: 'v = g·t, bắt đầu từ v₀ = 0', subject: 'ly' },
  { left: 'Ion', right: 'Kim loại nhường electron cho phi kim', subject: 'hoa' },
  { left: 'Số hiệu nguyên tử', right: 'Z = số proton = số electron', subject: 'hoa' },
  { left: 'Tế bào nhân sơ', right: 'Chưa có màng nhân bao quanh DNA', subject: 'sinh' },
  { left: 'Lục lạp', right: 'Bào quan quang hợp, chỉ có ở thực vật', subject: 'sinh' },
  { left: 'Sử thi', right: 'Kể về anh hùng cộng đồng (Đăm Săn)', subject: 'van' },
  { left: 'Thần thoại', right: 'Giải thích tự nhiên bằng thần linh', subject: 'van' },
  { left: 'Have gone', right: 'Thì hiện tại hoàn thành (V3)', subject: 'anh' },
  { left: 'Volunteer', right: 'Tình nguyện viên / làm việc không công', subject: 'anh' },
];

interface Tile {
  id: number;
  pairId: number;
  text: string;
  side: 'left' | 'right';
  subject: SubjectKey;
}

function buildDeck(): Tile[] {
  const chosen = [...PAIRS].sort(() => Math.random() - 0.5).slice(0, 6);
  const tiles: Tile[] = [];
  chosen.forEach((p, i) => {
    tiles.push({ id: i * 2, pairId: i, text: p.left, side: 'left', subject: p.subject });
    tiles.push({ id: i * 2 + 1, pairId: i, text: p.right, side: 'right', subject: p.subject });
  });
  return tiles.sort(() => Math.random() - 0.5);
}

type Phase = 'intro' | 'playing' | 'over';
const POINTS_PER_ROUND = 60;

export default function MatchingGame() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [wrongPair, setWrongPair] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [earned, setEarned] = useState(0);

  const bestMoves = Number(localStorage.getItem('ht10_match_best') || 0);

  const start = () => {
    setTiles(buildDeck());
    setFlipped([]);
    setMatched([]);
    setWrongPair([]);
    setMoves(0);
    setEarned(0);
    setPhase('playing');
  };

  const finish = (finalMoves: number) => {
    const bonus = Math.max(POINTS_PER_ROUND - (finalMoves - 6) * 4, 20);
    setEarned(bonus);
    addPoints(bonus);
    bumpPlayerStat('games');
    const prev = Number(localStorage.getItem('ht10_match_best') || 0);
    if (!prev || finalMoves < prev) localStorage.setItem('ht10_match_best', String(finalMoves));
    setPhase('over');
  };

  const flip = (tile: Tile) => {
    if (flipped.length >= 2 || flipped.includes(tile.id) || matched.includes(tile.pairId)) return;
    const next = [...flipped, tile.id];
    setFlipped(next);
    if (next.length === 2) {
      const newMoves = moves + 1;
      setMoves(newMoves);
      const [a, b] = next.map((id) => tiles.find((t) => t.id === id)!);
      if (a.pairId === b.pairId) {
        const newMatched = [...matched, a.pairId];
        setMatched(newMatched);
        setFlipped([]);
        if (newMatched.length === 6) setTimeout(() => finish(newMoves), 400);
      } else {
        setWrongPair(next);
        setTimeout(() => {
          setFlipped([]);
          setWrongPair([]);
        }, 750);
      }
    }
  };

  if (phase === 'intro') {
    return (
      <div className="card p-6 sm:p-8 text-center bg-gradient-to-br from-white to-rose-50/60">
        <span className="grid place-items-center w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 mx-auto mb-4">
          <Layers size={28} />
        </span>
        <h2 className="font-bold text-lg text-slate-900">Ghép nhanh kiến thức</h2>
        <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
          Lật 2 thẻ tạo thành một cặp khớp: khái niệm với công thức/định nghĩa của nó. Càng ít lượt càng nhiều điểm!
        </p>
        <div className="flex items-center justify-center gap-4 mt-4 text-xs text-slate-500">
          <span className="flex items-center gap-1"><Layers size={13} className="text-rose-400" /> 6 cặp / lượt</span>
          <span className="flex items-center gap-1"><Trophy size={13} className="text-amber-500" /> Kỷ lục: {bestMoves || '—'} lượt</span>
        </div>
        <button onClick={start} className="btn-primary mt-6 px-6">
          <Layers size={18} /> Chơi ngay
        </button>
      </div>
    );
  }

  if (phase === 'over') {
    return (
      <div className="card p-6 sm:p-8 text-center bg-gradient-to-br from-white to-rose-50/60">
        <span className="grid place-items-center w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 mx-auto mb-3">
          <CheckCircle2 size={28} />
        </span>
        <div className="text-4xl font-bold text-rose-600">+{earned} điểm</div>
        <p className="text-sm text-slate-500 mt-1">
          Hoàn thành ở lượt {moves} · {moves <= bestMoves ? 'Kỷ lục mới!' : `Kỷ lục: ${bestMoves} lượt`}
        </p>
        <button onClick={start} className="btn-primary mt-5">
          <RotateCcw size={18} /> Chơi lại
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <Layers size={20} className="text-rose-600" /> Ghép nhanh kiến thức
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">Đã ghép {matched.length}/6 cặp · {moves} lượt</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
        {tiles.map((t) => {
          const isOpen = flipped.includes(t.id) || matched.includes(t.pairId);
          const isWrong = wrongPair.includes(t.id);
          const sub = SUBJECT_MAP[t.subject];
          return (
            <button
              key={t.id}
              onClick={() => flip(t)}
              disabled={isOpen}
              className={`min-h-[88px] sm:min-h-[96px] rounded-2xl border p-3 text-left transition-all duration-200 ${
                matched.includes(t.pairId)
                  ? `${sub.bg} ${sub.text} border-transparent opacity-70`
                  : isOpen
                    ? isWrong
                      ? 'bg-red-50 border-red-300 text-red-800'
                      : 'bg-white border-slate-300 text-slate-800 shadow-sm'
                    : 'bg-slate-100 border-slate-200 hover:border-slate-400 text-transparent hover:bg-slate-200'
              }`}
            >
              {isOpen ? (
                <span className="text-xs sm:text-sm font-medium leading-snug">{t.text}</span>
              ) : (
                <span className="grid place-items-center h-full">
                  <span className={`chip ${sub.bg} ${sub.text}`}>
                    <SubjectIcon subject={sub} size={12} /> {sub.label}
                  </span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      <button onClick={() => setPhase('intro')} className="w-full text-xs text-slate-400 hover:text-slate-600 transition">
        Kết thúc trò chơi
      </button>
    </div>
  );
}
