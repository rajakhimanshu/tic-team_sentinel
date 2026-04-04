import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { useLanguage } from '../../hooks/useLanguage';
import * as api from '../../utils/api';
import JobCard from '../../components/user/JobCard';
import { motion } from 'framer-motion';

const containerVars = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVars = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

const calcMatchScore = (userSkills = [], jobSkills = []) => {
  if (!userSkills.length || !jobSkills.length) return 0;
  const userSet = new Set(userSkills.map(s => s.toLowerCase().trim()));
  const jobSet = new Set(jobSkills.map(s => s.toLowerCase().trim()));
  let intersection = 0;
  jobSet.forEach(s => { if (userSet.has(s)) intersection++; });
  const union = new Set([...userSet, ...jobSet]).size;
  return Math.round((intersection / union) * 100);
};

const Home = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const { t } = useLanguage();
  


  useEffect(() => {
    // Just fetch 2 jobs for the dashboard
    api.getJobs().then(data => {
      const userSkills = user?.skills || [];
      const updated = data.slice(0, 2).map(job => ({
        ...job,
        matchScore: calcMatchScore(userSkills, job.skills || [])
      }));
      setFeaturedJobs(updated);
    }).catch(e => console.error(e));
  }, [user]);

  return (
    <motion.div 
      variants={containerVars}
      initial="hidden"
      animate="show"
      style={{
      minHeight: '100vh',
      backgroundColor: '#f2e8da',
      padding: '24px',
      fontFamily: '"DM Sans", sans-serif',
      paddingBottom: '80px' // for bottom nav spacer
    }}>


      {/* Hero Banner */}
      <motion.div variants={itemVars}>
        <div 
          onClick={() => navigate('/jobs')}
          style={{
            background: 'linear-gradient(135deg, #8B1A1A 0%, #a01e2d 100%)',
            borderRadius: '20px', padding: '24px', color: 'white',
            marginBottom: '24px', cursor: 'pointer', boxShadow: '0 12px 24px rgba(139,26,26,0.2)',
            position: 'relative', overflow: 'hidden'
          }}
        >
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '24px', fontFamily: '"Playfair Display", serif' }}>{t('findNewJobs')}</h3>
            <p style={{ margin: '0 0 16px 0', fontSize: '14px', opacity: 0.9, lineHeight: 1.4 }}>
              {t('verifiedJobsAvailable')}
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', color: 'white', padding: '10px 18px', borderRadius: '14px', fontWeight: 'bold', fontSize: '14px', border: '1px solid rgba(255,255,255,0.3)' }}>
              {t('clickHere')} <span>👉</span>
            </div>
          </div>
          {/* Decorative shapes */}
          <div style={{ position: 'absolute', right: '-30px', top: '-30px', width: '140px', height: '140px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
          <div style={{ position: 'absolute', right: '40px', bottom: '-40px', width: '80px', height: '80px', background: 'rgba(255,255,255,0.08)', borderRadius: '50%' }}></div>
        </div>
      </motion.div>

      {/* Quick Access Menu */}
      <motion.div variants={itemVars} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ margin: 0, color: '#333', fontSize: '18px', fontFamily: '"Playfair Display", serif', fontWeight: 800 }}>{t('quickServices')}</h3>
      </motion.div>
      <motion.div variants={itemVars} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
        
        {[
          { path: '/schemes', icon: '🏛️', label: t('schemesTitle') },
          { path: '/tutorials', icon: '📚', label: t('learnGrow') },
          { path: '/applications', icon: '📋', label: t('myApps') },
          { path: '/profile', icon: '👤', label: t('profile') }
        ].map((item, idx) => (
          <motion.button 
            key={idx}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(item.path)} 
            style={{ 
              backgroundColor: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(10px)', 
              border: '1px solid rgba(255,255,255,0.8)', padding: '16px', borderRadius: '20px', 
              textAlign: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.04)', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center'
            }}>
            <div style={{ fontSize: '32px', marginBottom: '10px', background: 'white', width: '56px', height: '56px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>{item.icon}</div>
            <div style={{ color: '#8B1A1A', fontWeight: 'bold', fontSize: '14px' }}>{item.label}</div>
          </motion.button>
        ))}

      </motion.div>

      {/* Featured Jobs */}
      <motion.div variants={itemVars} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ margin: 0, color: '#333', fontSize: '18px', fontFamily: '"Playfair Display", serif', fontWeight: 800 }}>{t('recentJobs')}</h3>
        <button onClick={() => navigate('/jobs')} style={{ background: 'rgba(139,26,26,0.1)', border: 'none', color: '#8B1A1A', fontWeight: 'bold', cursor: 'pointer', fontSize: '13px', padding: '6px 12px', borderRadius: '12px' }}>
          {t('seeAll')}
        </button>
      </motion.div>

      <motion.div variants={itemVars} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {featuredJobs.map(job => (
          <JobCard key={job._id || job.id} job={job} />
        ))}
      </motion.div>

    </motion.div>
  );
};

export default Home;
