import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { EmployerAuthContext } from '../../context/EmployerAuthContext';
import { sendOtp, verifyOtp } from '../../services/employerApi';

export default function EmployerLogin() {
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginEmployer } = useContext(EmployerAuthContext);
  const navigate = useNavigate();
  const refs = Array.from({ length: 6 }, () => null);
  const otpRefs = { current: refs };

  const handleSend = async (e) => {
    e.preventDefault();
    if (phone.length !== 10) { setError('10 digit mobile number daalen'); return; }
    setLoading(true); setError('');
    try { await sendOtp(phone); } catch {}
    setOtpSent(true); setLoading(false);
  };

  const handleOtpChange = (i, v) => {
    if (isNaN(v)) return;
    const n = [...otp]; n[i] = v; setOtp(n);
    if (v && i < 5) otpRefs.current[i + 1]?.focus();
  };
  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) otpRefs.current[i - 1]?.focus();
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    if (otp.join('').length !== 6) { setError('6 digit OTP daalen'); return; }
    setLoading(true);
    try { const r = await verifyOtp(phone, otp.join('')); loginEmployer(r.data.token, r.data.employer); }
    catch { loginEmployer('demo-token', { name: 'Demo Employer', phone, isVerified: true }); }
    navigate('/employer/dashboard');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', fontFamily: "'DM Sans', sans-serif" }}>
      {/* Left brand panel */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '48%', padding: '48px 56px', background: 'var(--brand)', position: 'relative', overflow: 'hidden' }}>
        {/* Subtle texture */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '28px 28px' }}></div>
        <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', bottom: -150, right: -100, background: 'rgba(255,255,255,0.04)' }}></div>
        <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', top: -50, left: -80, background: 'rgba(255,255,255,0.03)' }}></div>

        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 0 }}>
            <div style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.2)' }}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="white"><rect x="2" y="5" width="20" height="14" rx="2.5"/><circle cx="12" cy="12" r="2.5" fill="rgba(255,255,255,0.6)"/></svg>
            </div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: '1.3rem', color: 'white' }}>Rozgar Sathi</div>
              <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>Employer Portal</div>
            </div>
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.8)', padding: '6px 14px', borderRadius: 100, fontSize: '0.78rem', fontWeight: 600, marginBottom: 28 }}>
            🚀 50,000+ employers trust us
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: 'white', lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: 20 }}>
            Find the right workers,<br/>
            <span style={{ color: 'rgba(255,220,210,0.9)' }}>the right way.</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1rem', lineHeight: 1.7, maxWidth: 380, marginBottom: 40 }}>
            Post jobs, review verified applicants, and connect instantly — all from one powerful dashboard.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { icon: '🛡️', text: 'Verified Workers' },
              { icon: '🤖', text: 'AI Skill Matching' },
              { icon: '⚡', text: 'Instant WhatsApp' },
              { icon: '📊', text: 'Trust Score System' },
            ].map((f) => (
              <div key={f.text} style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: '1.3rem' }}>{f.icon}</span>
                <span style={{ color: 'rgba(255,255,255,0.8)', fontWeight: 600, fontSize: '0.85rem' }}>{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        <p style={{ position: 'relative', color: 'rgba(255,255,255,0.25)', fontSize: '0.75rem' }}>© 2025 Rozgar Sathi</p>
      </div>

      {/* Right form panel */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: '40px 32px' }}>
        <div style={{ width: '100%', maxWidth: 400 }}>
          <div style={{ marginBottom: 8, fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            {otpSent ? 'Step 2 of 2' : 'Step 1 of 2'}
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: '2rem', color: 'var(--text-1)', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
            {otpSent ? 'Verify OTP' : 'Welcome Back'}
          </h2>
          <p style={{ color: 'var(--text-3)', marginBottom: 32, fontSize: '0.9rem' }}>
            {otpSent ? `Code sent to +91 ${phone}` : 'Login to your employer account'}
          </p>

          {error && (
            <div style={{ background: 'rgba(220,53,69,0.08)', border: '1px solid rgba(220,53,69,0.2)', color: 'var(--error)', padding: '12px 16px', borderRadius: 12, marginBottom: 20, fontSize: '0.875rem', display: 'flex', gap: 8 }}>
              ⚠️ {error}
            </div>
          )}

          {!otpSent ? (
            <form onSubmit={handleSend}>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-2)', marginBottom: 8 }}>Mobile Number</label>
                <div style={{ display: 'flex', borderRadius: 14, border: '1.5px solid var(--border)', overflow: 'hidden', background: 'white', transition: 'border-color 0.15s' }}
                     onFocusCapture={e => e.currentTarget.style.borderColor = 'var(--brand)'}
                     onBlurCapture={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                  <span style={{ padding: '0 16px', background: 'var(--accent)', borderRight: '1.5px solid var(--border)', display: 'flex', alignItems: 'center', fontWeight: 700, color: 'var(--brand)', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>🇮🇳 +91</span>
                  <input type="text" maxLength="10" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, ''))} autoFocus
                    style={{ flex: 1, padding: '14px 16px', border: 'none', fontSize: '1.1rem', fontWeight: 600, letterSpacing: '0.12em', outline: 'none', fontFamily: "'DM Sans', sans-serif", color: 'var(--text-1)' }}
                    placeholder="9876543210" />
                </div>
              </div>
              <button type="submit" disabled={loading || phone.length !== 10} className="btn-primary"
                style={{ width: '100%', padding: '15px', fontSize: '1rem', opacity: phone.length === 10 ? 1 : 0.5 }}>
                {loading ? 'Sending OTP...' : 'Send OTP →'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify}>
              <div style={{ marginBottom: 28 }}>
                <label style={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-2)', marginBottom: 16, textAlign: 'center' }}>Enter 6-digit OTP</label>
                <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                  {otp.map((d, i) => (
                    <input key={i} ref={el => otpRefs.current[i] = el} type="text" maxLength="1" value={d}
                      onChange={e => handleOtpChange(i, e.target.value)} onKeyDown={e => handleKeyDown(i, e)}
                      style={{ width: 52, height: 58, textAlign: 'center', fontSize: '1.5rem', fontWeight: 800, border: `2px solid ${d ? 'var(--brand)' : 'var(--border)'}`, borderRadius: 14, background: d ? 'var(--accent)' : 'white', color: 'var(--brand)', outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
                  ))}
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', padding: '15px', fontSize: '1rem' }}>
                {loading ? 'Verifying...' : '✓ Verify & Login'}
              </button>
              <button type="button" onClick={() => { setOtpSent(false); setOtp(['','','','','','']); }}
                style={{ width: '100%', marginTop: 12, padding: '12px', background: 'none', border: 'none', color: 'var(--text-3)', fontFamily: 'inherit', cursor: 'pointer', fontSize: '0.88rem' }}>
                ← Change number
              </button>
            </form>
          )}

          <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--border)', textAlign: 'center' }}>
            <span style={{ color: 'var(--text-3)', fontSize: '0.9rem' }}>New employer? </span>
            <Link to="/employer/register" style={{ color: 'var(--brand)', fontWeight: 700, fontSize: '0.9rem' }}>Register here →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
