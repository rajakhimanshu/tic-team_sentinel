import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import LanguageToggle from './LanguageToggle';
import HelplineModal from './HelplineModal';
import { NotificationBell } from './NotificationManager';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';

const TopNavbar = () => {
  const { user, logout } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const [isHelplineOpen, setIsHelplineOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const lang = user?.language || 'hi';
  
  // Hide on auth/onboarding pages
  const hidePaths = ['/', '/otp', '/onboarding'];
  if (hidePaths.includes(location.pathname)) return null;

  const handleLogout = () => {
    logout();
    localStorage.removeItem('rozgar_lang');
    navigate('/');
  };

  const menuItems = [
    { label: lang === 'hi' ? 'नौकरियाँ' : 'Jobs', path: '/home' },
    { label: lang === 'hi' ? 'मेरी Applications' : 'Applications', path: '/applications' },
    { label: lang === 'hi' ? 'सरकारी योजनाएं' : 'Schemes', path: '/schemes' },
    { label: lang === 'hi' ? 'सीखो और बढ़ो' : 'Tutorials', path: '/tutorials' },
    { label: lang === 'hi' ? 'मेरा प्रोफाइल' : 'Profile', path: '/profile' },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <>
      <div 
        style={{
          position: 'sticky', top: 0, left: 0, right: 0, height: '64px',
          backgroundColor: 'white', borderBottom: '1px solid #eee',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 20px', zIndex: 1000, boxShadow: '0 2px 10px rgba(0,0,0,0.02)'
        }}
      >
        {/* Left: Logo & Hamburger for Mobile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button 
            className="hamburger"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{ display: 'none', background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#7a1520' }}
          >
            ☰
          </button>
          <div 
            onClick={() => navigate('/home')}
            style={{ fontSize: '20px', fontWeight: 'bold', color: '#7a1520', cursor: 'pointer', fontFamily: '"Playfair Display", serif' }}
          >
            रोज़गार साथी
          </div>
        </div>

        {/* Center: Desktop Nav */}
        <div className="desktop-links" style={{ display: 'flex', gap: '20px' }}>
          {menuItems.slice(0, 4).map(item => (
            <Link 
              key={item.path} 
              to={item.path}
              style={{ textDecoration: 'none', color: location.pathname === item.path ? '#7a1520' : '#666', fontSize: '14px', fontWeight: 'bold' }}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right: Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <NotificationBell 
            count={unreadCount} 
            isOpen={isNotificationsOpen} 
            notifications={notifications}
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)} 
          />

          <button 
            onClick={() => setIsHelplineOpen(true)}
            style={{ background: '#7a1520', color: 'white', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', fontSize: '14px' }}
          >
            🆘
          </button>
          
          <div className="desktop-lang">
            <LanguageToggle />
          </div>

          {/* User Profile Trigger */}
          <div style={{ position: 'relative' }}>
            <div 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#7a1520', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', border: '2px solid #fceee5' }}
            >
              {user?.name?.[0].toUpperCase() || "U"}
            </div>

            {isProfileOpen && (
              <div style={{
                position: 'absolute', top: '45px', right: '0', 
                width: '160px', backgroundColor: 'white', 
                borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                padding: '8px', zIndex: 10001, border: '1px solid #eee'
              }}>
                <button onClick={() => { navigate('/profile'); setIsProfileOpen(false); }} style={{ width: '100%', padding: '10px', textAlign: 'left', background: 'none', border: 'none', fontSize: '14px', cursor: 'pointer', color: '#444' }}>👤 Profile</button>
                <button onClick={handleLogout} style={{ width: '100%', padding: '10px', textAlign: 'left', background: 'none', border: 'none', fontSize: '14px', cursor: 'pointer', color: '#dc3545', fontWeight: 'bold' }}>🚪 Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Menu Overlay) */}
      {isMenuOpen && (
        <div 
          onClick={() => setIsMenuOpen(false)}
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 10002 }}
        >
          <div 
            onClick={e => e.stopPropagation()}
            style={{ width: '280px', height: '100%', backgroundColor: 'white', padding: '32px 24px', animation: 'slide-in 0.25s ease-out' }}
          >
            <h2 style={{ color: '#7a1520', fontFamily: '"Playfair Display", serif', marginBottom: '32px' }}>Menu</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {menuItems.map(item => (
                <Link 
                  key={item.path} 
                  to={item.path} 
                  onClick={() => setIsMenuOpen(false)}
                  style={{ textDecoration: 'none', color: '#444', fontSize: '16px', fontWeight: 'bold', borderBottom: '0.5px solid #EEE', padding: '14px 0' }}
                >
                  {item.label}
                </Link>
              ))}
              <div style={{ marginTop: '20px' }}>
                <LanguageToggle />
              </div>
              <button 
                onClick={handleLogout}
                style={{ marginTop: 'auto', padding: '16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 'bold', fontSize: '16px', width: '100%' }}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      <HelplineModal 
        isOpen={isHelplineOpen} 
        onClose={() => setIsHelplineOpen(false)} 
        lang={lang} 
      />

      <style>{`
        @keyframes slide-in { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        @media (max-width: 768px) {
          .hamburger { display: block !important; }
          .desktop-links { display: none !important; }
          .desktop-lang { display: none !important; }
        }
      `}</style>
    </>
  );
};

export default TopNavbar;
