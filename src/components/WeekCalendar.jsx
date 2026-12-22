import { Link } from 'react-router-dom';
import { roomClass } from '../utils/roomClass.js';
import { addDays, formatDate, todayIso } from '../utils/format.js';

// Haftalık takvim (ek özellik): Pazartesi'den Pazar'a yedi sütun, her sütunda o günün oturumları.
export default function WeekCalendar({ weekStart, sessions }) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const today = todayIso();
  return (
    <div className="week-calendar">
      {days.map((day) => {
        const daySessions = sessions.filter((s) => s.date === day);
        return (
          <div key={day} className={`week-day ${day === today ? 'is-today' : ''}`}>
            <p className="week-day-title">{formatDate(day, { weekday: 'short', day: 'numeric', month: 'short' })}</p>
            {daySessions.length === 0 && <p className="muted small">Ders yok</p>}
            {daySessions.map((s) => (
              <Link key={s.id} to={`/program/${s.id}`} className="week-item">
                <strong>{s.time}</strong> {s.lesson}
                <span className={roomClass(s.roomId)}>{s.room}</span>
                <span className="muted small">{s.trainer}</span>
              </Link>
            ))}
          </div>
        );
      })}
    </div>
  );
}
