import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import AnimatedBackground from './components/AnimatedBackground';

function App() {
  useEffect(() => {
    const handleMouseMove = (e) => {
      // Use requestAnimationFrame for smoother performance during mouse tracking
      requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="app">
      <div className="mouse-glow"></div>
      <AnimatedBackground />
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Emiliano Duma. Fullstack Developer & Backend Architect.</p>
        </div>
      </footer>

      <style jsx>{`
        .footer {
          padding: 6rem 0;
          text-align: center;
          border-top: 1px solid var(--glass-border);
          color: var(--text-muted);
          font-size: 0.95rem;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}

export default App;
