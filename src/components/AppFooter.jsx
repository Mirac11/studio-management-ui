import { studio } from '../data/studioData.js';

export default function AppFooter() {
  return (
    <footer className="app-footer">
      {studio.name} · Stüdyo yönetim paneli · {studio.contact}
    </footer>
  );
}
