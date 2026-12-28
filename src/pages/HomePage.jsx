import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CASES } from '../data/cases';
import { Navbar } from '../components/Navbar';
import { WheelSelector } from '../components/WheelSelector';
import { Footer } from '../components/Footer';
import { usePageMeta } from '../hooks/usePageMeta';

gsap.registerPlugin(ScrollTrigger);

export function HomePage({ reducedMotion }) {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZooming, setIsZooming] = useState(false);
  const trackRef = useRef(null);
  const activeImgRef = useRef(null);

  usePageMeta({
    title: 'Vinícius Azeredo (VA) — Portfólio de Design',
    description:
      'Portfólio de design gráfico, direção de arte, social media e editorial de Vinícius Azeredo. Cases: Bullsbet, Jogão, Metropax Moleskine e Metropax Wallpaper.',
    path: '/'
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: false,
      onUpdate: (self) => {
        const idx = Math.min(
          CASES.length - 1,
          Math.max(0, Math.floor(self.progress * CASES.length))
        );
        setActiveIndex(idx);
      }
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const scrollToCaseIndex = (idx) => {
    const track = trackRef.current;
    if (!track) {
      setActiveIndex(idx);
      return;
    }
    const rect = track.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = track.offsetHeight - window.innerHeight;
    const targetY = trackTop + (scrollable / (CASES.length - 1)) * idx;

    window.scrollTo({
      top: targetY,
      behavior: reducedMotion ? 'auto' : 'smooth'
    });
    setActiveIndex(idx);
  };

  const handleEnterCase = (caseItem) => {
    if (isZooming) return;

    if (reducedMotion || !activeImgRef.current) {
      navigate(caseItem.route);
      return;
    }

    setIsZooming(true);
    gsap.to(activeImgRef.current, {
      scale: 1.08,
      duration: 0.38,
      ease: 'power3.out',
      onComplete: () => {
        navigate(caseItem.route, { state: { fromHub: true } });
      }
    });
  };

  const current = CASES[activeIndex];

  return (
    <div
      className="home-root"
      style={{
        '--accent': current.accent,
        '--accent-deep': current.accentDeep,
        '--accent-shadow': current.accentShadow || current.accentDeep,
        '--accent-ink': current.accentInk
      }}
    >
      <Navbar />

      <main id="main-content">
        
        <section
          ref={trackRef}
          className="hub-scroll-track"
          aria-label="Vitrine de cases em rolagem"
        >
          <div className="hub-sticky-stage">
            
            <div className="hero-backdrop">
              {CASES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={item.slug}
                    className={`hero-scene ${isActive ? 'is-active' : ''}`}
                    aria-hidden={!isActive}
                  >
                    <picture className="hero-scene__picture">
                      <source
                        media="(max-width: 960px)"
                        srcSet={item.heroImageMobile}
                      />
                      <img
                        ref={isActive ? activeImgRef : null}
                        src={item.heroImage}
                        alt={item.heroAlt}
                        className="hero-scene__img"
                      />
                    </picture>
                    <div
                      className={`hero-scene__scrim hero-scene__scrim--${item.heroAlign}`}
                    />
                  </div>
                );
              })}

              
              <div
                className="hero-bottom-fade"
                style={{ '--next-fade': current.nextFadeColor }}
                aria-hidden="true"
              />
            </div>

            
            <WheelSelector
              cases={CASES}
              activeIndex={activeIndex}
              onSelect={scrollToCaseIndex}
              onEnterCase={handleEnterCase}
              isZooming={isZooming}
              reducedMotion={reducedMotion}
            />

            
            <div
              className={`hero-content hero-content--${current.heroAlign} ${
                isZooming ? 'is-exiting' : ''
              }`}
              role="tabpanel"
              aria-label={current.name}
            >
              <div key={current.slug} className="hero-content__group">
                <div className="hero-hud-chip">
                  <span className="hud-dot" aria-hidden="true" />
                  <span>
                    {current.name.toUpperCase()} · {current.indexLabel}/0{CASES.length}
                  </span>
                </div>

                <h1 className="hero-title">
                  {current.heroTitle.split('\n').map((line, i) => (
                    <span key={i} className="hero-title__line">
                      {line}
                    </span>
                  ))}
                </h1>

                <p className="hero-subtitle">{current.heroSubtitle}</p>

                <div className="hero-actions">
                  <button
                    type="button"
                    className="cta-primary"
                    onClick={() => handleEnterCase(current)}
                  >
                    <span>Acessar case</span>
                    <span className="cta-primary__arrow" aria-hidden="true">→</span>
                  </button>

                  <span className="hero-scroll-hint">
                    {current.nextCaseName
                      ? `↓ Próximo case · ${current.nextCaseName}`
                      : '↓ Continue rolando para o rodapé'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        
        <Footer />
      </main>
    </div>
  );
}
