import { useState, useEffect, useMemo } from 'react';
import {
  Brain, CheckCircle2, XCircle, RotateCcw, Trophy, ChevronDown, ChevronUp, Info,
  Zap, Timer, BookOpenCheck, Puzzle, ArrowLeft, Layers,
} from 'lucide-react';
import type { QuizQuestion, SubjectKey } from '../types';
import { SAMPLE_QUIZ } from '../data/sampleQuiz';
import { SUBJECTS, SUBJECT_MAP } from '../subjects';
import SubjectIcon from '../components/SubjectIcon';
import PuzzleGame from '../components/PuzzleGame';
import MatchingGame from '../components/MatchingGame';
import { addPoints, recordActivity } from '../utils/points';
import { bumpPlayerStat } from '../utils/leaderboard';

interface Props {
  doneCount: number;
  setDoneCount: React.Dispatch<React.SetStateAction<number>>;
}

type Phase = 'intro' | 'taking' | 'result';
type Mode = 'practice' | 'exam' | 'puzzle' | 'matching';
type SubjectFilter = SubjectKey | 'all';

type ExamLength = 10 | 20 | 45;
const EXAM_LENGTHS: { size: ExamLength; minutes: number; label: string }[] = [
  { size: 10, minutes: 10, label: '10 câu · 10 phút' },
  { size: 20, minutes: 20, label: '20 câu · 20 phút' },
  { size: 45, minutes: 45, label: '45 câu · 45 phút' },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickExamQuestions(filter: SubjectFilter, size: number): QuizQuestion[] {
  const pool = filter === 'all' ? SAMPLE_QUIZ : SAMPLE_QUIZ.filter((q) => q.subject === filter);
  const shuffled = shuffle(pool);
  return shuffled.slice(0, Math.min(size, shuffled.length));
}

export default function QuizTab({ doneCount, setDoneCount }: Props) {
  const [mode, setMode] = useState<Mode | null>(null);
  const [examFilter, setExamFilter] = useState<SubjectFilter>('all');
  const [examLength, setExamLength] = useState<ExamLength>(10);

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [examShortAnswers, setExamShortAnswers] = useState<Record<number, string>>({});
  const [expanded, setExpanded] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // practice mode state
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [practiceAnswer, setPracticeAnswer] = useState<number | null>(null);
  const [practiceCorrect, setPracticeCorrect] = useState(0);
  const [practiceAttempted, setPracticeAttempted] = useState(0);
  const [practiceFilter, setPracticeFilter] = useState<SubjectFilter>('all');

  // exam timer (seconds left)
  const [timeLeft, setTimeLeft] = useState(10 * 60);

  const startPractice = () => {
    setMode('practice');
    setPracticeFilter('all');
    setPracticeIdx(0);
    setPracticeAnswer(null);
    setPracticeCorrect(0);
    setPracticeAttempted(0);
  };

  const startExam = (filter: SubjectFilter) => {
    setMode('exam');
    setExamFilter(filter);
    setQuestions(pickExamQuestions(filter, examLength));
    setAnswers({});
    setExpanded(null);
    setSubmitted(false);
    setTimeLeft(examLength === 10 ? 10 * 60 : examLength === 20 ? 20 * 60 : 45 * 60);
  };

  const exit = () => {
    setMode(null);
    setQuestions([]);
    setAnswers({});
    setExpanded(null);
    setSubmitted(false);
    window.scrollTo({ top: 0 });
  };

  const submit = () => {
    setSubmitted(true);
    setDoneCount((c) => c + 1);
    recordActivity('daily_exam');
    bumpPlayerStat('exams');
    addPoints(examLength === 10 ? 15 : examLength === 20 ? 30 : 60);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // exam countdown
  useEffect(() => {
    if (mode !== 'exam' || submitted) return;
    if (timeLeft <= 0) {
      submit();
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [mode, submitted, timeLeft]);

  const practicePool = useMemo(
    () => (practiceFilter === 'all' ? SAMPLE_QUIZ : SAMPLE_QUIZ.filter((q) => q.subject === practiceFilter)),
    [practiceFilter]
  );

  const isShortCorrect = (q: QuizQuestion): boolean => {
    const text = examShortAnswers[q.id] ?? '';
    return q.acceptedAnswers?.some((a) => a.trim().toLowerCase() === text.trim().toLowerCase()) ?? false;
  };

  const score = questions.reduce(
    (acc, q) => acc + (q.options.length === 0 ? (isShortCorrect(q) ? 1 : 0) : answers[q.id] === q.answer ? 1 : 0),
    0
  );

  const answeredCount = questions.reduce((n, q) => {
    if (q.options.length === 0) return n + ((examShortAnswers[q.id] ?? '').trim() !== '' ? 1 : 0);
    return n + (answers[q.id] !== undefined ? 1 : 0);
  }, 0);

  const answerPractice = (oi: number) => {
    if (practiceAnswer !== null) return;
    const q = practicePool[practiceIdx];
    setPracticeAnswer(oi);
    setPracticeAttempted((n) => n + 1);
    recordActivity('daily_quiz');
    addPoints(oi === q.answer ? 2 : 1);
    if (oi === q.answer) setPracticeCorrect((n) => n + 1);
  };

  const answerPracticeShort = (text: string) => {
    if (practiceAnswer !== null || !q_accepted(text)) return;
    const q = practicePool[practiceIdx];
    setPracticeAnswer(0);
    setPracticeAttempted((n) => n + 1);
    recordActivity('daily_quiz');
    const correct = q.acceptedAnswers?.some((a) => a.trim().toLowerCase() === text.trim().toLowerCase()) ?? false;
    addPoints(correct ? 2 : 1);
    if (correct) {
      setPracticeCorrect((n) => n + 1);
    } else {
      setPracticeAnswer(-1);
    }
  };

  function q_accepted(text: string): boolean {
    const q = practicePool[practiceIdx];
    return q.acceptedAnswers?.some((a) => a.trim().toLowerCase() === text.trim().toLowerCase()) ?? false;
  }

  const nextPractice = () => {
    setPracticeAnswer(null);
    setPracticeIdx((i) => (i + 1) % practicePool.length);
  };

  // ================= PUZZLE / MATCHING GAME =================
  if (mode === 'puzzle' || mode === 'matching') {
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-2">
          <button onClick={exit} className="btn-ghost shrink-0">
            <ArrowLeft size={16} /> Quay lại
          </button>
        </div>
        {mode === 'puzzle' ? <PuzzleGame /> : <MatchingGame />}
      </div>
    );
  }

  // ================= INTRO =================
  if (mode === null) {
    return (
      <div className="space-y-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Luyện tập trắc nghiệm</h1>
          <p className="text-sm text-slate-500 mt-0.5">Hai chế độ: ôn nhanh mọi lúc hoặc thi thử như bài kiểm tra thật</p>
          <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
            <span className="flex items-center gap-1"><Trophy size={13} /> Đã hoàn thành: {doneCount} lượt thi</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {/* Practice mode */}
          <button
            onClick={startPractice}
            className="card p-5 sm:p-6 text-left hover:shadow-lg hover:border-indigo-300 transition group"
          >
            <span className="grid place-items-center w-12 h-12 rounded-2xl bg-green-100 text-green-600 mb-3">
              <Zap size={24} />
            </span>
            <h2 className="font-bold text-slate-900">Ôn nhanh</h2>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Hỏi liên tục qua {SAMPLE_QUIZ.length} câu, chọn đáp án là biết đúng/sai ngay kèm giải thích. Không nộp bài, không áp lực.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-green-600 group-hover:gap-2 transition-all">
              Bắt đầu ôn ngay →
            </span>
          </button>

          {/* Exam mode */}
          <div className="card p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <span className="grid place-items-center w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 shrink-0">
                <Timer size={24} />
              </span>
              <div className="flex-1 min-w-0">
                <h2 className="font-bold text-slate-900">Thi thử</h2>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Chọn độ dài bài thi, chọn môn hoặc tổng hợp — đề ngẫu nhiên khác nhau mỗi lần thi.
                </p>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              {EXAM_LENGTHS.map((l) => (
                <button
                  key={l.size}
                  onClick={() => setExamLength(l.size)}
                  className={`flex-1 px-2 py-2 rounded-xl text-xs font-medium transition ${
                    examLength === l.size
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <button
                onClick={() => startExam('all')}
                className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition"
              >
                <Brain size={14} /> Tổng hợp
              </button>
              {SUBJECTS.map((s) => (
                <button
                  key={s.key}
                  onClick={() => startExam(s.key)}
                  className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-medium transition ${s.bg} ${s.text} hover:opacity-80`}
                >
                  <SubjectIcon subject={s} size={13} /> {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Game cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          <button
            onClick={() => setMode('puzzle')}
            className="card p-5 sm:p-6 text-left hover:shadow-lg hover:border-teal-300 transition group w-full"
          >
            <div className="flex items-start gap-4">
              <span className="grid place-items-center w-12 h-12 rounded-2xl bg-teal-100 text-teal-600 shrink-0">
                <Puzzle size={24} />
              </span>
              <div className="flex-1 min-w-0">
                <h2 className="font-bold text-slate-900">Giải đố ôn tập</h2>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Đoán từ khóa bí mật qua gợi ý kiến thức các môn. Có 3 mạng, càng ít gợi ý càng nhiều điểm.
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-teal-600 group-hover:gap-2 transition-all">
                  Chơi ngay →
                </span>
              </div>
            </div>
          </button>

          <button
            onClick={() => setMode('matching')}
            className="card p-5 sm:p-6 text-left hover:shadow-lg hover:border-rose-300 transition group w-full"
          >
            <div className="flex items-start gap-4">
              <span className="grid place-items-center w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 shrink-0">
                <Layers size={24} />
              </span>
              <div className="flex-1 min-w-0">
                <h2 className="font-bold text-slate-900">Ghép nhanh kiến thức</h2>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Lật thẻ ghép cặp khái niệm với công thức / định nghĩa. Càng ít lượt mở, điểm càng cao!
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-rose-600 group-hover:gap-2 transition-all">
                  Chơi ngay →
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Subject breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {SUBJECTS.map((s) => {
            const count = SAMPLE_QUIZ.filter((q) => q.subject === s.key).length;
            return (
              <div key={s.key} className="card p-3.5 flex items-center gap-3">
                <span className={`grid place-items-center w-9 h-9 rounded-xl ${s.bg} ${s.text}`}>
                  <SubjectIcon subject={s} size={17} />
                </span>
                <div>
                  <div className="text-sm font-medium text-slate-800">{s.label}</div>
                  <div className="text-xs text-slate-500">{count} câu</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ================= PRACTICE MODE =================
  if (mode === 'practice') {
    const q = practicePool[practiceIdx];
    const sub = SUBJECT_MAP[q.subject];
    const answered = practiceAnswer !== null;
    const isRight = answered && practiceAnswer === q.answer;

    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <Zap size={20} className="text-green-600" /> Ôn nhanh
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Đúng {practiceCorrect}/{practiceAttempted} câu
              {practiceAttempted > 0 && ` · ${Math.round((practiceCorrect / practiceAttempted) * 100)}%`}
            </p>
          </div>
          <button onClick={exit} className="btn-ghost shrink-0">Kết thúc</button>
        </div>

        {/* subject filter */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          <button
            onClick={() => { setPracticeFilter('all'); setPracticeIdx(0); setPracticeAnswer(null); }}
            className={`chip shrink-0 transition ${practiceFilter === 'all' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            Tất cả
          </button>
          {SUBJECTS.map((s) => (
            <button
              key={s.key}
              onClick={() => { setPracticeFilter(s.key); setPracticeIdx(0); setPracticeAnswer(null); }}
              className={`chip shrink-0 transition ${practiceFilter === s.key ? `${s.bg} ${s.text} ring-1 ${s.ring}` : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              <SubjectIcon subject={s} size={12} /> {s.label}
            </button>
          ))}
        </div>

        <div className="card p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className={`chip ${sub.bg} ${sub.text}`}>
              <SubjectIcon subject={sub} size={12} /> {sub.label}
            </span>
            <span className="text-xs text-slate-400">Câu {practiceIdx + 1}/{practicePool.length}</span>
          </div>

          <p className="text-sm sm:text-base font-medium text-slate-900 mb-4 leading-relaxed">{q.question}</p>

          <div className="space-y-2">
            {q.options.map((opt, oi) => {
              const isAnswer = oi === q.answer;
              const isPicked = practiceAnswer === oi;
              let cls = 'border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50';
              if (answered && isAnswer) cls = 'border-green-500 bg-green-50 text-green-900';
              else if (answered && isPicked) cls = 'border-red-400 bg-red-50 text-red-900';
              else if (!answered && isPicked) cls = 'border-indigo-500 bg-indigo-50 text-indigo-900';
              return (
                <button
                  key={oi}
                  onClick={() => answerPractice(oi)}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl border-2 text-left text-sm transition ${cls}`}
                >
                  <span className={`grid place-items-center w-6 h-6 rounded-full border-2 text-[11px] font-bold shrink-0 transition ${
                    (answered && isAnswer) || (!answered && isPicked)
                      ? 'border-current bg-current text-white'
                      : 'border-slate-300 text-slate-500'
                  }`}>
                    {String.fromCharCode(65 + oi)}
                  </span>
                  <span className="flex-1">{opt}</span>
                  {answered && isAnswer && <CheckCircle2 size={17} className="text-green-600 shrink-0" />}
                  {answered && isPicked && !isAnswer && <XCircle size={17} className="text-red-500 shrink-0" />}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className={`mt-4 rounded-xl p-3.5 flex gap-2.5 ${isRight ? 'bg-green-50 border border-green-200' : 'bg-amber-50 border border-amber-200'}`}>
              <Info size={16} className={`shrink-0 mt-0.5 ${isRight ? 'text-green-600' : 'text-amber-600'}`} />
              <div>
                <div className={`text-sm font-semibold ${isRight ? 'text-green-800' : 'text-amber-800'}`}>
                  {isRight ? 'Chính xác!' : 'Chưa đúng rồi'}
                </div>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{q.explanation}</p>
              </div>
            </div>
          )}
        </div>

        {answered && (
          <button onClick={nextPractice} className="btn-primary w-full py-3.5">
            Câu tiếp theo →
          </button>
        )}
      </div>
    );
  }

  // ================= EXAM RESULT =================
  if (submitted) {
    const pct = Math.round((score / questions.length) * 100);
    const msg = pct >= 80 ? 'Xuất sắc!' : pct >= 60 ? 'Khá tốt!' : pct >= 40 ? 'Cần cố gắng thêm' : 'Hãy ôn lại bài nhé';
    const color = pct >= 80 ? 'text-green-600' : pct >= 60 ? 'text-indigo-600' : 'text-amber-600';
    const filterLabel = examFilter === 'all' ? 'Tổng hợp' : SUBJECT_MAP[examFilter].label;

    return (
      <div className="space-y-5">
        <div className="card p-6 text-center bg-gradient-to-br from-white to-indigo-50/50">
          <span className="grid place-items-center w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 mx-auto mb-3">
            <Trophy size={28} />
          </span>
          <div className={`text-4xl font-bold ${color}`}>{score}/{questions.length}</div>
          <div className="text-sm text-slate-500 mt-1">
            Bài thi {filterLabel} — {pct}% điểm — {msg}
          </div>
          <div className="flex flex-wrap gap-2 justify-center mt-5">
            <button onClick={() => startExam(examFilter)} className="btn-primary">
              <RotateCcw size={18} /> Thi lại
            </button>
            <button onClick={exit} className="btn-ghost">
              <BookOpenCheck size={18} /> Về trang chính
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="font-semibold text-slate-800 text-sm">Xem lại đáp án và giải thích</h2>
          {questions.map((q, i) => {
            const shortQ = q.options.length === 0;
            const userAns = answers[q.id];
            const correct = shortQ ? isShortCorrect(q) : userAns === q.answer;
            const sub = SUBJECT_MAP[q.subject];
            const isOpen = expanded === q.id;
            return (
              <div key={q.id} className="card overflow-hidden">
                <button
                  onClick={() => setExpanded(isOpen ? null : q.id)}
                  className="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition"
                >
                  <span className={`grid place-items-center w-7 h-7 rounded-lg shrink-0 ${correct ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    {correct ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-0.5">
                      <span className={`chip ${sub.bg} ${sub.text}`}><SubjectIcon subject={sub} size={11} /> {sub.label}</span>
                      <span>Câu {i + 1}</span>
                    </div>
                    <div className="text-sm font-medium text-slate-800 line-clamp-1">{q.question}</div>
                  </div>
                  {isOpen ? <ChevronUp size={18} className="text-slate-400 shrink-0" /> : <ChevronDown size={18} className="text-slate-400 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 space-y-2 border-t border-slate-100 pt-3">
                    {shortQ ? (
                      <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-green-300 bg-green-50 text-sm text-green-800">
                        <CheckCircle2 size={16} className="shrink-0" />
                        Đáp án: <span className="font-semibold">{q.acceptedAnswers?.[0]}</span>
                        {!correct && (examShortAnswers[q.id] ?? '').trim() !== '' && (
                          <span className="text-red-700">· Bạn đã trả lời: "{examShortAnswers[q.id]}"</span>
                        )}
                      </div>
                    ) : (
                    q.options.map((opt, oi) => {
                      const isAnswer = oi === q.answer;
                      const isUser = oi === userAns;
                      let cls = 'border-slate-200 text-slate-600';
                      if (isAnswer) cls = 'border-green-300 bg-green-50 text-green-800';
                      else if (isUser && !isAnswer) cls = 'border-red-300 bg-red-50 text-red-800';
                      return (
                        <div key={oi} className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-sm ${cls}`}>
                          <span className="grid place-items-center w-5 h-5 rounded-full border text-[11px] font-bold shrink-0">
                            {String.fromCharCode(65 + oi)}
                          </span>
                          <span className="flex-1">{opt}</span>
                          {isAnswer && <CheckCircle2 size={16} className="text-green-600 shrink-0" />}
                          {isUser && !isAnswer && <XCircle size={16} className="text-red-600 shrink-0" />}
                        </div>
                      );
                    })
                    )}
                    <div className="flex gap-2 mt-1 px-1">
                      <Info size={15} className="text-slate-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-slate-600 leading-relaxed">{q.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ================= EXAM TAKING =================
  const mm = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const ss = String(timeLeft % 60).padStart(2, '0');
  const lowTime = timeLeft <= 60;
  const filterLabel = examFilter === 'all' ? 'Tổng hợp' : SUBJECT_MAP[examFilter].label;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <Timer size={20} className="text-indigo-600" /> Bài thi: {filterLabel}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">Đã trả lời {answeredCount}/{questions.length} câu</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className={`chip ${lowTime ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-slate-100 text-slate-700'} tabular-nums font-bold`}>
            <Timer size={14} /> {mm}:{ss}
          </span>
        </div>
      </div>

      <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full bg-indigo-500 transition-all duration-300"
          style={{ width: `${(answeredCount / questions.length) * 100}%` }}
        />
      </div>

      <div className="space-y-4">
        {questions.map((q, i) => {
          const sub = SUBJECT_MAP[q.subject];
          const selected = answers[q.id];
          return (
            <div key={q.id} className="card p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className={`chip ${sub.bg} ${sub.text}`}>
                  <SubjectIcon subject={sub} size={12} /> {sub.label}
                </span>
                <span className="text-xs font-medium text-slate-400">Câu {i + 1}/{questions.length}</span>
              </div>
              <p className="text-sm sm:text-base font-medium text-slate-900 mb-3.5 leading-relaxed">{q.question}</p>
              {q.options.length === 0 ? (
                <input
                  type="text"
                  value={examShortAnswers[q.id] ?? ''}
                  onChange={(e) => setExamShortAnswers((m) => ({ ...m, [q.id]: e.target.value }))}
                  placeholder="Nhập đáp án..."
                  className="input-field max-w-sm"
                />
              ) : (
              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  const isSel = selected === oi;
                  return (
                    <button
                      key={oi}
                      onClick={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                      className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl border-2 text-left text-sm transition ${
                        isSel
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-900'
                          : 'border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`grid place-items-center w-6 h-6 rounded-full border-2 text-[11px] font-bold shrink-0 transition ${
                          isSel ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-300 text-slate-500'
                        }`}
                      >
                        {String.fromCharCode(65 + oi)}
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>
              )}
            </div>
          );
        })}
      </div>

      <button onClick={submit} disabled={answeredCount === 0} className="btn-primary w-full py-3.5 sticky bottom-20 sm:bottom-4 shadow-lg">
        Nộp bài ({answeredCount}/{questions.length})
      </button>
    </div>
  );
}
