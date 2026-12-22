// Para ve tarih biçimleri Türkçe gösterilir: 1.800,00 ₺ · 24 Aralık 2026
const money = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' });

export const formatMoney = (value) => money.format(value ?? 0);

// "2026-12-24" → "24 Ara 2026" (saat dilimi kaymasın diye parçalardan kurulur)
export function formatDate(isoDate, options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!isoDate) return '—';
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('tr-TR', options);
}

// "2026-12" → "Aralık 2026"
export function formatPeriod(period) {
  const [y, m] = period.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' });
}

// Bugünün yerel tarihi: yyyy-MM-dd ve yyyy-MM
export function todayIso() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
export const currentPeriod = () => todayIso().slice(0, 7);

// Gün ekle/çıkar (yyyy-MM-dd)
export function addDays(isoDate, days) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, m - 1, d + days);
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
