import { useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';

/*
 * Full-screen image preview. Opens at `index` into `images` ([{ src, caption }]);
 * a null index means closed. Arrows (and ←/→) step through the set with wrap,
 * Esc or a backdrop click closes, and body scroll is locked while open. Arrows
 * and the counter hide for a single-image set.
 */
const Lightbox = ({ images, index, onClose, onIndexChange }) => {
  const open = index !== null && index >= 0;
  const count = images.length;

  const step = useCallback(
    (delta) => onIndexChange((index + delta + count) % count),
    [index, count, onIndexChange],
  );

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('body_lock-scroll');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('body_lock-scroll');
    };
  }, [open, onClose, step]);

  if (!open) return null;
  const current = images[index];

  // Portal to <body>: the page content carries a GSAP transform, which would
  // otherwise make `position: fixed` resolve to that element instead of the
  // viewport and push the preview off-screen.
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <button type="button" className="lightbox__close material-icons" aria-label="Close">
        close
      </button>

      {count > 1 && (
        <button
          type="button"
          className="lightbox__arrow lightbox__arrow_prev material-icons"
          aria-label="Previous image"
          onClick={(e) => {
            e.stopPropagation();
            step(-1);
          }}
        >
          keyboard_arrow_left
        </button>
      )}

      {/* Stop propagation so clicking the image itself doesn't close. */}
      <figure className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
        <img className="lightbox__img" src={current.src} alt={current.caption || ''} />
        {(current.caption || count > 1) && (
          <figcaption className="lightbox__bar">
            {current.caption && <span className="lightbox__caption">{current.caption}</span>}
            {count > 1 && (
              <span className="lightbox__counter">
                {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
            )}
          </figcaption>
        )}
      </figure>

      {count > 1 && (
        <button
          type="button"
          className="lightbox__arrow lightbox__arrow_next material-icons"
          aria-label="Next image"
          onClick={(e) => {
            e.stopPropagation();
            step(1);
          }}
        >
          keyboard_arrow_right
        </button>
      )}
    </div>,
    document.body,
  );
};

export default Lightbox;
