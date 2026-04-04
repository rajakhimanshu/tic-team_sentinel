import { Bell } from 'lucide-react';
import './Header.css';

export default function Header({ activeTab }) {
  return (
    <div className="header">
      <div className="header-title">
      </div>
      <div className="header-actions">
        <button className="icon-btn">
          <Bell size={20} />
        </button>
        <div className="user-avatar">
          <span>JO</span>
        </div>
      </div>
    </div>
  );
}
