import { LayoutDashboard, FolderKanban, Activity, Settings, Target } from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { id: 'Dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'Project Cards', label: 'Project Cards', icon: FolderKanban },
  { id: 'Collaboration Feed', label: 'Collaboration Feed', icon: Activity },
  { id: 'Profile Settings', label: 'Profile Settings', icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <div className="sidebar" style={{ backgroundColor: '#2e5953', color: 'white', borderRight: 'none' }}>
      <div className="sidebar-logo">
        <div className="logo-circle">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
