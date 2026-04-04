import React, { useState, useEffect } from 'react';
import { useUser } from '../../context/UserContext';
import { TRANSLATIONS } from '../../data/mockData';
import * as api from '../../utils/api';
import JobCard from '../../components/user/JobCard';
import NotificationManager from '../../components/user/NotificationManager';

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2-lat1) * Math.PI/180;
  const dLon = (lon2-lon1) * Math.PI/180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * 
            Math.cos(lat2*Math.PI/180) * Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

const Jobs = () => {
  const { user } = useUser();
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, verified, skill
  const [jobs, setJobs] = useState([]);
  const [maxDistance, setMaxDistance] = useState(50);

  const lang = user?.language || 'hi';
  const t = (key) => TRANSLATIONS[key][lang];

  NotificationManager({ lang });

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await api.getJobs();

        const processJobs = async (userLat, userLng) => {
          // Sort by distance
          const sortedJobs = [...data].sort((a,b) => {
            return haversine(userLat, userLng, a.lat || 0, a.lng || 0) - haversine(userLat, userLng, b.lat || 0, b.lng || 0);
          });

          const ML_URL = import.meta.env.VITE_ML_URL || 'http://localhost:8000';

          // Add match score from Python backend
          const jobsWithScores = await Promise.all(sortedJobs.map(async (job) => {
            const distance = haversine(userLat, userLng, job.lat || 0, job.lng || 0);
            try {
              const res = await fetch(`${ML_URL}/job-match`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  user_skills: user?.skills || [],
                  job_skills: job.skills || [],
                  user_lat: userLat, user_lng: userLng,
                  job_lat: job.lat || 0, job_lng: job.lng || 0
                })
              });
              const matchData = await res.json();
              return { 
                ...job, 
                distance: distance,
                matchScore: matchData.match_score || matchData.score || matchData.matchScore || 0, 
                matchReason: matchData.reason || matchData.match_reason || '' 
              };
            } catch (err) {
              return { ...job, distance };
            }
          }));

          setJobs(jobsWithScores);
          setLoading(false);
        };

        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (pos) => processJobs(pos.coords.latitude, pos.coords.longitude),
            () => processJobs(23.2599, 77.4126) // fallback Bhopal
          );
        } else {
          processJobs(23.2599, 77.4126);
        }
      } catch (err) {
        console.error("Job fetch failed", err);
        setLoading(false);
      }
    };
    fetchJobs();
  }, [user]);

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
    if (job.distance !== undefined && job.distance > maxDistance) return false;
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
        <button onClick={() => setFilter('all')} style={{ padding: '8px 18px', borderRadius: '20px', backgroundColor: filter === 'all' ? '#8B1A1A' : 'white', color: filter === 'all' ? 'white' : '#666', border: filter === 'all' ? 'none' : '1px solid #ddd', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{t('all')}</button>
        <button onClick={() => setFilter('verified')} style={{ padding: '8px 18px', borderRadius: '20px', backgroundColor: filter === 'verified' ? '#8B1A1A' : 'white', color: filter === 'verified' ? 'white' : '#666', border: filter === 'verified' ? 'none' : '1px solid #ddd', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{t('verified')}</button>
        <button onClick={() => setFilter('skill')} style={{ padding: '8px 18px', borderRadius: '20px', backgroundColor: filter === 'skill' ? '#8B1A1A' : 'white', color: filter === 'skill' ? 'white' : '#666', border: filter === 'skill' ? 'none' : '1px solid #ddd', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{t('skillMatch')}</button>
      </div>

      {/* Distance Slider */}
      <div style={{ marginBottom: '24px', backgroundColor: 'white', padding: '16px', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.03)', border: '1px solid #eee' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#666' }}>Max Distance</span>
          <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#8B1A1A' }}>{maxDistance} km</span>
        </div>
        <input 
          type="range" 
          min="1" 
          max="200" 
          value={maxDistance} 
          onChange={(e) => setMaxDistance(Number(e.target.value))}
          style={{ width: '100%', accentColor: '#8B1A1A' }} 
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '12px', color: '#aaa', fontWeight: '500' }}>
          <span>1 km</span>
          <span>200 km</span>
        </div>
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

export default Jobs;
