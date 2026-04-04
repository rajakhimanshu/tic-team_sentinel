import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { MOCK_VIDEOS } from '../../data/mockData';

const Tutorials = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const lang = user?.preferredLanguage || 'hi';

  const categories = [
    { id: 'jobs', name: '📱 Phone se job kaise dhundhe', nameHi: 'फोन से नौकरी कैसे ढूंढें' },
    { id: 'resume', name: '💼 Resume kaise banaye', nameHi: 'रेज्यूमे कैसे बनाएं' },
    { id: 'safety', name: '🛡 Mahilaon ki safety tips', nameHi: 'महिलाओं की सुरक्षा टिप्स' }
  ];

  return (
    <div className="tutorials-page" style={{ padding: '20px', paddingBottom: '90px', backgroundColor: '#f2e8da', minHeight: '100vh' }}>
      <header style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', fontSize: '24px', color: '#7a1520', cursor: 'pointer' }}>←</button>
        <h1 style={{ fontSize: '24px', color: '#7a1520', fontFamily: '"Playfair Display", serif', margin: 0 }}>
          {lang === 'hi' ? 'सीखो और बढ़ो' : 'Learn & Grow'}
        </h1>
      </header>

      {categories.map(cat => (
        <section key={cat.id} style={{ marginBottom: '30px' }}>
          <h2 style={{ fontSize: '18px', color: '#7a1520', marginBottom: '15px', borderBottom: '2px solid #7a1520', paddingBottom: '5px' }}>
            {lang === 'hi' ? cat.nameHi : cat.name}
          </h2>
          <div className="video-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '15px' }}>
            {MOCK_VIDEOS.filter(v => v.category === cat.id).map(video => (
              <div 
                key={video.id} 
                className="video-card" 
                style={{ 
                  backgroundColor: 'white', 
                  borderRadius: '12px', 
                  overflow: 'hidden', 
                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                  cursor: 'pointer'
                }}
                onClick={() => window.open(`https://www.youtube.com/watch?v=${video.youtubeId}`, '_blank')}
              >
                <div style={{ position: 'relative' }}>
                  <img src={video.thumbnail} alt={video.title} loading="lazy" style={{ width: '100%', display: 'block' }} />
                  <div style={{ 
                    position: 'absolute', 
                    bottom: '5px', 
                    right: '5px', 
                    backgroundColor: 'rgba(0,0,0,0.7)', 
                    color: 'white', 
                    fontSize: '10px', 
                    padding: '2px 5px', 
                    borderRadius: '4px' 
                  }}>
                    {video.duration}
                  </div>
                  <div style={{
                    position: 'absolute',
                    top: '5px',
                    left: '5px',
                    backgroundColor: video.language === 'hi' ? '#7a1520' : '#4a90e2',
                    color: 'white',
                    fontSize: '10px',
                    padding: '2px 8px',
                    borderRadius: '10px',
                    fontWeight: 'bold'
                  }}>
                    {video.language === 'hi' ? 'हिंदी' : 'English'}
                  </div>
                </div>
                <div style={{ padding: '10px' }}>
                  <p style={{ margin: 0, fontSize: '14px', fontWeight: 'bold', color: '#333' }}>
                    {lang === 'hi' ? video.titleHi : video.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      <style>{`
        .video-card:hover {
          transform: translateY(-5px);
          transition: transform 0.2s ease;
        }
      `}</style>
    </div>
  );
};

export default Tutorials;
