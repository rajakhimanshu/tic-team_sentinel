import React, { useState, useEffect } from 'react';
import VideoCourseCard from '../../components/VideoCourseCard';
import CategoryFilter from '../../components/CategoryFilter';
import { courses } from '../../data/courses';

const LearningHubPage = () => {
    const [activeCategory, setActiveCategory] = useState(null);
    const [filteredCourses, setFilteredCourses] = useState(courses);

    useEffect(() => {
        if (!activeCategory) {
            setFilteredCourses(courses);
        } else {
            setFilteredCourses(courses.filter(c => c.category.includes(activeCategory)));
        }
    }, [activeCategory]);

    return (
        <div className="hub-layout">
            <header className="hub-header">
                <div className="watermark-title">My Learning Hub</div>
                <div className="header-text">
                    <h1>My Learning Hub</h1>
                    <p>Browse, watch, and master real-world skills for free.</p>
                </div>
                <div className="stats-pills">
                    <div className="stat-pill">Total Courses: <span>14</span></div>
                    <div className="stat-pill">Categories: <span>7</span></div>
                </div>
            </header>

            <div className="hub-grid-container">
                <section className="courses-column">
                    <div className="courses-grid">
                        {filteredCourses.map(course => (
                            <div key={course.id} className="course-card-wrapper animate-fade-up">
                                <VideoCourseCard {...course} />
                            </div>
                        ))}
                    </div>
                </section>

                <aside className="filter-column">
                    <CategoryFilter 
                        activeCategory={activeCategory} 
                        onFilterChange={setActiveCategory} 
                    />
                </aside>
            </div>
        </div>
    );
};

export default LearningHubPage;
