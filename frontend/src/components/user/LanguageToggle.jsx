import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

const LanguageToggle = () => {
  const { language, changeLanguage } = useLanguage();

  return (
    <div style={{ display: 'flex', backgroundColor: '#f0f0f0', borderRadius: '20px', padding: '4px' }}>
      <button
        onClick={() => changeLanguage('hi')}
        style={{
          background: language === 'hi' ? '#7a1520' : 'transparent',
          color: language === 'hi' ? 'white' : '#666',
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
        onClick={() => changeLanguage('en')}
        style={{
          background: language === 'en' ? '#7a1520' : 'transparent',
          color: language === 'en' ? 'white' : '#666',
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
