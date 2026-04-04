import React, { useState } from 'react';

const SkillForm = ({ onAddSkill }) => {
    const [skill, setSkill] = useState({ name: '', level: 'Intermediate', category: 'Tech' });

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddSkill(skill);
        setSkill({ name: '', level: 'Intermediate', category: 'Tech' });
    };

    return (
        <div className="skill-form-container">
            <h3>Add New Skill</h3>
            <p>Showcase your expertise to set your profile apart.</p>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Skill Name</label>
                    <input 
                        type="text" 
                        placeholder="e.g. React, Python, UX Design" 
                        value={skill.name} 
                        onChange={(e) => setSkill({ ...skill, name: e.target.value })} 
                        required 
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Category</label>
                        <select value={skill.category} onChange={(e) => setSkill({ ...skill, category: e.target.value })}>
                            <option value="Tech">Technical</option>
                            <option value="Design">Design</option>
                            <option value="Business">Business</option>
                            <option value="Language">Language</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Proficiency</label>
                        <select value={skill.level} onChange={(e) => setSkill({ ...skill, level: e.target.value })}>
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                            <option value="Expert">Expert</option>
                        </select>
                    </div>
                </div>

                <button type="submit" className="add-btn">Add Skill</button>
            </form>
        </div>
    );
};

export default SkillForm;
