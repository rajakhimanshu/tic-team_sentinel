import React, { useState, useEffect } from 'react';
import { useUser } from '../../context/UserContext';
import { TRANSLATIONS } from '../../data/mockData';
import * as api from '../../utils/api';
import JobCard from '../../components/user/JobCard';
import NotificationManager from '../../components/user/NotificationManager';

const Home = () => {
  const { user } = useUser();
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, verified, skill
  const [jobs, setJobs] = useState([]);

  const lang = user?.language || 'hi';
  const t = (key) => TRANSLATIONS[key][lang];

  NotificationManager({ lang });

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await api.getJobs();
        setJobs(data);
      } catch (err) {
        console.error("Job fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const handleApply = async (job, method) => {
    try {
      await api.applyToJob({
        userPhone: user.phone,
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        method: method
      });
      alert(lang === 'hi' ? "सफलतापूर्वक Apply किया गया!" : "Applied Successfully!");
    } catch (err) {
      alert("Application failed. Try again.");
    }
  };

  const handleRefresh = () => {
    setLoading(true);
    setJobs([...jobs].sort(() => Math.random() - 0.5));
    setTimeout(() => setLoading(false), 800);
  };

  const filteredJobs = jobs.filter(job => {
    if (filter === 'verified') return job.isVerified;
    if (filter === 'skill') return job.skills.some(s => user?.skills?.includes(s.toLowerCase()));
    return true;
  });

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f2e8da',
      padding: '24px',
      fontFamily: '"DM Sans", sans-serif',
      paddingBottom: '80px'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ color: '#8B1A1A', fontFamily: '"Playfair Display", serif', margin: 0, fontSize: '22px', fontWeight: '700' }}>{t('greeting')}, {user?.name.split(' ')[0]}! 👋</h2>
          <p style={{ color: '#666', fontSize: '13px', margin: '4px 0', whiteSpace: 'nowrap' }}><span style={{marginRight: '4px'}}>📍</span>{user?.city || "Bhopal, MP"}</p>
        </div>
        <button onClick={handleRefresh} style={{ background: '#fceee5', border: '1px solid #8B1A1A', color: '#8B1A1A', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer', fontSize: '18px' }}>🔄</button>
      </div>

      {/* Filter Bar */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '16px', marginBottom: '16px' }}>
        <button onClick={() => setFilter('all')} style={{ padding: '8px 18px', borderRadius: '20px', backgroundColor: filter === 'all' ? '#8B1A1A' : 'white', color: filter === 'all' ? 'white' : '#666', border: filter === 'all' ? 'none' : '1px solid #ddd', fontWeight: 'bold' }}>{t('all')}</button>
        <button onClick={() => setFilter('verified')} style={{ padding: '8px 18px', borderRadius: '20px', backgroundColor: filter === 'verified' ? '#8B1A1A' : 'white', color: filter === 'verified' ? 'white' : '#666', border: filter === 'verified' ? 'none' : '1px solid #ddd', fontWeight: 'bold' }}>{t('verified')}</button>
        <button onClick={() => setFilter('skill')} style={{ padding: '8px 18px', borderRadius: '20px', backgroundColor: filter === 'skill' ? '#8B1A1A' : 'white', color: filter === 'skill' ? 'white' : '#666', border: filter === 'skill' ? 'none' : '1px solid #ddd', fontWeight: 'bold' }}>{t('skillMatch')}</button>
      </div>

      {/* Jobs List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {loading ? (
          /* Skeleton Loader */
          [1,2,3].map(i => (
            <div key={i} style={{ height: '190px', borderRadius: '16px', marginBottom: '0', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
          ))
        ) : filteredJobs.length > 0 ? (
          filteredJobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))
        ) : (
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <div style={{ fontSize: '64px' }}>🏜️</div>
            <h3 style={{ color: '#7a1520' }}>{t('noJobs')}</h3>
            <button onClick={() => setFilter('all')} style={{ background: 'none', border: 'none', color: '#7a1520', textDecoration: 'underline', fontWeight: 'bold' }}>See all jobs</button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
};

export default Home;
