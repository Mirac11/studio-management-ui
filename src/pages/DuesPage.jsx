import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import FormField from '../components/FormField.jsx';
import PageHeader from '../components/PageHeader.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { useApiData } from '../hooks/useApiData.js';
import { createDue, deleteDue, getDues, updateDueStatus } from '../services/dueService.js';
import { getMembers } from '../services/memberService.js';
import { confirmDelete } from '../utils/confirmDelete.js';
import { currentPeriod, formatDate, formatMoney, formatPeriod } from '../utils/format.js';
import { validateMoney } from '../utils/validation.js';

export default function DuesPage() {
  const [filters, setFilters] = useState(() => ({ period: currentPeriod(), status: 'all' }));
  const loadDues = useCallback(() => getDues(filters), [filters]);
  const dues = useApiData(loadDues);
  const members = useApiData(getMembers);

  const [form, setForm] = useState(() => ({ memberId: '', period: currentPeriod(), amount: '' }));
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  async function run(action, successText) {
    setBusy(true);
    try {
      await action();
      setMessage({ type: 'success', text: successText });
      dues.reload();
      return true;
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
      return false;
    } finally {
      setBusy(false);
    }
  }

  // Üye seçilince tutar alanı üyenin aylık aidatıyla dolar (değiştirilebilir).
  function selectMember(id) {
    const member = members.data?.find((m) => m.id === Number(id));
    setForm({ ...form, memberId: id, amount: member && member.monthlyFee > 0 ? String(member.monthlyFee) : form.amount });
  }

  async function handleCreate(event) {
    event.preventDefault();
    const next = {
      memberId: form.memberId ? '' : 'Üye seçin.',
      period: /^\d{4}-(0[1-9]|1[0-2])$/.test(form.period) ? '' : 'Dönem seçin (ay/yıl).',
      amount: validateMoney(form.amount, 'Tutar', { allowZero: false }),
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    const ok = await run(() => createDue(Number(form.memberId), form.period, Number(form.amount)),
      'Aidat eklendi (durum: Bekliyor).');
    if (ok) setForm({ ...form, memberId: '', amount: '' });
  }

  // Ödendi yapılınca API tahsilat gününü bugün olarak kaydeder; rapordaki tahsilat buna göre artar.
  function toggleStatus(due) {
    run(() => updateDueStatus(due.memberId, due.period, !due.isPaid),
      `${due.memberName} · ${formatPeriod(due.period)}: ${due.isPaid ? 'Bekliyor' : 'Ödendi'} olarak işaretlendi.`);
  }

  function handleDelete(due) {
    if (!confirmDelete(`${due.memberName} · ${formatPeriod(due.period)} aidat kaydı`)) return;
    run(() => deleteDue(due.memberId, due.period), 'Hatalı aidat kaydı silindi.');
  }

  const list = dues.data ?? [];
  const paidTotal = list.filter((d) => d.isPaid).reduce((sum, d) => sum + d.amount, 0);
  const pendingTotal = list.filter((d) => !d.isPaid).reduce((sum, d) => sum + d.amount, 0);

  return (
    <section className="page">
      <PageHeader title="Aidatlar" description="Aidat ekleyin, ödendi / bekliyor durumunu değiştirin, hatalı kaydı silin.">
        <Link className="btn btn-light" to="/raporlar">Raporlar →</Link>
      </PageHeader>
      <Alert message={message} onClose={() => setMessage(null)} />

      <form className="card form-grid" onSubmit={handleCreate} noValidate>
        <FormField label="Üye" error={errors.memberId}>
          <select value={form.memberId} onChange={(e) => selectMember(e.target.value)}>
            <option value="">{members.loading ? 'Yükleniyor…' : 'Üye seçin…'}</option>
            {members.data?.map((m) => <option key={m.id} value={m.id}>{m.name} (#{m.id})</option>)}
          </select>
        </FormField>
        <FormField label="Dönem" error={errors.period}>
          <input type="month" value={form.period} onChange={(e) => setForm({ ...form, period: e.target.value })} />
        </FormField>
        <FormField label="Tutar (₺)" error={errors.amount}>
          <input type="number" min="0" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
        </FormField>
        <div className="form-buttons">
          <button className="btn btn-primary" type="submit" disabled={busy}>+ Aidat ekle</button>
        </div>
      </form>

      <div className="toolbar-row">
        <label className="inline-field">Dönem
          <input type="month" value={filters.period} onChange={(e) => setFilters({ ...filters, period: e.target.value })} />
        </label>
        <div className="segmented" role="group" aria-label="Durum">
          {[['all', 'Tümü'], ['paid', 'Ödendi'], ['pending', 'Bekliyor']].map(([value, label]) => (
            <button key={value} type="button" className={filters.status === value ? 'active' : ''}
              onClick={() => setFilters({ ...filters, status: value })}>{label}</button>
          ))}
        </div>
        <button type="button" className="btn btn-light btn-sm" onClick={() => setFilters({ ...filters, period: '' })}>Tüm dönemler</button>
      </div>

      <StatusMessage loading={dues.loading} error={dues.error} onRetry={dues.reload} empty={list.length === 0}
        emptyText="Bu filtreye uyan aidat kaydı yok.">
        <div className="totals">
          <span>Listedeki tahsil edilen: <strong className="text-paid">{formatMoney(paidTotal)}</strong></span>
          <span>Listedeki bekleyen: <strong className="text-pending">{formatMoney(pendingTotal)}</strong></span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Üye</th><th>Dönem</th><th>Tutar</th><th>Durum</th><th>Ödeme günü</th><th className="actions-col">İşlemler</th></tr>
            </thead>
            <tbody>
              {list.map((d) => (
                <tr key={`${d.memberId}-${d.period}`}>
                  <td><Link className="strong-link" to={`/uyeler/${d.memberId}`}>{d.memberName}</Link></td>
                  <td>{formatPeriod(d.period)}</td>
                  <td>{formatMoney(d.amount)}</td>
                  <td><span className={`badge ${d.isPaid ? 'badge-paid' : 'badge-pending'}`}>{d.isPaid ? 'Ödendi' : 'Bekliyor'}</span></td>
                  <td>{d.paidOn ? formatDate(d.paidOn) : '—'}</td>
                  <td className="actions">
                    <button className={`btn btn-sm ${d.isPaid ? 'btn-light' : 'btn-success'}`} type="button"
                      onClick={() => toggleStatus(d)} disabled={busy}>
                      {d.isPaid ? 'Bekliyor yap' : 'Ödendi işaretle'}
                    </button>
                    <button className="btn btn-danger btn-sm" type="button" onClick={() => handleDelete(d)} disabled={busy}>Sil</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </StatusMessage>
    </section>
  );
}
