import React, { useState, useEffect } from 'react';
import '../styles/dashboard.scss';

// Hardcoded data
const jobs = [
  { id: 1, title: "Silai Worker", status: "Active", applicants: 12, date: "2 Apr 2025" },
  { id: 2, title: "Kitchen Helper", status: "Active", applicants: 7, date: "3 Apr 2025" },
  { id: 3, title: "Cleaning Staff", status: "Closed", applicants: 19, date: "28 Mar 2025" },
  { id: 4, title: "Packing Worker", status: "Active", applicants: 4, date: "1 Apr 2025" }
];

const applicantsData = [
  { name: "Sunita Devi", phone: "9876543210", skills: ["Silai","Cooking"], job: "Silai Worker", matchScore: 87, date: "3 Apr", resume: "Sunita Devi\nPhone: 9876543210\nSkills: Silai, Cooking\nObjective: Kaam dhundhne wali mahila jo kapdon ki silai mein 3 saal ka anubhav rakhti hai..." },
  { name: "Priya Sharma", phone: "9876543211", skills: ["Cleaning","Nursing Help"], job: "Cleaning Staff", matchScore: 74, date: "2 Apr", resume: "Priya Sharma\nPhone: 9876543211\nSkills: Cleaning, Nursing Help\nObjective: Experienced hospital cleaning staff with 1 year experience..." },
  { name: "Kamla Bai", phone: "9876543212", skills: ["Cooking","Packing"], job: "Kitchen Helper", matchScore: 91, date: "4 Apr", resume: "Kamla Bai\nPhone: 9876543212\nSkills: Cooking, Packing\nObjective: Khana pakane mein 5 saal ka anubhav hai. Factory packing ka bhi experience..." },
  { name: "Reena Gupta", phone: "9876543213", skills: ["Silai","Beauty Work"], job: "Silai Worker", matchScore: 63, date: "3 Apr", resume: "Reena Gupta\nPhone: 9876543213\nSkills: Silai, Beauty Work\nObjective: Stitching and beauty work specialist..." }
];

