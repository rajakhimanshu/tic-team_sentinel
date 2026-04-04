import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { UserProvider, useUser } from './context/UserContext';
import { LanguageProvider } from './context/LanguageContext';

// Pages
import Language from './pages/language';
import Login from './pages/user/Login';
import OTPVerify from './pages/user/OTPVerify';
import Onboarding from './pages/user/Onboarding';
import Home from './pages/user/Home';
import Jobs from './pages/user/Jobs';
import JobDetail from './pages/user/JobDetail';
import Profile from './pages/user/Profile';
import ApplicationTracker from './pages/user/ApplicationTracker';
import Schemes from './pages/user/Schemes';
import Tutorials from './pages/user/Tutorials';

// Dashboards
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import EmployerDashboard from './pages/EmployerDashboard';
import MLTestPanel from './pages/MLTestPanel';

// Global Components
import SOSButton from './components/user/SOSButton';
import TopNavbar from './components/user/TopNavbar';
import VoiceNav from './components/user/VoiceNav';
import BottomNav from './components/user/BottomNav';
import NotificationManager from './components/user/NotificationManager';

// Placeholder for employer login if needed
const ComingSoon = ({ name }) => (
  <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', backgroundColor: '#f2e8da' }}>
    <h2 style={{ color: '#7a1520' }}>{name}</h2>
    <p>Coming Soon</p>
    <button onClick={() => window.history.back()} style={{ marginTop: '16px', padding: '10px 20px', backgroundColor: '#7a1520', color: 'white', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>Go Back</button>
  </div>
);

// Simple Layout Wrapper
const AppLayout = ({ children }) => {
  const { user } = useUser();
  const location = useLocation();
  const lang = user?.language || 'hi';

  const isAuthPage = ['/', '/login', '/otp', '/onboarding'].includes(location.pathname) || location.pathname.startsWith('/admin') || location.pathname.startsWith('/employer');

  return (
    <div className="app-container" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      justifyContent: 'center', 
      backgroundColor: '#f2e8da', // Overall body background
      fontFamily: '"DM Sans", sans-serif'
    }}>
      <div className="app-shell" style={{ 
        maxWidth: '480px', 
        width: '100%', 
        minHeight: '100vh', 
        position: 'relative', 
        backgroundColor: 'white', 
        boxShadow: '0 0 50px rgba(0,0,0,0.05)',
        display: 'flex', 
        flexDirection: 'column'
      }}>
        {!isAuthPage && <TopNavbar />}
        
        <div className="main-content" style={{ flex: 1, paddingBottom: isAuthPage ? '0' : '80px' }}>
          {children}
        </div>

        {user && !isAuthPage && (
          <>
            <NotificationManager lang={lang} />
            <VoiceNav />
            <SOSButton />
            <BottomNav />
          </>
        )}
      </div>
      
      <style>{`
        body { margin: 0; padding: 0; word-break: break-word; }
        ::-webkit-scrollbar { width: 0px; } 
        input, select, textarea {
          border-radius: 10px;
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
    </div>
  );
};

const ProtectedRoute = ({ children }) => {
  const { user } = useUser();
  if (!user) return <Navigate to="/" replace />;
  return children;
};

const App = () => {
  return (
    <LanguageProvider>
      <UserProvider>
        <AppLayout>
          <Routes>
            {/* Auth routes */}
            <Route path="/" element={<Language />} />
            <Route path="/login" element={<Login />} />
            <Route path="/otp" element={<OTPVerify />} />
            <Route path="/onboarding" element={<Onboarding />} />

            {/* User Portal Protected Routes */}
            <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/jobs" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
            <Route path="/job/:id" element={<ProtectedRoute><JobDetail /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/applications" element={<ProtectedRoute><ApplicationTracker /></ProtectedRoute>} />
            <Route path="/schemes" element={<ProtectedRoute><Schemes /></ProtectedRoute>} />
            <Route path="/tutorials" element={<ProtectedRoute><Tutorials /></ProtectedRoute>} />

            {/* Employer Portal Routes */}
            <Route path="/employer/login" element={<ComingSoon name="Employer Login" />} />
            <Route path="/employer/dashboard" element={<EmployerDashboard />} />
            <Route path="/employer-dashboard" element={<Navigate to="/employer/dashboard" replace />} />
            <Route path="/employer/post" element={<ComingSoon name="Post a Job" />} />

            {/* Admin Portal */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />

            {/* Testing Panels */}
            <Route path="/ml-test" element={<MLTestPanel />} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </UserProvider>
    </LanguageProvider>
  );
}

export default App;
