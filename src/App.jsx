import { Route, Routes } from 'react-router-dom';
import './App.css';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import MembersPage from './pages/MembersPage.jsx';
import MemberDetailPage from './pages/MemberDetailPage.jsx';
import SessionsPage from './pages/SessionsPage.jsx';
import SessionDetailPage from './pages/SessionDetailPage.jsx';
import RoomsPage from './pages/RoomsPage.jsx';
import TrainersPage from './pages/TrainersPage.jsx';
import LessonTypesPage from './pages/LessonTypesPage.jsx';
import DuesPage from './pages/DuesPage.jsx';
import ReportsPage from './pages/ReportsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// Bütün sayfalar ortak yerleşimin (DashboardLayout) içinde açılır.
// :memberId ve :sessionId adres parametresidir; detay sayfası useParams ile okur.
export default function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<HomePage />} />
        <Route path="uyeler" element={<MembersPage />} />
        <Route path="uyeler/:memberId" element={<MemberDetailPage />} />
        <Route path="program" element={<SessionsPage />} />
        <Route path="program/:sessionId" element={<SessionDetailPage />} />
        <Route path="salonlar" element={<RoomsPage />} />
        <Route path="egitmenler" element={<TrainersPage />} />
        <Route path="ders-turleri" element={<LessonTypesPage />} />
        <Route path="aidatlar" element={<DuesPage />} />
        <Route path="raporlar" element={<ReportsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
