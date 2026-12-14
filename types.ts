export type SubjectKey =
  | 'toan'
  | 'van'
  | 'anh'
  | 'ly'
  | 'hoa'
  | 'sinh';
export interface SubjectInfo {
  key: SubjectKey;
  label: string;
  color: string;
  bg: string;
  text: string;
  ring: string;
  icon: string;
}

export interface DocItem {
  id: string;
  title: string;
  subject: SubjectKey;
  link?: string;
  note?: string;
  createdAt: number;
  builtin?: boolean;
  content?: string;
}

export interface TodoItem {
  id: string;
  text: string;
  done: boolean;
  createdAt: number;
}

export interface ScheduleItem {
  id: string;
  day: string;
  subject: SubjectKey;
  start: string;
  end: string;
  status: 'pending' | 'done';
  note?: string;
}

export interface QuizQuestion {
  id: number;
  subject: SubjectKey;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  type?: 'mcq' | 'truefalse' | 'short';
  acceptedAnswers?: string[];
}
