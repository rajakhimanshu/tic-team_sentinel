import React from 'react';

const VideoCourseCard = ({ title, category, categoryEmoji, embedUrl, color }) => {
    return (
        <div className="card course-card">
            <div className="card-top">
                <span className="category-emoji">{categoryEmoji}</span>
                <span className="category-label" style={{ color: color }}>{category}</span>
            </div>
            <h3 className="card-title">{title}</h3>
            <div className="video-container">
                <iframe 
                    src={embedUrl} 
                    title={title}
                    loading="lazy"
                    allowFullScreen
                    frameBorder="0"
                ></iframe>
            </div>
            <div className="card-footer">
                <a href={embedUrl} className="playlist-link" target="_blank" rel="noopener noreferrer">
                    ▶ Open Full Playlist
                </a>
            </div>
        </div>
    );
};

export default VideoCourseCard;
