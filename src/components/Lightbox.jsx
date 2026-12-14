import { useEffect, useRef } from 'react';

export function Lightbox({ items, currentIndex, onClose, onNavigate }) {
  const isOpen = Boolean(items && items.length > 0 && currentIndex !== null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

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

  if (!isOpen) return null;

  const current = items[currentIndex];
  const hasMultiple = items.length > 1;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || 'Visualização ampliada'}
    >
      <div className="lightbox__backdrop" onClick={onClose} />

      <div className="lightbox__stage">
        <div className="lightbox__bar">
          <span className="lightbox__counter">
            {current.alt} {hasMultiple ? `· ${currentIndex + 1} / ${items.length}` : ''}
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
              onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
              aria-label="Imagem anterior"
            >
              ←
            </button>
          )}

          <img
            src={current.src}
            alt={current.alt}
            className="lightbox__img"
          />

          {hasMultiple && (
            <button
              type="button"
              className="lightbox__arrow lightbox__arrow--next"
              onClick={() => onNavigate((currentIndex + 1) % items.length)}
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
