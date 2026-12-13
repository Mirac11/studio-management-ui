// Parent label (açıklama) ve value (sayı) gönderir.
// Üç kart da aynı yapıyı bu tek tanımdan alır.
export default function StatCard({ label, value }) {
  return (
    <article>
      <strong>{value}</strong>
      <p>{label}</p>
    </article>
  );
}
