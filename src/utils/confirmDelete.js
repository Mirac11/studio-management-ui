// Silmeden önce kullanıcıdan onay alır. Vazgeçerse istek hiç gönderilmez.
export function confirmDelete(what) {
  return window.confirm(`${what} silinsin mi? Bu işlem geri alınamaz.`);
}
