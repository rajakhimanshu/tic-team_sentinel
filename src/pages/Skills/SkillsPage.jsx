import React, { useState } from 'react';
import SkillCard from '../../components/SkillCard';
import SkillForm from '../../components/SkillForm';

const SkillsPage = () => {
    const [skills, setSkills] = useState([
        { id: 1, name: 'React.js', level: 'Advanced', category: 'Tech' },
        { id: 2, name: 'Node.js', level: 'Intermediate', category: 'Tech' },
        { id: 3, name: 'UI Design', level: 'Beginner', category: 'Design' },
        { id: 4, name: 'Project Management', level: 'Advanced', category: 'Business' }
    ]);

    const handleAddSkill = (newSkill) => {
        setSkills([...skills, { ...newSkill, id: skills.length + 1 }]);
    };

    const handleDeleteSkill = (id) => {
        setSkills(skills.filter(s => s.id !== id));
    };

    return (
        <div className="skills-layout">
            <header className="skills-header">
                <div className="header-text">
                    <h1>My Skills Dashboard</h1>
                    <p>Track, manage, and showcase your professional expertise.</p>
                </div>
                <div className="stats-pills">
                    <div className="stat-pill">Total: <span>{skills.length}</span></div>
                    <div className="stat-pill">Expert: <span>{skills.filter(s => s.level === 'Expert' || s.level === 'Advanced').length}</span></div>
                </div>
            </header>

            <div className="skills-grid-container">
                <section className="skills-column">
                    <div className="skills-grid">
                        {skills.map(skill => (
                            <div key={skill.id} className="skill-wrapper">
                                <SkillCard {...skill} />
                                <button className="delete-btn" onClick={() => handleDeleteSkill(skill.id)}>×</button>
                            </div>
                        ))}
                    </div>
                </section>

                <aside className="form-column">
                    <SkillForm onAddSkill={handleAddSkill} />
                    
                    <div className="tips-card">
                        <h3>💡 Success Tip</h3>
                        <p>Profiles with at least 5 verified technical skills are 3x more likely to be contacted by recruiters.</p>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default SkillsPage;
