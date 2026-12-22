import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import FormField from '../components/FormField.jsx';
import PageHeader from '../components/PageHeader.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { useApiData } from '../hooks/useApiData.js';
import {
  getMemberById, getMemberLessons, updateMember, updateMemberLessons, updateMemberMonthlyFee,
} from '../services/memberService.js';
import { getLessonTypes } from '../services/lessonTypeService.js';
import { deleteBooking, getMemberBookings } from '../services/bookingService.js';
import { getDues } from '../services/dueService.js';
import { confirmDelete } from '../utils/confirmDelete.js';
import { formatDate, formatMoney, formatPeriod } from '../utils/format.js';
import { validateMoney, validateName } from '../utils/validation.js';

// Üyenin bütün bilgileri tek seferde okunur. memberId adres çubuğundan gelir (/uyeler/:memberId).
async function loadMember(memberId) {
  const [member, lessons, lessonTypes, bookings, dues] = await Promise.all([
    getMemberById(memberId), getMemberLessons(memberId), getLessonTypes(),
    getMemberBookings(memberId), getDues(),
  ]);
  return {
    member, lessonTypes, bookings,
    selectedLessonIds: lessons.lessons.map((l) => l.id),
    dues: dues.filter((d) => d.memberId === member.id),
  };
}

export default function MemberDetailPage() {
  const { memberId } = useParams();
  const load = useCallback(() => loadMember(memberId), [memberId]);
  const { data, loading, error, reload } = useApiData(load);

  return (
    <section className="page">
      <Link to="/uyeler" className="back-link">← Üyeler</Link>
      <StatusMessage loading={loading} error={error} onRetry={reload}>
        {/* key: farklı üyeye geçilince form alanları o üyenin değerleriyle yeniden başlar */}
        {data && <MemberDetail key={data.member.id} data={data} reload={reload} />}
      </StatusMessage>
    </section>
  );
}

function MemberDetail({ data, reload }) {
  const { member } = data;
  const [name, setName] = useState(member.name);
  const [fee, setFee] = useState(String(member.monthlyFee));
  const [lessonIds, setLessonIds] = useState(data.selectedLessonIds);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  async function run(action, successText) {
    setBusy(true);
    try {
      await action();
      setMessage({ type: 'success', text: successText });
      reload();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setBusy(false);
    }
  }

  function saveProfile(event) {
    event.preventDefault();
    const next = { name: validateName(name, 'Üye adı'), fee: validateMoney(fee, 'Aylık aidat') };
    setErrors(next);
    if (next.name || next.fee) return;
    // Ad ve aylık aidat iki ayrı uç noktadır; ikisi de kaydedilir.
    run(async () => {
      await updateMember(member.id, name.trim());
      await updateMemberMonthlyFee(member.id, Number(fee));
    }, 'Üye bilgileri kaydedildi.');
  }

  function toggleLesson(id) {
    setLessonIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  }

  function saveLessons() {
    run(() => updateMemberLessons(member.id, lessonIds), 'Ders seçimleri kaydedildi.');
  }

  // Yanlış üye–oturum kaydı silinir; üye, oturum ve aidatlar yerinde kalır.
  function removeBooking(booking) {
    if (!confirmDelete(`${booking.lesson} (${formatDate(booking.date)} ${booking.time}) kaydı`)) return;
    run(() => deleteBooking(booking.id), 'Ders kaydı kaldırıldı. Üye ve oturum korunuyor.');
  }

  return (
    <>
      <PageHeader title={member.name} description={`Üye kimliği: ${member.id}`} />
      <Alert message={message} onClose={() => setMessage(null)} />

      <div className="grid-2">
        <form className="card stack" onSubmit={saveProfile} noValidate>
          <h3>Üye bilgileri</h3>
          <FormField label="Ad Soyad" error={errors.name}>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </FormField>
          <FormField label="Aylık aidat (₺)" error={errors.fee}>
            <input type="number" min="0" step="0.01" value={fee} onChange={(e) => setFee(e.target.value)} />
          </FormField>
          <button className="btn btn-primary" type="submit" disabled={busy}>Kaydet</button>
        </form>

        <div className="card stack">
          <h3>İlgilendiği dersler</h3>
          <div className="checks">
            {data.lessonTypes.map((lt) => (
              <label key={lt.id} className="check">
                <input type="checkbox" checked={lessonIds.includes(lt.id)} onChange={() => toggleLesson(lt.id)} />
                {lt.name}
              </label>
            ))}
          </div>
          <button className="btn btn-light" type="button" onClick={saveLessons} disabled={busy}>Seçimleri kaydet</button>
        </div>
      </div>

      <h2>Ders kayıtları <small>{data.bookings.length}</small></h2>
      {data.bookings.length === 0 ? (
        <p className="status status-empty">Bu üyenin oturum kaydı yok. Ders Programı'nda bir oturuma girip ekleyebilirsiniz.</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Tarih</th><th>Saat</th><th>Ders</th><th>Salon</th><th className="actions-col">İşlem</th></tr></thead>
            <tbody>
              {data.bookings.map((b) => (
                <tr key={b.id}>
                  <td>{formatDate(b.date, { day: 'numeric', month: 'short', weekday: 'short' })}</td>
                  <td className="time-cell">{b.time}</td>
                  <td><Link className="strong-link" to={`/program/${b.sessionId}`}>{b.lesson}</Link></td>
                  <td>{b.room}</td>
                  <td className="actions">
                    <button className="btn btn-danger btn-sm" type="button" onClick={() => removeBooking(b)} disabled={busy}>Kaydı kaldır</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2>Aidatlar <small>{data.dues.length}</small> <Link to="/aidatlar" className="h2-link">Aidatlar ekranı →</Link></h2>
      {data.dues.length === 0 ? (
        <p className="status status-empty">Bu üyeye ait aidat kaydı yok.</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Dönem</th><th>Tutar</th><th>Durum</th><th>Ödeme günü</th></tr></thead>
            <tbody>
              {data.dues.map((d) => (
                <tr key={d.period}>
                  <td>{formatPeriod(d.period)}</td>
                  <td>{formatMoney(d.amount)}</td>
                  <td><span className={`badge ${d.isPaid ? 'badge-paid' : 'badge-pending'}`}>{d.isPaid ? 'Ödendi' : 'Bekliyor'}</span></td>
                  <td>{d.paidOn ? formatDate(d.paidOn) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
