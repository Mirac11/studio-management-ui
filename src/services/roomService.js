import { request } from './apiClient.js';

export const getRooms = () => request('/api/rooms/getRooms');
export const createRoom = (name) => request('/api/rooms/createRoom', { method: 'POST', body: { name } });
export const updateRoom = (id, name) => request(`/api/rooms/updateRoom/${id}`, { method: 'PUT', body: { name } });
// Salona bağlı oturum varsa API 409 döner; mesaj kullanıcıya gösterilir.
export const deleteRoom = (id) => request(`/api/rooms/deleteRoom/${id}`, { method: 'DELETE' });
