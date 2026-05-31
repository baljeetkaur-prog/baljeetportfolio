import { useEffect, useState } from "react";
import { FaLinkedin, FaGithub, FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector(".main-header");
      window.scrollY > 0
        ? header.classList.add("scrolled")
        : header.classList.remove("scrolled");
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  // Handle Home click: scroll to top if on home, else navigate to /
  const handleHomeClick = () => {
    if (location.pathname === "/") {
      scroll.scrollToTop({ duration: 500 });
    } else {
      window.location.href = "/";
    }
    setMenuOpen(false);
  };

  // Generate links for sections on home page
  const SectionLink = ({ to, children }) => {
    if (location.pathname === "/") {
      return (
        <ScrollLink
          to={to}
          smooth={true}
          duration={500}
          offset={-80} // adjust for sticky header
          onClick={() => setMenuOpen(false)}
        >
          {children}
        </ScrollLink>
      );
    } else {
      return (
        <Link to={`/#${to}`} onClick={() => setMenuOpen(false)}>
          {children}
        </Link>
      );
    }
  };

  return (
    <>
      <header className="main-header">
        <div className="header-container">

          {/* LEFT – HAMBURGER (mobile only) */}
          <div className="hamburger" onClick={() => setMenuOpen(true)}>
            <FaBars size={22} />
          </div>

          {/* CENTER – NAME */}
          <div className="header-left center-name">
            <span className="online-dot"></span>
            <h1 className="my-name">
              <Link to="/" className="my-name-link" onClick={handleHomeClick}>
                Baljeet Kaur
              </Link>
            </h1>
          </div>

          {/* DESKTOP NAV */}
          <nav className="header-nav desktop-only">
            <a onClick={handleHomeClick}>Home</a>
            <SectionLink to="about-section">About</SectionLink>
            <SectionLink to="skills-section">Skills</SectionLink>
            <SectionLink to="projects-section">Projects</SectionLink>
            <SectionLink to="contact-section">Contact</SectionLink>
          </nav>

          {/* RIGHT – ICONS */}
          <div className="header-right">
            <a href="https://www.linkedin.com/in/baljeet-kaur-673203383" target="_blank" rel="noreferrer">
              <FaLinkedin size={22} />
            </a>
            <a href="https://github.com/baljeetkaur-prog" target="_blank" rel="noreferrer">
              <FaGithub size={22} />
            </a>
            <a href="https://wa.me/918283018784" target="_blank" rel="noreferrer">
              <FaWhatsapp size={22} />
            </a>
          </div>
        </div>
      </header>

      {menuOpen && <div className="sidebar-overlay" onClick={() => setMenuOpen(false)} />}

      {/* MOBILE SIDEBAR */}
      <div className={`mobile-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <span className="online-dot"></span>
          <h2>
            <Link to="/" className="my-name-link" onClick={handleHomeClick}>
              Baljeet Kaur
            </Link>
          </h2>
          <FaTimes className={`close-btn ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen(false)} />
        </div>

        <div className="sidebar-links">
          <a onClick={handleHomeClick}>Home</a>
          <SectionLink to="about-section">About</SectionLink>
          <SectionLink to="skills-section">Skills</SectionLink>
          <SectionLink to="projects-section">Projects</SectionLink>
          <SectionLink to="contact-section">Contact</SectionLink>
        </div>
      </div>
    </>
  );
};

export default Header;
