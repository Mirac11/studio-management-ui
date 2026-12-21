import { rooms } from '../data/studioData.js';

// Tasarım kararı: her odanın kendi rengi var.
// Odanın rooms dizisindeki sırasına göre room-1, room-2, room-3 class'ı verilir.
// Hem ders programı tablosu hem oda kullanımı bu fonksiyonu kullanır.
export function roomClass(room) {
  const index = rooms.indexOf(room);
  return index === -1 ? 'room-badge' : `room-badge room-${index + 1}`;
}
