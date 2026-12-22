import { request } from './apiClient.js';

// status: 'all' | 'paid' | 'pending'
export function getDues({ period, status } = {}) {
  const params = new URLSearchParams();
  if (period) params.set('period', period);
  if (status && status !== 'all') params.set('status', status);
  const query = params.toString();
  return request(`/api/dues/getDues${query ? `?${query}` : ''}`);
}

export const createDue = (memberId, period, amount) =>
  request('/api/dues/createDue', { method: 'POST', body: { memberId, period, amount } });
export const updateDueStatus = (memberId, period, isPaid) =>
  request(`/api/dues/updateDueStatus/${memberId}/${period}`, { method: 'PUT', body: { isPaid } });
export const deleteDue = (memberId, period) => request(`/api/dues/deleteDue/${memberId}/${period}`, { method: 'DELETE' });
