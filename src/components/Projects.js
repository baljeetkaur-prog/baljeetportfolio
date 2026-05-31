import "./Projects.css";
import { FaArrowLeft, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { FiCheck } from "react-icons/fi";
import { Link } from "react-router-dom";
import { allProjects } from "./projectsData"; // import your data
import { Helmet } from "react-helmet"; // import Helmet

const Projects = () => {
  return (
    <section className="allproj-wrapper">
      {/* Helmet for SEO */}
      <Helmet>
        <title>All Projects | Baljeet Kaur Portfolio</title>
        <meta
          name="description"
          content="Explore all projects by Baljeet Kaur, MERN stack developer. Featuring React, Node.js, Express, MongoDB projects with clean UI, responsive design, and optimized performance."
        />
        <meta
          name="keywords"
          content="Baljeet Kaur, MERN stack developer, projects, portfolio, React, Node.js, Express, MongoDB, web development, full stack developer"
        />
      </Helmet>

      <div className="allproj-container">

        {/* Top Bar */}
        <div className="allproj-topbar">
          <Link to="/" className="allproj-backbtn">
            <FaArrowLeft className="allproj-backicon" /> Back
          </Link>
          <h2 className="allproj-title">All Projects</h2>
        </div>

        {/* Cards List */}
        <div className="allproj-grid">
          {allProjects.map((project, i) => (
            <div className="allproj-card" key={i}>
              <img src={project.img} className="allproj-image" alt={project.title} />

              <h3 className="allproj-card-title">{project.title}</h3>

              <p className="allproj-card-desc">{project.desc}</p>

              <ul className="allproj-features">
                {project.features.map((feature, index) => (
                  <li key={index}><FiCheck className="allproj-tick" /> {feature}</li>
                ))}
              </ul>

              <div className="allproj-techbadges">
                {project.tech.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>

              <div className="allproj-btnwrap">
                <a href={project.code} className="allproj-githubbtn">
                  <FaGithub /> Code
                </a>
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="allproj-livebtn">
                  <FaExternalLinkAlt /> Live
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
