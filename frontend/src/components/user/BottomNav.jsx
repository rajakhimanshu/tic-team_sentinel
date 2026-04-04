import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  const tabs = [
    { path: '/home', icon: '🏠', label: 'होम' },
    { path: '/jobs', icon: '💼', label: 'जॉब्स' },
    { path: '/profile', icon: '👤', label: 'प्रोफाइल' },
    { path: '/applications', icon: '📋', label: 'Applied' },
    { path: '/schemes', icon: '🏛️', label: 'योजनाएं' },
  ];

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: '50%',
      transform: 'translateX(-50%)',
      width: '100%', maxWidth: 420,
      height: 64, backgroundColor: 'white',
      borderTop: '1px solid #f0e8df',
      display: 'flex', alignItems: 'center',
      zIndex: 1000,
      boxShadow: '0 -4px 20px rgba(0,0,0,0.08)',
    }}>
      {tabs.map(tab => {
        const active = location.pathname === tab.path;
        return (
          <button key={tab.path}
            onClick={() => navigate(tab.path)}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              background: 'none', border: 'none', cursor: 'pointer',
              gap: 2,
            }}>
            <span style={{ fontSize: active ? 22 : 20 }}>{tab.icon}</span>
            <span style={{
              fontSize: 10, fontWeight: active ? 700 : 400,
              color: active ? '#7a1520' : '#999',
            }}>{tab.label}</span>
            {active && (
              <div style={{
                width: 4, height: 4, borderRadius: '50%',
                backgroundColor: '#7a1520', marginTop: 2,
              }} />
            )}
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
