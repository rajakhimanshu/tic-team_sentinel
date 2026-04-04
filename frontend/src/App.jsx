import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { UserProvider, useUser } from './context/UserContext';

// Pages
import Login from './pages/user/Login';
import OTPVerify from './pages/user/OTPVerify';
import Onboarding from './pages/user/Onboarding';
import Home from './pages/user/Home';
import JobDetail from './pages/user/JobDetail';
import Profile from './pages/user/Profile';
import ApplicationTracker from './pages/user/ApplicationTracker';
import Schemes from './pages/user/Schemes';
import Tutorials from './pages/user/Tutorials';

// Global Components
import SOSButton from './components/user/SOSButton';
import TopNavbar from './components/user/TopNavbar';
import VoiceNav from './components/user/VoiceNav';
import BottomNav from './components/user/BottomNav';
import NotificationManager from './components/user/NotificationManager';
import EmployerDashboard from './pages/EmployerDashboard';
import MLTestPanel from './pages/MLTestPanel';

// Simple Layout Wrapper
const AppLayout = ({ children }) => {
  const { user } = useUser();
  const location = useLocation();
  const lang = user?.preferredLanguage || 'hi';

  const isAuthPage = ['/', '/otp', '/onboarding'].includes(location.pathname);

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
        /* Global CSS for PC responsiveness and styling */
        body { margin: 0; padding: 0; word-break: break-word; }
        ::-webkit-scrollbar { width: 0px; } /* Hide scrollbar for mobile feel */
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
    <UserProvider>
      <AppLayout>
        <Routes>
          {/* Auth routes */}
          <Route path="/" element={<Login />} />
          <Route path="/otp" element={<OTPVerify />} />
          <Route path="/onboarding" element={<Onboarding />} />

          {/* User Portal Protected Routes */}
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/job/:id" element={<ProtectedRoute><JobDetail /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/applications" element={<ProtectedRoute><ApplicationTracker /></ProtectedRoute>} />
          <Route path="/schemes" element={<ProtectedRoute><Schemes /></ProtectedRoute>} />
          <Route path="/tutorials" element={<ProtectedRoute><Tutorials /></ProtectedRoute>} />

          {/* Dashboards and Testing Panels */}
          <Route path="/employer-dashboard" element={<EmployerDashboard />} />
          <Route path="/ml-test" element={<MLTestPanel />} />
        </Routes>
      </AppLayout>
    </UserProvider>
  );
}

export default App;