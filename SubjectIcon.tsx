import * as Icons from 'lucide-react';
import type { SubjectInfo } from '../types';

export default function SubjectIcon({ subject, size = 18 }: { subject: SubjectInfo; size?: number }) {
  const map: Record<string, keyof typeof Icons> = {
    sigma: 'Sigma',
    'book-open': 'BookOpen',
    languages: 'Languages',
    atom: 'Atom',
    'flask-conical': 'FlaskConical',
  };
  const name = map[subject.icon] ?? 'BookOpen';
  const Cmp = Icons[name] as Icons.LucideIcon;
  return <Cmp size={size} />;
}
