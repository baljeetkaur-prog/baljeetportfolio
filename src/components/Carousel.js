import { useEffect, useState } from "react";
import { FaArrowRight, FaDownload } from "react-icons/fa";
import "./Carousel.css";

const Carousel = () => {
  const words = ["Frontend", "Full-Stack", "MERN"];
  const [currentWord, setCurrentWord] = useState(0);
  const [visible, setVisible] = useState(true);
  const scrollToProjects = () => {
  const element = document.getElementById("projects-section");
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

useEffect(() => {
  const interval = setInterval(() => {
    setVisible(false);

    setTimeout(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
      setVisible(true);
    }, 500);
  }, 2500);

  return () => clearInterval(interval);
}, []);


  return (
    <section className="carousel-section">
      <div className="carousel-container">

        {/* TOP BADGE */}
        <div className="availability-badge">
          <span className="online-dot"></span>
          Open to MERN Stack Opportunities
                  </div>

        {/* MAIN NAME */}
        <h1 className="hero-name">Baljeet Kaur</h1>

        {/* ROTATING ROLE TEXT */}
<h2 className="hero-role">
  <span className="fade-word-wrapper">
    <span className={`fade-text ${visible ? "visible" : "hidden"}`}>
      {words[currentWord]}
    </span>
  </span>
  <span className="hero-role-static"> Developer</span>
</h2>

        {/* PARAGRAPH */}
<p className="hero-description">
  A MERN stack web developer specializing in modern websites with
  visually impressive UI, clean architecture, and smooth user experiences.
</p>

        {/* BUTTONS */}
        <div className="hero-buttons">
        <button className="btn primary" onClick={scrollToProjects}>
  <FaArrowRight className="btn-icon" /> Explore My Work
</button>

<a
  href="/images/Baljeet Kaur Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="btn secondary"
>
  <FaDownload className="btn-icon" /> Download Resume
</a>
        </div>

        {/* EXPERIENCE + PROJECTS */}
        <div className="hero-stats">
          <span>Hands-On Industry Experience</span>
          <span>10+ Production-Ready Projects</span>
        </div>
      </div>
    </section>
  );
};

export default Carousel;
