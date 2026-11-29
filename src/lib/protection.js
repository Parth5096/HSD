/*
 * Flag-controlled content protection.
 *
 * IMPORTANT: these are DETERRENTS, not guarantees. A browser page cannot truly
 * prevent a screenshot (OS/phone capture tools run outside the page) nor make an
 * image un-savable (the URL is always reachable via DevTools). This layer raises
 * the effort required for casual copying; it does not stop a determined user.
 *
 * Toggle each protection from the environment (Vite only exposes VITE_-prefixed
 * vars to the client):
 *   VITE_PROTECT_IMAGES=true      -> block right-click / drag / save on images
 *   VITE_PROTECT_SCREENSHOT=true  -> blur on focus loss, block print & PrintScreen
 *   VITE_PROTECT_RIGHT_CLICK=true -> suppress the context menu everywhere
 */

const flag = (v) => v === 'true' || v === '1';

const PROTECT_IMAGES = flag(import.meta.env.VITE_PROTECT_IMAGES);
const PROTECT_SCREENSHOT = flag(import.meta.env.VITE_PROTECT_SCREENSHOT);
const PROTECT_RIGHT_CLICK = flag(import.meta.env.VITE_PROTECT_RIGHT_CLICK);

const injectStyle = (css) => {
  const el = document.createElement('style');
  el.textContent = css;
  document.head.appendChild(el);
};

const initImageProtection = () => {
  injectStyle(`
    img {
      -webkit-user-drag: none;
      -khtml-user-drag: none;
      -moz-user-drag: none;
      -o-user-drag: none;
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
      /* Make images inert to hit-testing: a long-press (iOS "Save to Photos",
         Android "Download image") or right-click then targets the wrapper
         element instead, so the browser never offers image actions. Click
         handlers in this app live on the wrappers (figure/a), which still
         receive the events. */
      pointer-events: none;
    }
  `);

  // Suppress the context menu on images (the "Save image as..." entry point).
  document.addEventListener('contextmenu', (e) => {
    if (e.target instanceof HTMLImageElement) e.preventDefault();
  });

  // Block native image dragging (drag-to-desktop saves the file).
  document.addEventListener('dragstart', (e) => {
    if (e.target instanceof HTMLImageElement) e.preventDefault();
  });

  // Block page-save / view-source shortcuts that expose asset URLs.
  document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    if (mod && (key === 's' || key === 'u')) e.preventDefault();
  });
};

const initScreenshotProtection = () => {
  const BLUR_CLASS = 'protect-blur';

  injectStyle(`
    body.${BLUR_CLASS} { filter: blur(24px) !important; transition: filter .1s; }
    @media print { body { display: none !important; } }
  `);

  const blur = () => document.body.classList.add(BLUR_CLASS);
  const clear = () => document.body.classList.remove(BLUR_CLASS);

  // Hide content whenever the tab/app is backgrounded or loses focus — this is
  // what shows in OS app-switcher previews and covers most "sneaky capture"
  // moments a screen recorder would grab.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) blur();
    else clear();
  });
  window.addEventListener('blur', blur);
  window.addEventListener('focus', clear);

  // Print-to-PDF is a capture path; blank + block it.
  window.addEventListener('beforeprint', blur);
  window.addEventListener('afterprint', clear);

  document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    const mod = e.ctrlKey || e.metaKey;

    // Ctrl/Cmd+P (print).
    if (mod && key === 'p') {
      e.preventDefault();
      return;
    }

    // PrintScreen: can't cancel the capture, but flash-blur and best-effort
    // wipe the clipboard so what's grabbed is unusable.
    if (e.key === 'PrintScreen') {
      blur();
      navigator.clipboard?.writeText('').catch(() => {});
      setTimeout(clear, 600);
    }
  });
};

const initRightClickProtection = () => {
  // Suppress the context menu on the whole page (and every element, since
  // contextmenu targets the right-clicked element, not just the body).
  document.addEventListener('contextmenu', (e) => e.preventDefault());
};

export const initProtection = () => {
  if (PROTECT_IMAGES) initImageProtection();
  if (PROTECT_SCREENSHOT) initScreenshotProtection();
  if (PROTECT_RIGHT_CLICK) initRightClickProtection();
};
