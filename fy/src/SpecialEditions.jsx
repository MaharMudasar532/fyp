import React from "react";
import "./SpecialEditions.css";

const SpecialEditions = () => {
  return (
    <section className="special-editions">
      <div className="section-header">
        <div className="header-label">SPECIAL EDITIONS</div>
        <div className="horizontal-line"></div>
      </div>
      
      <div className="editions-grid">
        <article className="edition-card">
          <div className="edition-image">
            <img 
              src="https://via.placeholder.com/400x300/1e3a8a/FFFFFF?text=THE+WAR+MACHINE" 
              alt="The War Machine" 
            />
          </div>
          <h3 className="edition-title">THE WAR MACHINE</h3>
          <p className="edition-description">
            WIRED reports from the front lines, at home and abroad.
          </p>
        </article>

        <article className="edition-card">
          <div className="edition-image">
            <img 
              src="https://via.placeholder.com/400x300/000000/FFFFFF?text=Things+Fall+Apart" 
              alt="Things Fall Apart" 
            />
          </div>
          <h3 className="edition-title">Things Fall Apart</h3>
          <p className="edition-description">
            It's not enough to build things. You also have to tear them down. WIRED commissioned five stories about decommissioning, from EVs and internet cables to supercomputers and space stations.
          </p>
        </article>

        <article className="edition-card">
          <div className="edition-image">
            <img 
              src="https://via.placeholder.com/400x300/0891b2/FFFFFF?text=Winter+Olympics" 
              alt="Winter Olympics" 
            />
          </div>
          <h3 className="edition-title">The WIRED Guide to the 2026 Winter Olympic Games</h3>
          <p className="edition-description">
            Ice hockey, curling, influencers-the 2026 Winter Olympics promise to be the most talked about Games in recent memory. WIRED has all the news you need coming out of Milan and Cortina d'Ampezzo.
          </p>
        </article>

        <article className="edition-card">
          <div className="edition-image">
            <img 
              src="https://via.placeholder.com/400x300/dc2626/FFFFFF?text=Chinese+Century" 
              alt="Chinese Century" 
            />
          </div>
          <h3 className="edition-title">23 Ways You're Already Living in the Chinese Century</h3>
          <p className="edition-description">
            The robotics explosion. The energy revolution. The cultural takeover. It's everything you wanted for the United States-but done better in China.
          </p>
        </article>
      </div>
    </section>
  );
};

export default SpecialEditions;
