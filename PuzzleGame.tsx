import { useState, useMemo } from 'react';
import { Puzzle, Lightbulb, CheckCircle2, XCircle, RotateCcw, Trophy, Heart, ArrowRight, Shuffle } from 'lucide-react';
import type { SubjectKey } from '../types';
import { SUBJECTS, SUBJECT_MAP } from '../subjects';
import SubjectIcon from './SubjectIcon';
import { addPoints, recordActivity } from '../utils/points';
import { bumpPlayerStat } from '../utils/leaderboard';

interface WordPuzzle {
  answer: string;
  hint: string;
  subject: SubjectKey;
  fact: string;
}

const WORD_PUZZLES: WordPuzzle[] = [
  { answer: 'TAP HOP', hint: 'Tập hợp các phần tử có tính chất chung, ký hiệu bằng dấu ngoặc nhọn { }', subject: 'toan', fact: 'A = {1; 2; 3} là cách viết tập hợp theo cách liệt kê.' },
  { answer: 'PARABOL', hint: 'Tên đồ thị của hàm số bậc hai y = ax² + bx + c', subject: 'toan', fact: 'Parabol có đỉnh I(−b/2a; −Δ/4a) và trục đối xứng x = −b/2a.' },
  { answer: 'VIET', hint: 'Định lí liên hệ hai nghiệm với các hệ số: x₁ + x₂ = −b/a', subject: 'toan', fact: 'Định lí Vi-ét giúp tính tổng và tích nghiệm mà không cần giải phương trình.' },
  { answer: 'GIA TOC', hint: 'Đại lượng đặc trưng cho sự biến thiên nhanh hay chậm của vận tốc (m/s²)', subject: 'ly', fact: 'a = Δv/Δt. Nếu a cùng dấu v thì chuyển động nhanh dần.' },
  { answer: 'ROI TU DO', hint: 'Sự rơi của vật chỉ chịu tác dụng của trọng lực', subject: 'ly', fact: 'Vật rơi tự do có v₀ = 0 và a = g ≈ 9,8 m/s², mọi vật rơi như nhau.' },
  { answer: 'MA SAT', hint: 'Lực cản trở chuyển động, sinh ra ở mặt tiếp xúc giữa hai vật', subject: 'ly', fact: 'F_ms = μ·N, lực ma sát ngược chiều chuyển động.' },
  { answer: 'NGUYEN TU', hint: 'Hạt nhỏ nhất của nguyên tố hóa học gồm hạt nhân và vỏ electron', subject: 'hoa', fact: 'Số hiệu nguyên tử Z = số proton = số electron.' },
  { answer: 'DONG VI', hint: 'Các nguyên tử cùng số proton nhưng khác số neutron', subject: 'hoa', fact: 'Ví dụ: ¹H, ²H, ³H đều là hidro với số neutron khác nhau.' },
  { answer: 'ION', hint: 'Liên kết hình thành khi kim loại nhường electron cho phi kim', subject: 'hoa', fact: 'NaCl, MgO là hợp chất có liên kết ion, nhiệt độ nóng chảy cao.' },
  { answer: 'THAN THANH', hint: 'Thần thoại "Thần Trụ Trời" giải thích về hồ nước nào ở Việt Nam?', subject: 'van', fact: 'Hồ Ba Bể được hình thành từ chỗ đào đất đắp cột chống trời của thần.' },
  { answer: 'DAM SAN', hint: 'Nhân vật anh hùng trong sử thi của dân tộc Ê-đê', subject: 'van', fact: 'Đăm Săn đại diện cho sức mạnh và lí tưởng cộng đồng của buôn làng.' },
  { answer: 'TAM CAM', hint: 'Truyện cổ tích thể hiện ước mơ "ở hiền gặp lành"', subject: 'van', fact: 'Tấm Cám thuộc nhóm cổ tích tải cuộc sống — phản ánh cảnh bần hàn và khát vọng công lí.' },
  { answer: 'TE BAO', hint: 'Cấp độ tổ chức sống cơ bản và nhỏ nhất', subject: 'sinh', fact: 'Tế bào nhân sơ chưa có màng nhân; tế bào nhân thực có hệ bào quan có màng.' },
  { answer: 'LUC LAP', hint: 'Bào quan chỉ có ở thực vật, nơi diễn ra quang hợp', subject: 'sinh', fact: 'Lục lạp chứa diệp lục — hấp thụ ánh sáng để tổng hợp chất hữu cơ.' },
  { answer: 'NUCLEIC', hint: 'Đại phân tử lưu giữ thông tin di truyền (DNA, RNA)', subject: 'sinh', fact: 'Nucleic acid gồm các đơn phân nuclêôtit: đường + bazơ nitơ + photphat.' },
  { answer: 'HOUSEWORK', hint: 'Unit 1: "My mother does the ______ every day" (việc nhà)', subject: 'anh', fact: '"Do the housework" = làm việc nhà; phân biệt với "homework" (bài tập về nhà).' },
  { answer: 'VOLUNTEER', hint: 'Unit 4: Người làm việc không công vì cộng đồng (tiếng Anh)', subject: 'anh', fact: 'Volunteer vừa là danh từ (tình nguyện viên) vừa là động từ (làm tình nguyện).' },
  { answer: 'GONE', hint: 'Dạng V3 của động từ "go" (go – went – ?)', subject: 'anh', fact: 'Go – went – gone: dùng trong thì hiện tại hoàn thành "have gone".' },
];

