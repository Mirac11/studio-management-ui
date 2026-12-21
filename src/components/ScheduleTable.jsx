import { roomClass } from '../utils/roomClass.js';

// Oda adı tabloda renkli bir etiket olarak görünür,
// yönetici aynı odadaki dersleri tek bakışta gruplayabilir.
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
          <th>Oda</th><th>Eğitmen</th>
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
