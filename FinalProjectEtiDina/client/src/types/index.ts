export interface User {
  _id: string;
  userId: string;
  name: string;
  email: string;
  role: 'Student' | 'Teacher';
}

export interface Assignment {
  _id: string;
  title: string;
  description: string;
  dueDate: string;
  isOpen: boolean;
  createdBy: string;
}

export interface Submission {
  _id: string;
  studentId: User;
  assignmentId: Assignment;
  githubLink: string;
  partner?: string;
  grade?: number;
  feedback?: string;
  isGraded: boolean;
  submittedAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}