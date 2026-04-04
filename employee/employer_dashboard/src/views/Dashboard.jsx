import { Star } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard-view">
      <div className="dashboard-header">
        <h1>Welcome back, John! - Team View</h1>
        <p className="text-muted">Welcome to trnix, employee-side web page. New team-focused dashboard.</p>
      </div>

      <div className="dashboard-grid">
        <div className="metrics-row">
          <div className="card metric-card bg-tan-light">
            <h3>Project Completion</h3>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: '85%' }}></div>
            </div>
            <p className="text-small">Progress 85%</p>
          </div>

          <div className="card metric-card bg-tan-medium">
            <h3>Collaboration Score</h3>
            <div className="flex items-center gap-2">
              <div className="stars">
                {[1, 2, 3, 4].map(i => <Star key={i} fill="#8b6f53" color="#8b6f53" size={18} />)}
                <Star fill="none" color="#8b6f53" size={18} />
              </div>
              <span style={{ fontWeight: 600, fontSize: '1.2rem' }}>4.2/5</span>
            </div>
            <p className="text-small" style={{ marginTop: '0.25rem' }}>Total Reviews</p>
          </div>

          <div className="card metric-card bg-cream">
            <h3>Average Team Rating</h3>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>4.7/5</div>
            <p className="text-small text-muted">New Reviews</p>
          </div>
        </div>

        <div className="main-content-row">
          <div className="card chart-card">
            <div className="chart-header flex justify-between items-center">
              <h3>Team Velocity</h3>
              <div className="legend">
                <span className="legend-item"><span className="dot dark"></span> Team Velocity</span>
                <span className="legend-item"><span className="dot light"></span> Team Velocity</span>
              </div>
            </div>
            <div className="chart-placeholder">
              {/* Mocking the line chart with SVG */}
              <svg viewBox="0 0 400 200" className="mock-chart">
                <polyline points="0,180 50,80 120,120 180,40 250,90 320,60 400,20" fill="none" stroke="#2e5953" strokeWidth="3"/>
                <polyline points="0,190 50,150 120,160 180,100 250,140 320,110 400,70" fill="none" stroke="#c4a484" strokeWidth="3"/>
                <g className="chart-axes">
                  <text x="0" y="20">100</text>
                  <text x="0" y="70">75</text>
                  <text x="0" y="120">50</text>
                  <text x="0" y="170">25</text>
                  <text x="0" y="195">0</text>
                  <text x="20" y="200">Jan</text>
                  <text x="70" y="200">Tue</text>
                  <text x="120" y="200">Wed</text>
                  <text x="170" y="200">Thu</text>
                  <text x="220" y="200">Fri</text>
                  <text x="270" y="200">Sat</text>
                  <text x="320" y="200">Sun</text>
                </g>
              </svg>
            </div>
          </div>

          <div className="top-collaborators">
            <h3>Top Collaborators</h3>
            <div className="collaborator-list">
              <div className="collaborator-item">
                <div className="collab-avatar"><img src="https://i.pravatar.cc/150?u=1" alt="John" /></div>
                <div>
                  <div className="collab-name">John Name</div>
                  <div className="collab-role text-small text-muted">Avatar</div>
                </div>
              </div>
              <div className="collaborator-item">
                <div className="collab-avatar"><img src="https://i.pravatar.cc/150?u=2" alt="Sarah" /></div>
                <div>
                  <div className="collab-name">Sarah J.</div>
                  <div className="collab-role text-small text-muted">Manager</div>
                </div>
              </div>
              <div className="collaborator-item">
                <div className="collab-avatar"><img src="https://i.pravatar.cc/150?u=3" alt="Mike" /></div>
                <div>
                  <div className="collab-name">Mike K.</div>
                  <div className="collab-role text-small text-muted">Remote</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
