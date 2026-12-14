import { Home, FolderOpen, CalendarDays, Brain, Bot, type LucideIcon } from 'lucide-react';

export type TabKey = 'home' | 'library' | 'schedule' | 'quiz' | 'ai';

export interface TabDef {
  key: TabKey;
  label: string;
  icon: LucideIcon;
}

export const TABS: TabDef[] = [
  { key: 'home', label: 'Trang chủ', icon: Home },
  { key: 'library', label: 'Kho tài liệu', icon: FolderOpen },
  { key: 'schedule', label: 'Lịch học', icon: CalendarDays },
  { key: 'quiz', label: 'Luyện tập', icon: Brain },
  { key: 'ai', label: 'Hỏi AI', icon: Bot },
];

interface Props {
  active: TabKey;
  onChange: (t: TabKey) => void;
}

export default function TabBar({ active, onChange }: Props) {
  return (
    <>
      {/* Desktop top bar */}
      <div className="hidden sm:flex sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto w-full flex items-center gap-1 px-4 h-14">
          <div className="flex items-center gap-2 mr-auto font-bold text-primary-700">
            <span className="grid place-items-center w-8 h-8 rounded-lg bg-primary-600 text-white">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            </span>
            <span className="text-base">Học Tốt Lớp 10</span>
          </div>
          {TABS.map((t) => {
            const Icon = t.icon;
            const isActive = active === t.key;
            return (
              <button
                key={t.key}
                onClick={() => onChange(t.key)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition ${
                  isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon size={18} />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile bottom bar */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-5">
          {TABS.map((t) => {
            const Icon = t.icon;
            const isActive = active === t.key;
            return (
              <button
                key={t.key}
                onClick={() => onChange(t.key)}
                className={`flex flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-medium transition ${
                  isActive ? 'text-primary-600' : 'text-slate-500'
                }`}
              >
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                {t.label}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
