import React from 'react';
import LearningHubPage from './pages/Skills/LearningHubPage';
import './App.css';

function App() {
  return (
    <div className="App">
       <nav className="main-nav">
          <div className="logo">Skill<span>Hub</span></div>
          <div className="user-profile"></div>
       </nav>

       <main className="dashboard-content">
          <LearningHubPage />
       </main>

       <footer className="footer">
          <div className="footer-content">© 2024 SkillHub - Build your professional profile.</div>
       </footer>
    </div>
  );
}

export default App;
