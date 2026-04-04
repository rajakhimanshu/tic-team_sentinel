import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useUser } from '../../context/UserContext';

const BottomNav = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const lang = user?.preferredLanguage || 'hi';

  const navItems = [
    { id: 'home', label: '🏠 होम', labelEn: '🏠 Home', path: '/home' },
    { id: 'jobs', label: '💼 जॉब्स', labelEn: '💼 Jobs', path: '/home' },
    { id: 'profile', label: '👤 प्रोफाइल', labelEn: '👤 Profile', path: '/profile' },
    { id: 'applied', label: '📋 एप्लाइड', labelEn: '📋 Applied', path: '/applications' },
    { id: 'learn', label: '📚 सीखें', labelEn: '📚 Learn', path: '/tutorials' }
  ];

  return (
    <div className="bottom-nav" style={{ 
      position: 'fixed', 
      bottom: 0, 
      left: 0, 
      right: 0, 
      height: '70px', 
      backgroundColor: 'white', 
      borderTop: '0.5px solid rgba(139,26,26,0.15)', 
      display: 'flex', 
      justifyContent: 'space-around', 
      alignItems: 'center', 
      zIndex: 1000,
      maxWidth: '480px',
      margin: '0 auto'
    }}>
      {navItems.map(item => {
        const isActive = location.pathname === item.path;
        return (
          <button 
            key={item.id} 
            onClick={() => navigate(item.path)}
            style={{ 
              background: 'none', 
              border: 'none', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '2px', 
              cursor: 'pointer',
              color: isActive ? '#8B1A1A' : '#AAAAAA',
              fontWeight: isActive ? 'bold' : 'normal',
              fontSize: '11px',
              transition: 'color 0.15s ease'
            }}
          >
            <span style={{ fontSize: '20px' }}>{item.label.split(' ')[0]}</span>
            <span>{lang === 'hi' ? item.label.split(' ')[1] : item.labelEn.split(' ')[1]}</span>
          </button>
        );
      })}

      <style>{`
        @media (min-width: 768px) {
          .bottom-nav { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default BottomNav;
