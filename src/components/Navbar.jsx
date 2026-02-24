import { useEffect, useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__bar">
        {/* logo */}
        <a href="#" className="nav__logo" onClick={() => go('hero')}>
          <span className="nav__logo-h">H</span>
          <span className="nav__logo-a">A</span>
          <span className="nav__logo-de">DÉ</span>
        </a>

        {/* desktop links */}
        <nav className="nav__links" aria-label="Main">
          <button className="nav__link" onClick={() => go('anatomy')}>Anatomy</button>
          <button className="nav__link" onClick={() => go('lookbook')}>Lookbook</button>
          <button className="nav__link nav__link--accent" onClick={() => go('waitlist')}>
            Get Early Access
          </button>
        </nav>

        {/* mobile toggle */}
        <button
          className={`nav__toggle ${open ? 'nav__toggle--open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* mobile overlay */}
      <div className={`nav__overlay ${open ? 'nav__overlay--visible' : ''}`}>
        <nav className="nav__overlay-links">
          <button onClick={() => go('hero')}>Home</button>
          <button onClick={() => go('anatomy')}>Anatomy</button>
          <button onClick={() => go('lookbook')}>Lookbook</button>
          <button onClick={() => go('waitlist')}>Get Early Access</button>
        </nav>
        <p className="nav__overlay-tag">Grace meets Confidence</p>
      </div>
    </header>
  );
}
