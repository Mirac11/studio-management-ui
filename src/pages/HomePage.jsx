import StatCard from '../components/StatCard.jsx';
import ScheduleTable from '../components/ScheduleTable.jsx';
import RoomUsage from '../components/RoomUsage.jsx';
import {
  rooms, members, trainers, sessions
} from '../data/studioData.js';

export default function HomePage() {
  return (
    <>
      <section className="stats" id="overview" aria-label="Stüdyo özeti">
        <StatCard label="Oda" value={rooms.length} icon="🎹" />
        <StatCard label="Üye" value={members.length} icon="🎧" />
        <StatCard label="Eğitmen" value={trainers.length} icon="🎼" />
      </section>

      <section className="schedule" id="program">
        <h2>Bugünün Ders Programı <small>{sessions.length} ders</small></h2>
        <ScheduleTable rows={sessions} />
      </section>

      <section className="rooms" id="rooms">
        <h2>Oda Kullanımı</h2>
        <RoomUsage rooms={rooms} sessions={sessions} />
      </section>
    </>
  );
}
