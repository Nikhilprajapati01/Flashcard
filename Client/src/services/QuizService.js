import api from './api';
export const generateQuiz = (subjectId, count) => api.post('/quiz/generate', { subjectId, count });
export const submitQuiz = (quizId, answers) => api.post(`/quiz/${quizId}/submit`, { answers });