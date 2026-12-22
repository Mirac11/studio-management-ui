import { request } from './apiClient.js';

// Ana sayfa kartları: { rooms, members, trainers }
export const getDashboardSummary = () => request('/api/dashboard/getDashboardSummary');
