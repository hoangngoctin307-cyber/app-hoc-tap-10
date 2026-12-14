import { useState } from 'react';
import TabBar, { type TabKey } from './components/TabBar';
import HomeTab from './tabs/HomeTab';
import LibraryTab from './tabs/LibraryTab';
import ScheduleTab from './tabs/ScheduleTab';
import QuizTab from './tabs/QuizTab';
import AskAiPanel from './components/AskAiPanel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { SAMPLE_DOCS, mergeBuiltinDocs } from './data/sampleDocs';
import type { TodoItem, DocItem, ScheduleItem } from './types';

export default function App() {
  const [tab, setTab] = useState<TabKey>('home');

  const [todos, setTodos] = useLocalStorage<TodoItem[]>('ht10_todos', []);
const [docs, setDocs] = useLocalStorage<DocItem[]>('ht10_docs_final', SAMPLE_DOCS, mergeBuiltinDocs);
  const [schedule, setSchedule] = useLocalStorage<ScheduleItem[]>('ht10_schedule', [
    { id: 's1', day: 'Thứ 2', subject: 'toan', start: '19:00', end: '20:00', status: 'pending' },
    { id: 's2', day: 'Thứ 3', subject: 'anh', start: '20:00', end: '21:00', status: 'done' },
    { id: 's3', day: 'Thứ 4', subject: 'ly', start: '19:30', end: '20:30', status: 'pending' },
    { id: 's4', day: 'Thứ 6', subject: 'hoa', start: '20:00', end: '21:00', status: 'pending' },
  ]);
  const [quizDoneCount, setQuizDoneCount] = useLocalStorage<number>('ht10_quiz_count', 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <TabBar active={tab} onChange={setTab} />

      <main className="max-w-3xl mx-auto px-4 py-6 pb-24 sm:pb-10">
        <div key={tab}>
          {tab === 'home' && (
            <HomeTab
              todos={todos}
              setTodos={setTodos}
              docs={docs}
              schedule={schedule}
              quizDoneCount={quizDoneCount}
              onGoLibrary={() => setTab('library')}
            />
          )}
          {tab === 'library' && <LibraryTab docs={docs} setDocs={setDocs} />}
          {tab === 'schedule' && <ScheduleTab schedule={schedule} setSchedule={setSchedule} />}
          {tab === 'quiz' && <QuizTab doneCount={quizDoneCount} setDoneCount={setQuizDoneCount} />}
          {tab === 'ai' && <AskAiPanel />}
        </div>
      </main>
    </div>
  );
}
