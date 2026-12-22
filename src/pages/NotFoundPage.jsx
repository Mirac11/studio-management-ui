import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page">
      <h2>Sayfa bulunamadı</h2>
      <p className="status status-empty">Aradığınız sayfa yok. <Link to="/">Genel Bakış'a dön</Link></p>
    </section>
  );
}
