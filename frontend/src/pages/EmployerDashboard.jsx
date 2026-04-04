import React, { useState, useEffect } from 'react';
import '../styles/dashboard.scss';
import { useLanguage } from '../hooks/useLanguage';

const EmployerDashboard = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedResume, setSelectedResume] = useState(null);
  const { t } = useLanguage();

  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);

  // Add job state
  const [showAddJob, setShowAddJob] = useState(false);
  const [newJob, setNewJob] = useState({ title: '', description: '', salary: '', skills: '' });

  useEffect(() => {
    fetchJobs();
    // Assuming a way to get applications, we will use mock structure or fetch if available
    // For now, let's try fetching all jobs and we'll derive applicants later or fetch directly
  }, []);

  const fetchJobs = async () => {
    try {
      const ML_URL = import.meta.env.VITE_ML_URL || 'http://localhost:8000';
      const res = await fetch(`${ML_URL}/jobs`);
      const data = await res.json();
      setJobs(data);
      
      // Let's also fetch dummy applicants if any job has them, or just use a mock for demonstration
      setApplicants([
        { name: "Sunita Devi", phone: "9876543210", skills: ["Silai","Cooking"], job: "Silai Worker", matchScore: 87, date: "3 Apr", resume: "Sunita Devi\nPhone: 9876543210\nSkills: Silai, Cooking" },
        { name: "Priya Sharma", phone: "9876543211", skills: ["Cleaning","Nursing Help"], job: "Cleaning Staff", matchScore: 74, date: "2 Apr", resume: "Priya Sharma\nPhone: 9876543211\nSkills: Cleaning, Nursing Help" }
      ]);
    } catch (e) {
      console.error("Failed to fetch jobs:", e);
    }
  };

  // Post to MongoDB Atlas via ML backend
  const handlePostJob = async (e) => {
    e.preventDefault();
    const ML_URL = import.meta.env.VITE_ML_URL || 'http://localhost:8000';
    
    try {
      await fetch(`${ML_URL}/jobs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({...newJob, employerPhone: '9999999999', status: 'active', postedDate: new Date().toISOString().split('T')[0]})
      });
      fetchJobs(); // Refresh jobs
      setShowAddJob(false);
      setNewJob({ title: '', description: '', salary: '', skills: '' });
      alert("Job Posted Successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to post job");
    }
  };

  const getViewTitle = () => {
    if (activeView === 'dashboard') return 'My Jobs Dashboard';
    if (activeView === 'applicants') return 'Manage Applicants';
    if (activeView === 'profile') return 'Employer Profile & Trust';
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f2e8da', fontFamily: '"DM Sans", sans-serif', paddingBottom: '80px' }}>
      
      {/* Top Navbar */}
      <div style={{ backgroundColor: 'white', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <h2 style={{ margin: 0, color: '#7a1520', fontFamily: '"Playfair Display", serif' }}>Rozgar Sathi - Employer</h2>
        <div style={{ display: 'flex', gap: '16px' }}>
          <button onClick={() => setActiveView('dashboard')} style={{ background: 'none', border: 'none', fontWeight: 'bold', color: activeView === 'dashboard' ? '#7a1520' : '#666', cursor: 'pointer' }}>Dashboard</button>
          <button onClick={() => setActiveView('applicants')} style={{ background: 'none', border: 'none', fontWeight: 'bold', color: activeView === 'applicants' ? '#7a1520' : '#666', cursor: 'pointer' }}>Applicants</button>
        </div>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h1 style={{ color: '#7a1520', margin: 0, fontFamily: '"Playfair Display", serif' }}>{getViewTitle()}</h1>
          {activeView === 'dashboard' && (
            <button onClick={() => setShowAddJob(true)} style={{ backgroundColor: '#7a1520', color: 'white', padding: '14px 20px', borderRadius: '16px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>
              + Post New Job
            </button>
          )}
        </div>

        {/* Dashboard View */}
        {activeView === 'dashboard' && !showAddJob && (
          <div style={{ backgroundColor: 'white', borderRadius: '24px', padding: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #eee' }}>
                  <th style={{ padding: '12px', color: '#7a1520' }}>Job Title</th>
                  <th style={{ padding: '12px', color: '#7a1520' }}>Posted Date</th>
                  <th style={{ padding: '12px', color: '#7a1520' }}>Applicants</th>
                  <th style={{ padding: '12px', color: '#7a1520' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map(job => (
                  <tr key={job.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px', fontWeight: 'bold', color: '#333' }}>{job.title}</td>
                    <td style={{ padding: '12px', color: '#666' }}>{job.date}</td>
                    <td style={{ padding: '12px', color: '#666' }}>{job.applicants} applied</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ backgroundColor: job.status === 'Active' ? '#e6f4ea' : '#f8d7da', color: job.status === 'Active' ? '#28a745' : '#dc3545', padding: '4px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
                        {job.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Add Job Form */}
        {showAddJob && (
          <div style={{ backgroundColor: 'white', borderRadius: '24px', padding: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
            <h3 style={{ color: '#7a1520', marginTop: 0 }}>Post a New Job</h3>
            <form onSubmit={handlePostJob} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontWeight: 'bold', color: '#555', marginBottom: '8px' }}>Job Title</label>
                <input required value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1.5px solid #D4A0A0', backgroundColor: '#fdf7f0' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 'bold', color: '#555', marginBottom: '8px' }}>Description</label>
                <textarea required value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})} style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1.5px solid #D4A0A0', backgroundColor: '#fdf7f0', minHeight: '100px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 'bold', color: '#555', marginBottom: '8px' }}>Required Skills (comma separated)</label>
                <input required value={newJob.skills} onChange={e => setNewJob({...newJob, skills: e.target.value})} placeholder="e.g. Silai, Cooking" style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1.5px solid #D4A0A0', backgroundColor: '#fdf7f0' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 'bold', color: '#555', marginBottom: '8px' }}>Monthly Salary (₹)</label>
                <input type="number" required value={newJob.salary} onChange={e => setNewJob({...newJob, salary: e.target.value})} style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1.5px solid #D4A0A0', backgroundColor: '#fdf7f0' }} />
              </div>
              <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                <button type="submit" style={{ flex: 1, backgroundColor: '#7a1520', color: 'white', padding: '14px 20px', borderRadius: '16px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>Publish Job</button>
                <button type="button" onClick={() => setShowAddJob(false)} style={{ flex: 1, backgroundColor: 'transparent', color: '#7a1520', padding: '14px 20px', borderRadius: '16px', border: '1px solid #7a1520', fontWeight: 'bold', cursor: 'pointer' }}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Applicants View */}
        {activeView === 'applicants' && (
          <div style={{ backgroundColor: 'white', borderRadius: '24px', padding: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
             <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #eee' }}>
                  <th style={{ padding: '12px', color: '#7a1520' }}>Target Job</th>
                  <th style={{ padding: '12px', color: '#7a1520' }}>Applicant</th>
                  <th style={{ padding: '12px', color: '#7a1520' }}>Match Score</th>
                  <th style={{ padding: '12px', color: '#7a1520' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {applicants.map((app, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px', color: '#666' }}>{app.job}</td>
                    <td style={{ padding: '12px', fontWeight: 'bold', color: '#333' }}>
                      {app.name} <br/>
                      <span style={{ fontSize: '12px', color: '#888', fontWeight: 'normal' }}>{app.phone}</span>
                    </td>
                    <td style={{ padding: '12px', fontWeight: 'bold', color: app.matchScore > 80 ? '#28a745' : '#f39c12' }}>
                      {app.matchScore}%
                    </td>
                    <td style={{ padding: '12px' }}>
                      <button onClick={() => setSelectedResume(app)} style={{ backgroundColor: '#7a1520', color: 'white', padding: '8px 16px', borderRadius: '12px', border: 'none', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px' }}>View Resume</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* Resume Modal */}
      {selectedResume && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '16px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '24px', padding: '24px', width: '100%', maxWidth: '500px', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '16px', marginBottom: '16px' }}>
              <h3 style={{ margin: 0, color: '#7a1520' }}>{selectedResume.name}'s Resume</h3>
              <button onClick={() => setSelectedResume(null)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#888' }}>&times;</button>
            </div>
            <pre style={{ whiteSpace: 'pre-wrap', fontFamily: '"DM Sans", sans-serif', fontSize: '14px', color: '#444', backgroundColor: '#fdf7f0', padding: '16px', borderRadius: '12px', border: '1px solid #D4A0A0' }}>
              {selectedResume.resume}
            </pre>
            <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
              <a href={`tel:+91${selectedResume.phone}`} style={{ flex: 1, backgroundColor: '#7a1520', color: 'white', padding: '14px 20px', borderRadius: '16px', textAlign: 'center', textDecoration: 'none', fontWeight: 'bold' }}>Call Applicant</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployerDashboard;