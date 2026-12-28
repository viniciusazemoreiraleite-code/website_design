import { useRef, useState } from 'react';

export function SeamlessCarousel({ title, slides, onExpand }) {
  const trackRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || !track.firstElementChild) return;
    const slideW = track.firstElementChild.clientWidth || 1;
    const idx = Math.round(track.scrollLeft / slideW);
    setCurrentSlide(Math.max(0, Math.min(slides.length - 1, idx)));
  };

  const scrollToSlide = (targetIdx) => {
    const track = trackRef.current;
    if (!track || !track.firstElementChild) return;
    const clamped = Math.max(0, Math.min(slides.length - 1, targetIdx));
    const slideW = track.firstElementChild.clientWidth;
    track.scrollTo({
      left: clamped * slideW,
      behavior: 'smooth'
    });
    setCurrentSlide(clamped);
  };

  return (
    <div className="seamless-carousel">
      <div className="seamless-carousel__head">
        <div className="seamless-carousel__info">
          <h3 className="seamless-carousel__title">{title}</h3>
          <span className="seamless-carousel__meta">
            {slides.length} lâminas contínuas · Role na horizontal ou clique para expandir
          </span>
        </div>

        <div className="seamless-carousel__controls">
          <button
            type="button"
            className="carousel-nav-btn"
            aria-label={`Rolar carrossel ${title} para a esquerda`}
            onClick={() => scrollToSlide(currentSlide - 1)}
            disabled={currentSlide === 0}
          >
            ←
          </button>
          <button
            type="button"
            className="carousel-nav-btn"
            aria-label={`Rolar carrossel ${title} para a direita`}
            onClick={() => scrollToSlide(currentSlide + 1)}
            disabled={currentSlide === slides.length - 1}
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="seamless-carousel__track"
        role="region"
        aria-label={`Carrossel ${title}`}
        tabIndex={0}
        onScroll={handleScroll}
      >
        {slides.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            className="seamless-carousel__slide"
            aria-label={`Expandir ${slide.alt} (${idx + 1} de ${slides.length})`}
            onClick={() => onExpand(slides, idx)}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="seamless-carousel__img"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      
      <div className="seamless-carousel__dots" role="tablist" aria-label={`Navegação de lâminas de ${title}`}>
        {slides.map((s, idx) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={idx === currentSlide}
            aria-label={`Ir para lâmina ${idx + 1} de ${slides.length}`}
            className={`carousel-dot ${idx === currentSlide ? 'is-active' : ''}`}
            onClick={() => scrollToSlide(idx)}
          >
            <span className="carousel-dot__pill" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
