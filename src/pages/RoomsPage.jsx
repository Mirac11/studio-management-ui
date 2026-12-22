import CatalogCrud from '../components/CatalogCrud.jsx';
import { roomClass } from '../utils/roomClass.js';
import { createRoom, deleteRoom, getRooms, updateRoom } from '../services/roomService.js';

// Ortak CatalogCrud bileşenine salon servislerini verir.
const api = { getAll: getRooms, create: createRoom, update: updateRoom, remove: deleteRoom };

export default function RoomsPage() {
  return (
    <CatalogCrud
      title="Salonlar"
      description="Stüdyonun fiziksel odaları. İçinde oturum olan salon silinemez; önce oturumları başka salona taşıyın."
      nameLabel="Salon adı"
      itemLabel="Salon"
      api={api}
      renderName={(room) => <span className={roomClass(room.id)}>{room.name}</span>}
    />
  );
}
