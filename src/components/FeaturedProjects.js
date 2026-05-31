import "./FeaturedProjects.css";
import { FaCheck, FaGithub } from "react-icons/fa";
import { FaExternalLinkAlt } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { FiCheck } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

const FeaturedProjects = () => {
  const navigate = useNavigate();

const goToAllProjects = () => {
  window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to top
  navigate("/all-projects"); // Navigate to /all-projects
};
  
  return (
    <section id="projects-section" className="projects-section">

      {/* Heading */}
      <div className="projects-heading">
   <h2>
    Work <span className="green-text">I’ve Built</span>
  </h2>
  <p className="projects-subtext">
  A collection of thoughtfully crafted projects focused on clean structure, smooth interactions, and modern MERN development.
  </p>
      </div>

      {/* Cards */}
      <div className="projects-container">

        {/* PROJECT CARD 1 */}
    {/* PROJECT CARD 1 */}
<div className="project-card">
  <img src="/images/project10.png" className="project-image" alt="" />

  <h3 className="project-title">Royal Ride</h3>

  <p className="project-desc">
    A modern chauffeur booking platform built with Next.js, featuring a clean UI,
    dynamic content management, and a custom admin dashboard for managing bookings
    and website content efficiently.
  </p>

  {/* Points */}
  <ul className="project-points">
    <li><FiCheck className="tick" /> Modern luxury-focused UI design</li>
    <li><FiCheck className="tick" /> Built with Next.js for fast performance</li>
    <li><FiCheck className="tick" /> Custom admin dashboard for content management</li>
    <li><FiCheck className="tick" /> Cloudinary image management</li>
    <li><FiCheck className="tick" /> Formspree integration for inquiries</li>
    <li><FiCheck className="tick" /> Fully responsive across all devices</li>
  </ul>

  {/* Tech badges */}
  <div className="project-badges">
    <span>Next.js</span>
    <span>React</span>
    <span>Node.js</span>
    <span>Express</span>
    <span>MongoDB</span>
    <span>Cloudinary</span>
    <span>Formspree</span>
    <span>Vercel</span>
  </div>

  {/* Buttons */}
  <div className="project-buttons">
    <a
      href="https://github.com/baljeetkaur-prog/royalride"
      target="_blank"
      rel="noopener noreferrer"
      className="btn project-github"
    >
      <FaGithub /> Code
    </a>

    <a
      href="https://www.royalride.at/"
      target="_blank"
      rel="noopener noreferrer"
      className="btn project-live"
    >
      <FaExternalLinkAlt /> Live
    </a>
  </div>
</div>

     {/* PROJECT CARD 2 */}
<div className="project-card">
  <img src="/images/project2.png" className="project-image" alt="" />

  <h3 className="project-title">Organza Grocery Store</h3>

  <p className="project-desc">
    A full-stack MERN e-commerce grocery platform featuring a clean,
    modern UI, seamless shopping flow, and optimized media handling.
  </p>

  <ul className="project-points">
    <li><FiCheck className="tick" /> Modern, user-friendly UI</li>
    <li><FiCheck className="tick" /> Complete e-commerce flow</li>
    <li><FiCheck className="tick" /> Product listing & cart functionality</li>
    <li><FiCheck className="tick" /> Secure backend with MERN stack</li>
    <li><FiCheck className="tick" /> Cloudinary image optimization</li>
    <li><FiCheck className="tick" /> Responsive across all devices</li>
  </ul>

  <div className="project-badges">
    <span>React</span>
    <span>Node.js</span>
    <span>Express</span>
    <span>MongoDB</span>
    <span>Cloudinary</span>
  </div>

  <div className="project-buttons">
    <a href="https://github.com/baljeetkaur-prog/organzafrontend"  target="_blank"
    rel="noopener noreferrer" className="btn project-github">
      <FaGithub /> Code
    </a>
    <a
      href="https://organzafrontend.onrender.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="btn project-live"
    >
      <FaExternalLinkAlt /> Live
    </a>
  </div>
</div>

<div className="project-card">
  <img src="/images/project-3.png" className="project-image" alt="" />

  <h3 className="project-title">Akash Infra</h3>

  <p className="project-desc">
    A dynamic real estate platform built with the MERN stack, featuring
    fully manageable content, SEO optimization, and a custom admin dashboard.
  </p>

  <ul className="project-points">
    <li><FiCheck className="tick" /> Modern real estate website UI</li>
    <li><FiCheck className="tick" /> Fully dynamic content management</li>
    <li><FiCheck className="tick" /> Custom admin dashboard (Node & Express)</li>
    <li><FiCheck className="tick" /> SEO meta titles & descriptions control</li>
    <li><FiCheck className="tick" /> Cloudinary image management</li>
    <li><FiCheck className="tick" /> Formspree API for form submissions</li>
    <li><FiCheck className="tick" /> Responsive across all devices</li>
  </ul>

  <div className="project-badges">
    <span>React</span>
    <span>Node.js</span>
    <span>Express</span>
    <span>MongoDB</span>
    <span>Cloudinary</span>
    <span>Formspree</span>
  </div>

  <div className="project-buttons">
    <a href="https://github.com/baljeetkaur-prog/akashinfrafrontend"   target="_blank"
    rel="noopener noreferrer" className="btn project-github">
      <FaGithub /> Code
    </a>
    <a
      href="https://www.akashinfra.in/"
      target="_blank"
      rel="noopener noreferrer"
      className="btn project-live"
    >
      <FaExternalLinkAlt /> Live
    </a>
  </div>
</div>


      </div>

      {/* More Projects */}
 <div className="more-projects" onClick={goToAllProjects} style={{ cursor: 'pointer' }}>
  More Projects →
</div>

    </section>
  );
};

export default FeaturedProjects;
