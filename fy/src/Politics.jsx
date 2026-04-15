import React from "react";
import { Link } from "react-router-dom";
import "./Politics.css";
import Footer from "./Footer";

const Politics = () => {
  return (
    <>
      {/* HEADER */}
      <header className="wired-header border-bottom">
        <div className="container-fluid px-3">
          <div className="d-flex align-items-center justify-content-between py-2">
            <div className="d-flex align-items-center gap-3">
              <button
                className="btn p-0 border-0 rounded-0 wired-menu-btn"
                type="button"
                aria-label="Open menu"
              >
                <span className="wired-menu-line d-block mb-1" />
                <span className="wired-menu-line d-block mb-1" />
                <span className="wired-menu-line d-block" />
              </button>

              <Link
                to="/"
                className="d-flex align-items-center text-decoration-none"
              >
                <div className="wired-logo d-flex">
                  <span className="wired-logo-box">W</span>
                  <span className="wired-logo-box">I</span>
                  <span className="wired-logo-box">R</span>
                  <span className="wired-logo-box">E</span>
                  <span className="wired-logo-box">D</span>
                </div>
              </Link>
            </div>

            <nav className="d-none d-lg-block">
              <ul className="nav wired-nav">
                <li className="nav-item">
                  <Link to="/security" className="nav-link px-2">
                    SECURITY
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/politics" className="nav-link px-2">
                    POLITICS
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/big-story" className="nav-link px-2">
                    THE BIG STORY
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/business" className="nav-link px-2">
                    BUSINESS
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/science" className="nav-link px-2">
                    SCIENCE
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/culture" className="nav-link px-2">
                    CULTURE
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/reviews" className="nav-link px-2">
                    REVIEWS
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="d-flex align-items-center gap-3">
              <button
                className="btn p-0 border-0 rounded-circle wired-profile-btn"
                type="button"
                aria-label="Profile"
              >
                <span className="wired-profile-icon" />
              </button>

              <a href="#" className="text-uppercase wired-link fw-semibold">
                Newsletters
              </a>
              <a
                href="#"
                className="text-uppercase wired-link wired-subscribe fw-semibold"
              >
                Subscribe
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* POLITICS PAGE CONTENT */}
      <main className="politics-main">
        <div className="container-fluid px-3 py-5">
          <h1 className="politics-title mb-5">Politics</h1>

          {/* POLICY SECTION */}
          <section className="policy-section">
            <div className="section-header-wrapper">
              <div className="section-header-box">POLICY</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="row g-4 mt-4">
              {/* Article 1 */}
              <div className="col-lg-3 col-md-6">
                <article className="policy-card">
                  <div className="policy-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="Life in Cuba Under Trump's Pressure Campaign"
                      className="policy-image"
                    />
                  </div>
                  <div className="policy-content">
                    <h3 className="policy-title">
                      Life in Cuba Under Trump's Pressure Campaign: No Electricity, No Oil, and Impossible Choices
                    </h3>
                    <p className="policy-excerpt">
                      As the United States takes new steps against the regime that has ruled the island since 1959, the Cuban people face 20-hour blackouts, decreased internet access, and shortages of basic supplies.
                    </p>
                    <span className="policy-author">ABRAHAM JIMÉNEZ ENDA</span>
                  </div>
                </article>
              </div>

              {/* Article 2 */}
              <div className="col-lg-3 col-md-6">
                <article className="policy-card">
                  <div className="policy-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="Narco-Submarine Carrying 4 Tons of Cocaine"
                      className="policy-image"
                    />
                  </div>
                  <div className="policy-content">
                    <h3 className="policy-title">
                      'Narco-Submarine' Carrying 4 Tons of Cocaine Captured by Mexico's Navy
                    </h3>
                    <p className="policy-excerpt">
                      Following increased surveillance and patrols of routes used by transnational drug-trafficking networks, Mexican authorities have seized approximately 10 tons of cocaine in the past week alone.
                    </p>
                    <span className="policy-author">FERNANDA GONZÁLEZ</span>
                  </div>
                </article>
              </div>

              {/* Article 3 */}
              <div className="col-lg-3 col-md-6">
                <article className="policy-card">
                  <div className="policy-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="DHS Single Search Engine"
                      className="policy-image"
                    />
                  </div>
                  <div className="policy-content">
                    <h3 className="policy-title">
                      DHS Wants a Single Search Engine to Flag Faces and Fingerprints Across Agencies
                    </h3>
                    <p className="policy-excerpt">
                      Homeland Security aims to combine its face and fingerprint systems into one biometric platform—after dismantling centralized privacy reviews and key limits on face recognition.
                    </p>
                    <span className="policy-author">DELL CAMERON</span>
                  </div>
                </article>
              </div>

              {/* Article 4 */}
              <div className="col-lg-3 col-md-6">
                <article className="policy-card">
                  <div className="policy-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="ICE Metadata Detention Center"
                      className="policy-image"
                    />
                  </div>
                  <div className="policy-content">
                    <h3 className="policy-title">
                      Metadata Exposes Authors of ICE's 'Mega' Detention Center Plans
                    </h3>
                    <p className="policy-excerpt">
                      Comments and other data left on a PDF detailing Homeland Security's proposal to build 'mega' detention and processing centers reveal the personnel involved in its creation.
                    </p>
                    <span className="policy-author">MADDY VARNER</span>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* DISINFORMATION SECTION */}
          <section className="disinformation-section mt-5 pt-4">
            <div className="section-header-wrapper">
              <div className="section-header-box">DISINFORMATION</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="row g-4 mt-4">
              {/* Article 1 */}
              <div className="col-lg-3 col-md-6">
                <article className="disinfo-card">
                  <div className="disinfo-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="X Is Drowning in Disinformation"
                      className="disinfo-image"
                    />
                  </div>
                  <div className="disinfo-content">
                    <h3 className="disinfo-title">
                      X Is Drowning in Disinformation Following US and Israeli Attack on Iran
                    </h3>
                    <p className="disinfo-excerpt">
                      WIRED has reviewed hundreds of posts on X that promote misleading claims about the locations and scale of the attack.
                    </p>
                    <span className="disinfo-author">DAVID GILBERT</span>
                  </div>
                </article>
              </div>

              {/* Article 2 */}
              <div className="col-lg-3 col-md-6">
                <article className="disinfo-card">
                  <div className="disinfo-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="Venezuela Information Networks"
                      className="disinfo-image"
                    />
                  </div>
                  <div className="disinfo-content">
                    <h3 className="disinfo-title">
                      The Information Networks That Connect Venezuelans in Uncertain Times
                    </h3>
                    <p className="disinfo-excerpt">
                      The people of Venezuela have spent years learning resilience in the face of censorship, disinformation, and repression. They now rely on those tools more than ever.
                    </p>
                    <span className="disinfo-author">LISSETH BOON</span>
                  </div>
                </article>
              </div>

              {/* Article 3 */}
              <div className="col-lg-3 col-md-6">
                <article className="disinfo-card">
                  <div className="disinfo-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="Border Patrol Shooting Campaign"
                      className="disinfo-image"
                    />
                  </div>
                  <div className="disinfo-content">
                    <h3 className="disinfo-title">
                      The Instant Smear Campaign Against Border Patrol Shooting Victim Alex Pretti
                    </h3>
                    <p className="disinfo-excerpt">
                      Within minutes of the shooting, the Trump administration and right-wing influencers began disparaging the man shot by a federal immigration officer on Saturday in Minneapolis.
                    </p>
                    <span className="disinfo-author">DAVID GILBERT</span>
                  </div>
                </article>
              </div>

              {/* Article 4 */}
              <div className="col-lg-3 col-md-6">
                <article className="disinfo-card">
                  <div className="disinfo-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="AI-Powered Disinformation"
                      className="disinfo-image"
                    />
                  </div>
                  <div className="disinfo-content">
                    <h3 className="disinfo-title">
                      AI-Powered Disinformation Swarms Are Coming for Democracy
                    </h3>
                    <p className="disinfo-excerpt">
                      Advances in artificial intelligence are creating a perfect storm for those seeking to spread disinformation at unprecedented speed and scale. And it's virtually impossible to detect.
                    </p>
                    <span className="disinfo-author">DAVID GILBERT</span>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* EXTREMISM SECTION */}
          <section className="extremism-section mt-5 pt-4">
            <div className="section-header-wrapper">
              <div className="section-header-box">EXTREMISM</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="row g-4 mt-4">
              {/* Article 1 */}
              <div className="col-lg-3 col-md-6">
                <article className="extremism-card">
                  <div className="extremism-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="Senators Want Extremism Researchers"
                      className="extremism-image"
                    />
                  </div>
                  <div className="extremism-content">
                    <h3 className="extremism-title">
                      Senators Want Extremism Researchers to Surrender Documents Linked to Right-Wing Grudges
                    </h3>
                    <p className="extremism-excerpt">
                      The Senate homeland security committee's chair has asked researchers to turn over troves of documents related to the January 6 attack, vaccines, and more, according to a letter reviewed by WIRED.
                    </p>
                    <span className="extremism-author">ALI WINSTON</span>
                  </div>
                </article>
              </div>

              {/* Article 2 */}
              <div className="col-lg-3 col-md-6">
                <article className="extremism-card">
                  <div className="extremism-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="An Anarchist's Conviction"
                      className="extremism-image"
                    />
                  </div>
                  <div className="extremism-content">
                    <h3 className="extremism-title">
                      An Anarchist's Conviction Offers a Grim Foreshadowing of Trump's War on the 'Left'
                    </h3>
                    <p className="extremism-excerpt">
                      As the Trump administration ramps up its targeting of left-leaning people and groups, the prosecution and harsh sentencing of Casey Goonan may provide a glimpse of things to come.
                    </p>
                    <span className="extremism-author">ALI WINSTON</span>
                  </div>
                </article>
              </div>

              {/* Article 3 */}
              <div className="col-lg-3 col-md-6">
                <article className="extremism-card">
                  <div className="extremism-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="Elon Musk Eye to UK"
                      className="extremism-image"
                    />
                  </div>
                  <div className="extremism-content">
                    <h3 className="extremism-title">
                      Elon Musk Has Turned His Eye to the UK
                    </h3>
                    <p className="extremism-excerpt">
                      Musk posted nonstop at the beginning of the year about British politics, until his focus was consumed by DOGE. Now he's back.
                    </p>
                    <span className="extremism-author">DAVID GILBERT</span>
                  </div>
                </article>
              </div>

              {/* Article 4 */}
              <div className="col-lg-3 col-md-6">
                <article className="extremism-card">
                  <div className="extremism-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="Conspiracy Conference Rural Ireland"
                      className="extremism-image"
                    />
                  </div>
                  <div className="extremism-content">
                    <h3 className="extremism-title">
                      At a Conspiracy Conference in Rural Ireland, Charlie Kirk Was the Star
                    </h3>
                    <p className="extremism-excerpt">
                      The increasingly tight links between far-right groups in the US and Europe were on full display at the Rebels Across the Pond conference in Ireland.
                    </p>
                    <span className="extremism-author">DAVID GILBERT</span>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* GLOBAL ELECTIONS SECTION */}
          <section className="global-elections-section mt-5 pt-4">
            <div className="section-header-wrapper">
              <div className="section-header-box">GLOBAL ELECTIONS</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="row g-4 mt-4">
              {/* Article 1 */}
              <div className="col-lg-3 col-md-6">
                <article className="elections-card">
                  <div className="elections-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="Pro-AI Super PACs"
                      className="elections-image"
                    />
                  </div>
                  <div className="elections-content">
                    <h3 className="elections-title">
                      Pro-AI Super PACs Are Already All In on the Midterms
                    </h3>
                    <p className="elections-excerpt">
                      Silicon Valley's battle against AI regulation is already shaping the next US election cycle.
                    </p>
                    <span className="elections-author">MAXWELL ZEFF</span>
                  </div>
                </article>
              </div>

              {/* Article 2 */}
              <div className="col-lg-3 col-md-6">
                <article className="elections-card">
                  <div className="elections-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="Nepal Leader Discord"
                      className="elections-image"
                    />
                  </div>
                  <div className="elections-content">
                    <h3 className="elections-title">
                      The Inside Story of How Gen Z Toppled Nepal's Leader and Chose a New One on Discord
                    </h3>
                    <p className="elections-excerpt">
                      The revolution started on social media. It ended with protests, violence, and an online poll to pick the new prime minister.
                    </p>
                    <span className="elections-author">TULSI RAUNIYAR</span>
                  </div>
                </article>
              </div>

              {/* Article 3 */}
              <div className="col-lg-3 col-md-6">
                <article className="elections-card">
                  <div className="elections-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="Republican Election Infrastructure"
                      className="elections-image"
                    />
                  </div>
                  <div className="elections-content">
                    <h3 className="elections-title">
                      One Republican Now Controls a Huge Chunk of US Election Infrastructure
                    </h3>
                    <p className="elections-excerpt">
                      Former GOP operative Scott Leiendecker just bought Dominion Voting Systems, giving him ownership of voting systems used in 27 states. Election experts don't know what to think.
                    </p>
                    <span className="elections-author">KIM ZETTER</span>
                  </div>
                </article>
              </div>

              {/* Article 4 */}
              <div className="col-lg-3 col-md-6">
                <article className="elections-card">
                  <div className="elections-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="US Election Security Watchdog"
                      className="elections-image"
                    />
                  </div>
                  <div className="elections-content">
                    <h3 className="elections-title">
                      Top US Election Security Watchdog Forced to Stop Election Security Work
                    </h3>
                    <p className="elections-excerpt">
                      The US Cybersecurity and Infrastructure Security Agency has frozen efforts to aid states in securing elections, according to an internal memo viewed by WIRED.
                    </p>
                    <span className="elections-author">ERIC GELLER</span>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* POLITICS NEWS SECTION */}
          <section className="politics-news-section mt-5 pt-4">
            <div className="section-header-wrapper">
              <div className="section-header-box">POLITICS NEWS</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="row g-4 mt-4">
              {/* Article 1 */}
              <div className="col-lg-3 col-md-6">
                <article className="news-card">
                  <div className="news-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="What Happens If Iran Shuts Down the Strait of Hormuz"
                      className="news-image"
                    />
                  </div>
                  <div className="news-content">
                    <h3 className="news-title">
                      What Happens If Iran Shuts Down the Strait of Hormuz?
                    </h3>
                    <p className="news-excerpt">
                      The Strait of Hormuz is one of the most sensitive pressure points in the global economy. Conflict in Iran could put it at risk indefinitely.
                    </p>
                    <span className="news-author">CARLA SERTIN</span>
                  </div>
                </article>
              </div>

              {/* Article 2 */}
              <div className="col-lg-3 col-md-6">
                <article className="news-card">
                  <div className="news-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="Uncanny Valley Pentagon"
                      className="news-image"
                    />
                  </div>
                  <div className="news-content">
                    <h3 className="news-title">
                      Uncanny Valley: Pentagon vs. 'Woke' Anthropic, Agentic vs. Mimetic, and Trump vs. State of the Union
                    </h3>
                    <p className="news-excerpt">
                      Our hosts unpack the news of the week, starting with the ongoing feud between Anthropic and the Pentagon. Plus: All you need to know about TAT-8 and undersea cables.
                    </p>
                    <span className="news-author">BRIAN BARRETT, ZOË SCHIFFER, AND LEAH FEIGER</span>
                  </div>
                </article>
              </div>

              {/* Article 3 */}
              <div className="col-lg-3 col-md-6">
                <article className="news-card">
                  <div className="news-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="MAGA Epstein Files"
                      className="news-image"
                    />
                  </div>
                  <div className="news-content">
                    <h3 className="news-title">
                      MAGA Is Raging Over the Epstein Files. But They're Not Mad at Donald Trump
                    </h3>
                    <p className="news-excerpt">
                      Trump supporters are angry at the lack of arrests after the latest Epstein file dump but have targeted their ire at Kash Patel, Pam Bondi, and Steve Bannon rather than the president.
                    </p>
                    <span className="news-author">DAVID GILBERT</span>
                  </div>
                </article>
              </div>

              {/* Article 4 */}
              <div className="col-lg-3 col-md-6">
                <article className="news-card">
                  <div className="news-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x300"
                      alt="Jeffrey Epstein CBP Agents"
                      className="news-image"
                    />
                  </div>
                  <div className="news-content">
                    <h3 className="news-title">
                      Jeffrey Epstein's Ties to CBP Agents Sparked a DOJ Probe
                    </h3>
                    <p className="news-excerpt">
                      Documents say customs officers in the US Virgin Islands had friendly relationships with Epstein years after his 2008 conviction, showing how the infamous sex offender tried to cultivate allies.
                    </p>
                    <span className="news-author">MADDY VARNER</span>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* LATEST SECTION */}
          <section className="latest-section mt-5 pt-4">
            <div className="section-header-wrapper">
              <div className="section-header-box">LATEST</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="latest-articles mt-4">
              {/* Article 1 */}
              <article className="latest-article">
                <div className="latest-article-wrapper">
                  <div className="latest-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="White House Staffer Pro-Trump Account"
                      className="latest-image"
                    />
                  </div>
                  <div className="latest-content">
                    <span className="latest-category">CLEAN OPSEC</span>
                    <h3 className="latest-title">
                      A White House Staffer Appears to Run Massive Pro-Trump X Account
                    </h3>
                    <span className="latest-author">MAKENA KELLY</span>
                  </div>
                </div>
                <div className="latest-divider"></div>
              </article>

              {/* Article 2 */}
              <article className="latest-article">
                <div className="latest-article-wrapper">
                  <div className="latest-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Trump Jr Private DC Club"
                      className="latest-image"
                    />
                  </div>
                  <div className="latest-content">
                    <span className="latest-category">CLUB TRUMP</span>
                    <h3 className="latest-title">
                      Donald Trump Jr.'s Private DC Club Has Mysterious Ties to an Ex-Cop With a Controversial Past
                    </h3>
                    <span className="latest-author">KATE KNIBBS</span>
                  </div>
                </div>
                <div className="latest-divider"></div>
              </article>

              {/* Article 3 */}
              <article className="latest-article">
                <div className="latest-article-wrapper">
                  <div className="latest-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="DHS Palantir Billion Dollar Tab"
                      className="latest-image"
                    />
                  </div>
                  <div className="latest-content">
                    <span className="latest-category">EYE OF SAURON</span>
                    <h3 className="latest-title">
                      DHS Opens a Billion-Dollar Tab With Palantir
                    </h3>
                    <span className="latest-author">MAKENA KELLY</span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* FEATURED ARTICLES SECTION */}
          <section className="featured-articles-section mt-5 pt-4">
            <div className="featured-articles">
              {/* Article 1 */}
              <article className="featured-article">
                <div className="featured-article-wrapper">
                  <div className="featured-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Narco-Submarine Cocaine"
                      className="featured-image"
                    />
                  </div>
                  <div className="featured-content">
                    <span className="featured-category">CROSSING A LINE</span>
                    <h3 className="featured-title">
                      'Narco-Submarine' Carrying 4 Tons of Cocaine Captured by Mexico's Navy
                    </h3>
                    <span className="featured-author">FERNANDA GONZALEZ</span>
                  </div>
                </div>
                <div className="featured-divider"></div>
              </article>

              {/* Article 2 */}
              <article className="featured-article">
                <div className="featured-article-wrapper">
                  <div className="featured-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="DHS Search Engine"
                      className="featured-image"
                    />
                  </div>
                  <div className="featured-content">
                    <span className="featured-category">THERE CAN BE ONLY ONE</span>
                    <h3 className="featured-title">
                      DHS Wants a Single Search Engine to Flag Faces and Fingerprints Across Agencies
                    </h3>
                    <span className="featured-author">BELL CAMERON</span>
                  </div>
                </div>
                <div className="featured-divider"></div>
              </article>

              {/* Article 3 */}
              <article className="featured-article">
                <div className="featured-article-wrapper">
                  <div className="featured-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="ICE Detention Center"
                      className="featured-image"
                    />
                  </div>
                  <div className="featured-content">
                    <span className="featured-category">CLEAN OPSEC</span>
                    <h3 className="featured-title">
                      Metadata Exposes Authors of ICE's 'Mega' Detention Center Plans
                    </h3>
                    <span className="featured-author">MADDY VARNER</span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* MUST READ SECTION */}
          <section className="must-read-section mt-5 pt-4">
            <div className="must-read-articles">
              {/* Article 1 */}
              <article className="must-read-article">
                <div className="must-read-article-wrapper">
                  <div className="must-read-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Jeffrey Epstein CBP"
                      className="must-read-image"
                    />
                  </div>
                  <div className="must-read-content">
                    <span className="must-read-category">PALLING AROUND</span>
                    <h3 className="must-read-title">
                      Jeffrey Epstein's Ties to CBP Agents Sparked a DOJ Probe
                    </h3>
                    <span className="must-read-author">MADDY VARNER</span>
                  </div>
                </div>
                <div className="must-read-divider"></div>
              </article>

              {/* Article 2 */}
              <article className="must-read-article">
                <div className="must-read-article-wrapper">
                  <div className="must-read-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Trump Jr DC Club"
                      className="must-read-image"
                    />
                  </div>
                  <div className="must-read-content">
                    <span className="must-read-category">CLUB TRUMP</span>
                    <h3 className="must-read-title">
                      Donald Trump Jr.'s Private DC Club Has Mysterious Ties to an Ex-Cop With a Controversial Past
                    </h3>
                    <span className="must-read-author">KATE KNIBBS</span>
                  </div>
                </div>
                <div className="must-read-divider"></div>
              </article>

              {/* Article 3 */}
              <article className="must-read-article">
                <div className="must-read-article-wrapper">
                  <div className="must-read-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="DHS Palantir"
                      className="must-read-image"
                    />
                  </div>
                  <div className="must-read-content">
                    <span className="must-read-category">EYE OF SAURON</span>
                    <h3 className="must-read-title">
                      DHS Opens a Billion-Dollar Tab With Palantir
                    </h3>
                    <span className="must-read-author">MAKENA KELLY</span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* HOMELAND & IMMIGRATION SECTION */}
          <section className="homeland-immigration-section mt-5 pt-4">
            <div className="d-flex align-items-center mb-4">
              <div className="section-header-box">HOMELAND & IMMIGRATION</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="homeland-articles mt-4">
              {/* Article 1 */}
              <article className="homeland-article">
                <div className="homeland-article-wrapper">
                  <div className="homeland-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Burnt Hair Evie Magazine"
                      className="homeland-image"
                    />
                  </div>
                  <div className="homeland-content">
                    <span className="homeland-category">INNER LOOP</span>
                    <h3 className="homeland-title">
                      Burnt Hair and Soft Power: A Night Out With Evie Magazine
                    </h3>
                    <span className="homeland-author">LEAH FEIGER</span>
                  </div>
                </div>
                <div className="homeland-divider"></div>
              </article>

              {/* Article 2 */}
              <article className="homeland-article">
                <div className="homeland-article-wrapper">
                  <div className="homeland-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="ICE Agents Homeland Security Forum"
                      className="homeland-image"
                    />
                  </div>
                  <div className="homeland-content">
                    <span className="homeland-category">ICE ONLINE</span>
                    <h3 className="homeland-title">
                      Inside the Homeland Security Forum Where ICE Agents Talk Shit About Other Agents
                    </h3>
                    <span className="homeland-author">VITTORIA ELLIOTT</span>
                  </div>
                </div>
                <div className="homeland-divider"></div>
              </article>

              {/* Article 3 */}
              <article className="homeland-article">
                <div className="homeland-article-wrapper">
                  <div className="homeland-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Social Security Workers ICE"
                      className="homeland-image"
                    />
                  </div>
                  <div className="homeland-content">
                    <span className="homeland-category">ICE TAKES AMERICA</span>
                    <h3 className="homeland-title">
                      Social Security Workers Are Being Told to Hand Over Appointment Details to ICE
                    </h3>
                    <span className="homeland-author">ZOE SCHIFFER, VITTORIA ELLIOTT, AND LEAH FEIGER</span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* INVESTIGATIONS SECTION */}
          <section className="investigations-section mt-5 pt-4">
            <div className="d-flex align-items-center mb-4">
              <div className="section-header-box">INVESTIGATIONS</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="investigations-articles mt-4">
              {/* Article 1 */}
              <article className="investigations-article">
                <div className="investigations-article-wrapper">
                  <div className="investigations-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Elon Musk X Iran Sanctions"
                      className="investigations-image"
                    />
                  </div>
                  <div className="investigations-content">
                    <span className="investigations-category">EYES ON IRAN</span>
                    <h3 className="investigations-title">
                      Elon Musk's X Appears to Be Violating US Sanctions by Selling Premium Accounts to Iranian Leaders
                    </h3>
                    <span className="investigations-author">DAVID GILBERT</span>
                  </div>
                </div>
                <div className="investigations-divider"></div>
              </article>

              {/* Article 2 */}
              <article className="investigations-article">
                <div className="investigations-article-wrapper">
                  <div className="investigations-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="ICE Court System Minnesota"
                      className="investigations-image"
                    />
                  </div>
                  <div className="investigations-content">
                    <span className="investigations-category">STRESS TEST</span>
                    <h3 className="investigations-title">
                      ICE Is Crashing the US Court System in Minnesota
                    </h3>
                    <span className="investigations-author">MADDY VARNER</span>
                  </div>
                </div>
                <div className="investigations-divider"></div>
              </article>

              {/* Article 3 */}
              <article className="investigations-article">
                <div className="investigations-article-wrapper">
                  <div className="investigations-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="ICE Expansion Dark"
                      className="investigations-image"
                    />
                  </div>
                  <div className="investigations-content">
                    <span className="investigations-category">INNER LOOP</span>
                    <h3 className="investigations-title">
                      The ICE Expansion Won't Happen in the Dark
                    </h3>
                    <span className="investigations-author">BRIAN BARRETT</span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* AGENCY ACCOUNTABILITY SECTION */}
          <section className="agency-accountability-section mt-5 pt-4">
            <div className="d-flex align-items-center mb-4">
              <div className="section-header-box">AGENCY ACCOUNTABILITY</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="agency-articles mt-4">
              {/* Article 1 */}
              <article className="agency-article">
                <div className="agency-article-wrapper">
                  <div className="agency-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="ICE Expanding Across US"
                      className="agency-image"
                    />
                  </div>
                  <div className="agency-content">
                    <span className="agency-category">ICE TAKES AMERICA</span>
                    <h3 className="agency-title">
                      ICE Is Expanding Across the US at Breakneck Speed. Here's Where It's Going Next
                    </h3>
                    <span className="agency-author">LEAH FEIGER</span>
                  </div>
                </div>
                <div className="agency-divider"></div>
              </article>

              {/* Article 2 */}
              <article className="agency-article">
                <div className="agency-article-wrapper">
                  <div className="agency-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="ICE Agent Dragging Case Renee Good"
                      className="agency-image"
                    />
                  </div>
                  <div className="agency-content">
                    <span className="agency-category">TURNOVERS</span>
                    <h3 className="agency-title">
                      ICE Agent's 'Dragging' Case May Help Expose Evidence in Renee Good Shooting
                    </h3>
                    <span className="agency-author">DELL CAMERON</span>
                  </div>
                </div>
                <div className="agency-divider"></div>
              </article>

              {/* Article 3 */}
              <article className="agency-article">
                <div className="agency-article-wrapper">
                  <div className="agency-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="RFK Jr Autism Panel"
                      className="agency-image"
                    />
                  </div>
                  <div className="agency-content">
                    <span className="agency-category">DEMOLITION JOB</span>
                    <h3 className="agency-title">
                      RFK Jr.'s Picks for a Key Autism Panel Include Advocates for Bizarre Theories
                    </h3>
                    <span className="agency-author">DAVID GILBERT</span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* INTERNATIONAL PERSPECTIVES SECTION */}
          <section className="international-perspectives-section mt-5 pt-4">
            <div className="d-flex align-items-center mb-4">
              <div className="section-header-box">INTERNATIONAL PERSPECTIVES</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="international-articles mt-4">
              {/* Article 1 */}
              <article className="international-article">
                <div className="international-article-wrapper">
                  <div className="international-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="ICE Forum Agents Jobs"
                      className="international-image"
                    />
                  </div>
                  <div className="international-content">
                    <span className="international-category">INNER LOOP</span>
                    <h3 className="international-title">
                      Inside the ICE Forum Where Agents Complain About Their Jobs
                    </h3>
                    <span className="international-author">VITTORIA ELLIOTT</span>
                  </div>
                </div>
                <div className="international-divider"></div>
              </article>

              {/* Article 2 */}
              <article className="international-article">
                <div className="international-article-wrapper">
                  <div className="international-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Republicans Fraud Allegations California"
                      className="international-image"
                    />
                  </div>
                  <div className="international-content">
                    <span className="international-category">UP NEXT</span>
                    <h3 className="international-title">
                      Republicans Are All In on Boosting Fraud Allegations in California
                    </h3>
                    <span className="international-author">MAKENA KELLY</span>
                  </div>
                </div>
                <div className="international-divider"></div>
              </article>

              {/* Article 3 */}
              <article className="international-article">
                <div className="international-article-wrapper">
                  <div className="international-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="ICE Qatar Olympic Security Italy"
                      className="international-image"
                    />
                  </div>
                  <div className="international-content">
                    <span className="international-category">2B26 WINTER OLYMPICS</span>
                    <h3 className="international-title">
                      ICE and Qatari Security Forces at the Winter Olympics Put Italians on Edge
                    </h3>
                    <span className="international-author">LUIGI MASTRODONATO</span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* CULTURE & COMMENTARY SECTION */}
          <section className="culture-commentary-section mt-5 pt-4">
            <div className="d-flex align-items-center mb-4">
              <div className="section-header-box">CULTURE & COMMENTARY</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="culture-articles mt-4">
              {/* Article 1 */}
              <article className="culture-article">
                <div className="culture-article-wrapper">
                  <div className="culture-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="How to Film ICE"
                      className="culture-image"
                    />
                  </div>
                  <div className="culture-content">
                    <span className="culture-category">FOR THE RECORD</span>
                    <h3 className="culture-title">
                      How to Film ICE
                    </h3>
                    <span className="culture-author">MATT BURGESS, LILY HAY NEWMAN, MADDY VARNER, AND ANDY GREENBERG</span>
                  </div>
                </div>
                <div className="culture-divider"></div>
              </article>

              {/* Article 2 */}
              <article className="culture-article">
                <div className="culture-article-wrapper">
                  <div className="culture-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Silicon Valley Tech Workers ICE"
                      className="culture-image"
                    />
                  </div>
                  <div className="culture-content">
                    <span className="culture-category">THE BIG INTERVIEW</span>
                    <h3 className="culture-title">
                      Silicon Valley Tech Workers Are Campaigning to Get ICE Out of US Cities
                    </h3>
                    <span className="culture-author">KATIE DRUMMOND</span>
                  </div>
                </div>
                <div className="culture-divider"></div>
              </article>

              {/* Article 3 */}
              <article className="culture-article">
                <div className="culture-article-wrapper">
                  <div className="culture-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Two Theaters Melania Opening"
                      className="culture-image"
                    />
                  </div>
                  <div className="culture-content">
                    <span className="culture-category">BLOCKBUSTERS</span>
                    <h3 className="culture-title">
                      We Found Two Theaters With Sold-Out <em>Melania</em> Opening Day Screenings
                    </h3>
                    <span className="culture-author">MADDY VARNER</span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* TECH & SECURITY SECTION */}
          <section className="tech-security-section mt-5 pt-4">
            <div className="d-flex align-items-center mb-4">
              <div className="section-header-box">TECH & SECURITY</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="tech-articles mt-4">
              {/* Article 1 */}
              <article className="tech-article">
                <div className="tech-article-wrapper">
                  <div className="tech-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Uncanny Valley Minneapolis"
                      className="tech-image"
                    />
                  </div>
                  <div className="tech-content">
                    <span className="tech-category">UNCANNY VALLEY</span>
                    <h3 className="tech-title">
                      Uncanny Valley: Minneapolis Misinformation, TikTok's New Owners, and Moltbot Hype
                    </h3>
                    <span className="tech-author">BRIAN BARRETT, ZOE SCHIFFER, AND TIM MARCHMAN</span>
                  </div>
                </div>
                <div className="tech-divider"></div>
              </article>

              {/* Article 2 */}
              <article className="tech-article">
                <div className="tech-article-wrapper">
                  <div className="tech-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Trump USIP Building"
                      className="tech-image"
                    />
                  </div>
                  <div className="tech-content">
                    <span className="tech-category">TAKEOVER</span>
                    <h3 className="tech-title">
                      Trump Admin's Plans for $500 Million USIP Building May Violate Court Order, Say Former Workers
                    </h3>
                    <span className="tech-author">VITTORIA ELLIOTT</span>
                  </div>
                </div>
                <div className="tech-divider"></div>
              </article>

              {/* Article 3 */}
              <article className="tech-article">
                <div className="tech-article-wrapper">
                  <div className="tech-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="ICE Palantir AI Tools"
                      className="tech-image"
                    />
                  </div>
                  <div className="tech-content">
                    <span className="tech-category">HEADS UP</span>
                    <h3 className="tech-title">
                      ICE Is Using Palantir's AI Tools to Sort Through Tips
                    </h3>
                    <span className="tech-author">CAROLINE HASKINS AND MAKENA KELLY</span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* CORPORATE RESPONSIBILITY SECTION */}
          <section className="corporate-responsibility-section mt-5 pt-4">
            <div className="d-flex align-items-center mb-4">
              <div className="section-header-box">CORPORATE RESPONSIBILITY</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="corporate-articles mt-4">
              {/* Article 1 */}
              <article className="corporate-article">
                <div className="corporate-article-wrapper">
                  <div className="corporate-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Trump Colorado Election Denier"
                      className="corporate-image"
                    />
                  </div>
                  <div className="corporate-content">
                    <span className="corporate-category">INNER LOOP</span>
                    <h3 className="corporate-title">
                      Donald Trump Wants to Force Colorado to Free an Imprisoned Election Denier. It's Not Working
                    </h3>
                    <span className="corporate-author">DAVID GILBERT</span>
                  </div>
                </div>
                <div className="corporate-divider"></div>
              </article>

              {/* Article 2 */}
              <article className="corporate-article">
                <div className="corporate-article-wrapper">
                  <div className="corporate-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Meta Blocking ICE List"
                      className="corporate-image"
                    />
                  </div>
                  <div className="corporate-content">
                    <span className="corporate-category">ICE BLOCKED</span>
                    <h3 className="corporate-title">
                      Meta Is Blocking Links to ICE List on Facebook, Instagram, and Threads
                    </h3>
                    <span className="corporate-author">DAVID GILBERT</span>
                  </div>
                </div>
                <div className="corporate-divider"></div>
              </article>

              {/* Article 3 */}
              <article className="corporate-article">
                <div className="corporate-article-wrapper">
                  <div className="corporate-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Palantir ICE Alex Pretti"
                      className="corporate-image"
                    />
                  </div>
                  <div className="corporate-content">
                    <span className="corporate-category">DEFENSIVE MEASURES</span>
                    <h3 className="corporate-title">
                      Palantir Defends Work With ICE to Staff Following Killing of Alex Pretti
                    </h3>
                    <span className="corporate-author">MAKENA KELLY</span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* LEGAL & JUSTICE SECTION */}
          <section className="legal-justice-section mt-5 pt-4">
            <div className="d-flex align-items-center mb-4">
              <div className="section-header-box">LEGAL & JUSTICE</div>
              <div className="section-divider"></div>
            </div>
            
            <div className="legal-articles mt-4">
              {/* Article 1 */}
              <article className="legal-article">
                <div className="legal-article-wrapper">
                  <div className="legal-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Border Patrol Shooting Victim Alex Pretti"
                      className="legal-image"
                    />
                  </div>
                  <div className="legal-content">
                    <span className="legal-category">PUT DOWN</span>
                    <h3 className="legal-title">
                      The Instant Smear Campaign Against Border Patrol Shooting Victim Alex Pretti
                    </h3>
                    <span className="legal-author">DAVID GILBERT</span>
                  </div>
                </div>
                <div className="legal-divider"></div>
              </article>

              {/* Article 2 */}
              <article className="legal-article">
                <div className="legal-article-wrapper">
                  <div className="legal-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Trump Davos Drama"
                      className="legal-image"
                    />
                  </div>
                  <div className="legal-content">
                    <span className="legal-category">UNCANNY VALLEY</span>
                    <h3 className="legal-title">
                      Uncanny Valley: Donald Trump's Davos Drama, AI Midterms, and ChatGPT's Last Resort
                    </h3>
                    <span className="legal-author">BRIAN BARRETT, ZOE SCHIFFER, AND LEAH FEIGER</span>
                  </div>
                </div>
                <div className="legal-divider"></div>
              </article>

              {/* Article 3 */}
              <article className="legal-article">
                <div className="legal-article-wrapper">
                  <div className="legal-image-wrapper">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="US Judge ICE Raids Judicial Warrants"
                      className="legal-image"
                    />
                  </div>
                  <div className="legal-content">
                    <span className="legal-category">BREAKING & ENTERING</span>
                    <h3 className="legal-title">
                      US Judge Rules ICE Raids Require Judicial Warrants, Contradicting Secret ICE Memo
                    </h3>
                    <span className="legal-author">DELL CAMERON AND MATT GILES</span>
                  </div>
                </div>
              </article>
            </div>
          </section>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
};

export default Politics;
