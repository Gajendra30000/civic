import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explorer from './pages/Explorer';
import IssueDetails from './pages/IssueDetails';
import ReportIssue from './pages/ReportIssue';
import CitizenDashboard from './pages/CitizenDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import EducationHub from './pages/EducationHub';
import AdminDashboard from './pages/AdminDashboard';
import AlertsPage from './pages/AlertsPage';
import { AlertBanner } from './components/AlertBanner';
import ProtectedRoute from './components/ProtectedRoute';

function AppContent() {
  const location = useLocation();
  const hideNavbarRoutes = ['/login', '/register'];
  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  console.log('AppContent rendering, location:', location.pathname);

  return (
    <div className="min-h-screen flex flex-col font-sans" style={{ background: '#0a0a0a' }}>
      <Toaster richColors position="top-center" />
      <AlertBanner />
      {!shouldHideNavbar && <Navbar />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/issues" element={<Explorer />} />
          <Route path="/issues/:id" element={<IssueDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/education" element={<EducationHub />} />
          <Route path="/alerts" element={<AlertsPage />} />
          {/* Private Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/report" element={<ReportIssue />} />
            <Route path="/citizen" element={<CitizenDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>
        </Routes>
      </main>
      {!shouldHideNavbar && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

