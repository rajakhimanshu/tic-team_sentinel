import React from 'react';

const SkillCard = ({ name, level, category }) => {
    // Determine level percentage for a progress bar effect
    const levels = { 'Beginner': 30, 'Intermediate': 65, 'Advanced': 90, 'Expert': 100 };
    const progress = levels[level] || 50;

    return (
        <div className="skill-card">
            <div className="skill-icon">✨</div>
            <div className="skill-info">
                <span className="skill-category">{category}</span>
                <h3 className="skill-name">{name}</h3>
                <div className="level-badge">{level}</div>
            </div>
            <div className="skill-progress">
                <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                </div>
            </div>
        </div>
    );
};

export default SkillCard;
