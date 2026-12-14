import { useState, useMemo } from 'react';
import { Plus, Search, ExternalLink, Trash2, BookMarked, StickyNote, Link as LinkIcon, Eye } from 'lucide-react';
import type { DocItem, SubjectKey } from '../types';
import { SUBJECTS, SUBJECT_MAP } from '../subjects';
import SubjectIcon from '../components/SubjectIcon';
import Modal from '../components/Modal';
import DocViewerModal from '../components/DocViewerModal';
import { recordActivity, addPoints, hasActivity } from '../utils/points';

interface Props {
  docs: DocItem[];
  setDocs: React.Dispatch<React.SetStateAction<DocItem[]>>;
}

export default function LibraryTab({ docs, setDocs }: Props) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<SubjectKey | 'all'>('all');
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState<DocItem | null>(null);

  const [form, setForm] = useState<{ title: string; subject: SubjectKey; link: string; note: string }>({
    title: '',
    subject: 'toan',
    link: '',
    note: '',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return docs
      .filter((d) => (filter === 'all' ? true : d.subject === filter))
      .filter((d) => (q ? d.title.toLowerCase().includes(q) || (d.note ?? '').toLowerCase().includes(q) : true))
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [docs, filter, query]);

  const grouped = useMemo(() => {
    const g: Record<string, DocItem[]> = {};
    for (const s of SUBJECTS) g[s.key] = [];
    for (const d of filtered) g[d.subject].push(d);
    return g;
  }, [filtered]);

  const openViewer = (d: DocItem) => {
    setViewing(d);
    if (!hasActivity('daily_doc')) {
      recordActivity('daily_doc');
      addPoints(5);
    }
  };

  const addDoc = () => {
    if (!form.title.trim()) return;
    const item: DocItem = {
      id: crypto.randomUUID(),
      title: form.title.trim(),
      subject: form.subject,
      link: form.link.trim() || undefined,
      note: form.note.trim() || undefined,
      createdAt: Date.now(),
    };
    setDocs((prev) => [item, ...prev]);
    setForm({ title: '', subject: 'toan', link: '', note: '' });
    setOpen(false);
  };

  const removeDoc = (id: string) => setDocs((prev) => prev.filter((d) => d.id !== id));

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const s of SUBJECTS) c[s.key] = docs.filter((d) => d.subject === s.key).length;
    return c;
  }, [docs]);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Kho tài liệu lớp 10</h1>
          <p className="text-sm text-slate-500 mt-0.5">Tài liệu chuẩn chương trình mới theo môn học</p>
        </div>
        <button onClick={() => setOpen(true)} className="btn-primary shrink-0">
          <Plus size={18} /> <span className="hidden xs:inline sm:inline">Thêm</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm tài liệu theo tiêu đề hoặc nội dung..."
          className="input-field pl-10"
        />
      </div>

      {/* Subject filter chips */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        <button
          onClick={() => setFilter('all')}
          className={`chip shrink-0 transition ${filter === 'all' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
        >
          Tất cả ({docs.length})
        </button>
        {SUBJECTS.map((s) => (
          <button
            key={s.key}
            onClick={() => setFilter(s.key)}
            className={`chip shrink-0 transition ${filter === s.key ? `${s.bg} ${s.text} ring-1 ${s.ring}` : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            <SubjectIcon subject={s} size={13} /> {s.label} ({counts[s.key]})
          </button>
        ))}
      </div>

      {/* Lists grouped by subject */}
      {filtered.length === 0 ? (
        <div className="card p-10 text-center text-slate-400">
          <BookMarked size={32} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">Không tìm thấy tài liệu phù hợp.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {SUBJECTS.map((s) => {
            const items = grouped[s.key];
            if (!items || items.length === 0) return null;
            return (
              <section key={s.key}>
                <div className="flex items-center gap-2 mb-2.5">
                  <span className={`grid place-items-center w-7 h-7 rounded-lg ${s.bg} ${s.text}`}>
                    <SubjectIcon subject={s} size={15} />
                  </span>
                  <h2 className="font-semibold text-slate-800 text-sm">{s.label}</h2>
                  <span className="text-xs text-slate-400">{items.length}</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {items.map((d) => (
                    <article
                      key={d.id}
                      onClick={() => openViewer(d)}
                      className="card p-4 group hover:shadow-md hover:border-indigo-200 cursor-pointer transition flex flex-col"
                    >
                      <div className="flex items-start gap-3">
                        <button onClick={() => openViewer(d)} className="flex-1 min-w-0 text-left group/title" title="Xem tài liệu">
                          <h3 className="font-medium text-slate-900 text-sm leading-snug group-hover/title:text-indigo-700 group-hover/title:underline decoration-indigo-300 transition-colors">
                            {d.title}
                          </h3>
                          {d.note && (
                            <p className="text-xs text-slate-500 mt-1.5 line-clamp-3 flex gap-1.5">
                              <StickyNote size={13} className="shrink-0 mt-0.5 text-slate-400" />
                              <span>{d.note}</span>
                            </p>
                          )}
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeDoc(d.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-slate-300 hover:bg-red-50 hover:text-red-500 transition shrink-0"
                          aria-label="Xóa tài liệu"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <button
                        onClick={() => openViewer(d)}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-800 hover:underline transition self-start"
                      >
                        <Eye size={14} /> Xem tài liệu
                      </button>
                      {d.link && (
                        <a
                          href={d.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`mt-2 inline-flex items-center gap-1.5 text-xs font-medium ${s.text} hover:underline`}
                        >
                          <LinkIcon size={13} /> Mở link tài liệu <ExternalLink size={11} />
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      <Modal open={open} title="Thêm tài liệu mới" onClose={() => setOpen(false)}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Tiêu đề tài liệu</label>
            <input
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="VD: Phương trình quy về bậc hai"
              className="input-field"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Môn học</label>
            <div className="grid grid-cols-3 gap-2">
              {SUBJECTS.map((s) => (
                <button
                  key={s.key}
                  onClick={() => setForm((f) => ({ ...f, subject: s.key }))}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-sm font-medium border-2 transition ${
                    form.subject === s.key
                      ? `${s.bg} ${s.text} border-current`
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <SubjectIcon subject={s} size={15} /> {s.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Link tài liệu (không bắt buộc)</label>
            <input
              value={form.link}
              onChange={(e) => setForm((f) => ({ ...f, link: e.target.value }))}
              placeholder="https://..."
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Ghi chú nội dung (không bắt buộc)</label>
            <textarea
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              placeholder="Tóm tắt nội dung cần ôn..."
              rows={3}
              className="input-field resize-none"
            />
          </div>
          <div className="flex gap-2 pt-1">
            <button onClick={() => setOpen(false)} className="btn-ghost flex-1">Hủy</button>
            <button onClick={addDoc} className="btn-primary flex-1" disabled={!form.title.trim()}>
              <Plus size={18} /> Lưu tài liệu
            </button>
          </div>
        </div>
      </Modal>

      {viewing && <DocViewerModal doc={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}
