import { useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import BeyondCode from "./components/BeyondCode";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

import ProjectDetails from "./pages/ProjectDetails";


function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    // Special case:
    // Project Details → Back to Projects
    if (location.state?.scrollToProjects) {
      setTimeout(() => {
        const element = document.getElementById("projects");

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 50);

      // Clear the temporary navigation state.
      // This prevents a refresh from going back to Projects.
      window.history.replaceState(
        {},
        document.title,
        window.location.pathname
      );

      return;
    }

    // EVERYTHING ELSE → TOP
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [location.pathname, location.key]);

  return null;
}

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <ScrollReveal>
          <About />
        </ScrollReveal>

        <ScrollReveal>
          <Skills />
        </ScrollReveal>

        <ScrollReveal>
          <Projects />
        </ScrollReveal>

        <ScrollReveal>
          <Experience />
        </ScrollReveal>

        <ScrollReveal>
          <Education />
        </ScrollReveal>

        <ScrollReveal>
          <BeyondCode />
        </ScrollReveal>

        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>

      <Footer />
    </>
  );
}


function App() {
  return (
    <BrowserRouter>
      <ScrollManager />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/projects/:projectId"
          element={<ProjectDetails />}
        />
      </Routes>
    </BrowserRouter>
  );
}


export default App;
