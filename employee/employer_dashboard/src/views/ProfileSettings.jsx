import { useState } from 'react';
import './ProfileSettings.css';

export default function ProfileSettings() {
  const [twoFactor, setTwoFactor] = useState(true);

  return (
    <div className="profile-view">
      <div className="card settings-card">
        <div className="settings-header">
          <h2>Profile Settings</h2>
        </div>
        
        <div className="settings-tabs">
          <button className="tab">Full Details</button>
          <button className="tab">Activity History</button>
          <button className="tab active">Security Settings</button>
        </div>

        <div className="settings-content">
          <div className="form-group">
            <label>Change Password</label>
            <div className="input-group">
              <input type="password" placeholder="Current Password" value="********" readOnly />
            </div>
            <div className="input-group" style={{marginTop: '0.5rem'}}>
              <input type="password" placeholder="New Password" />
            </div>
          </div>

          <div className="form-group flex justify-between items-center" style={{marginTop: '2rem'}}>
            <div>
              <label>Two-Factor Authentication</label>
              <p className="text-small text-muted">Two-Factor Authentication to toggle</p>
            </div>
            <div className={`mock-toggle ${twoFactor ? 'on' : 'off'}`} onClick={() => setTwoFactor(!twoFactor)}>
              <div className="toggle-switch"></div>
            </div>
          </div>

          <div className="form-group" style={{marginTop: '2rem'}}>
            <label>Security Questions</label>
            <select className="form-select w-full" defaultValue="question1">
              <option value="question1">Security Questions 1</option>
              <option value="question2">What is your pet's name?</option>
            </select>
          </div>

          <div className="form-group" style={{marginTop: '1rem'}}>
            <input type="password" placeholder="Security Answer" className="form-input w-full" value="********" readOnly />
          </div>

          <div style={{marginTop: '3rem'}}>
            <button className="btn btn-accent w-full justify-center">Save Security Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}
