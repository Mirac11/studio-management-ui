import { studio } from '../data/studioData.js';

// Bugünün tarihi Türkçe yazılır: "21 Aralık 2026 Pazartesi"
const today = new Date().toLocaleDateString('tr-TR', {
  day: 'numeric', month: 'long', year: 'numeric', weekday: 'long',
});

export default function Toolbar() {
  return (
    <header className="toolbar">
      <p>{studio.name}</p>
      <h1>Yönetim Paneli</h1>
      <span className="today">{today}</span>
    </header>
  );
}