type Phase = 'intro' | 'playing' | 'over';

const MAX_LIVES = 3;
const POINTS_PER_WIN = 100;
const HINT_PENALTY = 30;

function normalize(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
}

function maskWord(word: string, revealed: number[]): string {
  return word
    .split('')
    .map((ch, i) => (ch === ' ' ? '  ' : revealed.includes(i) ? ch : '_'))
    .join(' ');
}

export default function PuzzleGame() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [deck, setDeck] = useState<WordPuzzle[]>([]);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [guess, setGuess] = useState('');
  const [lives, setLives] = useState(MAX_LIVES);
  const [score, setScore] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [solved, setSolved] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'right' | 'wrong'>('none');

  const start = () => {
    setDeck([...WORD_PUZZLES].sort(() => Math.random() - 0.5));
    setIdx(0);
    setRevealed([]);
    setGuess('');
    setLives(MAX_LIVES);
    setScore(0);
    setHintsUsed(0);
    setSolved(0);
    setFeedback('none');
    setPhase('playing');
  };

  const current = deck[idx];

  const finish = (finalScore: number, finalSolved: number) => {
    setScore(finalScore);
    setSolved(finalSolved);
    setPhase('over');
    recordActivity('daily_game');
    bumpPlayerStat('games');
    addPoints(finalScore);
  };

  const checkGuess = () => {
    if (!guess.trim() || !current) return;
    if (normalize(guess) === normalize(current.answer)) {
      // hints were already deducted at use time; winning gives a flat base bonus
      const earned = POINTS_PER_WIN;
      setScore((s) => s + earned);
      setSolved((s) => s + 1);
      setFeedback('right');
    } else {
      const newLives = lives - 1;
      setLives(newLives);
      setFeedback('wrong');
      if (newLives <= 0) {
        setTimeout(() => finish(score, solved), 900);
        return;
      }
    }
  };

  const next = () => {
    const nextIdx = idx + 1;
    if (nextIdx >= deck.length) {
      finish(score, solved);
      return;
    }
    setIdx(nextIdx);
    setRevealed([]);
    setGuess('');
    setHintsUsed(0);
    setFeedback('none');
  };

  const useHint = () => {
    if (!current) return;
    const cost = HINT_PENALTY;
    // Rule: hints are only allowed when you can actually pay for them
    if (score < cost) return;
    const hidden = current.answer
      .split('')
      .map((_, i) => i)
      .filter((i) => !revealed.includes(i) && current.answer[i] !== ' ');
    if (hidden.length === 0) return;
    const pick = hidden[Math.floor(Math.random() * hidden.length)];
    setRevealed((r) => [...r, pick]);
    setHintsUsed((h) => h + 1);
    setScore((s) => Math.max(s - cost, 0));
  };

  const skip = () => {
    const newLives = lives - 1;
    setLives(newLives);
    if (newLives <= 0) {
      finish(score, solved);
      return;
    }
    next();
  };

  const bestScore = useMemo(() => {
    const raw = localStorage.getItem('ht10_puzzle_best');
    return raw ? Number(raw) : 0;
  }, [phase]);

  // persist best
  if (phase === 'over' && score > bestScore) {
    localStorage.setItem('ht10_puzzle_best', String(score));
  }

  if (phase === 'intro') {
    return (
      <div className="card p-6 sm:p-8 text-center bg-gradient-to-br from-white to-teal-50/60">
        <span className="grid place-items-center w-14 h-14 rounded-2xl bg-teal-100 text-teal-600 mx-auto mb-4">
          <Puzzle size={28} />
        </span>
        <h2 className="font-bold text-lg text-slate-900">Giải đố ôn tập</h2>
        <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
          Đoán từ khóa bí mật qua gợi ý kiến thức các môn. Mỗi chữ cái mở đúng giúp bạn tiến gần hơn — trả lời không cần dấu, không cần khoảng cách.
        </p>
        <div className="flex items-center justify-center gap-4 mt-4 text-xs text-slate-500">
          <span className="flex items-center gap-1"><Heart size={13} className="text-red-400" /> {MAX_LIVES} mạng</span>
          <span className="flex items-center gap-1"><Lightbulb size={13} className="text-amber-500" /> Gợi ý trừ {HINT_PENALTY} điểm</span>
          <span className="flex items-center gap-1"><Trophy size={13} className="text-amber-500" /> Kỷ lục: {bestScore}</span>
        </div>
        <button onClick={start} className="btn-primary mt-6 px-6">
          <Puzzle size={18} /> Chơi ngay
        </button>
      </div>
    );
  }

  if (phase === 'over') {
    const isRecord = score > 0 && score >= bestScore;
    return (
      <div className="card p-6 sm:p-8 text-center bg-gradient-to-br from-white to-teal-50/60">
        <span className="grid place-items-center w-14 h-14 rounded-2xl bg-teal-100 text-teal-600 mx-auto mb-3">
          <Trophy size={28} />
        </span>
        <div className="text-4xl font-bold text-teal-600">{score} điểm</div>
        <p className="text-sm text-slate-500 mt-1">
          Giải đúng {solved} từ khóa · {isRecord ? 'Kỷ lục mới của bạn!' : `Kỷ lục: ${Math.max(bestScore, score)}`}
        </p>
        <button onClick={start} className="btn-primary mt-5">
          <RotateCcw size={18} /> Chơi lại
        </button>
      </div>
    );
  }

  const sub = SUBJECT_MAP[current.subject];
  const canHint = score >= HINT_PENALTY;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <Puzzle size={20} className="text-teal-600" /> Giải đố ôn tập
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">Từ {idx + 1}/{deck.length} · Đã giải {solved}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="chip bg-teal-100 text-teal-700 font-bold tabular-nums">{score} đ</span>
          <span className="flex items-center gap-0.5">
            {Array.from({ length: MAX_LIVES }).map((_, i) => (
              <Heart key={i} size={16} className={i < lives ? 'text-red-400 fill-red-400' : 'text-slate-200'} />
            ))}
          </span>
        </div>
      </div>

      <div className="card p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className={`chip ${sub.bg} ${sub.text}`}>
            <SubjectIcon subject={sub} size={12} /> {sub.label}
          </span>
          <span className="text-xs text-slate-400">Đoán từ khóa ({current.answer.replace(/ /g, '').length} chữ cái)</span>
        </div>

        {/* Hint text */}
        <div className="flex gap-2.5 mb-4 px-3.5 py-3 rounded-xl bg-indigo-50 border border-indigo-100">
          <Lightbulb size={16} className="text-indigo-500 shrink-0 mt-0.5" />
          <p className="text-sm text-indigo-900 leading-relaxed">{current.hint}</p>
        </div>

        {/* Letter slots */}
        <div className="mb-4 px-1 py-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
          <div className="font-mono text-xl sm:text-2xl font-bold text-slate-800 tracking-widest break-all leading-relaxed">
            {maskWord(current.answer, revealed)}
          </div>
        </div>

        {feedback === 'none' && (
          <>
            <div className="flex gap-2">
              <input
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && checkGuess()}
                placeholder="Nhập đáp án (không cần dấu)..."
                className="input-field"
                autoFocus
              />
              <button onClick={checkGuess} className="btn-primary shrink-0">
                <CheckCircle2 size={18} /> Trả lời
              </button>
            </div>
            <div className="flex gap-2 mt-2.5">
              <button
                onClick={useHint}
                disabled={score < HINT_PENALTY}
                className={`btn-ghost flex-1 text-xs ${score < HINT_PENALTY ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                <Lightbulb size={15} /> Mở 1 chữ cái (−{HINT_PENALTY} điểm)
              </button>
              <button onClick={skip} className="btn-ghost flex-1 text-xs">
                <Shuffle size={15} /> Bỏ qua (−1 mạng)
              </button>
            </div>
          </>
        )}

        {feedback === 'wrong' && (
          <div className="mt-3 rounded-xl p-3.5 bg-red-50 border border-red-200 flex gap-2.5">
            <XCircle size={18} className="text-red-500 shrink-0 mt-0.5" />
            <div className="text-sm text-red-800">
              <div className="font-semibold">Chưa đúng — mất 1 mạng!</div>
              <div className="text-xs mt-0.5">Còn {lives} mạng. Thử lại hoặc dùng gợi ý nhé.</div>
            </div>
          </div>
        )}

        {feedback === 'right' && (
          <div className="mt-3 space-y-3">
            <div className="rounded-xl p-3.5 bg-green-50 border border-green-200 flex gap-2.5">
              <CheckCircle2 size={18} className="text-green-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-green-800">Chính xác! +{POINTS_PER_WIN} điểm</div>
                <p className="text-xs text-slate-600 mt-0.5">{current.fact}</p>
              </div>
            </div>
            <button onClick={next} className="btn-primary w-full py-3">
              Từ tiếp theo <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>

      <button onClick={() => finish(score, solved)} className="w-full text-xs text-slate-400 hover:text-slate-600 transition">
        Kết thúc trò chơi
      </button>
    </div>
  );
}
