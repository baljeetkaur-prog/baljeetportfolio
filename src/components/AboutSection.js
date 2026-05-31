import "./AboutSection.css";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaDownload } from "react-icons/fa";

const AboutSection = () => {
  const scrollToContact = () => {
  const element = document.getElementById("contact-section");
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};
  return (
  <section id="about-section" className="about-section">

      {/* CENTER HEADING */}
    <div className="about-heading">
  <h2>Passionate about building</h2>
  <h3 className="green-text">impactful digital experiences</h3>
</div>


      <div className="about-container">

        {/* LEFT IMAGE */}
        <div className="about-image-wrapper">
          <img src="/images/profile_pic.png" alt="profile" className="about-image" />

          {/* OVERLAY BOX */}
          <div className="location-box">
            <FaMapMarkerAlt className="location-icon" />
            <div>
              <p className="location-title">India</p>
              <p className="location-sub">Available Globally</p>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-text">
<p>
  I’m a skilled <strong>MERN stack developer</strong> who specializes in creating modern, polished digital products that feel smooth, fast, and intuitive to use. I focus strongly on clean architecture, structured code, and thoughtful design decisions so every project not only looks refined but also delivers a seamless experience across all screen sizes and devices.
</p>

<p>
  With hands-on experience in <strong>React, Node.js, Express.js, and MongoDB</strong>, I turn ideas and requirements into scalable, reliable, and production-ready solutions. I build interactive user interfaces, well-structured APIs, and secure backend logic while ensuring the codebase remains clean, efficient, and easy to extend as business needs evolve.
</p>

<p>
  I believe truly great digital products strike the right balance between <strong>performance, usability, and visual clarity</strong>. My development approach prioritizes speed, responsiveness, and long-term stability while following modern best practices. I continuously sharpen my skills and stay updated with new tools to deliver work that creates real impact for startups, growing businesses, and ambitious digital ideas.
</p>


 <div className="about-buttons">
<button className="btn contact-btn" onClick={scrollToContact}>
  Let’s Work Together
</button>
 <a
    href="/images/Baljeet Kaur Resume.pdf"
    download="Baljeet Kaur Resume.pdf"
    className="btn resume-btn"
  >
    <FaDownload /> Download Resume
  </a>
</div>

          {/* AVAILABLE STATUS */}
          <div className="available-status">
  <span className="online-dot"></span> Open to new opportunities & projects
</div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
