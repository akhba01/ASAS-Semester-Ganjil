export interface ExamAnswerDetail {
  key: string;
  section: string;
  no: number;
  question: string;
  topic: string;
  chosenText: string;
  correctText: string;
  isCorrect: boolean;
}

export interface ExamResultRecord {
  id: string;
  clientId: string;
  subject: string;
  subjectShort: string;
  subjectName: string;
  studentName: string;
  absen: string;
  kelas: string;
  quizMode: 'exam' | 'practice';
  mcRight: number;
  mcTotal: number;
  mcPoints: number;
  essayRight: number;
  essayTotal: number;
  essayPoints: number;
  finalScore: number;
  gradeLabel: string;
  timedOut: boolean;
  completedAt: string;
  submittedAt: number;
  mcSummary: string;
  essaySummary: string;
  items: ExamAnswerDetail[];
}

export interface LiveStudentProgress {
  clientId: string;
  studentName: string;
  absen: string;
  kelas: string;
  subject: string;
  subjectShort: string;
  quizMode: 'exam' | 'practice';
  answeredCount: number;
  totalQuestions: number;
  remainingSeconds: number;
  status: 'in_progress' | 'completed';
  lastSeenAt: number;
  ipAddress?: string;
}

export interface NetworkInfoResponse {
  port: number;
  hostname: string;
  primaryUrl: string;
  urls: string[];
  resultsCount: number;
  liveCount: number;
  storageEngine?: 'sqlite' | 'json';
  dbFileName?: string;
}
