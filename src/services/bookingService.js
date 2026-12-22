import { request } from './apiClient.js';

// Üye–oturum kayıtları (ders kayıtları)
export const getSessionBookings = (sessionId) => request(`/api/bookings/getSessionBookings/${sessionId}`);
export const getMemberBookings = (memberId) => request(`/api/bookings/getMemberBookings/${memberId}`);
export const createBooking = (sessionId, memberId) =>
  request('/api/bookings/createBooking', { method: 'POST', body: { sessionId, memberId } });
// Yalnızca kayıt satırı silinir; üye ve oturum korunur.
export const deleteBooking = (id) => request(`/api/bookings/deleteBooking/${id}`, { method: 'DELETE' });
