import { useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import './Waitlist.css';

gsap.registerPlugin(ScrollTrigger);

export default function Waitlist() {
  const sectionRef = useRef(null);
  const btnRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useGSAP(() => {
    gsap.from('.wl__content', {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
    });
    gsap.from('.wl__visual', {
      x: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
    });
  }, { scope: sectionRef });

  const handleChange = (e) => {
    setError('');
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) { setError('Please fill in both fields.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError('Enter a valid email.'); return; }

    if (btnRef.current) {
      gsap.timeline()
        .to(btnRef.current, { scale: 0.9, duration: 0.1, ease: 'power2.in' })
        .to(btnRef.current, { scale: 1.08, duration: 0.3, ease: 'back.out(4)' })
        .to(btnRef.current, { scale: 1, duration: 0.2, ease: 'power2.out' });
    }

    setTimeout(() => setSubmitted(true), 400);
  };

  return (
    <section ref={sectionRef} className="wl" id="waitlist">
      {/* left — form */}
      <div className="wl__content">
        <span className="wl__eyebrow">July 2026 Launch</span>
        <h2 className="wl__heading">
          Join the<br /><em>Tribe.</em>
        </h2>
        <p className="wl__sub">
          Early members unlock exclusive launch pricing, limited-edition colourways, and first access to the HADE drop.
        </p>

        {!submitted ? (
          <form className="wl__form" onSubmit={handleSubmit} noValidate>
            <input
              className="wl__input"
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
            />
            <input
              className="wl__input"
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
            />
            {error && <p className="wl__error">{error}</p>}
            <button ref={btnRef} type="submit" className="wl__btn">
              Get Early Access
              <span className="wl__btn-flash" />
            </button>
          </form>
        ) : (
          <div className="wl__success">
            <span className="wl__success-icon">✦</span>
            <h3>You&apos;re in, {form.name.split(' ')[0]}.</h3>
            <p>We&apos;ll send your exclusive access link before launch.</p>
          </div>
        )}
      </div>

      {/* right — visual */}
      <div className="wl__visual">
        <div className="wl__visual-img">
          <img src="/Images/lifestyle.png" alt="HADE Lifestyle" />
          <div className="wl__visual-badge">
            <span>July</span>
            <strong>2026</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
