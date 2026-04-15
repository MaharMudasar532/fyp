import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="wired-footer text-white py-5">
            <div className="container-fluid px-5">
                {/* Top: Logo and Mission */}
                <div className="text-center mb-5 pb-5 border-bottom border-secondary">
                    <div className="footer-logo mb-3">WIRED</div>
                    <p className="footer-mission mx-auto" style={{ maxWidth: '800px' }}>
                        WIRED is obsessed with what comes next. Through rigorous investigations and game-changing reporting, we tell stories that don't just reflect the moment—they help create it. When you look back in 10, 20, even 50 years, WIRED will be the publication that led the story of the present, mapped the people, products, and ideas defining it, and explained how those forces forged the future. WIRED: For Future Reference.
                    </p>
                </div>

                {/* Middle: Links */}
                <div className="row mb-5 pb-5 border-bottom border-secondary">
                    <div className="col-md-3">
                        <h5 className="footer-heading mb-3">MORE FROM WIRED</h5>
                        <ul className="list-unstyled footer-links">
                            <li><a href="#">Subscribe</a></li>
                            <li><a href="#">Newsletters</a></li>
                            <li><a href="#">Travel</a></li>
                            <li><a href="#">RSS</a></li>
                            <li><a href="#">FAQ</a></li>
                            <li><a href="#">WIRED Staff</a></li>
                            <li><a href="#">WIRED Education</a></li>
                        </ul>
                    </div>
                    <div className="col-md-3">
                        <h5 className="footer-heading mb-3">&nbsp;</h5>
                        <ul className="list-unstyled footer-links">
                            <li><a href="#">Editorial Standards</a></li>
                            <li><a href="#">Archive</a></li>
                            <li><a href="#">Site Map</a></li>
                            <li><a href="#">Accessibility Help</a></li>
                        </ul>
                    </div>
                    <div className="col-md-3">
                        <h5 className="footer-heading mb-3">REVIEWS AND GUIDES</h5>
                        <ul className="list-unstyled footer-links">
                            <li><a href="#">Reviews</a></li>
                            <li><a href="#">Buying Guides</a></li>
                            <li><a href="#">Streaming Guides</a></li>
                        </ul>
                    </div>
                    <div className="col-md-3">
                        <h5 className="footer-heading mb-3">&nbsp;</h5>
                        <ul className="list-unstyled footer-links">
                            <li><a href="#">Wearables</a></li>
                            <li><a href="#">Coupons</a></li>
                            <li><a href="#">Gift Guides</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom: Legal */}
                <div className="row mb-5 pb-5 border-bottom border-secondary">
                    <div className="col-md-4">
                        <ul className="list-unstyled footer-links">
                            <li><a href="#">Advertise</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Manage Account</a></li>
                        </ul>
                    </div>
                    <div className="col-md-4">
                        <ul className="list-unstyled footer-links">
                            <li><a href="#">Jobs</a></li>
                            <li><a href="#">Press Center</a></li>
                            <li><a href="#">Condé Nast Store</a></li>
                        </ul>
                    </div>
                    <div className="col-md-4">
                        <ul className="list-unstyled footer-links">
                            <li><a href="#">User Agreement</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Your California Privacy Rights</a></li>
                        </ul>
                    </div>
                </div>

                {/* Footer Bottom: Copyright & Social */}
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
                    <div className="footer-copyright mb-3 mb-md-0">
                        © 2026 Condé Nast. All rights reserved. <a href="#" className="text-secondary">Ad Choices</a>
                    </div>
                    <div className="footer-social d-flex gap-3">
                        <a href="#">Facebook</a>
                        <a href="#">X</a>
                        <a href="#">Pinterest</a>
                        <a href="#">YouTube</a>
                        <a href="#">Instagram</a>
                        <a href="#">TikTok</a>
                    </div>
                </div>

                <div className="text-center mt-5">
                    <button className="btn btn-dark border border-secondary btn-sm rounded-0">PRIVACY INFORMATION</button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
