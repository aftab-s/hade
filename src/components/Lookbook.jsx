import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import './Lookbook.css';

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  {
    id: 1,
    location: 'Dubai',
    tag: 'Business District',
    desc: 'Tailored trousers, linen blazer, polished concrete. Elevated sophistication.',
    imgSrc: '/Images/dubai.png',
    imgLabel: 'Dubai Corporate Look',
  },
  {
    id: 2,
    location: 'Western Ghats',
    tag: 'Monsoon Trail',
    desc: 'Cargo joggers, tech shell, laterite & mist. Adventure-ready comfort.',
    imgSrc: '/Images/wg.png',
    imgLabel: 'Western Ghats Trek',
  },
  {
    id: 3,
    location: 'Tokyo',
    tag: 'Street Style',
    desc: 'Wide-leg denim, structured overcoat, minimalism. Urban edge refined.',
    imgSrc: '/Images/tokyo.png',
    imgLabel: 'Tokyo Street Style',
  },
  {
    id: 4,
    location: 'Copenhagen',
    tag: 'Gallery Opening',
    desc: 'Soft knit, relaxed tailoring, architectural lines. Scandinavian elegance.',
    imgSrc: '/Images/copenhagen.png',
    imgLabel: 'Copenhagen Gallery',
  },
  {
    id: 5,
    location: 'Goa',
    tag: 'Weekend Escape',
    desc: 'Rolled linen, open collar, salt-air breeze. Effortless leisure style.',
    imgSrc: '/Images/goa.png',
    imgLabel: 'Goa Weekend',
  },
];

export default function Lookbook() {
  const ref = useRef(null);

  useGSAP(() => {
    gsap.from('.look__header', {
      y: 50,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 80%' },
    });

    const feat = ref.current.querySelector('.look__feature');
    if (feat) {
      const img = feat.querySelector('.look__feature-img-wrap');
      const text = feat.querySelector('.look__feature-text');

      gsap.from(img, {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: feat, start: 'top 80%' },
      });

      gsap.from(text, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: feat, start: 'top 75%' },
      });
    }

    gsap.from('.look__card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.look__grid', start: 'top 80%' },
    });
  }, { scope: ref });

  const featured = scenes[0];
  const rest = scenes.slice(1);

  return (
    <section ref={ref} className="look" id="lookbook">
      <div className="look__inner">
        {/* ── Header ── */}
        <div className="look__header">
          <span className="look__eyebrow">The Lookbook</span>
          <h2 className="look__heading">
            Styled for every<br />
            <em>terrain &amp; occasion.</em>
          </h2>
        </div>

        {/* ── Featured scene ── */}
        <div className="look__feature">
          <div className="look__feature-img-wrap">
            {featured.imgSrc ? (
              <img
                src={featured.imgSrc}
                alt={featured.imgLabel}
                className="look__feature-img"
              />
            ) : (
              <div className="look__feature-img img-placeholder">
                <span>{featured.imgLabel}</span>
              </div>
            )}
            <span className="look__feature-num">01</span>
          </div>
          <div className="look__feature-text">
            <span className="look__tag">{featured.tag}</span>
            <h3 className="look__title">{featured.location}</h3>
            <p className="look__desc">{featured.desc}</p>
            <div className="look__line" />
          </div>
        </div>

        {/* ── Grid of remaining scenes ── */}
        <div className="look__grid">
          {rest.map((s, i) => (
            <div key={s.id} className="look__card">
              <div className="look__card-img-wrap">
                {s.imgSrc ? (
                  <img
                    src={s.imgSrc}
                    alt={s.imgLabel}
                    className="look__card-img"
                  />
                ) : (
                  <div className="look__card-img img-placeholder">
                    <span>{s.imgLabel}</span>
                  </div>
                )}
                <span className="look__card-num">0{i + 2}</span>
              </div>
              <div className="look__card-body">
                <span className="look__tag">{s.tag}</span>
                <h3 className="look__title">{s.location}</h3>
                <p className="look__desc">{s.desc}</p>
                <div className="look__line" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
