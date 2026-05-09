import axios from 'axios';
import { User, Assignment, Submission, AuthResponse } from '../types';

const API_BASE = 'http://127.0.0.1:3000';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  console.log('Making API request to:', config.url, 'with token:', token ? 'exists' : 'none');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    console.log('API response:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('API error:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

export const authService = {
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }),
  
  register: (userData: {
    userId: string;
    name: string;
    email: string;
    password: string;
    role: string;
  }) => api.post<AuthResponse>('/auth/register', userData),
};

export const studentService = {
  getAssignments: () => api.get<Assignment[]>('/student/assignments'),
  
  submitAssignment: (data: {
    assignmentId: string;
    githubLink: string;
    partner?: string;
  }) => api.post('/student/submissions', data),
  
  getMySubmissions: () => api.get<{
    submissions: Submission[];
    averageClassGrade: number;
  }>('/student/submissions/me'),
  
  getAssignmentAverages: () => api.get('/teacher/stats/averages'),
};

export const teacherService = {
  createAssignment: (data: {
    title: string;
    description: string;
    dueDate: string;
  }) => api.post('/teacher/assignments', data),
  
  getAllSubmissions: () => api.get<Submission[]>('/teacher/submissions'),
  
  getAverages: () => api.get('/teacher/stats/averages'),
  
  gradeSubmission: (studentId: string, assignmentId: string, grade: number, feedback: string) =>
    api.put(`/teacher/submissions/${studentId}/${assignmentId}`, { grade, feedback }),
};