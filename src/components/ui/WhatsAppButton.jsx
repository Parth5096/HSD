import { useSiteSettings } from '@/lib/useContent';

/*
 * Sticky WhatsApp CTA pinned to the bottom-right on every page (mounted from
 * PageLayout). Inline SVG so it needs no icon font; styling lives in custom.css
 * under .whatsapp-fab.
 */
const WhatsAppButton = () => {
  const { whatsapp } = useSiteSettings();

  return (
    <a
      className="whatsapp-fab"
      href={whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsapp.label}
    >
      <span className="whatsapp-fab__pulse" aria-hidden="true" />
      <svg
        className="whatsapp-fab__icon"
        viewBox="0 0 32 32"
        role="img"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="currentColor"
          d="M16.02 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.6 4.46 1.72 6.4L3.2 28.8l6.56-1.72a12.74 12.74 0 006.25 1.62h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.06A12.72 12.72 0 0016.02 3.2zm0 2.14c2.84 0 5.5 1.1 7.51 3.11a10.56 10.56 0 013.11 7.5c0 5.86-4.77 10.63-10.64 10.63-1.9 0-3.77-.51-5.4-1.48l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.55 10.55 0 01-1.62-5.65c0-5.86 4.77-10.62 10.62-10.62zm-4.5 5.5c-.21 0-.56.08-.85.4-.29.31-1.12 1.09-1.12 2.66 0 1.57 1.14 3.08 1.3 3.29.16.21 2.25 3.44 5.46 4.82.76.33 1.36.53 1.82.68.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.31-.82 1.03-1.01 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55-.19-.01-.4-.01-.61-.01z"
        />
      </svg>
    </a>
  );
};

export default WhatsAppButton;
