import { request } from './apiClient.js';

export const getTodaySessions = () => request('/api/sessions/getTodaySessions');

// Filtreler isteğe bağlı: tarih (yyyy-MM-dd) ve salon kimliği.
export function getSessions({ date, roomId } = {}) {
  const params = new URLSearchParams();
  if (date) params.set('date', date);
  if (roomId) params.set('roomId', roomId);
  const query = params.toString();
  return request(`/api/sessions/getSessions${query ? `?${query}` : ''}`);
}

// Haftalık takvim: verilen günün haftası (Pazartesi-Pazar).
export const getWeekSessions = (date) => request(`/api/sessions/getWeekSessions?date=${date}`);
export const getSessionById = (id) => request(`/api/sessions/getSessionById/${id}`);
// session: { date, time, lessonTypeId, roomId, trainerId }
export const createSession = (session) => request('/api/sessions/createSession', { method: 'POST', body: session });
export const updateSession = (id, session) => request(`/api/sessions/updateSession/${id}`, { method: 'PUT', body: session });
export const deleteSession = (id) => request(`/api/sessions/deleteSession/${id}`, { method: 'DELETE' });
