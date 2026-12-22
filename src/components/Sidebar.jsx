import { NavLink } from 'react-router-dom';

// Menü bağlantıları tek diziden çizilir; NavLink açık sayfayı "active" class'ıyla işaretler.
const links = [
  { to: '/', label: 'Genel Bakış', icon: '🏠', end: true },
  { to: '/program', label: 'Ders Programı', icon: '🗓️' },
  { to: '/uyeler', label: 'Üyeler', icon: '🎧' },
  { to: '/aidatlar', label: 'Aidatlar', icon: '💳' },
  { to: '/raporlar', label: 'Raporlar', icon: '📊' },
  { to: '/salonlar', label: 'Salonlar', icon: '🎹' },
  { to: '/egitmenler', label: 'Eğitmenler', icon: '🎼' },
  { to: '/ders-turleri', label: 'Ders Türleri', icon: '🎸' },
];

export default function Sidebar() {
  return (
    <nav className="sidebar" aria-label="Panel">
      <p className="brand"><span aria-hidden="true">♪</span> Tını</p>
      {links.map((link) => (
        <NavLink key={link.to} to={link.to} end={link.end}>
          <span aria-hidden="true">{link.icon}</span> {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
