import React from "react";
import "./Latest.css";

const Latest = () => {
  return (
    <section className="latest">
      <div className="section-header">
        <div className="header-label">LATEST</div>
        <div className="horizontal-line"></div>
      </div>
      
      <div className="latest-articles">
        <article className="latest-article">
          <div className="article-image">
            <img 
              src="https://via.placeholder.com/200x150/8B4513/FFFFFF?text=Camouflage" 
              alt="American Camouflage" 
            />
          </div>
          <div className="article-content">
            <div className="article-category">BLENDING IN</div>
            <h3 className="article-title">How American Camouflage Conquered World</h3>
            <div className="article-author">AVERY TRUFELMAN</div>
          </div>
        </article>

        <div className="article-divider"></div>

        <article className="latest-article">
          <div className="article-image">
            <img 
              src="https://via.placeholder.com/200x150/1E40AF/FFFFFF?text=Privacy" 
              alt="Body Privacy" 
            />
          </div>
          <div className="article-content">
            <div className="article-category">BOOK EXCERPT</div>
            <h3 className="article-title">Your Body Is Betraying Your Right to Privacy</h3>
            <div className="article-author">ANDREW GUTHRIE FERGUSON</div>
          </div>
        </article>

        <div className="article-divider"></div>

        <article className="latest-article">
          <div className="article-image">
            <img 
              src="https://via.placeholder.com/200x150/DC2626/FFFFFF?text=ICE+Hiding" 
              alt="Hiding from ICE" 
            />
          </div>
          <div className="article-content">
            <div className="article-category">UNSAFE HOUSE</div>
            <h3 className="article-title">'Get Down! Get Down! They're Gonna See Us!': Six Months of Hiding From ICE</h3>
            <div className="article-author">MADDY CROWELL</div>
          </div>
        </article>

        <div className="article-divider"></div>

        <article className="latest-article">
          <div className="article-image">
            <img 
              src="https://via.placeholder.com/200x150/DC2626/FFFFFF?text=Scissors" 
              alt="Scissors" 
            />
          </div>
          <div className="article-content">
            <div className="article-category">THE CUT</div>
            <h3 className="article-title">Don't Listen to Anyone Who Thinks Secession Will Solve Anything</h3>
            <div className="article-author">RYAN D. GRIFFITHS</div>
          </div>
        </article>

        <div className="article-divider"></div>

        <article className="latest-article">
          <div className="article-image">
            <img 
              src="https://via.placeholder.com/200x150/1E40AF/FFFFFF?text=AI+Warfare" 
              alt="AI Warfare" 
            />
          </div>
          <div className="article-content">
            <div className="article-category">BOOK EXCERPT</div>
            <h3 className="article-title">Meet the Gods of AI Warfare</h3>
            <div className="article-author">KATRINA MANSON</div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Latest;
