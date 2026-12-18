import './styles/globals.scss';
import { useEffect } from 'react';
import Navbar from './components/navbar/Navbar';
import Introduction from './pages/introduction/Introduction';
import Research from './pages/research/Research';
import Experience, { AcademicOutreach } from './pages/experience/Experience';
import Projects from './pages/projects/Projects';
import Education from './pages/education/Education';
import Skills from './pages/skills/Skills';
import Contact from './pages/contact/Contact';
import './App.scss';

export default function App() {
  useEffect(() => {
    // The target of an incoming deep link may not exist until React has mounted.
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" className="wrap">
        <Introduction />
        <Research />
        <Experience />
        <Projects />
        <div className="background">
          <Education />
          <Skills />
        </div>
        <AcademicOutreach />
        <Contact />
      </main>
    </>
  );
}
