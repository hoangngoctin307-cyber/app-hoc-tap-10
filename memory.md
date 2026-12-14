# Project memory

## Product intent & audience

- Vietnamese-language learning companion app for 10th-grade students in Vietnam.
- Five main tabs: Trang chủ, Kho tài liệu, Lịch học, Luyện tập trắc nghiệm, Hỏi AI.
- Curriculum-aligned sample data follows Vietnam's 10th-grade program (Toán, Ngữ văn, Tiếng Anh, Vật lí, Hóa học, Sinh).
- User-added data persists via localStorage (todos, documents, schedules, quiz data, game scores, profile/shop purchases).
- Targets phones and desktops; bottom tab bar on mobile, top tab bar on desktop.
- Document library: 14 sample documents with full SGK-style structured content in a detail modal.
- User iterates gradually ("cải tiến dần dần"), proposes ideas conversationally, responds well to proposals and free-form additions ("thêm gì tùy bạn"); inspired by gamified app patterns (rewards shops, avatars).

## Brand personality & voice

- Friendly, encouraging, student-facing Vietnamese UI.
- Time-of-day greetings now personalize with user's display name ("Chào buổi sáng, {tên}!"); Vietnamese date format; streak praise messages.

## Visual design & UX direction

- Modern, bright, clean aesthetic; card-based layouts; light palette with per-subject colors.
- **Profile system** (opened via avatar on Trang chủ greeting card): modal with three areas — profile, avatar picker, background picker. 8 avatars (Mầm non default, Ngôi sao, Tên lửa, Mèo con, Chim non, Bóng ma, Robot, Vương miện at 500 pts) and 5 profile backgrounds (Bầu trời default, Bạc hà, Hoàng hôn, Hoa hồng, Đêm sao). Selected background recolors the Trang chủ greeting card.
- **Rewards shop**: avatars/backgrounds purchased with points earned from daily quests, review practice, mock exams, and games; higher price = rarer; purchases permanent, switchable freely; buy button disabled/dimmed when insufficient points.
- Trang chủ: warm yellow/gold streak card with flame motif; weekly bar chart (today emphasized); next-session countdown card ("Học ngay thôi!"); leaderboard (uses real streaks).
- Quiz practice, three modes:
  - **Ôn nhanh**: continuous flow, instant feedback with explanations, subject filter, accuracy stats; 3 question types (trắc nghiệm, Đúng/Sai, Trả lời ngắn) for every subject.
  - **Thi thử**: 10 random shuffled questions, per-subject or Tổng hợp, 10-min countdown (flashing red final minute), auto-submit, scored review after nộp bài.
  - **Game giải đố ôn tập**: guess keyword from hints via letter tiles; 3 lives; letter hints cost 30 points deducted immediately (button disabled if insufficient); correct answer earns 100; 18 riddles across 6 subjects; bonus knowledge on win; persisted high score.
- **Hỏi AI tab**: chat-style study assistant; sample-question chips; answers include formulas/mnemonics and links to related documents; out-of-scope questions get topic suggestions.

## Decisions, constraints & rationale

- Vite + React (JSX), Tailwind CSS, React hooks, Lucide React — no extra UI/icon packages; `@/` alias maps to `src/`.
- localStorage is the sole persistence layer (profile, purchases, points, high scores included).
- Quiz bank: 50 questions; every subject has all 3 types.
- Hỏi AI is a **local knowledge-base lookup, not a real AI/networked service** — scoped to grade-10 topics; real AI integration left as a future option per user hint.
- **Profile is deliberately passwordless/local** (display name + avatar only): app is single-device, and real auth would need a database/backend — offered to user as a future upgrade if they want cross-device sync or friends.
- Earlier: sample documents auto-refresh migration fix; shared stats module (streak, 7-day history, countdowns) from schedule data; Lịch học day/week views, live "Đang học" badge, durations.
- Typecheck and build verified passing after latest changes.

## Open questions & assumptions

- Remaining proposals: flashcards/spaced repetition; Pomodoro timer in Lịch học.
- Possible future: real account auth (email/password) with backend for sync/friends — user hinted interest, needs configuration.
- Hỏi AI: user may later want more topics or a real AI service.
- Single-device, single-user; no admin question-authoring flow (sample-authored bank).
- Game content sample-authored; possible more riddles, difficulty tiers, or extra game modes (ghép nhanh, câu đố nhanh contemplated).
- Short-answer checking is exact/simple match; no fuzzy matching.
- Schedule scope is weekly; no calendar/reminder features.
- Point-earning rates and shop prices are initial guesses; may need balancing after play.
- Accessibility not yet specified; assumed sufficient pending review.
- User-added documents lack rich content; possible future in-app editor.