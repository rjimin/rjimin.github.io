import { useEffect, useRef, useState } from 'react';
import { LuDownload, LuMenu, LuMoon, LuSun, LuX } from 'react-icons/lu';
import { profile, sections } from '../../data';
import './Navbar.scss';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('about');
  const header = useRef(null);
  const trigger = useRef(null);

  function toggleTheme() {
    const root = document.documentElement;
    const current = root.dataset.theme;
    const isDark = current ? current === 'dark' : window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    const dark = !isDark;
    root.dataset.theme = dark ? 'dark' : 'light';
    try {
      localStorage.setItem('darkMode', String(dark));
    } catch {
      // Private browsing can disable persistent storage.
    }
  }

  useEffect(() => {
    const targets = sections.map(name => document.getElementById(name.toLowerCase()));
    function highlight() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = targets.filter(el => el.getBoundingClientRect().top <= header.current.offsetHeight + 55);
      setActive(atEnd ? 'contact' : current.pop()?.id || 'about');
    }
    highlight();
    window.addEventListener('scroll', highlight, { passive: true });
    window.addEventListener('resize', highlight);
    return () => {
      window.removeEventListener('scroll', highlight);
      window.removeEventListener('resize', highlight);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current.focus();
      } else if (event.type !== 'keydown' && !header.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  return (
    <header ref={header}>
      <div className="wrap nav-row">
        <a href="#about" className="brand" aria-label="Jimin Ryu home" onClick={() => setOpen(false)}>
          <img width="40" height="30" alt="" src="/jr.svg" />
        </a>
        <button type="button" className="icon menu" ref={trigger} aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <LuX /> : <LuMenu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? 'open' : ''}>
          {sections.map(name => {
            const id = name.toLowerCase();
            return (
              <a key={id} href={'#' + id} aria-current={id === active ? 'location' : undefined}
                onClick={() => setOpen(false)}>{name}</a>
            );
          })}
        </nav>
        <div className="utility">
          <button type="button" className="icon theme" onClick={toggleTheme} aria-label="Toggle dark mode">
            <LuMoon className="moon" /><LuSun className="sun" />
          </button>
          <a className="cv" href={profile.cv} download><LuDownload size={16} />Download CV</a>
        </div>
      </div>
    </header>
  );
}
