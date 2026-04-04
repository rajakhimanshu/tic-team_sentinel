import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { TRANSLATIONS } from '../../data/mockData';

const DEV_BYPASS_PHONES = ['9999999999'];
const BACKEND_URL = 'http://localhost:5000';

const Login = () => {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { setUser, user } = useUser();
  const navigate = useNavigate();
  const lang = user?.language || 'hi';

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');

    if (phone.length < 10) {
      setError('कृपया 10 अंकों का नंबर डालें।');
      return;
    }

    // ✅ DEV BYPASS — skip backend for test number
    if (DEV_BYPASS_PHONES.includes(phone)) {
      setUser(prev => ({ ...prev, phone, language: lang }));
      navigate('/otp');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: `+91${phone}` }),
      });

      const data = await response.json();
      if (data.success) {
        setUser(prev => ({ ...prev, phone, language: lang }));
        navigate('/otp');
      } else {
        setError(`OTP नहीं गया: ${data.error}`);
      }
    } catch (err) {
      console.error('Frontend Send Error:', err);
      setError('सर्वर से संपर्क नहीं हो पाया। कृपया दोबारा कोशिश करें।');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      height: '100vh', width: '100vw',
      display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'center',
      backgroundColor: '#f2e8da', padding: '24px',
      fontFamily: '"DM Sans", sans-serif'
    }}>
      <div style={{
        backgroundColor: 'white', borderRadius: '24px',
        padding: '32px 24px', width: '100%', maxWidth: '400px',
        textAlign: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '8px' }}>🤝</div>
        <h1 style={{ color: '#7a1520', margin: 0, fontSize: '32px', fontFamily: '"Playfair Display", serif' }}>रोज़गार साथी</h1>
        <p style={{ color: '#7a1520', margin: '4px 0 24px 0', fontSize: '14px', fontWeight: 'bold' }}>Rozgar Sathi</p>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '24px' }}>Welcome back! Log in to find work.</p>

        <form onSubmit={handleSendOtp}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', textAlign: 'left', fontWeight: 'bold', color: '#555', marginBottom: '8px' }}>
              Phone Number
            </label>
            <div style={{
              display: 'flex', alignItems: 'center',
              border: '1.5px solid #D4A0A0', borderRadius: '16px',
              overflow: 'hidden', backgroundColor: '#fdf7f0',
            }}>
              <span style={{ padding: '16px 12px', fontSize: '16px', color: '#7a1520', fontWeight: 'bold', borderRight: '1px solid #D4A0A0', whiteSpace: 'nowrap' }}>
                🇮🇳 +91
              </span>
              <input
                type="tel"
                placeholder={TRANSLATIONS.phonePlaceholder?.[lang] || '10-digit number'}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                style={{ flex: 1, padding: '16px', border: 'none', fontSize: '16px', outline: 'none', backgroundColor: 'transparent' }}
                maxLength={10}
              />
            </div>
          </div>

          {error && (
            <p style={{ color: '#dc3545', fontSize: '13px', marginBottom: '16px', fontWeight: 'bold' }}>
              ⚠️ {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%', padding: '16px',
              backgroundColor: loading ? '#ccc' : '#7a1520',
              color: 'white', border: 'none', borderRadius: '16px',
              fontSize: '16px', fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              marginTop: '10px'
            }}
          >
            {loading ? 'OTP भेज रहे हैं... ⏳' : (TRANSLATIONS.sendOtp?.[lang] || 'OTP भेजो')}
          </button>

          {/* 🔧 Developer Bypass Button — for testing */}
          <div style={{ marginTop: '24px', borderTop: '1px solid #eee', paddingTop: '16px' }}>
            <button
              type="button"
              onClick={() => {
                setPhone('9999999999');
                // Use a small timeout to let state update
                setTimeout(() => {
                  setUser(prev => ({ ...prev, phone: '9999999999', language: lang }));
                  navigate('/otp');
                }, 100);
              }}
              style={{
                background: 'none', border: '1px dashed #7a1520', color: '#7a1520',
                padding: '10px 20px', borderRadius: '12px', fontSize: '12px',
                cursor: 'pointer', fontWeight: 'bold', opacity: 0.7,
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => e.target.style.opacity = 1}
              onMouseOut={(e) => e.target.style.opacity = 0.7}
            >
              🛠️ Developer Bypass (Skip OTP)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
