import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { TRANSLATIONS } from '../../data/mockData';
import * as api from '../../utils/api';
import TrustBar from '../../components/user/TrustBar';
import SkillBadge from '../../components/user/SkillBadge';

const JobDetail = () => {
  const { id } = useParams();
  const { user, applyToJob } = useUser();
  const navigate = useNavigate();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const lang = user?.language || 'hi';
  const t = (key) => TRANSLATIONS[key][lang];

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const fetchJob = async () => {
      try {
        const data = await api.getJobById(id);
        setJob(data);
      } catch (err) {
        console.error("Job fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  if (loading) return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f2e8da', padding: '24px', fontFamily: '"DM Sans", sans-serif' }}>
      <div style={{ height: '40px', width: '40px', borderRadius: '50%', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', marginBottom: '24px' }} />
      <div style={{ backgroundColor: 'white', borderRadius: '24px', padding: '24px' }}>
        <div style={{ height: '20px', borderRadius: '8px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', marginBottom: '16px', width: '60%' }} />
        <div style={{ height: '36px', borderRadius: '8px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', marginBottom: '24px' }} />
        <div style={{ height: '100px', borderRadius: '16px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', marginBottom: '16px' }} />
        <div style={{ height: '60px', borderRadius: '16px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      </div>
      <style>{`@keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
    </div>
  );
  if (!job) return <div style={{ padding: '20px', textAlign: 'center', color: '#8B1A1A', fontFamily: '"DM Sans", sans-serif' }}>Job not found (ID: {id})</div>;

  const handleApply = async (method) => {
    try {
      await api.applyToJob({
        userPhone: user.phone,
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        method: method
      });
      applyToJob(job.id);
      alert(lang === 'hi' ? "सफलतापूर्वक Apply किया गया!" : "Applied Successfully!");
    } catch (err) {
      alert("Application failed. Try again.");
    }
  };

  const handleListen = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const text = `${job.title}. ${job.company}. ${lang === 'hi' ? job.descriptionHi : job.description}`;
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = lang === 'hi' ? 'hi-IN' : 'en-US';
    speech.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(speech);
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f2e8da',
      padding: '24px',
      fontFamily: '"DM Sans", sans-serif',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Top Navigation */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
        <button onClick={() => navigate(-1)} style={{ background: '#fceee5', border: '1px solid #7a1520', color: '#7a1520', width: '40px', height: '40px', borderRadius: '50%', cursor: 'pointer', fontSize: '20px' }}>←</button>
      </div>

      <div style={{ backgroundColor: 'white', borderRadius: '24px', padding: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', flex: 1 }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span style={{ fontSize: '14px', color: '#666', fontWeight: 'bold' }}>{job.company}</span>
          {job.isVerified && <span style={{ backgroundColor: '#28a745', color: 'white', borderRadius: '50%', width: '16px', height: '16px', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</span>}
        </div>
        <h1 style={{ color: '#7a1520', fontFamily: '"Playfair Display", serif', fontSize: '32px', margin: '0 0 16px 0' }}>{lang === 'hi' ? job.titleHi : job.title}</h1>

        <TrustBar score={job.trustScore} />
        <div style={{ fontSize: '12px', color: '#666', marginTop: '4px', fontWeight: 'bold' }}>
          {job.trustScore >= 80 ? 'Highly Trusted' : job.trustScore >= 60 ? 'Trusted' : 'Moderate'}
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', margin: '24px 0' }}>
          {(job.skills || []).map(s => <SkillBadge key={s} skillId={s} />)}
        </div>

        {/* Specs */}
        <div style={{ backgroundColor: '#fdf7f0', border: '1px solid #ddd', borderRadius: '16px', padding: '16px', marginBottom: '24px', fontSize: '14px', borderLeft: '4px solid #7a1520' }}>
          <div style={{ marginBottom: '8px' }}>💰 <strong>₹{job.salary}/{t('day')}</strong></div>
          <div style={{ marginBottom: '8px' }}>⏰ <strong>{job.hours} {t('hours')}/day</strong></div>
          <div>📍 <strong>{job.location}</strong></div>
        </div>

        {/* Full Text */}
        <div style={{ lineHeight: '1.6', color: '#444', fontSize: '15px', marginBottom: '32px' }}>
          <h4 style={{ color: '#333', marginBottom: '8px' }}>Experience & Role</h4>
          {lang === 'hi' ? job.descriptionHi : job.description}
        </div>

        <p style={{ color: '#999', fontSize: '11px', marginBottom: '32px' }}>Posted date: {job.datePosted}</p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <a
            href={`tel:+91${job.phone}`}
            onClick={() => handleApply('call')}
            style={{ width: '100%', padding: '18px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '16px', fontWeight: 'bold', fontSize: '16px', textAlign: 'center', textDecoration: 'none' }}
          >
            📞 {t('call')}
          </a>

          <a
            href={`https://wa.me/91${job.phone}?text=Namaste, I am applying for ${job.title} job.`}
            onClick={() => handleApply('whatsapp')}
            target="_blank"
            rel="noopener noreferrer"
            style={{ width: '100%', padding: '18px', backgroundColor: 'transparent', border: '2px solid #28a745', color: '#28a745', borderRadius: '16px', fontWeight: 'bold', fontSize: '16px', textAlign: 'center', textDecoration: 'none' }}
          >
            💬 {t('whatsapp')}
          </a>

          <button
            onClick={handleListen}
            style={{ width: '100%', padding: '16px', backgroundColor: 'transparent', border: '1px solid #7a1520', color: '#7a1520', borderRadius: '16px', fontWeight: 'bold', fontSize: '14px', cursor: 'pointer' }}
          >
            {isSpeaking ? (lang === 'hi' ? '⏹ रोको' : '⏹ Stop') : `🔊 ${t('listen')}`}
          </button>
        </div>

      </div>
    </div>
  );
};

export default JobDetail;
