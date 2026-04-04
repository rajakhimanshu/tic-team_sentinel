import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { pageVariants, cardContainerVariants } from '../../animations/variants';
import { useLanguage } from '../../hooks/useLanguage';
import { useUser } from '../../context/UserContext';
import '../../styles/auth.scss';
import authBg from '../../assets/auth.png';
import logo from '../../assets/logo.png';

const DEV_BYPASS_PHONES = ['9999999999'];
const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Login = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const { setUser, user } = useUser();
    const lang = user?.language || 'hi';
    
    const [role, setRole] = useState('user'); // 'user' or 'employee'
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setError('');

        if (phone.length < 10) {
            setError(lang === 'hi' ? 'कृपया 10 अंकों का नंबर डालें।' : 'Please enter a 10-digit number.');
            return;
        }

        // DEV BYPASS
        if (DEV_BYPASS_PHONES.includes(phone)) {
            setUser(prev => ({ ...prev, phone, role, language: lang }));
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
                setUser(prev => ({ ...prev, phone, role, language: lang }));
                navigate('/otp');
            } else {
                setError(`OTP नहीं गया: ${data.error}`);
            }
        } catch (err) {
            console.error('Frontend Send Error:', err);
            setError(lang === 'hi' ? 'सर्वर से संपर्क नहीं हो पाया। कृपया दोबारा कोशिश करें।' : 'Server unreachable. Try again.');
        } finally {
            setLoading(false);
        }
    };

    const isMobileValid = phone.length === 10;
    const MotionMain = motion.main;

    return (
        <MotionMain
            className="auth-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ backgroundColor: '#f2e8da', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
            <div className="bg-orb orb-1" />
            <div className="bg-orb orb-2" />

            <div className="auth-card" style={{ borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
                <div className="hero">
                    <img src={authBg} alt="Authentication" className="hero-img" />
                    <div className="hero-overlay" />
                </div>
                <div className="card-body" style={{ backgroundColor: 'white', padding: '24px' }}>
                    <div className="form-header">
                        <img src={logo} alt="Logo" className="logo-bg-img" />
                        <div className="brand-wrapper">
                            <h2 className="playfair-font" style={{ color: '#7a1520' }}>{t('welcome')}</h2>
                            <p style={{ color: '#666', fontSize: '14px', marginTop: '4px' }}>{t('createAccountDescription') || 'Log in to find work.'}</p>
                        </div>

                        <div className="role-selector">
                            <div 
                                className={`role-option ${role === 'user' ? 'active' : ''}`}
                                onClick={() => setRole('user')}
                            >
                                <i className="fas fa-user"></i>
                                <span>{t('user')}</span>
                            </div>
                            <div 
                                className={`role-option ${role === 'employee' ? 'active' : ''}`}
                                onClick={() => setRole('employee')}
                            >
                                <i className="fas fa-user-tie"></i>
                                <span>{t('employee')}</span>
                            </div>
                        </div>
                    </div>

                    <motion.form 
                        className="auth-form" 
                        onSubmit={handleSendOtp}
                        variants={cardContainerVariants}
                        initial="initial"
                        animate="animate"
                    >
                        <div className="input-group">
                            <label style={{ fontWeight: 'bold', color: '#555' }}>
                                <i className="fas fa-phone"></i> {t('phoneNumber')}
                            </label>
                            <div className="mobile-input-container" style={{
                                display: 'flex', alignItems: 'center',
                                border: '1.5px solid #D4A0A0', borderRadius: '12px',
                                overflow: 'hidden', backgroundColor: '#fdf7f0'
                            }}>
                                <span style={{ padding: '14px 12px', fontSize: '16px', color: '#7a1520', fontWeight: 'bold', borderRight: '1px solid #D4A0A0', whiteSpace: 'nowrap' }}>
                                    🇮🇳 +91
                                </span>
                                <input 
                                    type="tel" 
                                    value={phone} 
                                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} 
                                    placeholder={t('phonePlaceholder')} 
                                    required 
                                    maxLength={10}
                                    style={{ flex: 1, padding: '14px', border: 'none', fontSize: '16px', outline: 'none', backgroundColor: 'transparent' }}
                                />
                                {isMobileValid && (
                                    <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }} type="submit" className="send-otp-btn" disabled={loading} style={{ backgroundColor: '#7a1520' }}>
                                        <i className="fas fa-arrow-right" style={{ color: "white" }}></i>
                                    </motion.button>
                                )}
                            </div>
                            <small className="helper-text">{t('exactly10Digits')}</small>
                        </div>

                        {error && (
                            <p style={{ color: '#dc3545', fontSize: '13px', marginTop: '10px', fontWeight: 'bold' }}>
                                ⚠️ {error}
                            </p>
                        )}

                        <button 
                            type="submit" 
                            className="submit-btn full-width" 
                            disabled={loading || !isMobileValid}
                            style={{
                                marginTop: '16px',
                                backgroundColor: loading || !isMobileValid ? '#ccc' : '#7a1520',
                                color: 'white', borderRadius: '16px', fontWeight: 'bold', padding: '14px 20px', border: 'none',
                                cursor: loading || !isMobileValid ? 'not-allowed' : 'pointer'
                            }}
                        >
                            {loading ? (t('loading') || 'Sending...') : t('sendOtp')}
                        </button>
                        
                        <div style={{ marginTop: '24px', borderTop: '1px solid #eee', paddingTop: '16px', textAlign: 'center' }}>
                            <button
                            type="button"
                            onClick={() => {
                                setPhone('9999999999');
                                setTimeout(() => {
                                    setUser(prev => ({ ...prev, phone: '9999999999', role, language: lang }));
                                    navigate('/otp');
                                }, 100);
                            }}
                            style={{
                                background: 'none', border: '1px dashed #7a1520', color: '#7a1520',
                                padding: '10px 20px', borderRadius: '12px', fontSize: '12px',
                                cursor: 'pointer', fontWeight: 'bold', opacity: 0.7,
                                transition: 'all 0.2s ease'
                            }}
                            >
                            🛠️ Developer Bypass (Skip OTP)
                            </button>
                        </div>
                    </motion.form>
                </div>
            </div>
        </MotionMain>
    );
};

export default Login;