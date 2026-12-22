// Parent label (açıklama), value (sayı) ve icon (simge) gönderir.
// Üç kart da aynı yapıyı bu tek tanımdan alır.
export default function StatCard({ label, value, icon }) {
  return (
    <article>
      <span className="stat-icon" aria-hidden="true">{icon}</span>
      <div>
        <strong>{value}</strong>
        <p>{label}</p>
      </div>
    </article>
  );
}
