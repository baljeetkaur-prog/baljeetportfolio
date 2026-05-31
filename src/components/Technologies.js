import "./Technologies.css";

const techList = [
  { img: "/images/react.png", name: "React" },
  { img: "/images/nodejs.png", name: "Node.js" },
  { img: "/images/express.png", name: "Express" },
  { img: "/images/mongodb.png", name: "MongoDB" },
  { img: "/images/postman.png", name: "Postman" },
  { img: "/images/javascript.png", name: "JavaScript" },
  { img: "/images/html.png", name: "HTML" },
  { img: "/images/css.png", name: "CSS" },
  { img: "/images/git.png", name: "Git" },
  { img: "/images/github.png", name: "GitHub" },
  { img: "/images/vscode.png", name: "VS Code" },
  { img: "/images/photoshop.png", name: "Photoshop" },
];

const Technologies = () => {
  return (
    <section id="skills-section" className="tech-section">
   <div className="tech-heading">
  <h2>Building with</h2>
  <h3 className="tech-green">Modern Tech & Tools</h3>
</div>

      {/* FULL-WIDTH SCROLL BAR */}
      <div className="tech-bar">
        <div className="tech-container">
          <div className="tech-scroll">
            {[...techList, ...techList].map((item, index) => (
              <div className="tech-box" key={index}>
                <img src={item.img} alt={item.name} className="tech-icon" />
                <p className="tech-name">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default Technologies;
