import React from "react";
import "./TheBigStory.css";
import SpecialEditions from "./SpecialEditions";
import Latest from "./Latest";

const TheBigStory = () => {
  return (
    <div className="the-big-story">
      <header className="big-story-header">
        <h1 className="big-story-title">The Big Story</h1>
        <p className="big-story-subtitle">
          WIRED's most ambitious, future-defining features from our favorite (human) writers.
        </p>
      </header>

      <section className="newsletter-section">
        <div className="newsletter-content">
          <h2 className="newsletter-title">The Big Story Newsletter: AI Could Never</h2>
          <button className="signup-btn">SIGN UP NOW</button>
        </div>
      </section>

      <main className="big-story-main">
        <div className="content-grid">
          {/* Left Column - Main Featured Article */}
          <article className="main-article">
            <div className="article-image-container">
              <div className="snake-overlay">
                <img 
                  src="https://via.placeholder.com/800x600/8B0000/FFFFFF?text=Snake+Enclosure+Background" 
                  alt="Snake enclosure background" 
                  className="background-image"
                />
                <div className="snake-head-shape"></div>
                <img 
                  src="https://via.placeholder.com/300x200/FFD700/000000?text=Hand" 
                  alt="Hand" 
                  className="hand-image"
                />
              </div>
            </div>
            <div className="article-content">
              <span className="category death-rattle">DEATH RATTLE</span>
              <h2 className="article-title">
                Snake Bros Keep Getting Bitten by Their Lethal Pets. Only Zoos Can Save Them
              </h2>
              <p className="article-excerpt">
                When venomous reptile enthusiasts are envenomated by their own collections, emergency rooms often turn to the experts at local zoos for life-saving antivenom.
              </p>
              <div className="article-meta">
                <span className="author">By Matt Simon</span>
                <span className="date">April 8, 2026</span>
              </div>
            </div>
          </article>

          {/* Right Column - Two Articles */}
          <div className="right-column">
            {/* Top Article */}
            <article className="side-article">
              <div className="article-image">
                <img 
                  src="https://via.placeholder.com/400x250/4A5568/FFFFFF?text=Man+at+Computer" 
                  alt="Man at computer" 
                />
              </div>
              <div className="article-content">
                <span className="category frozen-out">FROZEN OUT</span>
                <h3 className="article-title">
                  Opposing ICE Might Save the Country. It Could Also Ruin Your Life
                </h3>
                <div className="article-meta">
                  <span className="author">BRENDAN I. KOERNER</span>
                </div>
              </div>
            </article>

            {/* Bottom Article */}
            <article className="side-article">
              <div className="article-image">
                <img 
                  src="https://via.placeholder.com/400x250/2D3748/FFFFFF?text=Off-Road+Vehicles" 
                  alt="Off-road vehicles" 
                />
              </div>
              <div className="article-content">
                <span className="category">GEAR</span>
                <h3 className="article-title">
                  The Best Off-Road Vehicles for Extreme Terrain
                </h3>
                <div className="article-meta">
                  <span className="author">By Alex Robinson</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </main>

      <SpecialEditions />
      <Latest />

      <section className="big-story-articles">
        <article className="big-story-article">
          <div className="article-image">
            <img 
              src="https://via.placeholder.com/200x150/DC2626/FFFFFF?text=Gaza+Death+Certificate" 
              alt="Gaza Death Certificate" 
            />
          </div>
          <div className="article-content">
            <div className="article-category">PAPERLESS TRAIL</div>
            <h3 className="article-title">What Happens When You Can't Get a Death Certificate in Gaza</h3>
            <div className="article-author">MAHMOUD MUSHTAHA</div>
          </div>
        </article>

        <div className="article-divider"></div>

        <article className="big-story-article">
          <div className="article-image">
            <img 
              src="https://via.placeholder.com/200x150/1E40AF/FFFFFF?text=AI+Agent" 
              alt="AI Agent" 
            />
          </div>
          <div className="article-content">
            <div className="article-category">OFF PLATFORM</div>
            <h3 className="article-title">My AI Agent 'Cofounder' Conquered LinkedIn. Then It Got Banned</h3>
            <div className="article-author">EVAN RATLIFF</div>
          </div>
        </article>

        <div className="article-divider"></div>

        <article className="big-story-article">
          <div className="article-image">
            <img 
              src="https://via.placeholder.com/200x150/000000/FFFFFF?text=Epstein+Files" 
              alt="Epstein Files" 
            />
          </div>
          <div className="article-content">
            <div className="article-category">EPSTEIN FILES</div>
            <h3 className="article-title">He Built Definitive Epstein Database—and It Consumed His Life</h3>
            <div className="article-author">RYAN BILLER</div>
          </div>
        </article>

        <div className="article-divider"></div>

        <article className="big-story-article">
          <div className="article-image">
            <img 
              src="https://via.placeholder.com/200x150/4682B4/FFFFFF?text=Crypto+Real+Estate" 
              alt="Crypto Real Estate" 
            />
          </div>
          <div className="article-content">
            <div className="article-category">BOARDED UP</div>
            <h3 className="article-title">Two Literal Crypto Bros Built a Real Estate Empire. Then Homes Started to Fall Apart</h3>
            <div className="article-author">JOEL KHALILI</div>
          </div>
        </article>

        <div className="article-divider"></div>

        <article className="big-story-article">
          <div className="article-image">
            <img 
              src="https://via.placeholder.com/200x150/0F766E/FFFFFF?text=OpenAI+Claude" 
              alt="OpenAI Claude" 
            />
          </div>
          <div className="article-content">
            <div className="article-category">SPRINT MODE</div>
            <h3 className="article-title">Inside OpenAI's Race to Catch Up to Claude Code</h3>
            <div className="article-author">MAXWELL ZEFF</div>
          </div>
        </article>
      </section>
    </div>
  );
};

export default TheBigStory;
