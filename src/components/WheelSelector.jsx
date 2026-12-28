import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function WheelSelector({
  cases,
  activeIndex,
  onSelect,
  onEnterCase,
  isZooming,
  reducedMotion
}) {
  const cardRefs = useRef([]);

  useEffect(() => {
    const isMobile =
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 960px)').matches;

    if (isMobile) {
      cardRefs.current.forEach((el) => {
        if (!el) return;
        gsap.set(el, { clearProps: 'transform,opacity,zIndex' });
      });
      return;
    }

    const total = cases.length;

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;

      let diff = idx - activeIndex;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      const isActive = diff === 0;
      const isVisible = Math.abs(diff) <= 1;

      const targetY = diff * 94;
      const targetRotation = -diff * 12;
      const targetX = isActive ? 0 : -22;
      const targetOpacity = isActive ? 0.96 : isVisible ? 0.46 : 0;
      const targetScale = isActive ? 1 : 0.9;

      if (reducedMotion) {
        gsap.set(el, {
          x: targetX,
          y: targetY,
          rotation: targetRotation,
          opacity: targetOpacity,
          scale: targetScale,
          zIndex: isActive ? 5 : 2
        });
      } else {
        gsap.to(el, {
          x: targetX,
          y: targetY,
          rotation: targetRotation,
          opacity: targetOpacity,
          scale: targetScale,
          zIndex: isActive ? 5 : 2,
          duration: 0.42,
          ease: 'power3.out',
          overwrite: 'auto'
        });
      }
    });
  }, [activeIndex, cases.length, reducedMotion]);

  const handleKeyDown = (e, idx) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      onSelect((idx + 1) % cases.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      onSelect((idx - 1 + cases.length) % cases.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      onSelect(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      onSelect(cases.length - 1);
    }
  };

  return (
    <aside
      className={`wheel-selector ${isZooming ? 'is-hidden' : ''}`}
      aria-label="Seletor giratório de cases"
    >
      <div className="wheel-track" role="tablist" aria-orientation="vertical">
        {cases.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.slug}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`${item.name} — ${item.projectType}`}
              tabIndex={isActive ? 0 : -1}
              className={`wedge ${isActive ? 'is-active' : ''}`}
              style={{
                '--wedge-bg': item.wedgeBg,
                '--wedge-logo-bg': item.wedgeLogoBg,
                '--wedge-accent': item.accent
              }}
              onClick={() => (isActive ? onEnterCase(item) : onSelect(idx))}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              <div className="wedge__logo" aria-hidden="true">
                {item.logoImage ? (
                  <img
                    src={item.logoImage}
                    alt=""
                    className="wedge__logo-img"
                  />
                ) : (
                  <span>{item.logoText}</span>
                )}
              </div>
              <div className="wedge__text">
                <strong className="wedge__title">{item.shortName}</strong>
                <span className="wedge__type">{item.projectType}</span>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
