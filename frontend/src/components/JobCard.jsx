import React from 'react';
import JobMatchBadge from './JobMatchBadge';
import '../styles/components.scss';

const JobCard = ({ job, currentUser }) => {
  const getTrustColor = (score) => {
    if (score >= 80) return '#28a745';
    if (score >= 60) return '#f39c12';
    return '#dc3545';
  };

  return (
    <div className="user-job-card">
      <div className="user-job-header">
        <div>
          <h3 className="job-title">{job.title}</h3>
          <p className="job-company">{job.companyName} {job.isVerified && <span className="verified-badge">✓</span>}</p>
        </div>
        <JobMatchBadge currentUser={currentUser} job={job} />
      </div>

      <div className="skills-wrap">
        {job.skills.map(s => <span key={s} className="user-job-card-skill-badge">{s}</span>)}
      </div>

      <div className="job-details">
        <span>📍 {job.distance}</span>
        <span>💰 ₹{job.salary}/month</span>
      </div>

      <button className="primary-btn apply-btn">Apply Now</button>
      
      {/* Trust Score Bar */}
      {job.trustScore && (
        <div className="trust-bar-container tooltip-container">
          <div 
            className="trust-bar" 
            style={{ width: `${job.trustScore}%`, backgroundColor: getTrustColor(job.trustScore) }}
          />
          <div className="tooltip">Employer Trust Score: {job.trustScore}</div>
        </div>
      )}
    </div>
  );
};

export default JobCard;
