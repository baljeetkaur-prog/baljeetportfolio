import Carousel from "./Carousel";
import AboutSection from "./AboutSection";
import Technologies from "./Technologies";
import Approach from "./Approach";
import FeaturedProjects from "./FeaturedProjects";
import ContactForm from "./ContactForm";
import { Helmet } from "react-helmet";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Baljeet Kaur - MERN Stack Developer | Portfolio</title>
        <meta
          name="description"
          content="Welcome to the portfolio of Baljeet Kaur, a professional MERN stack developer. Explore projects built with React, Node.js, Express, and MongoDB, showcasing clean UI, responsive design, and optimized performance."
        />
        <meta
          name="keywords"
          content="Baljeet Kaur, MERN stack developer, React developer, Node.js, Express, MongoDB, portfolio, web developer, full stack developer, frontend, backend, projects"
        />
        <meta name="author" content="Baljeet Kaur" />

        {/* Open Graph */}
        <meta property="og:title" content="Baljeet Kaur - MERN Stack Developer | Portfolio" />
        <meta property="og:description" content="Professional MERN stack developer showcasing projects built with React, Node.js, Express, and MongoDB." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://baljeetportfolio.onrender.com/" />
     

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Baljeet Kaur - MERN Stack Developer | Portfolio" />
        <meta name="twitter:description" content="Professional MERN stack developer showcasing projects built with React, Node.js, Express, and MongoDB." />
      
      </Helmet>

      <Carousel />
      <AboutSection />
      <Technologies />
      <Approach />
      <FeaturedProjects />
      <ContactForm />
    </>
  );
};

export default Home;
