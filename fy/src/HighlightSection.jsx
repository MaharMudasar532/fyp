import React from 'react';
import './HighlightSection.css';

const articles = [
    {
        kicker: 'HACKED AND ALONE',
        title: 'He Cyberstalked Teen Girls for Years—Then They Fought Back',
        imageColor: '#sienna', // Placeholder color
    },
    {
        kicker: 'COVER STORY',
        title: 'The Confessions of the Hacker Who Saved the Internet',
        imageColor: '#peru',
    },
    {
        kicker: 'BACKCHANNEL',
        title: 'Gravity, Gizmos, and a Grand Theory of Interstellar Travel',
        imageColor: '#darkkhaki',
    },
    {
        kicker: '[CITATION NEEDED]',
        title: 'One Woman’s Mission to Rewrite Nazi History on Wikipedia',
        imageColor: '#darkolivegreen',
    },
];

const HighlightSection = () => {
    return (
        <section className="highlight-section container-fluid px-3 py-4 border-bottom">
            <div className="row gx-4">
                {articles.map((article, index) => (
                    <div className="col-lg-3 col-md-6 mb-4 mb-lg-0" key={index}>
                        <div className="d-flex justify-content-between gap-3 h-100">
                            <div className="highlight-text d-flex flex-column">
                                <div className="highlight-kicker mb-2">{article.kicker}</div>
                                <h3 className="highlight-title mb-0">{article.title}</h3>
                            </div>
                            <div
                                className="highlight-image"
                                style={{ backgroundColor: article.imageColor }}
                            />
                        </div>
                        {/* Divider line for mobile/desktop logic if needed, but row/col handles gap */}
                        {/* Note: Screenshot shows vertical dividers between items. We can use border-end. */}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HighlightSection;
