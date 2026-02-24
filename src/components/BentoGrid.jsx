import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import './BentoGrid.css';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    id: 'grace',
    num: '01',
    tag: 'Grace',
    title: 'LWG-Certified Premium Leather',
    body: 'Full-grain leather sourced from Leather Working Group-certified tanneries. Supple, breathable, and aged to perfection — every crease tells a story.',
    imgLabel: 'Leather Upper Close-up — 3:4',
    imgSrc: '/Images/grace.png',
    aspect: '1 / 1',
  },
  {
    id: 'confidence',
    num: '02',
    tag: 'Confidence',
    title: 'Multi-terrain Rubber Outsole',
    body: 'Directional rubber pods engineered for grip — from rain-slick marble lobbies to monsoon mountain trails. Bold treads for bold people.',
    imgLabel: 'Outsole Tread Macro — 1:1',
    imgSrc: '/Images/confidence.png',
    aspect: '1 / 1',
  },
  {
    id: 'comfort',
    num: '03',
    tag: 'Comfort',
    title: 'Dreamstrike EVA Midsole',
    body: 'Cloud-foam cushioning absorbs impact and rebounds energy. Engineered for the 10 000-step day — boardroom to base-camp.',
    imgLabel: 'Midsole Cross-section — 1:1',
    imgSrc: '/Images/comfort.png',
    aspect: '1 / 1',
  },
];

export default function BentoGrid() {
  const ref = useRef(null);

  useGSAP(() => {
    const rows = ref.current.querySelectorAll('.anat__row');
    rows.forEach((row) => {
      const img = row.querySelector('.anat__img-wrap');
      const text = row.querySelector('.anat__text');

      gsap.from(img, {
        x: row.classList.contains('anat__row--flip') ? 60 : -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: row, start: 'top 80%' },
      });

      gsap.from(text, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: row, start: 'top 75%' },
      });
    });

    gsap.from('.anat__header', {
      y: 50,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 80%' },
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="anat" id="anatomy">
      {/* section header */}
      <div className="anat__header">
        <span className="anat__eyebrow">The Hybrid Anatomy</span>
        <h2 className="anat__heading">
          Built from<br />
          <em>Two Worlds.</em>
        </h2>
      </div>

      {/* feature rows */}
      <div className="anat__rows">
        {features.map((f, i) => (
          <div
            key={f.id}
            className={`anat__row ${i % 2 !== 0 ? 'anat__row--flip' : ''}`}
          >
            <div className="anat__img-wrap" style={{ aspectRatio: f.aspect }}>
              {f.imgSrc ? (
                <img src={f.imgSrc} alt={f.title} className="anat__img" />
              ) : (
                <div className="anat__img img-placeholder">
                  <span>{f.imgLabel}</span>
                </div>
              )}
              <span className="anat__img-num">{f.num}</span>
            </div>

            <div className="anat__text">
              <span className="anat__tag">{f.tag}</span>
              <h3 className="anat__title">{f.title}</h3>
              <p className="anat__body">{f.body}</p>
              <div className="anat__line" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
