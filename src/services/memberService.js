import { request } from './apiClient.js';

export const getMembers = () => request('/api/members/getMembers');
export const getMemberById = (id) => request(`/api/members/getMemberById/${id}`);
export const createMember = (name) => request('/api/members/createMember', { method: 'POST', body: { name } });
export const updateMember = (id, name) => request(`/api/members/updateMember/${id}`, { method: 'PUT', body: { name } });
// Kimlikle silinir: aynı adlı başka üye etkilenmez.
export const deleteMember = (id) => request(`/api/members/deleteMember/${id}`, { method: 'DELETE' });

export const updateMemberMonthlyFee = (id, monthlyFee) =>
  request(`/api/members/updateMemberMonthlyFee/${id}`, { method: 'PUT', body: { monthlyFee } });
export const getMemberLessons = (id) => request(`/api/members/getMemberLessons/${id}`);
export const updateMemberLessons = (id, lessonTypeIds) =>
  request(`/api/members/updateMemberLessons/${id}`, { method: 'PUT', body: { lessonTypeIds } });
