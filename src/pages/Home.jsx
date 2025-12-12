import React from "react";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Skills from "../components/Skills.jsx";
import Projects from "../components/Projects.jsx";
import Certificates from "../components/Certificates.jsx";
import Contact from "../components/Contact.jsx";
import Achievements from "../components/Achievements.jsx";

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Skills/>
      <Projects/>
      <Achievements/>
      <Certificates/>
      <Contact/>
    </div>
  );
};

export default Home;
