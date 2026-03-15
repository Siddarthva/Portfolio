import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useScrollProgress } from './hooks/useScrollReveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import { Analytics } from "@vercel/analytics/react"
import './App.css';

function App() {
  useSmoothScroll();
  const scrollProgress = useScrollProgress();

  return (
    <div className="App">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <div className="ambient-left"></div>
      <div className="ambient-right"></div>
      <div className="ambient-hero"></div>
      <div className="ambient-top"></div>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Analytics/>
    </div>
  );
}

export default App;
