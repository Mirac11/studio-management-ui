// Yükleniyor / hata / boş liste durumlarını her sayfada aynı şekilde gösterir.
// Hiçbiri yoksa children (asıl içerik) çizilir.
export default function StatusMessage({ loading, error, empty, emptyText = 'Henüz kayıt yok.', onRetry, children }) {
  if (loading) {
    return <p className="status status-loading" aria-live="polite"><span className="spinner" aria-hidden="true" /> Yükleniyor…</p>;
  }
  if (error) {
    return (
      <div className="status status-error" role="alert">
        <p>{error}</p>
        {onRetry && <button type="button" className="btn btn-light" onClick={onRetry}>Tekrar dene</button>}
      </div>
    );
  }
  if (empty) return <p className="status status-empty">{emptyText}</p>;
  return children;
}
