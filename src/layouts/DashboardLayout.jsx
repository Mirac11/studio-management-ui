import Sidebar from '../components/Sidebar.jsx';
import Toolbar from '../components/Toolbar.jsx';
import AppFooter from '../components/AppFooter.jsx';

// Sayfalar arasında ortak kalan parçalar: menü, başlık, alt bilgi.
// Sayfanın kendi içeriği children ile orta alana gelir.
export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard panel-layout">
      <Sidebar />
      <div className="panel-body">
        <Toolbar />
        <main>{children}</main>
        <AppFooter />
      </div>
    </div>
  );
}
