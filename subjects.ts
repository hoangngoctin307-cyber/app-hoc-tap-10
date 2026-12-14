import type { SubjectInfo, SubjectKey } from './types';

export const SUBJECTS: SubjectInfo[] = [
  { key: 'toan', label: 'Toán', color: '#4f46e5', bg: 'bg-indigo-100', text: 'text-indigo-700', ring: 'ring-indigo-200', icon: 'sigma' },
  { key: 'van', label: 'Ngữ văn', color: '#db2777', bg: 'bg-pink-100', text: 'text-pink-700', ring: 'ring-pink-200', icon: 'book-open' },
  { key: 'anh', label: 'Tiếng Anh', color: '#0891b2', bg: 'bg-cyan-100', text: 'text-cyan-700', ring: 'ring-cyan-200', icon: 'languages' },
  { key: 'ly', label: 'Vật lí', color: '#ea580c', bg: 'bg-orange-100', text: 'text-orange-700', ring: 'ring-orange-200', icon: 'atom' },
  { key: 'hoa', label: 'Hóa học', color: '#16a34a', bg: 'bg-green-100', text: 'text-green-700', ring: 'ring-green-200', icon: 'flask-conical' },
  { key: 'sinh', label: 'Sinh học', color: '#0d9488', bg: 'bg-teal-100', text: 'text-teal-700', ring: 'ring-teal-200', icon: 'dna' },
];

export const SUBJECT_MAP: Record<SubjectKey, SubjectInfo> = SUBJECTS.reduce(
  (acc, s) => ({ ...acc, [s.key]: s }),
  {} as Record<SubjectKey, SubjectInfo>
);

export const DAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];