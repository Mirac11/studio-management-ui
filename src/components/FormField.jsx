// Etiket + giriş alanı + alanın altındaki hata metni.
// Hata varsa alan kırmızı çerçeveyle işaretlenir (CSS: .field.has-error).
export default function FormField({ label, error, children, className = '' }) {
  return (
    <label className={`field ${error ? 'has-error' : ''} ${className}`}>
      <span className="field-label">{label}</span>
      {children}
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}
