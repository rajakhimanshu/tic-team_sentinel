import { Search, MapPin, Users } from 'lucide-react';
import './ProjectCards.css';

const projects = [
  { id: 1, name: 'Project Orion Launch', team: 'Product Team', location: 'Boston, MA', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor...' },
  { id: 2, name: 'Marketing Campaign Q3', team: 'Product Team', location: '', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor...' },
  { id: 3, name: 'Project UX Clean', team: 'Engineering', location: 'NY', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor...' },
  { id: 4, name: 'Project Campaign', team: 'Product Team', location: '', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor...' }
];

export default function ProjectCards() {
  return (
    <div className="project-view">
      <div className="project-main">
        <div className="header-flex">
          <h2>Project Cards</h2>
          <div className="sort-by">Sort by <span className="arrow">▼</span></div>
        </div>

        <div className="search-filter-bar">
          <div className="search-input-wrapper">
            <Search size={16} className="search-icon" />
            <input type="text" placeholder="Search.." className="search-input" />
          </div>
          <div className="filters">
            <select className="filter-select"><option>Department</option></select>
            <select className="filter-select"><option>Location</option></select>
          </div>
        </div>

        <div className="cards-grid">
          {projects.map(proj => (
            <div key={proj.id} className="card project-card">
              <h3>{proj.name}</h3>
              <div className="project-meta text-small text-muted flex gap-4 items-center">
                <span className="flex items-center gap-2"><Users size={14} /> {proj.team}</span>
                {proj.location && <span className="flex items-center gap-2"><MapPin size={14} /> {proj.location}</span>}
              </div>
              <p className="text-small" style={{ margin: '1rem 0' }}>{proj.desc}</p>
              <button className={`btn w-full justify-center ${proj.id === 2 ? 'btn-accent' : 'btn-primary'}`}>
                {proj.id === 2 ? 'Join Discussion' : 'View Details'}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="project-sidebar">
        <div className="card side-card team-leads">
          <h3 style={{ marginBottom: '1rem' }}>Team Leads</h3>
          <div className="lead-item">
            <div className="lead-avatar"><img src="https://i.pravatar.cc/150?u=4" alt="Sarah" /></div>
            <div className="lead-info">
              <div className="name">Sarah J.</div>
              <div className="status text-small">Milestone 2 - Needs Approval</div>
              <div className="status text-small">Milestone 2 - Needs Approval</div>
            </div>
          </div>
          <div className="lead-item">
            <div className="lead-avatar"><img src="https://i.pravatar.cc/150?u=5" alt="Mike" /></div>
            <div className="lead-info">
              <div className="name">Mike K.</div>
              <div className="status text-small">Design Sync</div>
              <div className="status text-small">Design Sync - Needs Approval</div>
            </div>
          </div>
        </div>

        <div className="side-card project-feed">
          <h3 style={{ marginBottom: '1rem' }}>Project Feed</h3>
          <div className="feed-item">
            <div className="feed-icon">📝</div>
            <div className="feed-content">
              <div className="feed-title">Acknowledge and proceed</div>
              <div className="feed-desc text-small text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit...</div>
              <div className="feed-time text-small text-muted">3 hours ago</div>
            </div>
          </div>
          <div className="feed-item">
            <div className="feed-icon">📄</div>
            <div className="feed-content">
              <div className="feed-title">Shared document for Project Vega</div>
              <div className="feed-desc text-small text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit...</div>
              <div className="feed-time text-small text-muted">31 hours ago</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
