import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_DATA } from '../data/about';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { usePageMeta } from '../hooks/usePageMeta';

gsap.registerPlugin(ScrollTrigger);

export function AboutPage({ reducedMotion = false }) {
  const [selectedTool, setSelectedTool] = useState(null);
  const [activeExpIndex, setActiveExpIndex] = useState(0);

  const skyRef = useRef(null);
  const groundRef = useRef(null);
  const groundWrapRef = useRef(null);
  const itemRefs = useRef([]);

  usePageMeta({
    title: 'Sobre mim — Vinícius Azeredo | Designer Gráfico & Diretor de Arte',
    description:
      'Designer Gráfico com 5+ anos de experiência em identidade visual, direção de arte, social media, UX/UI e editorial. Passagens por SevenX Gaming, Hipromed, Metropax e Super Compra do Dia.',
    path: '/sobre-mim'
  });

  useEffect(() => {
    if (reducedMotion) {
      setActiveExpIndex(0);
      return;
    }

    const ctx = gsap.context(() => {
      if (skyRef.current) {
        gsap.to(skyRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-main',
            start: 'top top',
            end: '+=680',
            scrub: true
          }
        });
      }

      if (groundRef.current && groundWrapRef.current) {
        gsap.fromTo(
          groundRef.current,
          { yPercent: 10 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: groundWrapRef.current,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true
            }
          }
        );
      }

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 62%',
          end: 'bottom 38%',
          onEnter: () => setActiveExpIndex(idx),
          onEnterBack: () => setActiveExpIndex(idx)
        });
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  const matchingCount = selectedTool
    ? ABOUT_DATA.experiences.filter((e) => e.tools?.includes(selectedTool)).length
    : 0;

  const toggleTool = (toolName) => {
    setSelectedTool((prev) => (prev === toolName ? null : toolName));
  };

  return (
    <div className="about-page">
      <Navbar lightSurface />

      <main id="main-content" className="about-main">
        
        <div className="about-sky" aria-hidden="true">
          <img
            ref={skyRef}
            src={ABOUT_DATA.skyBackground}
            alt=""
            className="about-sky__img"
          />
          <div className="about-sky__veil" />
          <div className="about-sky__fade" />
        </div>

        <div className="about-shell">
          
          <section className="about-hero about-hero--card" aria-label="Apresentação">
            <div className="about-portrait-wrap">
              <img
                src={ABOUT_DATA.portrait}
                alt={ABOUT_DATA.portraitAlt}
                className="about-portrait"
              />
            </div>

            <div className="about-intro">
              <h1 className="about-name">{ABOUT_DATA.name}</h1>
              <p className="about-role">{ABOUT_DATA.role}</p>

              <div className="about-bio">
                {ABOUT_DATA.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="about-meta-row">
                <span>{ABOUT_DATA.location}</span>
                <a href={`mailto:${ABOUT_DATA.email}`}>{ABOUT_DATA.email}</a>
                <a className="btn-dark" href={ABOUT_DATA.cvUrl} download>
                  Baixar CV (PDF) ↓
                </a>
              </div>
            </div>
          </section>

          
          <section className="about-columns" aria-label="Experiência e Formação">
            <div id="experiencias" className="about-col">
              <div className="about-col__head">
                <h2 className="about-section-title">Experiência</h2>
                {selectedTool && (
                  <button
                    type="button"
                    className="filter-active-chip"
                    onClick={() => setSelectedTool(null)}
                  >
                    <span>
                      {selectedTool} ({matchingCount})
                    </span>
                    <span aria-hidden="true">✕</span>
                  </button>
                )}
              </div>

              <ol className="timeline">
                {ABOUT_DATA.experiences.map((exp, idx) => {
                  const isInFocus = idx === activeExpIndex;
                  const matchesTool = selectedTool
                    ? exp.tools?.includes(selectedTool)
                    : false;
                  const isDimmed = Boolean(selectedTool && !matchesTool);

                  return (
                    <li
                      key={exp.company}
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      className={`timeline__item ${isInFocus ? 'is-focused' : ''} ${
                        matchesTool ? 'is-matched' : ''
                      } ${isDimmed ? 'is-dimmed' : ''}`}
                    >
                      <span className="timeline__year-node" aria-hidden="true">
                        {exp.year}
                      </span>
                      <div className="timeline__body">
                        <div className="timeline__title-row">
                          <h3 className="timeline__company">{exp.company}</h3>
                          {exp.latest && (
                            <span className="timeline__latest">Mais recente</span>
                          )}
                        </div>
                        <p className="timeline__meta">
                          {exp.role} · {exp.period}
                        </p>
                        <ul className="timeline__list">
                          {exp.highlights.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="about-col about-col--divided">
              <h2 className="about-section-title">
                Formação
                <br />
                &amp; cursos
              </h2>
              <div className="about-degree-block">
                <p className="about-degree">{ABOUT_DATA.education.degree}</p>
                <p className="about-institution">
                  {ABOUT_DATA.education.institution} · {ABOUT_DATA.education.period}
                </p>
              </div>

              <ul className="about-courses">
                {ABOUT_DATA.education.courses.map((course) => (
                  <li key={course.title} className="about-course-item">
                    <strong>{course.title}</strong>
                    <span>
                      {course.org} · {course.year}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="about-languages">
                <span className="about-sub-label">Idiomas</span>
                <p>{ABOUT_DATA.education.languages.join('  ·  ')}</p>
              </div>
            </div>
          </section>

          
          <section className="about-stacks" aria-label="Stacks e Ferramentas">
            <div className="about-stacks__head">
              <h2 className="about-section-title">Stacks e Ferramentas</h2>
              <div className="about-stacks__status">
                <span className="about-stacks__cat" aria-live="polite">
                  {selectedTool
                    ? `Destacando ${matchingCount} experiência${matchingCount > 1 ? 's' : ''} com ${selectedTool}`
                    : 'Clique em uma ferramenta para destacar onde foi usada'}
                </span>
                {selectedTool && (
                  <button
                    type="button"
                    className="filter-active-chip"
                    onClick={() => {
                      document
                        .getElementById('experiencias')
                        ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
                    }}
                  >
                    Ver experiências ↑
                  </button>
                )}
              </div>
            </div>

            <ul className="stacks-grid">
              {ABOUT_DATA.stacks.map((tool) => {
                const isSelected = selectedTool === tool.name;
                return (
                  <li key={tool.name}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      className={`stack-pill ${isSelected ? 'is-highlighted' : ''}`}
                      onClick={() => toggleTool(tool.name)}
                    >
                      {tool.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        
        <div ref={groundWrapRef} className="about-ground-wrap">
          <div className="about-ground" aria-hidden="true">
            <img
              ref={groundRef}
              src={ABOUT_DATA.skyBackground}
              alt=""
              className="about-ground__img"
            />
            <div className="about-ground__fade-top" />
            <div className="about-ground__veil" />
          </div>
          <Footer />
        </div>
      </main>
    </div>
  );
}
