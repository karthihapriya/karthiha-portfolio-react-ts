import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import ProjectsEducation from "./components/ProjectsEducation.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <ProjectsEducation />
        <Contact />
      </main>
      <footer className="footer container">
        <p>© {new Date().getFullYear()} Karthihapriya S</p>
      </footer>
    </>
  );
}
