import "./Footer.css";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

const Footer = () => {

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-section">

      {/* Top border */}
      <div className="footer-border"></div>

      {/* Content container */}
      <div className="footer-container">

        {/* Left: Name + Email & Phone */}
        <div className="footer-left">
          <h3>Baljeet Kaur</h3>
          <div className="footer-contact">
            <div className="contact-item">
              <FaEnvelope className="contact-icon" /> baljeetkor6@gmail.com
            </div>
            <div className="contact-item">
              <FaPhone className="contact-icon" /> +91-8283018784
            </div>
          </div>
        </div>

        {/* Right: Scroll to top */}
        <div className="footer-right">
          <button className="top-btn" onClick={scrollToTop}>
            <FaArrowUp /> Top
          </button>
        </div>

      </div>

    </footer>
  );
};

export default Footer;
