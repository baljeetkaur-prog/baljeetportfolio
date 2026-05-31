import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Projects from "./Projects";


const Siteroutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/all-projects" element={<Projects/>}/>
      </Routes>
    </>
  );
};

export default Siteroutes;
