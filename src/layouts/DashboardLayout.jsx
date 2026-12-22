import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import Toolbar from '../components/Toolbar.jsx';
import AppFooter from '../components/AppFooter.jsx';

// Sayfalar arasında ortak kalan parçalar: menü, başlık, alt bilgi.
// Adrese göre seçilen sayfa <Outlet /> yerine çizilir.
export default function DashboardLayout() {
  return (
    <div className="dashboard panel-layout">
      <Sidebar />
      <div className="panel-body">
        <Toolbar />
        <main>
          <Outlet />
        </main>
        <AppFooter />
      </div>
    </div>
  );
}
