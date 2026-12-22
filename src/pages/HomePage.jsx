import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard.jsx';
import ScheduleTable from '../components/ScheduleTable.jsx';
import RoomUsage from '../components/RoomUsage.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { useApiData } from '../hooks/useApiData.js';
import { getDashboardSummary } from '../services/dashboardService.js';
import { getTodaySessions } from '../services/sessionService.js';
import { getRooms } from '../services/roomService.js';

// Üç istek aynı anda gönderilir (Promise.all); üçü de gelince sayfa çizilir.
async function loadHome() {
  const [summary, sessions, rooms] = await Promise.all([getDashboardSummary(), getTodaySessions(), getRooms()]);
  // Bugünün oturum yanıtında salon adı var; renk için salon kimliğini addan buluruz.
  const roomIds = Object.fromEntries(rooms.map((r) => [r.name, r.id]));
  return { summary, rooms, sessions: sessions.map((s) => ({ ...s, roomId: roomIds[s.room] })) };
}

export default function HomePage() {
  // loadHome modül düzeyinde tanımlı olduğu için her çizimde aynı fonksiyondur.
  const { data, loading, error, reload } = useApiData(loadHome);

  return (
    <StatusMessage loading={loading} error={error} onRetry={reload}>
      {data && (
        <>
          <section className="stats" id="overview" aria-label="Stüdyo özeti">
            <StatCard label="Oda" value={data.summary.rooms} icon="🎹" />
            <StatCard label="Üye" value={data.summary.members} icon="🎧" />
            <StatCard label="Eğitmen" value={data.summary.trainers} icon="🎼" />
          </section>

          <section className="schedule" id="program">
            <h2>
              Bugünün Ders Programı <small>{data.sessions.length} ders</small>
              <Link to="/program" className="h2-link">Tüm program →</Link>
            </h2>
            <ScheduleTable rows={data.sessions} />
          </section>

          <section className="rooms" id="rooms">
            <h2>Oda Kullanımı</h2>
            <RoomUsage rooms={data.rooms} sessions={data.sessions} />
          </section>
        </>
      )}
    </StatusMessage>
  );
}
