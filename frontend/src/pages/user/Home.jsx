import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { useLanguage } from '../../hooks/useLanguage';
import * as api from '../../utils/api';
import JobCard from '../../components/user/JobCard';

const Home = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const { t } = useLanguage();
  
  const lang = user?.language || 'hi';

  useEffect(() => {
    // Just fetch 2 jobs for the dashboard
    api.getJobs().then(data => setFeaturedJobs(data.slice(0, 2))).catch(e => console.error(e));
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f2e8da',
      padding: '24px',
      fontFamily: '"DM Sans", sans-serif',
      paddingBottom: '80px' // for bottom nav spacer
    }}>
      {/* Header Profile Summary */}
      <div style={{ 
        display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', 
        backgroundColor: 'white', padding: '16px', borderRadius: '20px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
      }}>
        <div style={{
          width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#8B1A1A', 
          color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', 
          fontSize: '24px', fontWeight: 'bold'
        }}>
          {user?.name?.[0]?.toUpperCase() || 'S'}
        </div>
        <div>
          <h2 style={{ margin: '0 0 4px 0', fontSize: '20px', color: '#8B1A1A', fontFamily: '"Playfair Display", serif' }}>
            {t('greeting')}, {user?.name?.split(' ')[0] || 'User'}
          </h2>
          <p style={{ margin: 0, fontSize: '13px', color: '#666', fontWeight: 'bold' }}>
            {user?.skills?.length > 0 ? t('skilled') : t('beginner')}
          </p>
        </div>
      </div>

      {/* Hero Banner */}
      <div 
        onClick={() => navigate('/jobs')}
        style={{
          background: 'linear-gradient(135deg, #8B1A1A 0%, #5a1111 100%)',
          borderRadius: '20px', padding: '24px', color: 'white',
          marginBottom: '24px', cursor: 'pointer', boxShadow: '0 8px 16px rgba(139,26,26,0.2)',
          position: 'relative', overflow: 'hidden'
        }}
      >
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h3 style={{ margin: '0 0 8px 0', fontSize: '24px' }}>{t('findNewJobs') || 'Find New Jobs!'}</h3>
          <p style={{ margin: '0 0 16px 0', fontSize: '14px', opacity: 0.9 }}>
            {t('verifiedJobsAvailable') || 'Verified jobs available in your city.'}
          </p>
          <div style={{ display: 'inline-block', backgroundColor: 'white', color: '#8B1A1A', padding: '8px 16px', borderRadius: '12px', fontWeight: 'bold', fontSize: '14px' }}>
            {t('clickHere') || 'Click Here 👉'}
          </div>
        </div>
        {/* Simple decorative circle */}
        <div style={{ position: 'absolute', right: '-20px', top: '-20px', width: '120px', height: '120px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
      </div>

      {/* Quick Access Menu */}
      <h3 style={{ margin: '0 0 16px 0', color: '#333', fontSize: '18px' }}>{t('quickServices') || 'Quick Services'}</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
        
        <button onClick={() => navigate('/schemes')} style={{ backgroundColor: 'white', border: '1px solid #ddd', padding: '16px', borderRadius: '16px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>🏛️</div>
          <div style={{ color: '#8B1A1A', fontWeight: 'bold', fontSize: '14px' }}>{t('schemesTitle')}</div>
        </button>

        <button onClick={() => navigate('/tutorials')} style={{ backgroundColor: 'white', border: '1px solid #ddd', padding: '16px', borderRadius: '16px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📚</div>
          <div style={{ color: '#8B1A1A', fontWeight: 'bold', fontSize: '14px' }}>{t('learnGrow')}</div>
        </button>

        <button onClick={() => navigate('/applications')} style={{ backgroundColor: 'white', border: '1px solid #ddd', padding: '16px', borderRadius: '16px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📋</div>
          <div style={{ color: '#8B1A1A', fontWeight: 'bold', fontSize: '14px' }}>{t('myApps')}</div>
        </button>

        <button onClick={() => navigate('/profile')} style={{ backgroundColor: 'white', border: '1px solid #ddd', padding: '16px', borderRadius: '16px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>👤</div>
          <div style={{ color: '#8B1A1A', fontWeight: 'bold', fontSize: '14px' }}>{t('profile')}</div>
        </button>

      </div>

      {/* Featured Jobs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ margin: 0, color: '#333', fontSize: '18px' }}>{t('recentJobs') || 'Recent Jobs'}</h3>
        <button onClick={() => navigate('/jobs')} style={{ background: 'none', border: 'none', color: '#8B1A1A', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px', textDecoration: 'underline' }}>
          {t('seeAll') || 'See All'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {featuredJobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

    </div>
  );
};

export default Home;
