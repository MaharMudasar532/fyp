import React from 'react';
import './VideosSection.css';

const videos = [
    {
        category: 'VIDEO',
        title: 'Study of Buddhist Monks Finds Meditation Alters Brain Activity',
        color: '#d9534f'
    },
    {
        category: 'VIDEO',
        title: 'Inside the New York City Date Night for AI Lovers',
        color: '#5bc0de'
    },
    {
        category: 'VIDEO',
        title: 'Elon Musk Appears To Be Violating US Sanctions By Providing X Premium Accounts To Iran',
        color: '#f0ad4e'
    },
    {
        category: 'VIDEO',
        title: 'How Ski Jumpers Fly at the Olympics',
        color: '#5cb85c'
    }
];

const VideosSection = () => {
    return (
        <section className="videos-section container-fluid px-3 py-5 border-bottom">
            <div className="d-flex justify-content-between align-items-center mb-4 border-top border-dark pt-2">
                <span className="videos-label">VIDEOS</span>
                <div className="videos-arrows">
                    <span className="me-2">&lt;</span>
                    <span>&gt;</span>
                </div>
            </div>

            <div className="row gx-4">
                {videos.map((video, index) => (
                    <article className="col-md-3 mb-4 mb-md-0" key={index}>
                        <div className="video-thumb-wrapper mb-2 position-relative">
                            <div
                                className="video-thumb w-100"
                                style={{ backgroundColor: video.color, aspectRatio: '16/9' }}
                            />
                            <div className="video-play-icon position-absolute top-0 start-0 w-100 h-100 d-flex align-items-end p-2">
                                <div className="bg-dark rounded-circle d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                                    <span className="text-white" style={{ fontSize: '12px' }}>▶</span>
                                </div>
                            </div>
                        </div>
                        <div className="video-meta">
                            <div className="video-category mb-1">{video.category}</div>
                            <h4 className="video-title">{video.title}</h4>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default VideosSection;
