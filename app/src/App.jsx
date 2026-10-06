import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, GraduationCap, Award, User, ShieldAlert, Settings, Globe, FileText, CheckCircle } from 'lucide-react';
import Dashboard from './Dashboard';
import ARModule from './ARModule';
import Certificate from './Certificate';
import CertificateVerification from './CertificateVerification';
import './index.css';

const Navigation = () => {
  const location = useLocation();
  const path = location.pathname;
  
  return (
    <>
      <Link to="/" className={`nav-item ${path === '/' ? 'active' : ''}`}><LayoutDashboard size={20}/> Dashboard</Link>
      <Link to="/training" className={`nav-item ${path === '/training' ? 'active' : ''}`}><GraduationCap size={20}/> Training</Link>
      <Link to="/certificate" className={`nav-item ${path === '/certificate' ? 'active' : ''}`}><Award size={20}/> Certificates</Link>
      <Link to="#" className="nav-item"><FileText size={20}/> Assessments</Link>
      <Link to="#" className="nav-item"><User size={20}/> Trainees</Link>
      <Link to="#" className="nav-item"><CheckCircle size={20}/> Compliance</Link>
      <Link to="#" className="nav-item"><Settings size={20}/> Settings</Link>
    </>
  );
};

const BottomNavigation = () => {
  const location = useLocation();
  const path = location.pathname;
  // Don't show bottom nav if in AR training mode
  if (path === '/training' && location.search.includes('module=')) return null;

  return (
    <div className="bottom-nav">
      <Link to="/" className={`bottom-nav-item ${path === '/' ? 'active' : ''}`}><LayoutDashboard size={24}/> Dashboard</Link>
      <Link to="/training" className={`bottom-nav-item ${path === '/training' ? 'active' : ''}`}><GraduationCap size={24}/> Training</Link>
      <Link to="/certificate" className={`bottom-nav-item ${path === '/certificate' ? 'active' : ''}`}><Award size={24}/> Certificates</Link>
      <Link to="#" className="bottom-nav-item"><User size={24}/> Profile</Link>
    </div>
  );
};

const MobileHeader = () => {
  const location = useLocation();
  // Don't show mobile header in AR training mode
  if (location.pathname === '/training' && location.search.includes('module=')) return null;

  return (
    <header className="mobile-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <ShieldAlert color="var(--primary)" size={24} />
        <h2 style={{ fontSize: '1.1rem', margin: 0 }}>Jharkhand Mining</h2>
      </div>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Globe size={20} color="var(--neutral)" />
        <User size={20} color="var(--neutral)" />
      </div>
    </header>
  );
};

function MainApp() {
  return (
    <Router>
      <div className="app-layout">
        {/* Desktop Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <ShieldAlert color="var(--primary)" size={28} />
            <h2 style={{ fontSize: '1.1rem', margin: 0, color: 'var(--text-main)' }}>Jharkhand Mining AR</h2>
          </div>
          <nav className="sidebar-nav">
            <Navigation />
          </nav>
          <div style={{ padding: '16px', borderTop: '1px solid var(--border-light)' }}>
            <div className="flex-between text-small" style={{ marginBottom: '8px' }}>
              <span style={{ color: 'var(--neutral)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)' }}></span>
                Offline Mode Ready
              </span>
            </div>
            <div className="text-small" style={{ color: 'var(--text-muted)' }}>
              System Status: OK
            </div>
          </div>
        </aside>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', position: 'relative' }}>
          <MobileHeader />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/training" element={<ARModule />} />
              <Route path="/certificate" element={<Certificate />} />
              <Route path="/verify/:id" element={<CertificateVerification />} />
            </Routes>
          </main>

          <BottomNavigation />
        </div>
      </div>
    </Router>
  );
}

export default MainApp;
