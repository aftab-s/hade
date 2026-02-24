import './Footer.css';

const nav = [
  { label: 'Anatomy', id: 'anatomy' },
  { label: 'Lookbook', id: 'lookbook' },
  { label: 'Waitlist', id: 'waitlist' },
];

const legal = ['Privacy', 'Terms', 'Sustainability'];

export default function Footer() {
  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="ft">
      {/* top strip */}
      <div className="ft__top">
        <a href="#hero" className="ft__logo" onClick={(e) => go(e, 'hero')}>
          <span className="ft__logo-h">H</span>
          <span className="ft__logo-a">A</span>
          <span className="ft__logo-de">DÉ</span>
        </a>

        <nav className="ft__nav" aria-label="Footer">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="ft__nav-link" onClick={(e) => go(e, n.id)}>
              {n.label}
            </a>
          ))}
        </nav>
      </div>

      {/* big tagline (funky oversized) */}
      <div className="ft__tagline" aria-hidden="true">
        Grace &amp; Confidence
      </div>

      {/* bottom */}
      <div className="ft__bottom">
        <p className="ft__copy">&copy; 2026 HADE. All rights reserved.</p>
        <div className="ft__legal">
          {legal.map((l) => (
            <a key={l} href="#" className="ft__legal-link">{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
