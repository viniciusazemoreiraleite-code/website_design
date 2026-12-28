import { useEffect, useRef, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CASES, getCaseBySlug } from '../data/cases';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SeamlessCarousel } from '../components/SeamlessCarousel';
import { Lightbox } from '../components/Lightbox';
import { usePageMeta } from '../hooks/usePageMeta';

gsap.registerPlugin(ScrollTrigger);

export function CasePage({ slug, reducedMotion = false }) {
  const item = getCaseBySlug(slug);
  const [lightboxState, setLightboxState] = useState({ items: [], index: null });
  const footerBgRef = useRef(null);
  const footerWrapRef = useRef(null);

  usePageMeta({
    title: item?.seoTitle || 'Case | Vinícius Azeredo',
    description: item?.seoDescription || '',
    path: item?.route || '/'
  });

  useEffect(() => {
    if (reducedMotion || !footerBgRef.current || !footerWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerBgRef.current,
        { yPercent: 10 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: footerWrapRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true
          }
        }
      );
    });

    return () => ctx.revert();
  }, [reducedMotion, slug]);

  if (!item) {
    return <Navigate to="/" replace />;
  }

  const currentIdx = CASES.findIndex((c) => c.slug === item.slug);
  const nextCase = CASES[(currentIdx + 1) % CASES.length];

  const openLightbox = (items, index) => {
    setLightboxState({ items, index });
  };

  const closeLightbox = () => {
    setLightboxState({ items: [], index: null });
  };

  return (
    <div
      className="case-page"
      data-case={item.slug}
      style={{
        '--accent': item.accent,
        '--accent-deep': item.accentDeep,
        '--accent-shadow': item.accentShadow || item.accentDeep,
        '--accent-ink': item.accentInk
      }}
    >
      <Navbar />

      <main id="main-content">
        
        <section className="case-hero" aria-label={`Capa do case ${item.name}`}>
          <div className="case-hero__media">
            <picture className="case-hero__picture">
              <source
                media="(max-width: 960px)"
                srcSet={item.heroImageMobile}
              />
              <img
                src={item.heroImage}
                alt={item.heroAlt}
                className="case-hero__img"
              />
            </picture>
            <div className="case-hero__fade" aria-hidden="true" />
          </div>

          <Link className="case-back-btn" to="/">
            <span className="case-back-btn__arrow" aria-hidden="true">←</span>
            <span>Voltar aos cases</span>
          </Link>
        </section>

        <article className="case-article">
          <div className="case-shell">
            <header className="case-header">
              <h1 className="case-title">{item.name}</h1>
              <p className="case-role">{item.caseRole}</p>
              <p className="case-lead">{item.caseLead}</p>
            </header>

            
            {item.metricCards && item.metricCards.length > 0 && (
              <section className="case-metrics" aria-label="Resultados e entregas do projeto">
                {item.metricCards.map((card, i) => (
                  <div key={i} className="metric-card">
                    <span className="metric-card__value">{card.value}</span>
                    <h2 className="metric-card__label">{card.label}</h2>
                    <p className="metric-card__detail">{card.detail}</p>
                  </div>
                ))}
              </section>
            )}

            
            {item.sections?.map((sec) => (
              <section
                key={sec.id}
                className="case-gallery-section"
                aria-label={sec.title}
              >
                <div className="case-section-head">
                  <h2 className="case-heading case-heading--lg">{sec.title}</h2>
                  {sec.items && (
                    <span className="case-section-count">
                      {sec.items.length} peças · Clique para ampliar
                    </span>
                  )}
                </div>

                {sec.layout === 'carousels' ? (
                  <div className="carousels-stack">
                    {sec.carousels.map((car) => (
                      <SeamlessCarousel
                        key={car.title}
                        title={car.title}
                        slides={car.slides}
                        onExpand={openLightbox}
                      />
                    ))}
                  </div>
                ) : (
                  <div className={`case-gallery case-gallery--${sec.layout}`}>
                    {sec.items.map((piece, idx) => (
                      <button
                        key={piece.src}
                        type="button"
                        className={`case-piece case-piece--${sec.layout}`}
                        aria-label={`Ampliar ${piece.alt}`}
                        onClick={() => openLightbox(sec.items, idx)}
                      >
                        <img
                          src={piece.src}
                          alt={piece.alt}
                          className="case-piece__img"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </section>
            ))}

            <section className="next-case-banner" aria-label="Próximo case">
              <div>
                <span className="next-case-banner__eyebrow">Próximo Case</span>
                <h2 className="next-case-banner__title">{nextCase.name}</h2>
                <p className="next-case-banner__desc">{nextCase.heroSubtitle}</p>
              </div>
              <div className="next-case-banner__actions">
                <Link className="btn-ghost-dark" to="/">
                  ← Todos os cases
                </Link>
                <Link className="cta-primary" to={nextCase.route}>
                  <span>Acessar case</span>
                  <span className="cta-primary__arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </section>
          </div>
        </article>

        
        <div ref={footerWrapRef} className="about-ground-wrap case-ground-wrap">
          <div className="about-ground" aria-hidden="true">
            <picture className="about-ground__picture">
              <source
                media="(max-width: 960px)"
                srcSet={item.heroImageMobile}
              />
              <img
                ref={footerBgRef}
                src={item.heroImage}
                alt=""
                className="about-ground__img"
              />
            </picture>
            <div className="about-ground__fade-top" />
            <div className="about-ground__veil" />
          </div>
          <Footer />
        </div>
      </main>

      <Lightbox
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        onClose={closeLightbox}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) => ({ ...prev, index: nextIndex }))
        }
      />
    </div>
  );
}
