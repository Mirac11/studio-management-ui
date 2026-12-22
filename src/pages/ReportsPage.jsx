import { useCallback, useState } from 'react';
import Alert from '../components/Alert.jsx';
import PageHeader from '../components/PageHeader.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { useApiData } from '../hooks/useApiData.js';
import { getCollectionReport } from '../services/reportService.js';
import { getDues } from '../services/dueService.js';
import { downloadCsv } from '../utils/csv.js';
import { formatDate, formatMoney, formatPeriod, todayIso } from '../utils/format.js';

// Rapor toplamları API'de (ReportService → repository SQL) gerçek kayıtlardan hesaplanır.
// Arayüz yalnızca gelen sayıları gösterir; burada toplama yapılmaz.
export default function ReportsPage() {
  const [date, setDate] = useState(() => todayIso());
  const load = useCallback(() => getCollectionReport(date), [date]);
  const { data: report, loading, error, reload } = useApiData(load);
  const [message, setMessage] = useState(null);

  async function exportCsv() {
    try {
      const pending = await getDues({ status: 'pending' });
      downloadCsv(`tini-rapor-${report.date}.csv`, [
        ['Tını Müzik Stüdyosu tahsilat raporu', report.date],
        ['Hafta', `${report.weekStart} - ${report.weekEnd}`, report.weeklyCollected],
        ['Ay', report.month, report.monthlyCollected],
        ['Bekleyen aidat', `${report.pendingCount} kayıt`, report.pendingTotal],
        [],
        ['Ay', 'Tahsilat (TRY)'],
        ...report.lastSixMonths.map((m) => [m.month, m.collected]),
        [],
        ['Bekleyen aidatlar'],
        ['Üye', 'Dönem', 'Tutar (TRY)'],
        ...pending.map((d) => [d.memberName, d.period, d.amount]),
      ]);
      setMessage({ type: 'success', text: 'CSV dosyası indirildi.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  }

  const maxMonth = Math.max(1, ...(report?.lastSixMonths.map((m) => m.collected) ?? [0]));

  return (
    <section className="page">
      <PageHeader title="Raporlar" description="Tahsilat, ödenmiş aidatların ödeme gününe göre toplamıdır. Bekleyen aidatlar tahsilata eklenmez.">
        <label className="inline-field">Rapor günü
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <button className="btn btn-light" type="button" onClick={exportCsv} disabled={!report}>⬇ CSV indir</button>
      </PageHeader>
      <Alert message={message} onClose={() => setMessage(null)} />

      <StatusMessage loading={loading} error={error} onRetry={reload}>
        {report && (
          <>
            <div className="report-cards">
              <article className="report-card paid">
                <p>Bu hafta tahsilat</p>
                <strong>{formatMoney(report.weeklyCollected)}</strong>
                <span>{formatDate(report.weekStart)} – {formatDate(report.weekEnd)}</span>
              </article>
              <article className="report-card paid">
                <p>Bu ay tahsilat</p>
                <strong>{formatMoney(report.monthlyCollected)}</strong>
                <span>{formatPeriod(report.month)}</span>
              </article>
              <article className="report-card pending">
                <p>Bekleyen aidat</p>
                <strong>{formatMoney(report.pendingTotal)}</strong>
                <span>{report.pendingCount} kayıt · tahsilata dahil değil</span>
              </article>
            </div>

            <h2>Son 6 ay tahsilat</h2>
            <div className="card month-chart">
              {report.lastSixMonths.map((m) => (
                <div key={m.month} className="month-bar">
                  <span className="month-value">{formatMoney(m.collected)}</span>
                  <div className="month-track">
                    <div className="month-fill" style={{ height: `${(m.collected / maxMonth) * 100}%` }} />
                  </div>
                  <span className="month-label">{formatPeriod(m.month)}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </StatusMessage>
    </section>
  );
}
