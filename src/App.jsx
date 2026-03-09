import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
// import ParticleBackground from "./components/ParticlesBackground";
import Contact from "./sections/Contact";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Footer from './sections/Footer';
import Home from './sections/Home';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Testimonials from './sections/Testimonials';
import IntroAnimation from "./components/IntroAnimation";
import React, { useState } from "react";
// import ParticleBackground from "./components/ParticlesBackground";

export default function App() {
  const [introDone, setIntroDone] = React.useState(false);
  return(
    <>
    {!introDone && <IntroAnimation onFinish={()=> setIntroDone(true)}/>}

      {introDone && (
        <div className="relative gradient text-white">
          <CustomCursor/>
          {/* <ParticleBackground/> */}

         <Navbar/>
         <Home/>
         <About/>
         <Skills/>
         <Projects/>
         <Experience/>
         <Testimonials/>
         <Contact/>
         <Footer/>
        </div>
      )}
    </>
  )
}