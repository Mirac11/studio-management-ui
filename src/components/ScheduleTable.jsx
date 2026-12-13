import { rooms } from '../data/studioData.js';

// Tasarım kararı: her salonun kendi rengi var.
// Salon adı tabloda renkli bir etiket olarak görünür,
// yönetici aynı salondaki dersleri tek bakışta gruplayabilir.
function roomClass(room) {
  const index = rooms.indexOf(room);
  return index === -1 ? 'room-badge' : `room-badge room-${index + 1}`;
}

export default function ScheduleTable({ rows }) {
  // Boş liste geçerli bir veridir: tablo yerine açıklayıcı metin gösterilir.
  if (rows.length === 0) {
    return <p className="empty-state">Bugün için planlanmış ders yok.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Saat</th><th>Ders</th>
          <th>Salon</th><th>Eğitmen</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((s) => (
          <tr key={s.id}>
            <td>{s.time}</td>
            <td>{s.lesson}</td>
            <td><span className={roomClass(s.room)}>{s.room}</span></td>
            <td>{s.trainer}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
