import React from 'react';
import Hero from '../components/hero/Hero';
import About from '../components/about/About';
import Skills from '../components/skills/Skills';
import Services from '../components/services/Services';
import Experience from '../components/experience/Experience';
import Education from '../components/education/Education';
import Projects from '../components/projects/Projects';
import Testimonials from '../components/testimonials/Testimonials';
import Blog from '../components/blog/Blog';
import Contact from '../components/contact/Contact';

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Services />
      <Experience />
      <Education />
      <Projects />
      <Testimonials />
      <Blog />
      <Contact />
    </>
  );
}

export default HomePage;
