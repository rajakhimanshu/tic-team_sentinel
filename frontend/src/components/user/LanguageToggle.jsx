import React from 'react';
import { useUser } from '../../context/UserContext';

const LanguageToggle = () => {
  const { user, setUser } = useUser();
  const lang = user?.language || 'hi';

  const setLang = (newLang) => {
    localStorage.setItem('rozgar_lang', newLang);
    setUser(prev => ({ ...prev, language: newLang }));
  };

  return (
    <div style={{ display: 'flex', backgroundColor: '#f0f0f0', borderRadius: '20px', padding: '4px' }}>
      <button
        onClick={() => setLang('hi')}
        style={{
          background: lang === 'hi' ? '#8B1A1A' : 'transparent',
          color: lang === 'hi' ? 'white' : '#666',
          border: 'none',
          padding: '6px 16px',
          borderRadius: '16px',
          fontSize: '13px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'all 0.2s ease'
        }}
      >
        हिंदी
      </button>
      <button
        onClick={() => setLang('en')}
        style={{
          background: lang === 'en' ? '#8B1A1A' : 'transparent',
          color: lang === 'en' ? 'white' : '#666',
          border: 'none',
          padding: '6px 16px',
          borderRadius: '16px',
          fontSize: '13px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'all 0.2s ease'
        }}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageToggle;
