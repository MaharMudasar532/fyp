import React from "react";
import { Link } from "react-router-dom";
import "./Security.css";
import Footer from "./Footer";

const Security = () => {
  return (
    <>
      {/* HEADER */}
      <header className="wired-header border-bottom">
        <div className="container-fluid px-3">
          <div className="d-flex align-items-center justify-content-between py-2">
            {/* Left: menu + logo */}
            <div className="d-flex align-items-center gap-3">
              {/* Hamburger */}
              <button
                className="btn p-0 border-0 rounded-0 wired-menu-btn"
                type="button"
                aria-label="Open menu"
              >
                <span className="wired-menu-line d-block mb-1" />
                <span className="wired-menu-line d-block mb-1" />
                <span className="wired-menu-line d-block" />
              </button>

              {/* WIRED logo */}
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

            {/* Center nav */}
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

            {/* Right actions */}
            <div className="d-flex align-items-center gap-3">
              {/* Profile icon placeholder */}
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

      {/* SECURITY PAGE CONTENT */}
      <main className="security-main">
        <div className="container-fluid px-3 py-5">
          <h1 className="security-title mb-4">Security</h1>
          <p className="security-description">
            Stay informed about the latest security news, threats, and developments in the digital world.
          </p>

          {/* New security content layout */}
          <section className="security-featured mt-5">
            <div className="row">
              {/* left large story */}
              <div className="col-lg-8 mb-4">
                <div className="main-story">
                  <img
                    src="https://via.placeholder.com/800x400"
                    alt="CJNG drug cartel article"
                    className="img-fluid"
                  />
                  <div className="story-meta mt-3 text-start">
                    <span className="story-category">USE CASES</span>
                    <h2 className="story-title">
                      How Mexico’s ‘CJNG’ Drug Cartel Embraced AI, Drones, and Social
                      Media
                    </h2>
                    <p className="story-excerpt">
                      Drug kingpin Nemesio “El Mencho” Oseguera Cervantes may be dead,
                      but the Jalisco cartel he ran for years will likely outlive him—
                      thanks, in part, to the criminal group’s embrace of technology.
                    </p>
                    <span className="story-author">FERNANDA GONZÁLEZ</span>
                  </div>
                </div>
              </div>

              {/* right column stories */}
              <div className="col-lg-4">
                <div className="side-story mb-4">
                  <img
                    src="https://via.placeholder.com/400x200"
                    alt="Google subpoena response article"
                    className="img-fluid"
                  />
                  <div className="story-meta mt-2 text-start">
                    <span className="story-category">HAND IT OVER</span>
                    <h3 className="story-title">
                      Here’s What a Google Subpoena Response Looks Like, Courtesy of
                      the Epstein Files
                    </h3>
                    <span className="story-author">MADDY VARNER</span>
                  </div>
                </div>

                <div className="side-story">
                  <img
                    src="https://via.placeholder.com/400x200"
                    alt="Password managers article"
                    className="img-fluid"
                  />
                  <div className="story-meta mt-2 text-start">
                    <span className="story-category">SECURITY ROUNDUP</span>
                    <h3 className="story-title">
                      Password Managers Share a Hidden Weakness
                    </h3>
                    <span className="story-author">
                      MATT BURGESS, ANDY GREENBERG, AND LILY HAY NEWMAN
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Cyberattacks and hacks section */}
          <section className="security-cyberattacks mt-5">
            <div className="section-header">
              <span className="security-section-title">
                CYBERATTACKS AND HACKS
              </span>
            </div>
            <div className="row mt-3">
              <div className="col-md-6 col-lg-3 mb-4">
                <div className="story-card">
                  <img
                    src="https://via.placeholder.com/400x250"
                    alt="Social security leak"
                    className="img-fluid"
                  />
                  <h3 className="card-title">
                    A Vast Trove of Exposed Social Security Numbers May Put
                    Millions at Risk of Identity Theft
                  </h3>
                  <p className="card-excerpt">
                    A database left accessible to anyone online contained
                    billions of records, including sensitive personal data that
                    criminals appear to have not yet exploited.
                  </p>
                  <span className="card-author">LILY HAY NEWMAN</span>
                </div>
              </div>
              <div className="col-md-6 col-lg-3 mb-4">
                <div className="story-card">
                  <img
                    src="https://via.placeholder.com/400x250"
                    alt="Ring Flock Safety deal"
                    className="img-fluid"
                  />
                  <h3 className="card-title">
                    Ring Kills Flock Safety Deal After Super Bowl Ad Uproar
                  </h3>
                  <p className="card-excerpt">
                    Plus: Meta plans to add face recognition to its smart
                    glasses, Jared Kushner named as part of whistleblower’s
                    mysterious national security complaint, and more.
                  </p>
                  <span className="card-author">
                    MADDY VARNER AND ANDREW COUTS
                  </span>
                </div>
              </div>
              <div className="col-md-6 col-lg-3 mb-4">
                <div className="story-card">
                  <img
                    src="https://via.placeholder.com/400x250"
                    alt="Moltbook data leak"
                    className="img-fluid"
                  />
                  <h3 className="card-title">
                    Moltbook, the Social Network for AI Agents, Exposed Real
                    Humans’ Data
                  </h3>
                  <p className="card-excerpt">
                    Plus: Apple’s Lockdown mode keeps the FBI out of a
                    reporter’s phone, Elon Musk’s Starlink cuts off Russian
                    forces, and more.
                  </p>
                  <span className="card-author">
                    ANDY GREENBERG AND LILY HAY NEWMAN
                  </span>
                </div>
              </div>
              <div className="col-md-6 col-lg-3 mb-4">
                <div className="story-card">
                  <img
                    src="https://via.placeholder.com/400x250"
                    alt="Notepad++ hack"
                    className="img-fluid"
                  />
                  <h3 className="card-title">
                    Notepad++ Users, You May Have Been Hacked by China
                  </h3>
                  <p className="card-excerpt">
                    Suspected Chinese state-backed hackers hijacked the
                    Notepad++ update infrastructure to deliver a backdoored
                    version of the popular free source code editor and
                    note-taking app for Windows.
                  </p>
                  <span className="card-author">
                    DAN GOODIN, ARS TECHNICA
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Privacy section */}
          <section className="security-privacy mt-5">
            <div className="section-header">
              <span className="security-section-title">PRIVACY</span>
            </div>
            <div className="row mt-3">
              <div className="col-md-6 col-lg-3 mb-4">
                <div className="story-card">
                  <img
                    src="https://via.placeholder.com/400x250"
                    alt="DHS biometrics search engine"
                    className="img-fluid"
                  />
                  <h3 className="card-title">
                    DHS Wants a Single Search Engine to Flag Faces and
                    Fingerprints Across Agencies
                  </h3>
                  <p className="card-excerpt">
                    Homeland Security aims to combine its face and fingerprint
                    systems into one big biometric platform—after dismantling
                    centralized privacy reviews and key limits on face
                    recognition.
                  </p>
                  <span className="card-author">DELL CAMERON</span>
                </div>
              </div>
              <div className="col-md-6 col-lg-3 mb-4">
                <div className="story-card">
                  <img
                    src="https://via.placeholder.com/400x250"
                    alt="ICE metadata exposure"
                    className="img-fluid"
                  />
                  <h3 className="card-title">
                    Metadata Exposes Authors of ICE’s ‘Mega’ Detention Center
                    Plans
                  </h3>
                  <p className="card-excerpt">
                    Comments and other data left on a PDF detailing Homeland
                    Security’s proposal to build “mega” detention and processing
                    centers reveal the personnel involved in its creation.
                  </p>
                  <span className="card-author">MADDY VARNER</span>
                </div>
              </div>
              <div className="col-md-6 col-lg-3 mb-4">
                <div className="story-card">
                  <img
                    src="https://via.placeholder.com/400x250"
                    alt="Organize safely article"
                    className="img-fluid"
                  />
                  <h3 className="card-title">
                    How to Organize Safely in the Age of Surveillance
                  </h3>
                  <p className="card-excerpt">
                    From threat modeling to encrypted collaboration apps, we’ve
                    collected experts’ tips and tools for safely and effectively
                    building a group—even while being targeted and tracked by the
                    powerful.
                  </p>
                  <span className="card-author">
                    ANDY GREENBERG AND LILY HAY NEWMAN
                  </span>
                </div>
              </div>
              <div className="col-md-6 col-lg-3 mb-4">
                <div className="story-card">
                  <img
                    src="https://via.placeholder.com/400x250"
                    alt="CBP Clearview AI deal"
                    className="img-fluid"
                  />
                  <h3 className="card-title">
                    CBP Signs Clearview AI Deal to Use Face Recognition for
                    ‘Tactical Targeting’
                  </h3>
                  <p className="card-excerpt">
                    US Border Patrol intelligence units will gain access to a
                    face recognition tool built on billions of images scraped
                    from the internet.
                  </p>
                  <span className="card-author">DELL CAMERON</span>
                </div>
              </div>
            </div>
          </section>

          {/* Security Advice section */}
          <section className="security-advice mt-5">
            <div className="section-header">
              <span className="security-section-title">SECURITY ADVICE</span>
            </div>
            <div className="row mt-3">
              <div className="col-md-6 col-lg-3 mb-4">
                <div className="story-card">
                  <img
                    src="https://via.placeholder.com/400x250"
                    alt="Protest safely"
                    className="img-fluid"
                  />
                  <h3 className="card-title">
                    How to Protest Safely in the Age of Surveillance
                  </h3>
                  <p className="card-excerpt">
                    Law enforcement has more tools than ever to track your
                    movements and access your communications. Here's how to
                    protect your privacy if you plan to protest.
                  </p>
                  <span className="card-author">ANDY GREENBERG AND LILY HAY NEWMAN</span>
                </div>
              </div>
              <div className="col-md-6 col-lg-3 mb-4">
                <div className="story-card">
                  <img
                    src="https://via.placeholder.com/400x250"
                    alt="WhatsApp features"
                    className="img-fluid"
                  />
                  <h3 className="card-title">
                    8 WhatsApp Features to Boost Your Security and Privacy
                  </h3>
                  <p className="card-excerpt">
                    Meta's end-to-end encrypted messaging app is used by billions
                    of people. Here's how to make sure you're one of the most
                    locked-down ones out there.
                  </p>
                  <span className="card-author">KATE O'FLAHERTY</span>
                </div>
              </div>
              <div className="col-md-6 col-lg-3 mb-4">
                <div className="story-card">
                  <img
                    src="https://via.placeholder.com/400x250"
                    alt="Protect iPhone or Android"
                    className="img-fluid"
                  />
                  <h3 className="card-title">
                    How to Protect Your iPhone or Android Device From Spyware
                  </h3>
                  <p className="card-excerpt">
                    Being targeted by sophisticated spyware is relatively rare.
                    But experts say that everyone needs to stay vigilant as this
                    dangerous malware continues to proliferate worldwide.
                  </p>
                  <span className="card-author">KATE O'FLAHERTY</span>
                </div>
              </div>
              <div className="col-md-6 col-lg-3 mb-4">
                <div className="story-card">
                  <img
                    src="https://via.placeholder.com/400x250"
                    alt="Digital Opsec for Teens"
                    className="img-fluid"
                  />
                  <h3 className="card-title">
                    The WIRED Guide to Digital Opsec for Teens
                  </h3>
                  <p className="card-excerpt">
                    Practicing good "operations security" is essential to staying
                    safe online. Here's a complete guide for teenagers (and anyone
                    else) who wants to button up their digital lives.
                  </p>
                  <span className="card-author">JP AUMASSON AND LILY HAY NEWMAN</span>
                </div>
              </div>
            </div>
          </section>

          {/* Latest section */}
          <section className="security-latest mt-5">
            <div className="section-header">
              <span className="security-section-title">LATEST</span>
            </div>
            <div className="latest-articles mt-4">
              <div className="latest-article mb-4">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Ring camera hack bounty"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8">
                    <span className="article-category">CHIME IN</span>
                    <h3 className="article-title">
                      A $10K Bounty Awaits Anyone Who Can Hack Ring Cameras to Stop
                      Sharing Data With Amazon
                    </h3>
                    <span className="article-author">BOONE ASHWORTH</span>
                  </div>
                </div>
              </div>

              <div className="latest-article">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Robot dogs at World Cup"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8">
                    <span className="article-category">RBV3R</span>
                    <h3 className="article-title">
                      Robot Dogs Are on Going on Patrol at the 2026 World Cup in Mexico
                    </h3>
                    <span className="article-author">JORGE GARAY</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Trending section */}
          <section className="security-trending mt-5">
            <div className="section-header">
              <span className="security-section-title">TRENDING</span>
            </div>
            <div className="trending-articles mt-4">
              <div className="trending-article mb-4">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Crypto-funded human trafficking"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8">
                    <span className="article-category">INTERNATIONAL TRADE</span>
                    <h3 className="article-title">
                      Crypto-Funded Human Trafficking Is Exploding
                    </h3>
                    <span className="article-author">ANDY GREENBERG</span>
                  </div>
                </div>
              </div>

              <div className="trending-article">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="ICE court system Minnesota"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8">
                    <span className="article-category">STRESS TEST</span>
                    <h3 className="article-title">
                      ICE Is Crashing the US Court System in Minnesota
                    </h3>
                    <span className="article-author">MADDY VARNER</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* New additional partitioned section */}
          <section className="security-extra mt-5">
            <div className="section-header">
              <span className="security-section-title">MORE TO EXPLORE</span>
            </div>
            <div className="trending-articles mt-4">
              <div className="trending-article mb-4">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Additional story one"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8">
                    <span className="article-category">DEEP DIVE</span>
                    <h3 className="article-title">
                      A Closer Look at Emerging Cybersecurity Threats
                    </h3>
                    <span className="article-author">JANE DOE</span>
                  </div>
                </div>
              </div>

              <div className="trending-article">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Additional story two"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8">
                    <span className="article-category">ANALYSIS</span>
                    <h3 className="article-title">
                      Why Network Hygiene Is Your Best Defense
                    </h3>
                    <span className="article-author">JOHN SMITH</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Vertical list section matching screenshot */}
          <section className="security-vertical mt-5">
            <div className="section-header">
              <span className="security-section-title">EDITOR&apos;S PICKS</span>
            </div>
            <div className="latest-articles mt-4">
              <div className="latest-article mb-4">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="AI nuclear treaties"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8 text-start">
                    <span className="article-category">STOPGAPS</span>
                    <h3 className="article-title">
                      AI Is Here to Replace Nuclear Treaties. Scared Yet?
                    </h3>
                    <span className="article-author">MATTHEW GAULT</span>
                  </div>
                </div>
              </div>

              <div className="latest-article mb-4">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Iran surveillance"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8 text-start">
                    <span className="article-category">WATCHFUL EYES</span>
                    <h3 className="article-title">
                      Iran’s Digital Surveillance Machine Is Almost Complete
                    </h3>
                    <span className="article-author">
                      LILY HAY NEWMAN AND MATT BURGESS
                    </span>
                  </div>
                </div>
              </div>

              <div className="latest-article">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="ICE dragging case"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8 text-start">
                    <span className="article-category">TURNOVERS</span>
                    <h3 className="article-title">
                      ICE Agent’s ‘Dragging’ Case May Help Expose Evidence in Renee Good Shooting
                    </h3>
                    <span className="article-author">DELL CAMERON</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Another vertical list section from new screenshot */}
          <section className="security-vertical mt-5">
            <div className="section-header">
              <span className="security-section-title">MORE FEATURES</span>
            </div>
            <div className="latest-articles mt-4">
              <div className="latest-article mb-4">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Notepad++ hack"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8 text-start">
                    <span className="article-category">NOTED</span>
                    <h3 className="article-title">
                      Notepad++ Users, You May Have Been Hacked by China
                    </h3>
                    <span className="article-author">DAN GOODIN, ARS TECHNICA</span>
                  </div>
                </div>
              </div>

              <div className="latest-article mb-4">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="ICE paramilitary"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8 text-start">
                    <span className="article-category">OPPOSING FORCES</span>
                    <h3 className="article-title">
                      The Paramilitary ICE and CBP Units at the Center of Minnesota's Killings
                    </h3>
                    <span className="article-author">ALI WINSTON</span>
                  </div>
                </div>
              </div>

              <div className="latest-article">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Data brokers violence"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8 text-start">
                    <span className="article-category">PRIVATE RECORDS</span>
                    <h3 className="article-title">
                      How Data Brokers Can Fuel Violence Against Public Servants
                    </h3>
                    <span className="article-author">MADDY VARNER</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Paginated list with next page button */}
          <section className="security-paginated mt-5">
            <div className="section-header">
              <span className="security-section-title">RECOMMENDED</span>
            </div>
            <div className="latest-articles mt-4">
              <div className="latest-article mb-4">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Best VPNs"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8 text-start">
                    <span className="article-category">BUYING GUIDE</span>
                    <h3 className="article-title">
                      The Best VPNs That Actually Protect You Online
                    </h3>
                    <span className="article-author">JACOB ROACH</span>
                  </div>
                </div>
              </div>

              <div className="latest-article">
                <div className="row">
                  <div className="col-md-4">
                    <img
                      src="https://via.placeholder.com/400x250"
                      alt="Southeast Asian scam"
                      className="img-fluid"
                    />
                  </div>
                  <div className="col-md-8 text-start">
                    <span className="article-category">SNOWDEN OF SCAMMERS</span>
                    <h3 className="article-title">
                      He Leaked the Secrets of a Southeast Asian Scam Compound. Then He Had to Get Out Alive
                    </h3>
                    <span className="article-author">ANDY GREENBERG</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pagination-container text-center mt-4">
              <button className="pagination-button">NEXT PAGE</button>
            </div>
          </section>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
};

export default Security;
