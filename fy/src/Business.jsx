import React from "react";
import "./Business.css";

const Business = () => {
  return (
    <div className="business">
      <header className="business-header">
        <h1 className="business-title">Business</h1>
      </header>

      <div className="china-issue-section">
        <div className="section-header">
          <div className="header-label">THE CHINA ISSUE</div>
          <div className="horizontal-line"></div>
        </div>
      </div>

      <section className="business-content">
        <div className="circular-sections">
          <article className="circular-article">
            <div className="circular-image">
              <img 
                src="https://via.placeholder.com/120x120/FF6B6B/FFFFFF?text=POWER+PLAY" 
                alt="Power Play" 
              />
            </div>
            <h3 className="article-title">POWER PLAY</h3>
          </article>

          <article className="circular-article">
            <div className="circular-image">
              <img 
                src="https://via.placeholder.com/120x120/10B981/FFFFFF?text=LUCKY+SCOOP" 
                alt="Lucky Scoop" 
              />
            </div>
            <h3 className="article-title">LUCKY SCOOP</h3>
          </article>

          <article className="circular-article">
            <div className="circular-image">
              <img 
                src="https://via.placeholder.com/120x120/F59E0B/FFFFFF?text=HELLO+HUMANOID" 
                alt="Hello Humanoid" 
              />
            </div>
            <h3 className="article-title">HELLO HUMANOID</h3>
          </article>

          <article className="circular-article">
            <div className="circular-image">
              <img 
                src="https://via.placeholder.com/120x120/3B82F6/FFFFFF?text=SOFT+POWER" 
                alt="Soft Power" 
              />
            </div>
            <h3 className="article-title">SOFT POWER</h3>
          </article>

          <article className="circular-article">
            <div className="circular-image">
              <img 
                src="https://via.placeholder.com/120x120/DC2626/FFFFFF?text=MADE+IN+CHINA" 
                alt="Made in China" 
              />
            </div>
            <h3 className="article-title">MADE IN CHINA</h3>
          </article>
        </div>

        <div className="ai-liability-section">
          <div className="section-header">
            <div className="header-label">SPRINGFIELD SHOWDOWN</div>
            <div className="horizontal-line"></div>
          </div>
          <div className="ai-liability-content">
            <div className="ai-liability-image">
              <img 
                src="https://via.placeholder.com/300x200/FF6B6B/FFFFFF?text=AI+LIABILITY" 
                alt="AI Liability" 
              />
            </div>
            <div className="ai-liability-text">
              <h2>Anthropic Opposes the Extreme AI Liability Bill That OpenAI Backed</h2>
              <p>
                Anthropic and OpenAI are clashing over a proposed Illinois law that would let AI labs largely off the hook for mass deaths and financial disasters.
              </p>
            </div>
          </div>
        </div>

        <div className="backchannel-section">
          <div className="section-header">
            <div className="header-label">BACKCHANNEL</div>
            <div className="horizontal-line"></div>
          </div>
          <div className="backchannel-content">
            <article className="backchannel-article">
              <div className="backchannel-image">
                <img 
                  src="https://via.placeholder.com/300x200/FF6B6B/FFFFFF?text=AI+EXPERTS" 
                  alt="AI Experts" 
                />
              </div>
              <h3 className="backchannel-title">This Startup Wants You to Pay Up to Talk With AI Versions of Human Experts</h3>
              <p className="backchannel-description">
                Onix is launching a “Substack of bots,” where digital twins of health and wellness influencers dispense advice 24/7. And maybe hawk their products.
              </p>
              <p className="backchannel-author">STEVEN LEVY</p>
            </article>

            <article className="backchannel-article">
              <div className="backchannel-image">
                <img 
                  src="https://via.placeholder.com/300x200/10B981/FFFFFF?text=JFK+JR" 
                  alt="JFK Jr." 
                />
              </div>
              <h3 className="backchannel-title">John Perry Barlow, JFK Jr., and a Night of Grief I Can’t Forget</h3>
              <p className="backchannel-description">
                Watching Love Story brought back a surreal evening in 1994.
              </p>
              <p className="backchannel-author">STEVEN LEVY</p>
            </article>

            <article className="backchannel-article">
              <div className="backchannel-image">
                <img 
                  src="https://via.placeholder.com/300x200/F59E0B/FFFFFF?text=APPLE+100" 
                  alt="Apple 100" 
                />
              </div>
              <h3 className="backchannel-title">Apple Still Plans to Sell iPhones When It Turns 100</h3>
              <p className="backchannel-description">
                As the tech giant turns 50, WIRED spoke to executives about how they plan to win in the AI era.
              </p>
              <p className="backchannel-author">STEVEN LEVY</p>
            </article>

            <article className="backchannel-article">
              <div className="backchannel-image">
                <img 
                  src="https://via.placeholder.com/300x200/3B82F6/FFFFFF?text=PALANTIR" 
                  alt="Palantir" 
                />
              </div>
              <h3 className="backchannel-title">At Palantir’s Developer Conference, AI Is Built to Win Wars</h3>
              <p className="backchannel-description">
                As business soars, Palantir is doubling down on a vision of AI built for battlefield advantage—and attracting customers who agree.
              </p>
              <p className="backchannel-author">STEVEN LEVY</p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Business;
