import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import PageHeader from '../components/PageHeader.jsx';
import SessionForm from '../components/SessionForm.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import WeekCalendar from '../components/WeekCalendar.jsx';
import { useApiData } from '../hooks/useApiData.js';
import { createSession, deleteSession, getSessions, getWeekSessions, updateSession } from '../services/sessionService.js';
import { getRooms } from '../services/roomService.js';
import { getLessonTypes } from '../services/lessonTypeService.js';
import { getTrainers } from '../services/trainerService.js';
import { confirmDelete } from '../utils/confirmDelete.js';
import { roomClass } from '../utils/roomClass.js';
import { addDays, formatDate, todayIso } from '../utils/format.js';

// Formun seçim listeleri bir kez okunur.
async function loadLookups() {
  const [rooms, lessonTypes, trainers] = await Promise.all([getRooms(), getLessonTypes(), getTrainers()]);
  return { rooms, lessonTypes, trainers };
}

// Verilen günün haftasının Pazartesi'si (yyyy-MM-dd).
function mondayOf(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dayIndex = (new Date(y, m - 1, d).getDay() + 6) % 7;
  return addDays(isoDate, -dayIndex);
}

const emptyForm = (date) => ({ date, time: '', lessonTypeId: '', roomId: '', trainerId: '' });

export default function SessionsPage() {
  const [view, setView] = useState('list'); // 'list' | 'week'
  const [filters, setFilters] = useState(() => ({ date: todayIso(), roomId: '' }));
  const [weekStart, setWeekStart] = useState(() => mondayOf(todayIso()));
  const [formMode, setFormMode] = useState(null); // null | { type: 'create' } | { type: 'edit', session }
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  const lookups = useApiData(loadLookups);
  // Görünüme göre doğru istek: liste → getSessions(tarih, salon), takvim → getWeekSessions(hafta).
  const loadSessions = useCallback(
    () => (view === 'week' ? getWeekSessions(weekStart) : getSessions(filters)),
    [view, weekStart, filters],
  );
  const sessions = useApiData(loadSessions);

  async function run(action, successText) {
    setBusy(true);
    try {
      await action();
      setMessage({ type: 'success', text: successText });
      setFormMode(null);
      sessions.reload();
    } catch (err) {
      // 409 örneği: "Piyano Odası 24.12.2026 10.00 saatinde dolu."
      setMessage({ type: 'error', text: err.message });
    } finally {
      setBusy(false);
    }
  }

  function handleDelete(session) {
    if (!confirmDelete(`${formatDate(session.date)} ${session.time} ${session.lesson} oturumu`)) return;
    run(() => deleteSession(session.id), 'Oturum silindi.');
  }

  return (
    <section className="page">
      <PageHeader title="Ders Programı" description="Oturum ekleyin, düzenleyin veya silin. Aynı saatte aynı salon ya da eğitmen iki derse verilemez.">
        <div className="segmented" role="group" aria-label="Görünüm">
          <button type="button" className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}>Liste</button>
          <button type="button" className={view === 'week' ? 'active' : ''} onClick={() => setView('week')}>Haftalık takvim</button>
        </div>
        <button className="btn btn-primary" type="button" onClick={() => setFormMode({ type: 'create' })}>+ Oturum ekle</button>
      </PageHeader>
      <Alert message={message} onClose={() => setMessage(null)} />

      {formMode && (
        <StatusMessage loading={lookups.loading} error={lookups.error} onRetry={lookups.reload}>
          {lookups.data && (
            <div className="form-panel">
              <h3>{formMode.type === 'create' ? 'Yeni oturum' : `Oturumu düzenle (#${formMode.session.id})`}</h3>
              <SessionForm
                key={formMode.type === 'edit' ? formMode.session.id : 'new'}
                lookups={lookups.data}
                initial={formMode.type === 'edit'
                  ? {
                    date: formMode.session.date, time: formMode.session.time,
                    lessonTypeId: String(formMode.session.lessonTypeId), roomId: String(formMode.session.roomId),
                    trainerId: String(formMode.session.trainerId),
                  }
                  : emptyForm(view === 'list' && filters.date ? filters.date : todayIso())}
                submitLabel={formMode.type === 'create' ? 'Oturumu ekle' : 'Değişiklikleri kaydet'}
                busy={busy}
                onCancel={() => setFormMode(null)}
                onSubmit={(values) => (formMode.type === 'create'
                  ? run(() => createSession(values), 'Oturum eklendi.')
                  : run(() => updateSession(formMode.session.id, values), 'Oturum güncellendi.'))}
              />
            </div>
          )}
        </StatusMessage>
      )}

      {view === 'list' ? (
        <div className="toolbar-row">
          <label className="inline-field">Tarih
            <input type="date" value={filters.date} onChange={(e) => setFilters({ ...filters, date: e.target.value })} />
          </label>
          <label className="inline-field">Salon
            <select value={filters.roomId} onChange={(e) => setFilters({ ...filters, roomId: e.target.value })}>
              <option value="">Tümü</option>
              {lookups.data?.rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </label>
          <button type="button" className="btn btn-light btn-sm" onClick={() => setFilters({ date: '', roomId: '' })}>Tüm tarihler</button>
        </div>
      ) : (
        <div className="toolbar-row">
          <button type="button" className="btn btn-light btn-sm" onClick={() => setWeekStart(addDays(weekStart, -7))}>← Önceki hafta</button>
          <strong>{formatDate(weekStart)} – {formatDate(addDays(weekStart, 6))}</strong>
          <button type="button" className="btn btn-light btn-sm" onClick={() => setWeekStart(addDays(weekStart, 7))}>Sonraki hafta →</button>
          <button type="button" className="btn btn-light btn-sm" onClick={() => setWeekStart(mondayOf(todayIso()))}>Bu hafta</button>
        </div>
      )}

      <StatusMessage loading={sessions.loading} error={sessions.error} onRetry={sessions.reload}
        empty={view === 'list' && sessions.data?.length === 0} emptyText="Bu filtreye uyan oturum yok.">
        {sessions.data && (view === 'week' ? (
          <WeekCalendar weekStart={weekStart} sessions={sessions.data} />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Tarih</th><th>Saat</th><th>Ders</th><th>Salon</th><th>Eğitmen</th><th className="actions-col">İşlemler</th></tr>
              </thead>
              <tbody>
                {sessions.data.map((s) => (
                  <tr key={s.id}>
                    <td>{formatDate(s.date, { day: 'numeric', month: 'short', weekday: 'short' })}</td>
                    <td className="time-cell">{s.time}</td>
                    <td><Link className="strong-link" to={`/program/${s.id}`}>{s.lesson}</Link></td>
                    <td><span className={roomClass(s.roomId)}>{s.room}</span></td>
                    <td>{s.trainer}</td>
                    <td className="actions">
                      <Link className="btn btn-light btn-sm" to={`/program/${s.id}`}>Kayıtlar</Link>
                      <button className="btn btn-light btn-sm" type="button" onClick={() => setFormMode({ type: 'edit', session: s })}>Düzenle</button>
                      <button className="btn btn-danger btn-sm" type="button" onClick={() => handleDelete(s)} disabled={busy}>Sil</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </StatusMessage>
    </section>
  );
}
