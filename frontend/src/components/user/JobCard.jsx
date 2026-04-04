import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { TRANSLATIONS } from '../../data/mockData';
import TrustBar from './TrustBar';
import MatchBadge from './MatchBadge';

const haversine = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return (R * c).toFixed(1);
};

const JobCard = ({ job }) => {
  const { user } = useUser();
  const navigate = useNavigate();
  const lang = user?.language || 'hi';
  const t = (key) => TRANSLATIONS[key][lang];

  const distance = haversine(user?.lat || 23.25, user?.lng || 77.41, job.lat, job.lng);

  return (
    <div style={{
      backgroundColor: '#fdf7f0', // cream
      border: '0.5px solid rgba(139,26,26,0.1)',
      borderLeft: '4px solid #8B1A1A',
      borderRadius: '16px',
      padding: '16px 18px',
      marginBottom: '14px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
      position: 'relative'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '13px', color: '#666', fontWeight: 'bold' }}>{job.companyName}</span>
            {job.isVerified && <span style={{ backgroundColor: '#28a745', color: 'white', borderRadius: '50%', width: '14px', height: '14px', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</span>}
          </div>
          <h3 style={{ margin: '4px 0', fontSize: '16px', color: '#8B1A1A', fontWeight: '600', lineHeight: '1.3' }}>{job.title}</h3>
        </div>
        <MatchBadge score={job.matchScore} reason={job.matchReason} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px' }}>
        <span style={{ fontSize: '13px', color: '#888', whiteSpace: 'nowrap' }}>📍 {distance} km {t('away')}</span>
        <span style={{ fontSize: '15px', fontWeight: '600', color: '#8B1A1A' }}>₹{job.salary}/{t('day')}</span>
      </div>

      <TrustBar score={job.trustScore} />

      <button
        onClick={() => navigate(`/job/${job.id}`)}
        style={{
          width: '100%',
          marginTop: '16px',
          padding: '14px 24px',
          backgroundColor: '#8B1A1A',
          color: 'white',
          border: 'none',
          borderRadius: '12px',
          fontSize: '15px',
          fontWeight: '600',
          letterSpacing: '0.3px',
          cursor: 'pointer',
          transition: 'all 0.2s ease'
        }}
      >
        {t('apply')}
      </button>
    </div>
  );
};

export default React.memo(JobCard);
