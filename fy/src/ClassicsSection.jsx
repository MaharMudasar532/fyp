import React from 'react';
import './ClassicsSection.css';

const ClassicsSection = () => {
    return (
        <section className="classics-section container-fluid px-3 py-5 border-bottom">
            <div className="mb-4">
                <span className="classics-label">WIRED CLASSICS</span>
            </div>

            <div className="row gx-5">
                <div className="col-lg-8 mb-4 mb-lg-0">
                    <div className="classics-image-wrapper bg-dark w-100 h-100" style={{ minHeight: '400px' }}>
                        {/* Placeholder for the large image */}
                    </div>
                </div>
                <div className="col-lg-4 d-flex flex-column justify-content-center">
                    <div className="classics-kicker mb-3">FORENSICS</div>
                    <h2 className="classics-headline mb-3">Framed for Murder by His Own DNA</h2>
                    <div className="classics-author mb-4">BY KATIE WORTH</div>
                    <p className="classics-blurb">
                        <span className="fst-italic text-secondary">Originally published April 2018:</span> We leave traces of our genetic material everywhere, even on things we've never touched. That got Lukis Anderson charged with a brutal crime he didn't commit.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ClassicsSection;
