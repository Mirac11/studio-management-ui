import StatCard from '../components/StatCard.jsx';
import ScheduleTable from '../components/ScheduleTable.jsx';
import {
  rooms, members, trainers, sessions
} from '../data/studioData.js';

export default function HomePage() {
  return (
    <>
      <section className="stats" id="overview" aria-label="Stüdyo özeti">
        <StatCard label="Salon" value={rooms.length} />
        <StatCard label="Üye" value={members.length} />
        <StatCard label="Eğitmen" value={trainers.length} />
      </section>

      <section className="schedule" id="program">
        <h2>Bugünün Ders Programı</h2>
        <ScheduleTable rows={sessions} />
      </section>
    </>
  );
}
