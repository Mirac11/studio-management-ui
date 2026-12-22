import { request } from './apiClient.js';

export const getTrainers = () => request('/api/trainers/getTrainers');
export const createTrainer = (name, hourlyFee) =>
  request('/api/trainers/createTrainer', { method: 'POST', body: { name, hourlyFee } });
export const updateTrainer = (id, name, hourlyFee) =>
  request(`/api/trainers/updateTrainer/${id}`, { method: 'PUT', body: { name, hourlyFee } });
export const deleteTrainer = (id) => request(`/api/trainers/deleteTrainer/${id}`, { method: 'DELETE' });
