import { useEffect } from "react";
import "./style.css";
import Background from "./components/Background";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  // A link to a section from another page (/#projects) is resolved before React has rendered the
  // section, so scroll to it here. Reloads and back/forward keep the position the browser restores.
  useEffect(() => {
    if (performance.getEntriesByType("navigation")[0]?.type !== "navigate") return;
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen">
      <Background />
      <Nav />
      <div className="relative z-10">
        <main>
          <Hero />
          <Marquee />
          <About />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
