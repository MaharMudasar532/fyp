import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import HighlightSection from "./HighlightSection";
import ClassicsSection from "./ClassicsSection";
import VideosSection from "./VideosSection";
import Footer from "./Footer";

const Home = () => {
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
                  <a href="#" className="nav-link px-2">
                    POLITICS
                  </a>
                </li>
                <li className="nav-item">
                  <Link to="/the-big-story" className="nav-link px-2">
                    THE BIG STORY
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/business" className="nav-link px-2">
                    BUSINESS
                  </Link>
                </li>
                <li className="nav-item">
                  <a href="#" className="nav-link px-2">
                    SCIENCE
                  </a>
                </li>
                <li className="nav-item">
                  <a href="#" className="nav-link px-2">
                    CULTURE
                  </a>
                </li>
                <li className="nav-item">
                  <a href="#" className="nav-link px-2">
                    REVIEWS
                  </a>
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
        {/* black bar under header like screenshot */}
        <div className="wired-header-bar" />
      </header>

      {/* BODY SECTION */}
      <main className="wired-main">
        <HighlightSection />
        {/* Top three-column strip */}
        <div className="container-fluid px-3 py-4">
          <div className="row gx-4">
            {/* Left: Today's Picks */}
            <section className="col-lg-3 mb-4 mb-lg-0 wired-column-left border-end">
              <div className="wired-section-label mb-3">Today&apos;s Picks</div>

              <article className="wired-pick-item border-top pt-3 pb-3 d-flex gap-3">
                <div className="wired-pick-thumb bg-dark" />
                <div>
                  <div className="wired-pick-category">Watchful Eyes</div>
                  <h3 className="wired-pick-title">
                    Iran&apos;s Digital Surveillance Machine Is Almost Complete
                  </h3>
                  <div className="wired-pick-author">By Lily Hay Newman and Matt Burgess</div>
                </div>
              </article>

              <article className="wired-pick-item border-top pt-3 pb-3 d-flex gap-3">
                <div className="wired-pick-thumb bg-dark" />
                <div>
                  <div className="wired-pick-category">Vapor Ware</div>
                  <h3 className="wired-pick-title">
                    These Hackers Are Turning Dead Vapes Into Musical Synthesizers
                  </h3>
                  <div className="wired-pick-author">By Boone Ashworth</div>
                </div>
              </article>
            </section>

            {/* Center: Main story */}
            <section className="col-lg-6 mb-4 mb-lg-0 wired-column-center border-end">
              <div className="wired-center-top text-center text-uppercase">
                <span className="wired-center-kicker">Ice Takes America</span>
              </div>
              <hr className="wired-center-divider" />
              <h1 className="wired-main-headline">
                ICE Is Expanding Across the US at Breakneck Speed. Here&apos;s Where It&apos;s Going Next
              </h1>
              <p className="wired-main-subhead">
                ICE plans to lease offices throughout the US as part of a secret, monthslong expansion
                campaign. WIRED is publishing dozens of these locations.
              </p>
              <div className="wired-main-meta">
                <span className="wired-main-author">By Leah Feiger</span>
              </div>
            </section>

            {/* Right: Trending Stories */}
            <aside className="col-lg-3 wired-column-right">
              <div className="wired-section-label mb-3">Trending Stories</div>

              <div className="wired-trending-item border-top pt-3 pb-3">
                <h3 className="wired-trending-title">
                  Turning Point USA&apos;s Halftime Show Was Exactly What You&apos;d Expect
                </h3>
                <div className="wired-trending-author">By Miles Klee</div>
              </div>

              <div className="wired-trending-item border-top pt-3 pb-3">
                <h3 className="wired-trending-title">
                  For $4,550, Would You Buy a Single Premium Watch or a Swarm of Affordable Ones?
                </h3>
                <div className="wired-trending-author">By Chris Hall</div>
              </div>

              <div className="wired-trending-item border-top pt-3 pb-3">
                <h3 className="wired-trending-title">
                  The Shoes and Brooms Transforming Curling at the 2026 Winter Olympics
                </h3>
                <div className="wired-trending-author">By Staff Writer</div>
              </div>
            </aside>
          </div>
        </div>

        {/* SECOND BODY SECTION: four stories in a row */}
        <div className="container-fluid px-3 pb-5 wired-grid-section">
          <div className="row gx-4 gy-4 row-cols-1 row-cols-md-2 row-cols-lg-4">
            {/* Card 1 */}
            <article className="col wired-article-card">
              <div className="wired-article-image bg-dark" />
              <div className="wired-article-meta">
                <div className="wired-article-tag">Real Food</div>
                <h2 className="wired-article-title">
                  RFK Jr. Says Americans Need More Protein. His Grok-Powered Food Website Disagrees
                </h2>
                <p className="wired-article-summary">
                  The site Realfood.gov uses Elon Musk&apos;s Grok chatbot to dispense nutrition
                  information—some of which contradicts the government&apos;s new guidelines.
                </p>
                <div className="wired-article-author">By Emily Mullin</div>
              </div>
            </article>

            {/* Card 2 */}
            <article className="col wired-article-card">
              <div className="wired-article-image bg-dark" />
              <div className="wired-article-meta">
                <div className="wired-article-tag">Bye Bye Branding</div>
                <h2 className="wired-article-title">
                  OpenAI Abandons &apos;io&apos; Branding for Its AI Hardware
                </h2>
                <p className="wired-article-summary">
                  A court filing in a trademark lawsuit reveals OpenAI won&apos;t use the name &quot;io&quot;
                  for its AI hardware device, which isn&apos;t expected to ship until 2027.
                </p>
                <div className="wired-article-author">By Maxwell Zeff</div>
              </div>
            </article>

            {/* Card 3 */}
            <article className="col wired-article-card">
              <div className="wired-article-image bg-dark" />
              <div className="wired-article-meta">
                <div className="wired-article-tag">Our Honor</div>
                <h2 className="wired-article-title">
                  Meta Goes to Trial in a New Mexico Child Safety Case. Here&apos;s What&apos;s at Stake
                </h2>
                <p className="wired-article-summary">
                  Attorney general Raul Torrez is accusing the tech giant of failing to protect minors
                  on Facebook and Instagram.
                </p>
                <div className="wired-article-author">By Lauren Goode</div>
              </div>
            </article>

            {/* Card 4 */}
            <article className="col wired-article-card">
              <div className="wired-article-image bg-dark" />
              <div className="wired-article-meta">
                <div className="wired-article-tag">Vapor Ware</div>
                <h2 className="wired-article-title">
                  These Hackers Are Turning Dead Vapes Into Musical Synthesizers
                </h2>
                <p className="wired-article-summary">
                  Instead of throwing that spent Elf Bar nicotine vape into the trash, you can pull
                  most of the guts out, plug in a circuit board and some controls, then suck on the
                  mouthpiece to play digital sounds.
                </p>
                <div className="wired-article-author">By Boone Ashworth</div>
              </div>
            </article>
          </div>
        </div>

        {/* THIRD BODY SECTION: reviews strip */}
        <section className="container-fluid px-3 pb-5 wired-reviews-section">
          <div className="wired-reviews-header d-flex align-items-center justify-content-between">
            <div className="wired-section-label">Reviews</div>
            <div className="wired-reviews-line flex-grow-1" />
          </div>

          <div className="row gx-4 mt-3 row-cols-1 row-cols-sm-2 row-cols-lg-4">
            {/* Review 1 */}
            <article className="col wired-review-item d-flex align-items-start gap-3">
              <div className="wired-review-thumb bg-dark" />
              <div>
                <div className="wired-review-kicker">Deal of the Day</div>
                <h3 className="wired-review-title">
                  This GoPro and Lens Bundle Is $200 Off
                </h3>
              </div>
            </article>

            {/* Review 2 */}
            <article className="col wired-review-item d-flex align-items-start gap-3">
              <div className="wired-review-thumb bg-dark" />
              <div>
                <div className="wired-review-kicker">Buying Guide</div>
                <h3 className="wired-review-title">
                  The Best TVs We&apos;ve Tested (and Helpful Buying Tips)
                </h3>
              </div>
            </article>

            {/* Review 3 */}
            <article className="col wired-review-item d-flex align-items-start gap-3">
              <div className="wired-review-thumb bg-dark" />
              <div>
                <div className="wired-review-kicker">Buying Guide</div>
                <h3 className="wired-review-title">
                  The Best Gaming Laptops to Buy, Across Every Budget
                </h3>
              </div>
            </article>

            {/* Review 4 */}
            <article className="col wired-review-item d-flex align-items-start gap-3">
              <div className="wired-review-thumb bg-dark" />
              <div>
                <div className="wired-review-kicker">Lorem Ipsum</div>
                <h3 className="wired-review-title">
                  We Tested These Résumé Builders to See if They&apos;re Worth the Money
                </h3>
              </div>
            </article>
          </div>

          <div className="wired-ad-label text-center mt-4">ADVERTISEMENT</div>
        </section>

        <ClassicsSection />
        <VideosSection />

        {/* FOURTH BODY SECTION: ICE in focus */}
        <section className="container-fluid px-3 pb-5 wired-focus-section">
          <div className="d-flex align-items-center justify-content-between">
            <div className="wired-section-label">Ice in Focus</div>
            <div className="wired-focus-line flex-grow-1" />
          </div>

          <div className="row gx-4 mt-4">
            {/* Left: feature text */}
            <article className="col-lg-5 mb-4 mb-lg-0">
              <div className="wired-focus-kicker">Turnovers</div>
              <h2 className="wired-focus-headline">
                ICE Agent&apos;s &apos;Dragging&apos; Case May Help Expose Evidence in Renee Good Shooting
              </h2>
              <p className="wired-focus-summary">
                The government has withheld details of the investigation of Renee Good&apos;s killing—but an
                unrelated case involving the ICE agent who shot her could force new revelations.
              </p>
              <div className="wired-focus-author">By Dell Cameron</div>
            </article>

            {/* Center: video placeholder */}
            <div className="col-lg-4 mb-4 mb-lg-0">
              <div className="wired-focus-video">
                <div className="wired-focus-video-inner bg-dark" />
              </div>
            </div>

            {/* Right: related stories */}
            <aside className="col-lg-3">
              <div className="wired-focus-side-item border-top pt-3 pb-3 d-flex gap-3">
                <div className="wired-focus-side-thumb bg-dark" />
                <div>
                  <div className="wired-focus-side-kicker">In the Dark</div>
                  <h3 className="wired-focus-side-title">
                    Public Health Workers Are Quitting Over Assignments to Guantánamo
                  </h3>
                  <div className="wired-focus-side-author">
                    By Amy Maxmen, KFF Health News
                  </div>
                </div>
              </div>

              <div className="wired-focus-side-item border-top pt-3 pb-3 d-flex gap-3">
                <div className="wired-focus-side-thumb bg-dark" />
                <div>
                  <div className="wired-focus-side-kicker">ID, Please</div>
                  <h3 className="wired-focus-side-title">
                    ICE and CBP&apos;s Face-Recognition App Can&apos;t Actually Verify Who People Are
                  </h3>
                  <div className="wired-focus-side-author">
                    By Dell Cameron and Maddy Varner
                  </div>
                </div>
              </div>

              <div className="wired-focus-side-item border-top pt-3 pb-3 d-flex gap-3">
                <div className="wired-focus-side-thumb bg-dark" />
                <div>
                  <div className="wired-focus-side-kicker">Inner Loop</div>
                  <h3 className="wired-focus-side-title">
                    Inside the ICE Forum Where Agents Complain About Their Jobs
                  </h3>
                  <div className="wired-focus-side-author">By Vittoria Elliott</div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* FIFTH BODY SECTION: 2026 Winter Olympics */}
        <section className="container-fluid px-3 pb-5 wired-focus-section">
          <div className="d-flex align-items-center justify-content-between">
            <div className="wired-section-label">2026 Winter Olympics</div>
            <div className="wired-focus-line flex-grow-1" />
          </div>

          <div className="row gx-4 mt-4">
            {/* Left: feature text */}
            <article className="col-lg-5 mb-4 mb-lg-0">
              <div className="wired-focus-kicker">2026 Winter Olympics</div>
              <h2 className="wired-focus-headline">
                The Physics Behind the Quadruple Axel, the Most Difficult Jump in Figure Skating
              </h2>
              <p className="wired-focus-summary">
                Are you speechless watching US figure skater Ilia Malinin on the ice? Science explains how it&apos;s
                possible the Quad God can do more than four full rotations in the air.
              </p>
              <div className="wired-focus-author">By Marta Musso</div>
            </article>

            {/* Center: video placeholder */}
            <div className="col-lg-4 mb-4 mb-lg-0">
              <div className="wired-focus-video">
                <div className="wired-focus-video-inner bg-dark" />
              </div>
            </div>

            {/* Right: related Olympic stories */}
            <aside className="col-lg-3">
              <div className="wired-focus-side-item border-top pt-3 pb-3 d-flex gap-3">
                <div className="wired-focus-side-thumb bg-dark" />
                <div>
                  <div className="wired-focus-side-kicker">2026 Winter Olympics</div>
                  <h3 className="wired-focus-side-title">
                    Bidets Are Confusing Visitors at the 2026 Winter Olympics
                  </h3>
                  <div className="wired-focus-side-author">By Paola Armelli</div>
                </div>
              </div>

              <div className="wired-focus-side-item border-top pt-3 pb-3 d-flex gap-3">
                <div className="wired-focus-side-thumb bg-dark" />
                <div>
                  <div className="wired-focus-side-kicker">2026 Winter Olympics</div>
                  <h3 className="wired-focus-side-title">
                    The Shoes and Brooms Transforming Curling at the 2026 Winter Olympics
                  </h3>
                  <div className="wired-focus-side-author">By Alessio Capodrossi</div>
                </div>
              </div>

              <div className="wired-focus-side-item border-top pt-3 pb-3 d-flex gap-3">
                <div className="wired-focus-side-thumb bg-dark" />
                <div>
                  <div className="wired-focus-side-kicker">Cool Heads</div>
                  <h3 className="wired-focus-side-title">
                    The WIRED Guide to the 2026 Winter Olympic Games
                  </h3>
                  <div className="wired-focus-side-author">By Staff Writer</div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* SIXTH BODY SECTION: topic columns */}
        <section className="container-fluid px-3 pb-5 wired-topic-section">
          <div className="row gx-4 gy-4">
            {/* Politics column */}
            <article className="col-lg-4 wired-topic-card">
              <div className="wired-topic-image-wrapper">
                <div className="wired-topic-tag">Politics</div>
                <div className="wired-topic-image bg-dark" />
              </div>
              <div className="wired-topic-list mt-2">
                <h3 className="wired-topic-headline">
                  Republicans Are All In on Boosting Fraud Allegations in California
                </h3>
                <hr className="wired-topic-divider" />
                <p className="wired-topic-item">
                  The Information Networks That Connect Venezuelans in Uncertain Times
                </p>
                <hr className="wired-topic-divider" />
                <p className="wired-topic-item">
                  Trump Admin&apos;s Plans for $500 Million USIP Building May Violate Court Order, Say Former
                  Workers
                </p>
              </div>
            </article>

            {/* Security column */}
            <article className="col-lg-4 wired-topic-card">
              <div className="wired-topic-image-wrapper">
                <div className="wired-topic-tag">Security</div>
                <div className="wired-topic-image bg-dark" />
              </div>
              <div className="wired-topic-list mt-2">
                <h3 className="wired-topic-headline">
                  Iran&apos;s Digital Surveillance Machine Is Almost Complete
                </h3>
                <hr className="wired-topic-divider" />
                <p className="wired-topic-item">
                  Moltbock, the Social Network for AI Agents, Exposed Real Humans&apos; Data
                </p>
                <hr className="wired-topic-divider" />
                <p className="wired-topic-item">
                  Notepad++ Users, You May Have Been Hacked by China
                </p>
              </div>
            </article>

            {/* Science column */}
            <article className="col-lg-4 wired-topic-card">
              <div className="wired-topic-image-wrapper">
                <div className="wired-topic-tag">Science</div>
                <div className="wired-topic-image bg-dark" />
              </div>
              <div className="wired-topic-list mt-2">
                <h3 className="wired-topic-headline">
                  This Startup Thinks It Can Make Rocket Fuel From Water. Stop Laughing
                </h3>
                <hr className="wired-topic-divider" />
                <p className="wired-topic-item">
                  New York Is the Latest State to Consider a Data Center Pause
                </p>
                <hr className="wired-topic-divider" />
                <p className="wired-topic-item">
                  Why the Artemis II Crew Stays in Quarantine Before Their Journey to Moon
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* SEVENTH BODY SECTION: The Big Story */}
        <section className="container-fluid px-3 pb-5 wired-bigstory-section">
          <div className="d-flex align-items-center justify-content-between">
            <div className="wired-section-label">The Big Story</div>
            <div className="wired-focus-line flex-grow-1" />
          </div>

          <div className="row gx-4 mt-4 align-items-start">
            {/* Left: big headline */}
            <article className="col-lg-5 mb-4 mb-lg-0 wired-bigstory-left">
              <div className="wired-bigstory-kicker">In the Dark</div>
              <h2 className="wired-bigstory-headline">
                Public Health Workers Are Quitting Over Assignments to Guantánamo
              </h2>
              <p className="wired-bigstory-summary">
                Doctors, nurses, and other officers are increasingly being deployed to ICE detention centers.
                Some have resigned in protest, while others offer a rare look into bleak conditions.
              </p>
              <div className="wired-bigstory-author">By Amy Maxmen, KFF Health News</div>
            </article>

            {/* Center: tall video */}
            <div className="col-lg-4 mb-4 mb-lg-0">
              <div className="wired-bigstory-video">
                <div className="wired-focus-video-inner bg-dark" />
                <div className="wired-bigstory-video-watermark">WIRED</div>
                <div className="wired-bigstory-video-caption">Library footage</div>
              </div>
            </div>

            {/* Right: stacked stories */}
            <aside className="col-lg-3">
              <div className="wired-bigstory-side-item border-top pt-3 pb-3 d-flex justify-content-between gap-3">
                <div className="wired-bigstory-side-text">
                  <div className="wired-bigstory-side-kicker">Snowden of Scammers</div>
                  <h3 className="wired-bigstory-side-title">
                    He Leaked the Secrets of a Southeast Asian Scam Compound. Then He Had to Get Out Alive
                  </h3>
                  <div className="wired-bigstory-side-author">By Andy Greenberg</div>
                </div>
                <div className="wired-bigstory-side-thumb bg-dark" />
              </div>

              <div className="wired-bigstory-side-item border-top pt-3 pb-3 d-flex justify-content-between gap-3">
                <div className="wired-bigstory-side-text">
                  <div className="wired-bigstory-side-kicker">Baby Bumps</div>
                  <h3 className="wired-bigstory-side-title">
                    Why Are Some Women Training for Pregnancy Like It&apos;s a Marathon?
                  </h3>
                  <div className="wired-bigstory-side-author">By Currie Engel</div>
                </div>
                <div className="wired-bigstory-side-thumb bg-dark" />
              </div>

              <div className="wired-bigstory-side-item border-top pt-3 pb-3 d-flex justify-content-between gap-3">
                <div className="wired-bigstory-side-text">
                  <div className="wired-bigstory-side-kicker">Real Ones</div>
                  <h3 className="wired-bigstory-side-title">
                    &apos;She Has a Presence&apos;: The Melania Superfans Who Turned Up for Opening Weekend
                  </h3>
                  <div className="wired-bigstory-side-author">By Zoe Schiffer</div>
                </div>
                <div className="wired-bigstory-side-thumb bg-dark" />
              </div>
            </aside>
          </div>
        </section>

        {/* EIGHTH BODY SECTION: Subscriber Exclusives */}
        <section className="container-fluid px-3 pb-5 wired-subscriber-section">
          <div className="d-flex align-items-center justify-content-between">
            <div className="wired-section-label">Subscriber Exclusives</div>
            <div className="wired-focus-line flex-grow-1" />
          </div>

          <div className="row gx-4 mt-3 align-items-stretch">
            {/* Left: big image */}
            <div className="col-lg-8 mb-3 mb-lg-0">
              <div className="wired-subscriber-image bg-dark" />
            </div>

            {/* Right: story text */}
            <article className="col-lg-4 wired-subscriber-text d-flex flex-column justify-content-start">
              <div className="wired-subscriber-kicker">Made in China</div>
              <h2 className="wired-subscriber-headline">
                A Wave of Unexplained Bot Traffic Is Sweeping the Web
              </h2>
              <div className="wired-subscriber-author">By Zeyi Yang</div>
              <p className="wired-subscriber-summary mt-2">
                From small publishers to US federal agencies, websites are reporting unusual spikes in
                automated traffic—linked to IP addresses in Lanzhou, China.
              </p>
            </article>
          </div>
        </section>

        {/* NINTH BODY SECTION: mini story strip */}
        <section className="container-fluid px-3 pb-4 wired-mini-section">
          <div className="row gx-4 gy-3 row-cols-1 row-cols-md-2 row-cols-lg-4">
            <article className="col wired-mini-item d-flex align-items-start justify-content-between gap-3">
              <div className="wired-mini-text">
                <div className="wired-mini-kicker">Model Behavior</div>
                <h3 className="wired-mini-title">
                  OpenAI&apos;s President Gave Millions to Trump. He Says It&apos;s for Humanity
                </h3>
              </div>
              <div className="wired-mini-thumb bg-dark" />
            </article>

            <article className="col wired-mini-item d-flex align-items-start justify-content-between gap-3">
              <div className="wired-mini-text">
                <div className="wired-mini-kicker">AI Lab</div>
                <h3 className="wired-mini-title">I Loved My OpenClaw AI Agent—Until It Turned on Me</h3>
              </div>
              <div className="wired-mini-thumb bg-dark" />
            </article>

            <article className="col wired-mini-item d-flex align-items-start justify-content-between gap-3">
              <div className="wired-mini-text">
                <div className="wired-mini-kicker">Backchannel</div>
                <h3 className="wired-mini-title">
                  The Only Thing Standing Between Humanity and AI Apocalypse Is … Claude?
                </h3>
              </div>
              <div className="wired-mini-thumb bg-dark" />
            </article>

            <article className="col wired-mini-item d-flex align-items-start justify-content-between gap-3">
              <div className="wired-mini-text">
                <div className="wired-mini-kicker">Model Behavior</div>
                <h3 className="wired-mini-title">Loyalty Is Dead in Silicon Valley</h3>
              </div>
              <div className="wired-mini-thumb bg-dark" />
            </article>
          </div>

          <div className="wired-ad-label text-center mt-4">ADVERTISEMENT</div>
        </section>

        {/* TENTH BODY SECTION: Special Editions */}
        <section className="container-fluid px-3 pb-5 wired-special-section">
          <div className="d-flex align-items-center justify-content-between">
            <div className="wired-section-label">Special Editions</div>
            <div className="wired-focus-line flex-grow-1" />
          </div>

          <div className="row gx-4 mt-3 align-items-stretch">
            {/* Left: large image */}
            <div className="col-lg-8 mb-3 mb-lg-0">
              <div className="wired-special-image bg-dark" />
            </div>

            {/* Right: title + blurb */}
            <article className="col-lg-4 wired-special-text d-flex flex-column justify-content-start">
              <h2 className="wired-special-headline">
                The WIRED Guide to the 2026 Winter Olympic Games
              </h2>
              <p className="wired-special-summary">
                Ice hockey, curling, influencers—the 2026 Winter Olympics promise to be the most talked
                about Games in recent memory. WIRED has all the news you need coming out of Milan and
                Cortina d&apos;Ampezzo.
              </p>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Home;

