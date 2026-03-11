import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4">
          {/* Brand Section */}
          <div className="col-lg-4">
            <div className="footer-brand">
              <i className="bi bi-film"></i>
              CineVault
            </div>
            <p className="footer-description">
              Your ultimate movie companion. Discover, review, and manage your
              movie collection with our enterprise-level platform.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="social-link">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="#" className="social-link">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="social-link">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-4">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/movies">Movies</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Genres */}
          <div className="col-lg-2 col-md-4">
            <h5 className="footer-title">Genres</h5>
            <ul className="footer-links">
              <li>
                <Link to="/movies?genre=action">Action</Link>
              </li>
              <li>
                <Link to="/movies?genre=comedy">Comedy</Link>
              </li>
              <li>
                <Link to="/movies?genre=drama">Drama</Link>
              </li>
              <li>
                <Link to="/movies?genre=horror">Horror</Link>
              </li>
              <li>
                <Link to="/movies?genre=sci-fi">Sci-Fi</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-lg-2 col-md-4">
            <h5 className="footer-title">Support</h5>
            <ul className="footer-links">
              <li>
                <Link to="/help">Help Center</Link>
              </li>
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms">Terms of Service</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-2 col-md-4">
            <h5 className="footer-title">Contact</h5>
            <ul className="footer-links">
              <li>
                <a href="mailto:support@cinevault.com">
                  <i className="bi bi-envelope me-2"></i>
                  support@cinevault.com
                </a>
              </li>
              <li>
                <a href="tel:+1234567890">
                  <i className="bi bi-phone me-2"></i>
                  +1 234 567 890
                </a>
              </li>
              <li>
                <span>
                  <i className="bi bi-geo-alt me-2"></i>
                  New York, USA
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="mb-0">
                &copy; {currentYear} CineVault. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <span className="me-3">
                <i className="bi bi-heart-fill text-danger"></i> Made with love
              </span>
              <span>Version 1.0.0</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

