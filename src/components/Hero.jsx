import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.from('.hero__kicker', { y: 30, opacity: 0, duration: 0.7 }, 0.2)
      .from('.hero__title span', { y: 120, opacity: 0, duration: 1, stagger: 0.12 }, 0.3)
      .from('.hero__img-wrap', { scale: 1.15, opacity: 0, duration: 1.3 }, 0.15)
      .from('.hero__caption', { y: 20, opacity: 0, duration: 0.6 }, 0.9)
      .from('.hero__meta span', { y: 16, opacity: 0, duration: 0.5, stagger: 0.08 }, 1)
      .from('.hero__cta', { y: 20, opacity: 0, duration: 0.6 }, 1.1)
      .from('.hero__marquee', { opacity: 0, duration: 0.8 }, 1.3);

    // parallax on scroll
    gsap.to('.hero__img-wrap', {
      y: -80,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      },
    });
  }, { scope: sectionRef });

  const goWaitlist = () =>
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section ref={sectionRef} className="hero" id="hero">
      {/* ── Left: Typography ── */}
      <div className="hero__left">
        <p className="hero__kicker">Est. 2026 — Mid-Luxury Hybrid Sneaker</p>

        <h1 className="hero__title" aria-label="HADE: The Grace of Luxury. The Confidence of the Wild.">
          <span>The Grace</span>
          <span>of <em>Luxury.</em></span>
          <span className="hero__title--outline">The Confidence</span>
          <span>of the <em>Wild.</em></span>
        </h1>

        <div className="hero__meta">
          <span>LWG Leather</span>
          <span className="hero__meta-sep">◆</span>
          <span>Dreamstrike Sole</span>
          <span className="hero__meta-sep">◆</span>
          <span>Gender Neutral</span>
        </div>

        <button className="hero__cta" onClick={goWaitlist}>
          <span>Join the Tribe</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* ── Right: Image ── */}
      <div className="hero__right">
        <div className="hero__img-wrap">
            <img src="/Images/Sneaker-1.png" alt="HADE Sneaker" className="hero__img" />
            <div className="hero__img-border" />
          </div>
        <p className="hero__caption">
          The HADE Hybrid — where polished leather meets trail-ready rubber.
        </p>
      </div>

      {/* ── Marquee ── */}
      <div className="hero__marquee" aria-hidden="true">
        <div className="hero__marquee-track">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="hero__marquee-item">
              Grace &amp; Confidence &amp; Comfort
              <svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="3" fill="var(--champagne)" /></svg>
            </span>
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={`dup-${i}`} className="hero__marquee-item">
              Grace &amp; Confidence &amp; Comfort
              <svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="3" fill="var(--champagne)" /></svg>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
