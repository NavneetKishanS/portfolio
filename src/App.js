import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./ThemeContext";
import "./themes.css";
import IntroSplash from "./components/IntroSplash";
import Ambient from "./components/Ambient";
import Particles from "./components/Particles";
import ShareCard from "./components/ShareCard";
import Header from "./components/Header";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import SideNav from "./components/SideNav";
import AllProjects from "./components/AllProjects";
import ProjectDetail from "./components/ProjectDetail";
import OrbitPrototype from "./components/OrbitPrototype";

function Home() {
  return (
    <>
      <IntroSplash />
      <Ambient />
      <Particles />
      <Header />
      <SideNav />
      <ShareCard />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<AllProjects />} />
          <Route path="/orbit" element={<OrbitPrototype />} />
          <Route path="/project/:slug" element={<ProjectDetail />} />
        </Routes>
      </HashRouter>
    </ThemeProvider>
  );
}

export default App;