const EmployerDashboard = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedResume, setSelectedResume] = useState(null);

  // Trust Score State
  const [trustData, setTrustData] = useState({
    isVerified: true,
    avgRating: 4.2,
    totalHired: 12,
    complaints: 0,
    accountAgeDays: 90,
    totalJobsPosted: jobs.length
  });
  
  const [scoreResult, setScoreResult] = useState({ score: 75, label: "Trusted" });
  const [loadingScore, setLoadingScore] = useState(false);
  const [apiError, setApiError] = useState(false);

  // Trust Ring logic
  const getRingColor = (score) => {
    if (score >= 80) return '#28a745'; // Green
    if (score >= 60) return '#f39c12'; // Orange
    return '#dc3545'; // Red
  };

  const ringRadius = 60;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const dashOffset = ringCircumference - (scoreResult.score / 100) * ringCircumference;

  const handleTrustChange = (field, value) => {
    setTrustData(prev => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    const fetchScore = async () => {
      setLoadingScore(true);
      setApiError(false);
      try {
        const mlUrl = import.meta.env.VITE_ML_URL || 'http://localhost:8000';
        const res = await fetch(`${mlUrl}/trust-score`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(trustData)
        });
        
        if (!res.ok) throw new Error("API Offline");
        const data = await res.json();
        setScoreResult(data);
      } catch (err) {
        setApiError(true);
        // Fallback for demo when offline
        const simScore = Math.min(100, Math.max(0, 
          (trustData.isVerified ? 20 : 0) + 
          (trustData.avgRating * 10) + 
          (trustData.totalHired > 10 ? 10 : trustData.totalHired) - 
          (trustData.complaints * 15) +
          (trustData.accountAgeDays > 30 ? 10 : 0)
        ));
        let simLabel = "New/Low Trust";
        if (simScore >= 80) simLabel = "Highly Trusted";
        else if (simScore >= 60) simLabel = "Trusted";
        else if (simScore >= 40) simLabel = "Moderate";
        setScoreResult({ score: Math.round(simScore), label: simLabel });
      } finally {
        setLoadingScore(false);
      }
    };

    const delayDebounceFn = setTimeout(() => fetchScore(), 500);
    return () => clearTimeout(delayDebounceFn);
  }, [trustData]);

  // View title helper
  const getViewTitle = () => {
    if (activeView === 'dashboard') return { hi: 'मेरी नौकरियाँ', en: 'My Jobs Dashboard' };
    if (activeView === 'applicants') return { hi: 'आवेदक', en: 'Manage Applicants' };
    if (activeView === 'profile') return { hi: 'मेरा प्रोफाइल', en: 'Employer Profile & Trust' };
  };

  return (
    <div className="admin-layout">
      
      {/* Sidebar */}
      <div className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>रोज़गार साथी</h2>
        </div>
        
        <div className="nav-links">
          <button 
            className={activeView === 'dashboard' ? 'active' : ''} 
            onClick={() => { setActiveView('dashboard'); setSidebarOpen(false); }}
          >
            <span>मेरी नौकरियाँ</span>
            <span className="nav-en">Dashboard</span>
          </button>
          
          <button 
            className={activeView === 'applicants' ? 'active' : ''} 
            onClick={() => { setActiveView('applicants'); setSidebarOpen(false); }}
          >
            <span>आवेदक</span>
            <span className="nav-en">Applicants</span>
          </button>
          
          <button 
            className={activeView === 'profile' ? 'active' : ''} 
            onClick={() => { setActiveView('profile'); setSidebarOpen(false); }}
          >
            <span>मेरा प्रोफाइल</span>
            <span className="nav-en">Trust Profile</span>
          </button>
        </div>
        
        <div className="sidebar-footer">
          Employer Portal v1.0
        </div>
      </div>

      {/* Main Content wrapper */}
      <div className="admin-main">
        
        {/* Topbar */}
        <div className="admin-topbar">
          <button className="mobile-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            ☰
          </button>
          <div className="page-title">
            <span className="title-hi">{getViewTitle().hi}</span>
            <span className="title-en">| {getViewTitle().en}</span>
          </div>
          
          <div className="user-profile-menu">
            <div className="user-info" style={{textAlign: 'right'}}>
              <span className="user-name">Local Factory Corp</span>
              <span className="user-role">Employer</span>
            </div>
            <div className="avatar">LF</div>
          </div>
        </div>

        {/* Scrollable Content Container */}
        <div className="admin-content">
          
          {/* DASHBOARD VIEW */}
          {activeView === 'dashboard' && (
            <>
              <div className="dashboard-stats">
                <div className="stat-card">
                  <span className="stat-title">Total Jobs Posted</span>
                  <span className="stat-value">{jobs.length}</span>
                  <span className="stat-subtitle">Lifetime postings</span>
                </div>
                <div className="stat-card">
                  <span className="stat-title">Active Jobs</span>
                  <span className="stat-value">{jobs.filter(j => j.status === 'Active').length}</span>
                  <span className="stat-subtitle">Currently recruiting</span>
                </div>
                <div className="stat-card verified">
                  <span className="stat-title">Verification Status</span>
                  <span className="stat-value" style={{fontSize:'24px', color:'#28a745'}}>Verified ✓</span>
                  <span className="stat-subtitle">Approved employer</span>
                </div>
              </div>

              <div className="content-card">
                <div className="card-header">
                  <h3>Recent Job Postings</h3>
                  <button className="btn btn-primary">+ Post New Job</button>
                </div>
                <table className="system-table">
                  <thead>
                    <tr>
                      <th>Job Title</th>
                      <th>Posted Date</th>
                      <th>Applicants</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.map(job => (
                      <tr key={job.id}>
                        <td style={{fontWeight:'bold'}}>{job.title}</td>
                        <td>{job.date}</td>
                        <td>{job.applicants} women applied</td>
                        <td>
                          <span className={`status-badge ${job.status.toLowerCase()}`}>{job.status}</span>
                        </td>
                        <td>
                          <div className="table-actions">
                            <button className="btn btn-outline btn-sm">Edit</button>
                            <button className="btn btn-outline btn-sm" onClick={() => setActiveView('applicants')}>View</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* APPLICANTS VIEW */}
          {activeView === 'applicants' && (
            <div className="content-card">
              <div className="card-header">
                <h3>All Applicants</h3>
              </div>
              <table className="system-table">
                <thead>
                  <tr>
                    <th>Target Job</th>
                    <th>Applicant Name</th>
                    <th>Contact</th>
                    <th>Matched Skills</th>
                    <th>Our Match Score</th>
                    <th>Applied Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {applicantsData.map((app, i) => (
                    <tr key={i}>
                      <td>{app.job}</td>
                      <td style={{fontWeight:'bold'}}>{app.name}</td>
                      <td>{app.phone}</td>
                      <td>
                        {app.skills.map(s => <span key={s} className="skill-badge">{s}</span>)}
                      </td>
                      <td>
                        <span style={{color: app.matchScore >= 80 ? '#28a745' : '#f39c12', fontWeight:'bold'}}>
                          {app.matchScore}% Match
                        </span>
                      </td>
                      <td>{app.date}</td>
                      <td>
                        <div className="table-actions">
                          <button className="btn btn-primary btn-sm" onClick={() => setSelectedResume(app)}>View Resume</button>
                          <a href={`tel:+91${app.phone}`} className="btn btn-outline btn-sm" style={{textDecoration:'none', textAlign:'center'}}>Call</a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* PROFILE / TRUST SCORE VIEW */}
          {activeView === 'profile' && (
            <>
              <div className="content-card" style={{display:'flex', gap:'32px', flexWrap:'wrap'}}>
                
                {/* Left side: ML Ring */}
                <div style={{flex:'0 0 250px', display:'flex', flexDirection:'column', alignItems:'center'}}>
                  <h3 style={{color:'#7a1520', margin:'0 0 20px 0'}}>Trust & Safety Score</h3>
                  <div className="trust-ring-container" style={{position:'relative', width:'180px', height:'180px'}}>
                    <svg viewBox="0 0 140 140" style={{transform:'rotate(-90deg)', width:'100%', height:'100%'}}>
                      <circle cx="70" cy="70" r={ringRadius} stroke="#eee" fill="transparent" strokeWidth="10" strokeLinecap="round" />
                      <circle 
                        cx="70" cy="70" r={ringRadius} 
                        fill="transparent" strokeWidth="10" strokeLinecap="round"
                        style={{
                          strokeDasharray: ringCircumference,
                          strokeDashoffset: dashOffset,
                          stroke: getRingColor(scoreResult.score),
                          transition: 'stroke-dashoffset 0.5s ease'
                        }}
                      />
                    </svg>
                    <div style={{position:'absolute', top:'50%', left:'50%', transform:'translate(-50%, -50%)', textAlign:'center'}}>
                      <div style={{fontSize:'36px', fontWeight:'bold', color:'#333'}}>
                        {loadingScore ? '...' : scoreResult.score}
                      </div>
                      <div style={{fontSize:'12px', color:'#888'}}>out of 100</div>
                    </div>
                  </div>
                  
                  <div style={{marginTop:'16px', fontWeight:'bold', fontSize:'18px', color: getRingColor(scoreResult.score)}}>
                    {scoreResult.label}
                  </div>
                  
                  {apiError && (
                    <div style={{color:'#dc3545', fontSize:'12px', marginTop:'8px', textAlign:'center'}}>
                      ⚠️ ML Service Offline.<br/>Cached score displayed.
                    </div>
                  )}
                  
                  <p style={{fontSize:'12px', color:'#777', textAlign:'center', marginTop:'16px'}}>
                    Your score helps us ensure Rozgar Sathi remains a safe platform for women.
                  </p>
                </div>

                {/* Right side: Simulation Controls */}
                <div style={{flex:'1 1 300px'}}>
                  <div style={{background:'#fdf7f0', padding:'20px', borderRadius:'12px', border:'1px solid #7a1520'}}>
                    <h4 style={{margin:'0 0 16px 0', color:'#7a1520', display:'flex', justifyContent:'space-between'}}>
                      <span>API Simulator (Demo Mode)</span>
                      <span style={{fontSize:'12px', fontWeight:'normal', background:'#7a1520', color:'#fff', padding:'2px 8px', borderRadius:'12px'}}>POST /trust-score</span>
                    </h4>
                    
                    <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:'20px'}}>
                      <div className="control-group" style={{display:'flex', flexDirection:'column', gap:'8px'}}>
                        <label style={{fontSize:'13px', fontWeight:'bold', color:'#555'}}>Is Verified Employer?</label>
                        <select 
                          style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                          value={trustData.isVerified}
                          onChange={(e) => handleTrustChange('isVerified', e.target.value === 'true')}
                        >
                          <option value="true">Yes, Verified (+20 pts)</option>
                          <option value="false">No, Pending</option>
                        </select>
                      </div>

                      <div className="control-group" style={{display:'flex', flexDirection:'column', gap:'8px'}}>
                        <label style={{fontSize:'13px', fontWeight:'bold', color:'#555'}}>Average Worker Rating ({trustData.avgRating}/5)</label>
                        <input 
                          type="range" min="0" max="5" step="0.1"
                          value={trustData.avgRating}
                          onChange={(e) => handleTrustChange('avgRating', parseFloat(e.target.value))}
                          style={{accentColor:'#7a1520'}}
                        />
                      </div>

                      <div className="control-group" style={{display:'flex', flexDirection:'column', gap:'8px'}}>
                        <label style={{fontSize:'13px', fontWeight:'bold', color:'#555'}}>Total Women Hired</label>
                        <input 
                          type="number" min="0"
                          value={trustData.totalHired}
                          onChange={(e) => handleTrustChange('totalHired', parseInt(e.target.value) || 0)}
                          style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                        />
                      </div>

                      <div className="control-group" style={{display:'flex', flexDirection:'column', gap:'8px'}}>
                        <label style={{fontSize:'13px', fontWeight:'bold', color:'#555'}}>Platform Complaints</label>
                        <input 
                          type="number" min="0"
                          value={trustData.complaints}
                          onChange={(e) => handleTrustChange('complaints', parseInt(e.target.value) || 0)}
                          style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                        />
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </>
          )}

        </div>
      </div>

      {/* Resume Modal */}
      {selectedResume && (
        <div style={{position:'fixed', top:0, left:0, right:0, bottom:0, background:'rgba(0,0,0,0.6)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:1000}}>
          <div style={{background:'#fff', borderRadius:'16px', width:'100%', maxWidth:'600px', margin:'20px', display:'flex', flexDirection:'column', overflow:'hidden'}}>
            
            <div style={{padding:'20px', borderBottom:'1px solid #eee', display:'flex', justifyContent:'space-between', alignItems:'center', background:'#fdf7f0'}}>
              <h3 style={{margin:0, color:'#7a1520'}}>Applicant Resume</h3>
              <button 
                onClick={() => setSelectedResume(null)}
                style={{background:'transparent', border:'none', fontSize:'24px', cursor:'pointer', color:'#555'}}
              >×</button>
            </div>
            
            <div style={{padding:'24px', overflowY:'auto', maxHeight:'60vh', background:'#f8f9fa'}}>
              <pre style={{
                fontFamily: 'inherit',
                fontSize: '14px',
                lineHeight: '1.6',
                margin: 0,
                whiteSpace: 'pre-wrap',
                background: '#fff',
                padding: '24px',
                borderRadius: '8px',
                border: '1px solid #ddd',
                boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
              }}>
                {selectedResume.resume}
              </pre>
            </div>
            
            <div style={{padding:'20px', borderTop:'1px solid #eee', display:'flex', justifyContent:'flex-end', gap:'12px'}}>
              <button className="btn btn-outline" onClick={() => setSelectedResume(null)}>Close</button>
              <a href={`tel:+91${selectedResume.phone}`} className="btn btn-primary" style={{textDecoration:'none'}}>Call {selectedResume.name.split(' ')[0]}</a>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
};

export default EmployerDashboard;
