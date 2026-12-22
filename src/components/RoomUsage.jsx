import { roomClass } from '../utils/roomClass.js';

// Her salonda bugün kaç ders var? rooms dizisini map ile dolaşır,
// her salon için sessions içinden o salondaki dersleri filter ile sayar.
export default function RoomUsage({ rooms, sessions }) {
  if (rooms.length === 0) return <p className="status status-empty">Henüz salon eklenmemiş.</p>;
  return (
    <ul className="room-usage">
      {rooms.map((room) => {
        const count = sessions.filter((s) => s.roomId === room.id).length;
        const percent = sessions.length === 0 ? 0 : (count / sessions.length) * 100;
        return (
          <li key={room.id}>
            <span className={roomClass(room.id)}>{room.name}</span>
            <div className="bar">
              <div className={`bar-fill ${roomClass(room.id)}`} style={{ width: `${percent}%` }} />
            </div>
            <strong>{count} ders</strong>
          </li>
        );
      })}
    </ul>
  );
}
