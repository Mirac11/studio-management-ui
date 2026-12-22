import { Link } from 'react-router-dom';
import { roomClass } from '../utils/roomClass.js';

// Oda adı tabloda renkli bir etiket olarak görünür,
// yönetici aynı odadaki dersleri tek bakışta gruplayabilir.
// Ders adına tıklayınca oturum detayına gidilir: /program/:sessionId (kimlik satırdan gelir).
export default function ScheduleTable({ rows, emptyText = 'Bugün için planlanmış ders yok.' }) {
  // Boş liste geçerli bir veridir: tablo yerine açıklayıcı metin gösterilir.
  if (rows.length === 0) {
    return <p className="status status-empty">{emptyText}</p>;
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Saat</th><th>Ders</th>
            <th>Oda</th><th>Eğitmen</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.id}>
              <td className="time-cell">{s.time}</td>
              <td><Link to={`/program/${s.id}`} className="strong-link">{s.lesson}</Link></td>
              <td><span className={roomClass(s.roomId)}>{s.room}</span></td>
              <td>{s.trainer}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
