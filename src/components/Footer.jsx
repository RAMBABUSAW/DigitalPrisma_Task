import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span>Digital</span> Prisma
          </Link>

          <p>
            Helping businesses build a stronger digital presence through
            practical and creative solutions.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>

          <Link to="/">Home</Link>
          <Link to="/#about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/#contact">Contact</Link>
        </div>

        <div className="footer-links">
          <h4>Services</h4>

          <span>Website Development</span>
          <span>SEO</span>
          <span>Digital Marketing</span>
          <span>App Development</span>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Digital Prisma. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
