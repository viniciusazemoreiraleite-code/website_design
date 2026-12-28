import { useEffect, useRef, useState } from 'react';

const EXIT_DURATION_MS = 160;

export function Lightbox({ items, currentIndex, onClose, onNavigate }) {
  const isOpen = Boolean(items && items.length > 0 && currentIndex !== null);
  const [rendered, setRendered] = useState(isOpen);
  const [phase, setPhase] = useState(isOpen ? 'open' : 'closing');
  const snapshotRef = useRef({ items: [], currentIndex: 0 });
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  if (isOpen) {
    snapshotRef.current = { items, currentIndex };
  }

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      setPhase('opening');
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setPhase('open');
        });
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    if (rendered) {
      setPhase('closing');
      const timer = window.setTimeout(() => {
        setRendered(false);
      }, EXIT_DURATION_MS);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, rendered]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onNavigate((currentIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, items, currentIndex, onClose, onNavigate]);

  if (!rendered) return null;

  const activeItems = isOpen ? items : snapshotRef.current.items;
  const activeIdx = isOpen ? currentIndex : snapshotRef.current.currentIndex;
  const current = activeItems[activeIdx];

  if (!current) return null;

  const hasMultiple = activeItems.length > 1;

  return (
    <div
      className="lightbox"
      data-state={phase}
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || 'Visualização ampliada'}
    >
      <div className="lightbox__backdrop" onClick={onClose} />

      <div className="lightbox__stage">
        <div className="lightbox__bar">
          <span className="lightbox__counter">
            {current.alt} {hasMultiple ? `· ${activeIdx + 1} / ${activeItems.length}` : ''}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="lightbox__close"
            onClick={onClose}
            aria-label="Fechar visualização ampliada"
          >
            ✕
          </button>
        </div>

        <div className="lightbox__media-wrap">
          {hasMultiple && (
            <button
              type="button"
              className="lightbox__arrow lightbox__arrow--prev"
              onClick={() => onNavigate((activeIdx - 1 + activeItems.length) % activeItems.length)}
              aria-label="Imagem anterior"
            >
              ←
            </button>
          )}

          <img
            key={current.src}
            src={current.src}
            alt={current.alt}
            className="lightbox__img"
          />

          {hasMultiple && (
            <button
              type="button"
              className="lightbox__arrow lightbox__arrow--next"
              onClick={() => onNavigate((activeIdx + 1) % activeItems.length)}
              aria-label="Próxima imagem"
            >
              →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
