import { request } from './apiClient.js';

// Toplamlar API'de gerçek kayıtlardan hesaplanır; arayüz yalnızca gösterir.
export const getCollectionReport = (date) =>
  request(`/api/reports/getCollectionReport${date ? `?date=${date}` : ''}`);
