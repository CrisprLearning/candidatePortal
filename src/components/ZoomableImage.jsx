import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';

/**
 * An image that opens in an almost full-screen viewer when tapped (or via the
 * zoom button in its top-right corner). The viewer closes on Escape, the close
 * button or a tap on the backdrop; tall images scroll inside it.
 */
export default function ZoomableImage({ src, alt }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    function onKey(e) { if (e.key === 'Escape') setOpen(false); }
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  // A new image (next question) should never inherit an open viewer.
  useEffect(() => { setOpen(false); }, [src]);

  return (
    <>
      <div className="cp-zoomable">
        <img src={src} alt={alt} onClick={() => setOpen(true)} />
        <button type="button" className="cp-zoom-btn" onClick={() => setOpen(true)} aria-label={`Zoom ${alt}`}>
          <Icon.ZoomIn width={18} height={18} />
        </button>
      </div>
      {open && (
        <div className="cp-zoom-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className="cp-zoom-panel" role="dialog" aria-modal="true" aria-label={alt}>
            <button ref={closeRef} type="button" className="cp-zoom-close" onClick={() => setOpen(false)} aria-label="Close">
              <Icon.X width={20} height={20} />
            </button>
            <div className="cp-zoom-scroll">
              <img src={src} alt={alt} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
