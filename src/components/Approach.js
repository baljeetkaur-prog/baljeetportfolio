import "./Approach.css";
import { FaCode, FaTachometerAlt, FaMobileAlt, FaReact, FaSitemap, FaUserCheck } from "react-icons/fa";

const Approach = () => {
  return (
    <section className="approach-section">
      
      {/* Center Heading */}
      <div className="approach-heading">
       <h2>
  How I <span className="green-text">Build Scalable Web Products</span>
</h2>
      </div>

      {/* Paragraph */}
      <div className="approach-subtext">
        <p>
         As a MERN stack developer, I enjoy turning ideas into efficient, user-focused digital solutions with clean architecture and optimized performance.
        </p>
      </div>

      {/* Cards Container */}
      <div className="approach-cards">

        {/* CARD 1 */}
       {/* CARD 1 */}
<div className="approach-card">
  <FaCode className="card-icon" />
  <h3>Clean Architecture</h3>
  <p>I write well-structured, readable, and maintainable code following industry best practices.</p>
</div>

{/* CARD 2 */}
<div className="approach-card">
  <FaTachometerAlt className="card-icon" />
  <h3>Optimized Performance</h3>
  <p>Applications are built to be fast, efficient, and smooth across all environments.</p>
</div>

{/* CARD 3 */}
<div className="approach-card">
  <FaMobileAlt className="card-icon" />
  <h3>Adaptive Design</h3>
  <p>Interfaces adjust seamlessly to every screen size for a consistent user experience.</p>
</div>

{/* CARD 4 */}
<div className="approach-card">
  <FaReact className="card-icon" />
  <h3>Modern Stack</h3>
  <p>I leverage React, Node.js, and modern tools to build scalable applications.</p>
</div>

{/* CARD 5 */}
<div className="approach-card">
  <FaSitemap className="card-icon" />
  <h3>Scalable Systems</h3>
  <p>Projects are structured for long-term growth, easy updates, and clean expansion.</p>
</div>

{/* CARD 6 */}
<div className="approach-card">
  <FaUserCheck className="card-icon" />
  <h3>User-Centered Approach</h3>
  <p>Every decision is guided by usability, clarity, and real user needs.</p>
</div>

      </div>
    </section>
  );
};

export default Approach;
