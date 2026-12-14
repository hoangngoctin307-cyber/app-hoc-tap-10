import { X, Printer, Link as LinkIcon, StickyNote, BookOpen } from 'lucide-react';
import { createPortal } from 'react-dom';
import type { DocItem } from '../types';
import { SUBJECT_MAP } from '../subjects';
import SubjectIcon from './SubjectIcon';

interface Props {
  doc: DocItem;
  onClose: () => void;
}

function renderLine(line: string, i: number) {
  const trimmed = line.trim();

  if (trimmed.startsWith('## ')) {
    return (
      <h3 key={i} className="text-base font-bold text-slate-900 mt-5 mb-2 first:mt-0 flex items-center gap-2">
        <span className="w-1 h-4 rounded-full bg-indigo-500 inline-block" />
        {trimmed.slice(3)}
      </h3>
    );
  }

  if (trimmed.startsWith('- ')) {
    return (
      <li key={i} className="text-sm text-slate-700 leading-relaxed">
        {renderBold(trimmed.slice(2))}
      </li>
    );
  }

  if (!trimmed) return null;

  return (
    <p key={i} className="text-sm text-slate-700 leading-relaxed">
      {renderBold(trimmed)}
    </p>
  );
}

function renderBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function DocViewerModal({ doc, onClose }: Props) {
  const sub = SUBJECT_MAP[doc.subject];

  const handlePrint = () => {
    const win = window.open('', '_blank', 'width=800,height=600');
    if (!win) return;
    const htmlContent = doc.content
      ? doc.content
          .split('\n')
          .map((line) => {
            const t = line.trim();
            if (t.startsWith('## ')) return `<h2>${t.slice(3)}</h2>`;
            if (t.startsWith('- ')) return `<li>${t.slice(2)}</li>`;
            if (!t) return '';
            return `<p>${t}</p>`;
          })
          .join('\n')
      : '';
    win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${doc.title}</title>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; max-width: 720px; margin: 40px auto; padding: 0 20px; color: #1e293b; line-height: 1.7; }
        h1 { font-size: 22px; border-bottom: 3px solid #4f46e5; padding-bottom: 8px; }
        h2 { font-size: 16px; color: #4f46e5; margin-top: 24px; }
        li { margin-left: -18px; }
        .meta { color: #64748b; font-size: 13px; margin-bottom: 24px; }
        strong { color: #0f172a; }
      </style>
    </head><body>
      <h1>${doc.title}</h1>
      <div class="meta">Môn: ${sub.label} — Tài liệu ôn tập lớp 10</div>
      ${htmlContent}
    </body></html>`);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 300);
  };

  const lines = doc.content ? doc.content.split('\n') : [];

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
      <div className="relative w-full sm:max-w-2xl bg-white rounded-t-2xl sm:rounded-2xl shadow-xl border border-slate-200 max-h-[92vh] flex flex-col animate-fade-in-up">
        {/* Header */}
        <div className="flex items-start gap-3 px-5 py-4 border-b border-slate-100 shrink-0">
          <span className={`grid place-items-center w-10 h-10 rounded-xl ${sub.bg} ${sub.text} shrink-0`}>
            <SubjectIcon subject={sub} size={19} />
          </span>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-slate-900 leading-snug">{doc.title}</h3>
            <div className="flex items-center gap-1.5 mt-1">
              <span className={`chip ${sub.bg} ${sub.text}`}>
                <SubjectIcon subject={sub} size={11} /> {sub.label}
              </span>
              <span className="chip bg-slate-100 text-slate-500">Lớp 10</span>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition shrink-0" aria-label="Đóng">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto">
          {doc.note && (
            <div className="flex gap-2.5 mb-4 px-3.5 py-3 rounded-xl bg-indigo-50 border border-indigo-100">
              <StickyNote size={16} className="text-indigo-500 shrink-0 mt-0.5" />
              <p className="text-sm text-indigo-900 leading-relaxed">{doc.note}</p>
            </div>
          )}

          {doc.content ? (
            <div className="space-y-1">
              {lines.map(renderLine)}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-400">
              <BookOpen size={28} className="mx-auto mb-2 opacity-50" />
              <p className="text-sm">Tài liệu này chưa có nội dung chi tiết.</p>
            </div>
          )}

          {doc.link && (
            <a
              href={doc.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200 transition"
            >
              <LinkIcon size={15} /> Mở link tài liệu gốc
            </a>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-2 px-5 py-4 border-t border-slate-100 shrink-0">
          {doc.content && (
            <button onClick={handlePrint} className="btn-ghost flex-1">
              <Printer size={17} /> Tải về / In tài liệu
            </button>
          )}
          <button onClick={onClose} className="btn-primary flex-1">
            <X size={17} /> Đóng
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
