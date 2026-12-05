// Core data types for MedFlow

export interface Course {
  id: string;
  name: string;
  startDate?: string;
  endDate?: string;
  durationWeeks?: number;
  isArchived: boolean;
}

export interface Lecture {
  id: string;
  courseId: string;
  sequence: number;
  title: string;
  mcqCount: number;
  revisionPasses: boolean[]; // length 1-5, default 3
  notes?: string;
}

export interface TimetableActivity {
  id: string;
  courseId: string;
  title: string;
  type: "IL" | "CBL" | "TBL" | "SL" | "BST" | "Seminar" | "Tutorial" | "Clinical" | "Exam" | "Other";
  date: string; // ISO date
  startTime?: string;
  endTime?: string;
  contactHours: number;
  location?: string;
  group?: string;
  attendanceStatus?: "present" | "absent" | "unmarked" | "excused";
}

export interface Flashcard {
  id: string;
  lectureId?: string;
  front: string;
  back: string;
  nextReview?: string;
  ease: number; // spaced repetition
  interval: number;
}

export interface Question {
  id: string;
  lectureId?: string;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty?: "easy" | "medium" | "hard";
}
