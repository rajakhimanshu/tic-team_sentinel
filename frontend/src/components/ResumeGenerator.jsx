import React, { useState } from 'react';
import '../styles/components.scss';

const defaultUser = {
  name: "Sunita Devi",
  phone: "9876543210",
  skills: ["Silai", "Cooking", "Cleaning"],
  area: "Bhopal, MP",
  experience: 3
};

const ResumeGenerator = ({ user = defaultUser }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('hindi');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [resumeText, setResumeText] = useState(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(false);
    setResumeText(null);
    try {
      const res = await fetch("http://localhost:8000/generate-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: user.name,
          phone: user.phone,
          skills: user.skills,
          area: user.area,
          experience: user.experience,
          language: selectedLanguage
        })
      });
      if (!res.ok) throw new Error("Offline");
      const data = await res.json();
      const fetched = data?.resume;
      if (!fetched || fetched.trim() === '' || fetched === 'Resume not provided.' || fetched.toLowerCase().includes('technical:') || fetched.toLowerCase().includes("int' object") || fetched.toLowerCase().includes('attributeerror')) {
        setError(true);
      } else {
        setResumeText(fetched);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = () => {
    if (resumeText) {
      navigator.clipboard.writeText(resumeText);
      alert("✅ Resume Copied!");
    }
  };

  return (
    <div className="resume-gen-card">
      <div className="gen-header">
        <h3 className="heading-hi">✨ AI Resume Banao</h3>
      </div>
      
      <div className="profile-summary">
        <p><strong>Name:</strong> {user.name} | <strong>Phone:</strong> {user.phone}</p>
        <p><strong>Area:</strong> {user.area} | <strong>Experience:</strong> {user.experience} Years</p>
        <div className="skills-wrap">
          {user.skills.map(s => <span key={s} className="skill-badge">{s}</span>)}
        </div>
      </div>

      <div className="options-row">
        <span>Language:</span>
        <label>
          <input 
            type="radio" 
            name="lang" 
            value="hindi" 
            checked={selectedLanguage === 'hindi'} 
            onChange={() => setSelectedLanguage('hindi')} 
          /> 
          हिंदी
        </label>
        <label>
          <input 
            type="radio" 
            name="lang" 
            value="english" 
            checked={selectedLanguage === 'english'} 
            onChange={() => setSelectedLanguage('english')} 
          /> 
          English
        </label>
      </div>

      <button className="primary-btn gen-btn" onClick={handleGenerate} disabled={loading}>
        {loading ? "AI resume bana raha hai..." : "Resume Generate Karo"}
      </button>

      {error && (
        <div className="error-msg">
          हम अभी आपका resume नहीं बना पाए। कृपया दोबारा कोशिश करें।
        </div>
      )}

      {loading && (
        <div style={{
          backgroundColor: '#FAFAFA', borderRadius: '10px', border: '1.5px solid #D4A0A0',
          marginTop: '16px', padding: '16px', textAlign: 'center', animation: 'pulse-resume 1.5s infinite'
        }}>
          <p style={{ color: '#8B1A1A', fontWeight: '600', margin: 0 }}>आपका resume बन रहा है... ✨</p>
          <style>{`@keyframes pulse-resume { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }`}</style>
        </div>
      )}

      {resumeText && !loading && (
        <div className="resume-doc print-area">
          <div style={{
            backgroundColor: '#FAFAFA', borderRadius: '10px', border: '1.5px solid #D4A0A0',
            padding: '16px', marginTop: '16px'
          }}>
            <pre style={{
              whiteSpace: 'pre-wrap', fontSize: '13px', fontFamily: '"Courier New", Courier, monospace',
              color: '#333', lineHeight: '1.6', margin: 0, wordBreak: 'break-word'
            }}>{resumeText}</pre>
          </div>
          <div className="doc-actions no-print" style={{ marginTop: '12px', display: 'flex', gap: '10px' }}>
            <button
              onClick={handleCopy}
              style={{ flex: 1, padding: '14px', background: 'transparent', color: '#8B1A1A', border: '1px solid #8B1A1A', borderRadius: '10px', fontWeight: '600', fontSize: '14px', cursor: 'pointer' }}
            >📋 Copy करो</button>
            <button
              onClick={handlePrint}
              style={{ flex: 1, padding: '14px', background: '#8B1A1A', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: '14px', cursor: 'pointer' }}
            >🖨️ Print/PDF</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeGenerator;
