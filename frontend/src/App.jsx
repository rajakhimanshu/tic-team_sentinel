import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider, useUser } from './context/UserContext';
import { LanguageProvider } from './context/LanguageContext';
import { EmployerAuthProvider } from './context/EmployerAuthContext';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

// Signup Pages
import WorkerSignup from './pages/signup/WorkerSignup';
import EmployerSignup from './pages/signup/EmployerSignup';

// User Pages
import Onboarding from './pages/user/Onboarding';
import Home from './pages/user/Home';
import Jobs from './pages/user/Jobs';
import JobDetail from './pages/user/JobDetail';
import Profile from './pages/user/Profile';
import ApplicationTracker from './pages/user/ApplicationTracker';
import Schemes from './pages/user/Schemes';
import Tutorials from './pages/user/Tutorials';

// Employer Pages
import EmployerDashboard from './pages/employer/EmployerDashboard';
import PostJob from './pages/employer/PostJob';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';

// Global Components
import SOSButton from './components/user/SOSButton';
import TopNavbar from './components/user/TopNavbar';
import VoiceNav from './components/VoiceNav';
import BottomNav from './components/user/BottomNav';
import NotificationManager from './components/user/NotificationManager';

const MobileShell = ({ children }) => {
  const { user } = useUser();
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#e8ddd0', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', fontFamily: '"DM Sans", sans-serif' }}>
      <div style={{ width: '100%', maxWidth: '420px', minHeight: '100vh', backgroundColor: '#f2e8da', position: 'relative', boxShadow: '0 0 60px rgba(0,0,0,0.15)', display: 'flex', flexDirection: 'column' }}>
        <TopNavbar />
        <div className="main-content" style={{ flex: 1, paddingBottom: '72px' }}>
          {children}
        </div>
        {user && (
          <>
            <NotificationManager />
            <VoiceNav />
            <SOSButton />
            <BottomNav />
          </>
        )}
      </div>
    </div>
  );
};

const DesktopShell = ({ children }) => (
  <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', fontFamily: '"DM Sans", sans-serif' }}>
    {children}
  </div>
);

const ProtectedRoute = ({ children }) => {
  const { user } = useUser();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const GlobalStyles = () => (
  <style>{`
    body { margin: 0; padding: 0; word-break: break-word; }
    ::-webkit-scrollbar { width: 0px; } 
    input, select, textarea {
      border-radius: 12px;
      padding: 12px 14px;
      font-size: 15px;
      border: 1.5px solid #D4A0A0;
      font-family: inherit;
    }
    input:focus, select:focus, textarea:focus {
      border-color: #8B1A1A;
      outline: none;
    }
  `}</style>
);

const App = () => {
  return (
    <LanguageProvider>
      <UserProvider>
        <EmployerAuthProvider>
          <GlobalStyles />
          <Routes>
            {/* Public Routes - Full Width */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/signup/worker" element={<WorkerSignup />} />
            <Route path="/signup/employer" element={<EmployerSignup />} />
            <Route path="/onboarding" element={<MobileShell><Onboarding /></MobileShell>} />

            {/* User Portal Protected Routes - Mobile shell */}
            <Route path="/home" element={<ProtectedRoute><MobileShell><Home /></MobileShell></ProtectedRoute>} />
            <Route path="/jobs" element={<ProtectedRoute><MobileShell><Jobs /></MobileShell></ProtectedRoute>} />
            <Route path="/job/:id" element={<ProtectedRoute><MobileShell><JobDetail /></MobileShell></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><MobileShell><Profile /></MobileShell></ProtectedRoute>} />
            <Route path="/applications" element={<ProtectedRoute><MobileShell><ApplicationTracker /></MobileShell></ProtectedRoute>} />
            <Route path="/schemes" element={<ProtectedRoute><MobileShell><Schemes /></MobileShell></ProtectedRoute>} />
            <Route path="/tutorials" element={<ProtectedRoute><MobileShell><Tutorials /></MobileShell></ProtectedRoute>} />

            {/* Employer Portal Routes - Desktop shell */}
            <Route path="/employer/dashboard" element={<DesktopShell><EmployerDashboard /></DesktopShell>} />
            <Route path="/employer/post" element={<DesktopShell><PostJob /></DesktopShell>} />

            {/* Admin Portal Routes - Desktop shell */}
            <Route path="/admin/login" element={<DesktopShell><AdminLogin /></DesktopShell>} />
            <Route path="/admin/dashboard" element={<DesktopShell><AdminDashboard /></DesktopShell>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </EmployerAuthProvider>
      </UserProvider>
    </LanguageProvider>
  );
}

export default App;