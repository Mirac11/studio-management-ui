// Bir işlemin sonucunu (başarı veya API'nin verdiği hata nedeni) sayfanın üstünde gösterir.
export default function Alert({ message, onClose }) {
  if (!message) return null;
  return (
    <div className={`alert alert-${message.type}`} role={message.type === 'error' ? 'alert' : 'status'}>
      <span>{message.text}</span>
      <button type="button" className="alert-close" onClick={onClose} aria-label="Kapat">×</button>
    </div>
  );
}
