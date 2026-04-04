import React from 'react';

const categories = [
    { name: 'Silai & Stitching', id: 'SILAI', emoji: '🧵' },
    { name: 'Cooking', id: 'COOKING', emoji: '🍳' },
    { name: 'Cleaning & Packing', id: 'CLEANING', emoji: '🧹' },
    { name: 'Organic Farming', id: 'FARMING', emoji: '🌾' },
    { name: 'Data Entry & Excel', id: 'DATA ENTRY', emoji: '💻' },
    { name: 'Beauty & Nursing', id: 'BEAUTY', emoji: '💄' },
    { name: 'Teaching', id: 'TEACHING', emoji: '📚' }
];

const CategoryFilter = ({ activeCategory, onFilterChange }) => {
    return (
        <div className="filter-panel card">
            <h3>Filter by Category</h3>
            <p>Click a category to browse courses</p>
            
            <div className="filter-list">
                {categories.map(cat => (
                    <button 
                        key={cat.id}
                        className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                        onClick={() => onFilterChange(cat.id)}
                    >
                        {cat.emoji} {cat.name}
                    </button>
                ))}
            </div>

            <button 
                className={`show-all-btn ${!activeCategory ? 'active' : ''}`}
                onClick={() => onFilterChange(null)}
            >
                Show All
            </button>

            <div className="panel-stats">
                <span>13 Videos · 7 Categories · 100% Free</span>
            </div>
        </div>
    );
};

export default CategoryFilter;
