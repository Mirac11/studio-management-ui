import { request } from './apiClient.js';

export const getLessonTypes = () => request('/api/lesson-types/getLessonTypes');
export const createLessonType = (name) => request('/api/lesson-types/createLessonType', { method: 'POST', body: { name } });
export const updateLessonType = (id, name) =>
  request(`/api/lesson-types/updateLessonType/${id}`, { method: 'PUT', body: { name } });
export const deleteLessonType = (id) => request(`/api/lesson-types/deleteLessonType/${id}`, { method: 'DELETE' });
