import { roomClass } from '../utils/roomClass.js';

// Her odada bugün kaç ders var? rooms dizisini map ile dolaşır,
// her oda için sessions içinden o odadaki dersleri filter ile sayar.
export default function RoomUsage({ rooms, sessions }) {
  return (
    <ul className="room-usage">
      {rooms.map((room) => {
        const count = sessions.filter((s) => s.room === room).length;
        const percent = sessions.length === 0 ? 0 : (count / sessions.length) * 100;
        return (
          <li key={room}>
            <span className={roomClass(room)}>{room}</span>
            <div className="bar">
              <div className={`bar-fill ${roomClass(room)}`} style={{ width: `${percent}%` }} />
            </div>
            <strong>{count} ders</strong>
          </li>
        );
      })}
    </ul>
  );
}
