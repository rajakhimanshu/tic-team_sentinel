import { useState } from 'react';
import './ActivityFeed.css';

export default function ActivityFeed() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="activity-view">
      <div className="card feed-card">
        <div className="feed-header">
          <h2>Global Activity Feed</h2>
        </div>
        <div className="feed-tabs">
          <button className="tab active">All Team</button>
          <button className="tab">Mentions</button>
          <button className="tab">My Posts</button>
        </div>

        <div className="feed-list">
          <div className="feed-item-card">
            <div className="feed-item-icon bg-tan">📄</div>
            <div className="feed-item-content">
              <div className="flex justify-between items-center">
                <div className="feed-item-title">File Share for Project Orion</div>
                <div className="text-small text-muted">3 days ago</div>
              </div>
              <div className="text-small text-muted mb-2">2. John Name, Manager</div>
              <p className="text-small mb-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              <a href="#" className="read-more">Read Full Story</a>
              <button className="btn btn-outline" style={{marginTop: '1rem'}} onClick={() => setShowModal(true)}>Endorse Skill (Mock Modal Demo)</button>
            </div>
          </div>

          <div className="feed-item-card">
            <div className="feed-item-icon bg-brown text-white">✓</div>
            <div className="feed-item-content">
              <div className="flex justify-between items-center">
                <div className="feed-item-title">Acknowledge on task</div>
                <div className="text-small text-muted">3 days ago</div>
              </div>
              <div className="text-small text-muted mb-2">2. John Name, Manager</div>
              <p className="text-small mb-2">Comment onries scurpeeme prabonte mare and parts...</p>
              <a href="#" className="read-more">Read Full Story</a>
            </div>
          </div>

          <div className="feed-item-card">
            <div className="feed-item-icon bg-tan">💬</div>
            <div className="feed-item-content">
              <div className="flex justify-between items-center">
                <div className="feed-item-title">New Comment from Mike K.</div>
                <div className="text-small text-muted">3 days ago</div>
              </div>
              <div className="text-small text-muted mb-2">Shared document for Project Vega</div>
              <p className="text-small mb-2">Lorem ipsum dolor sit amet...</p>
              <a href="#" className="read-more">Read Full Story</a>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Skill Endorsement</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <h4 style={{marginBottom: '0.5rem'}}>Product Management</h4>
              <p className="text-small text-muted mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. How measured by predigermed-to tenix axeclonts annecelss and ssat in nocida atiendixum an commmy skills.</p>
              
              <div className="mb-4">
                <h5 style={{marginBottom: '0.5rem'}}>Who Endorsed You</h5>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="avatar text-small"><img src="https://i.pravatar.cc/150?u=1" alt="John" style={{width:'100%', borderRadius:'50%'}}/></div>
                    <span className="text-small">John Name</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="avatar text-small"><img src="https://i.pravatar.cc/150?u=2" alt="Sarah" style={{width:'100%', borderRadius:'50%'}}/></div>
                    <span className="text-small">Sarah J.</span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h5 style={{marginBottom: '0.5rem'}}>Suggested Next Skills to Learn</h5>
                <div className="flex gap-2">
                  <span className="skill-pill">Scrum Mastery ✕</span>
                  <span className="skill-pill">Data Visualization ✕</span>
                </div>
              </div>

              <button className="btn btn-accent w-full justify-center">Endorse Back</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
