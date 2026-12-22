import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import FormField from '../components/FormField.jsx';
import PageHeader from '../components/PageHeader.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { useApiData } from '../hooks/useApiData.js';
import { getSessionById } from '../services/sessionService.js';
import { createBooking, deleteBooking, getSessionBookings } from '../services/bookingService.js';
import { getMembers } from '../services/memberService.js';
import { confirmDelete } from '../utils/confirmDelete.js';
import { roomClass } from '../utils/roomClass.js';
import { formatDate } from '../utils/format.js';

// sessionId adres çubuğundan gelir: /program/:sessionId
async function loadSession(sessionId) {
  const [session, bookings, members] = await Promise.all([
    getSessionById(sessionId), getSessionBookings(sessionId), getMembers(),
  ]);
  return { session, bookings, members };
}

export default function SessionDetailPage() {
  const { sessionId } = useParams();
  const load = useCallback(() => loadSession(sessionId), [sessionId]);
  const { data, loading, error, reload } = useApiData(load);
  const [memberId, setMemberId] = useState('');
  const [memberError, setMemberError] = useState('');
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  async function run(action, successText) {
    setBusy(true);
    try {
      await action();
      setMessage({ type: 'success', text: successText });
      reload();
      return true;
    } catch (err) {
      setMessage({ type: 'error', text: err.message }); // ör. 409 "Bu üye bu oturuma zaten kayıtlı."
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function handleAdd(event) {
    event.preventDefault();
    if (!memberId) { setMemberError('Kaydedilecek üyeyi seçin.'); return; }
    setMemberError('');
    const ok = await run(() => createBooking(data.session.id, Number(memberId)), 'Üye oturuma kaydedildi.');
    if (ok) setMemberId('');
  }

  // Yalnızca kayıt satırı silinir: üye "Üyeler"de, oturum "Ders Programı"nda kalır.
  function handleRemove(booking) {
    if (!confirmDelete(`${booking.memberName} adlı üyenin bu oturum kaydı`)) return;
    run(() => deleteBooking(booking.id), `${booking.memberName} oturumdan çıkarıldı. Üye ve oturum korunuyor.`);
  }

  const bookedIds = new Set(data?.bookings.map((b) => b.memberId));

  return (
    <section className="page">
      <Link to="/program" className="back-link">← Ders Programı</Link>
      <StatusMessage loading={loading} error={error} onRetry={reload}>
        {data && (
          <>
            <PageHeader
              title={`${data.session.lesson} · ${data.session.time}`}
              description={`${formatDate(data.session.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · Eğitmen: ${data.session.trainer}`}
            >
              <span className={roomClass(data.session.roomId)}>{data.session.room}</span>
            </PageHeader>
            <Alert message={message} onClose={() => setMessage(null)} />

            <form className="card form-row" onSubmit={handleAdd} noValidate>
              <FormField label="Üye kaydet" error={memberError}>
                <select value={memberId} onChange={(e) => setMemberId(e.target.value)}>
                  <option value="">Üye seçin…</option>
                  {data.members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} (#{m.id}){bookedIds.has(m.id) ? ' — zaten kayıtlı' : ''}
                    </option>
                  ))}
                </select>
              </FormField>
              <button className="btn btn-primary" type="submit" disabled={busy}>+ Kaydet</button>
            </form>

            <h2>Kayıtlı üyeler <small>{data.bookings.length}</small></h2>
            {data.bookings.length === 0 ? (
              <p className="status status-empty">Bu oturuma henüz kayıtlı üye yok.</p>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Kayıt #</th><th>Üye</th><th className="actions-col">İşlem</th></tr></thead>
                  <tbody>
                    {data.bookings.map((b) => (
                      <tr key={b.id}>
                        <td className="muted">{b.id}</td>
                        <td><Link className="strong-link" to={`/uyeler/${b.memberId}`}>{b.memberName}</Link></td>
                        <td className="actions">
                          <button className="btn btn-danger btn-sm" type="button" onClick={() => handleRemove(b)} disabled={busy}>Kaydı kaldır</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </StatusMessage>
    </section>
  );
}
