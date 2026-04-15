import React from "react";
import "./TheBigInterview.css";

const TheBigInterview = () => {
  return (
    <section className="the-big-interview">
      <div className="section-header">
        <div className="header-label">THE BIG INTERVIEW</div>
        <div className="horizontal-line"></div>
      </div>
      
      <div className="interview-grid">
        <article className="interview-card">
          <div className="interview-image">
            <img 
              src="https://via.placeholder.com/400x250/4A5568/FFFFFF?text=Interview+1" 
              alt="Interview 1" 
            />
          </div>
          <h3 className="interview-title">The Future of Artificial Intelligence</h3>
          <p className="interview-description">
            Leading AI researcher discusses the breakthrough technologies that will reshape our world in the coming decade.
          </p>
          <div className="interview-author">By Sarah Chen</div>
        </article>

        <article className="interview-card">
          <div className="interview-image">
            <img 
              src="https://via.placeholder.com/400x250/2D3748/FFFFFF?text=Interview+2" 
              alt="Interview 2" 
            />
          </div>
          <h3 className="interview-title">Climate Change: The Tipping Point</h3>
          <p className="interview-description">
            Environmental scientist reveals shocking data about our planet's future and what we must do now.
          </p>
          <div className="interview-author">By Michael Torres</div>
        </article>

        <article className="interview-card">
          <div className="interview-image">
            <img 
              src="https://via.placeholder.com/400x250/1A202C/FFFFFF?text=Interview+3" 
              alt="Interview 3" 
            />
          </div>
          <h3 className="interview-title">The Space Race Revolution</h3>
          <p className="interview-description">
            SpaceX CEO explains how commercial space travel will become accessible to everyone within five years.
          </p>
          <div className="interview-author">By Jennifer Liu</div>
        </article>

        <article className="interview-card">
          <div className="interview-image">
            <img 
              src="https://via.placeholder.com/400x250/374151/FFFFFF?text=Interview+4" 
              alt="Interview 4" 
            />
          </div>
          <h3 className="interview-title">Quantum Computing Breakthrough</h3>
          <p className="interview-description">
            Physicist discusses the quantum computer that could solve problems impossible for classical machines.
          </p>
          <div className="interview-author">By David Kumar</div>
        </article>
      </div>
    </section>
  );
};

export default TheBigInterview;
