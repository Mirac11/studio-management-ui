// Tasarım kararı: her salonun kendi rengi var.
// Renk salonun kimliğinden gelir: 1 mor, 2 hardal, 3 turkuaz; yeni salonlar bu üç rengi sırayla kullanır.
// Hem ders programı tablosu hem oda kullanımı bu fonksiyonu kullanır.
export function roomClass(roomId) {
  if (!roomId) return 'room-badge';
  return `room-badge room-${((roomId - 1) % 3) + 1}`;
}
