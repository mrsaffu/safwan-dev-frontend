import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react';
import styles from './ScreenshotGallery.module.css';

/**
 * Layered, center-focused screenshot carousel.
 * Props:
 *  - screenshots: [{ image, title, alt, description }]  (unchanged data shape)
 *  - showHeading: render the "Application Screenshots" heading (default false,
 *    because the parent section usually owns the heading)
 */
function ScreenshotGallery({ screenshots = [], showHeading = false }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeIndex, setActiveIndex] = useState(null);
  const [failedImages, setFailedImages] = useState(() => new Set());
  const touchStartX = useRef(null);
  const closeButtonRef = useRef(null);

  const items = screenshots.filter(Boolean);
  const itemCount = items.length;
  const maxVisibleOffset = itemCount > 4 ? 2 : 1;

  const goToSlide = useCallback(
    (index) => {
      if (!itemCount) return;
      setCurrentSlide(((index % itemCount) + itemCount) % itemCount);
    },
    [itemCount]
  );

  const goPrevious = useCallback(
    () => goToSlide(currentSlide - 1),
    [currentSlide, goToSlide]
  );
  const goNext = useCallback(
    () => goToSlide(currentSlide + 1),
    [currentSlide, goToSlide]
  );
  const closePreview = useCallback(() => setActiveIndex(null), []);

  const markFailed = useCallback((src) => {
    if (!src) return;
    setFailedImages((previous) => {
      if (previous.has(src)) return previous;
      const next = new Set(previous);
      next.add(src);
      return next;
    });
  }, []);

  useEffect(() => {
    if (currentSlide >= itemCount) setCurrentSlide(Math.max(0, itemCount - 1));
  }, [currentSlide, itemCount]);

  useEffect(() => {
    if (activeIndex !== null && activeIndex >= itemCount) {
      setActiveIndex(itemCount ? itemCount - 1 : null);
    }
  }, [activeIndex, itemCount]);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closePreview();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActiveIndex((index) =>
          index === null ? null : (index - 1 + itemCount) % itemCount
        );
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActiveIndex((index) => (index === null ? null : (index + 1) % itemCount));
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closePreview, itemCount]);

  useEffect(() => {
    if (activeIndex !== null) closeButtonRef.current?.focus();
  }, [activeIndex]);

  if (!itemCount) return null;

  const activeScreenshot = activeIndex === null ? null : items[activeIndex];

  const renderFallback = (large = false) => (
    <div className={`${styles.fallback} ${large ? styles.fallbackLarge : ''}`}>
      <ImageOff size={large ? 32 : 24} strokeWidth={1.5} aria-hidden="true" />
      <span>Screenshot unavailable</span>
    </div>
  );

  // Shortest signed distance from the current slide (supports infinite looping).
  const getOffset = (index) => {
    let offset = index - currentSlide;
    if (offset > itemCount / 2) offset -= itemCount;
    if (offset < -itemCount / 2) offset += itemCount;
    return offset;
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      event.key === 'ArrowRight' ? goNext() : goPrevious();
    }
  };

  const handlePointerUp = (event) => {
    if (touchStartX.current === null) return;
    const delta = event.clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) (delta < 0 ? goNext : goPrevious)();
  };

  // Center card opens the lightbox; side cards bring themselves to the center first.
  const handleCardClick = (index, isActive) => {
    if (isActive) setActiveIndex(index);
    else goToSlide(index);
  };

  return (
    <>
      <section className={styles.gallery} aria-label="Application screenshots">
        {showHeading && (
          <div className={styles.heading}>
            <span className={styles.headingAccent} aria-hidden="true" />
            <h2>Application Screenshots</h2>
          </div>
        )}

        <div
          className={styles.carousel}
          role="region"
          aria-roledescription="carousel"
          onKeyDown={handleKeyDown}
          onPointerDown={(event) => {
            if (event.pointerType !== 'mouse') touchStartX.current = event.clientX;
          }}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            touchStartX.current = null;
          }}
        >
          <div className={styles.stage} aria-live="off">
            {items.map((screenshot, index) => {
              const offset = getOffset(index);
              const depth = Math.abs(offset);
              const isVisible = depth <= maxVisibleOffset;
              const isActive = offset === 0;
              const imageUnavailable =
                !screenshot.image || failedImages.has(screenshot.image);
              const label = screenshot.title ?? `screenshot ${index + 1}`;

              return (
                <article
                  key={`${screenshot.title ?? 'screenshot'}-${index}`}
                  className={`${styles.card} ${isActive ? styles.cardActive : ''}`}
                  style={{
                    '--card-offset': offset,
                    '--card-depth': depth,
                    zIndex: 20 - depth,
                  }}
                  data-offset={isVisible ? offset : 'hidden'}
                  aria-hidden={!isVisible}
                  inert={!isVisible}
                >
                  <button
                    type="button"
                    className={styles.device}
                    onClick={() => handleCardClick(index, isActive)}
                    aria-label={isActive ? `Enlarge ${label}` : `Show ${label}`}
                    tabIndex={isVisible ? 0 : -1}
                  >
                    <span className={styles.screen}>
                      {imageUnavailable ? (
                        renderFallback()
                      ) : (
                        <img
                          className={styles.image}
                          src={screenshot.image}
                          alt={
                            screenshot.alt ?? screenshot.title ?? 'Application screenshot'
                          }
                          loading={depth <= 1 ? 'eager' : 'lazy'}
                          decoding="async"
                          draggable="false"
                          onError={() => markFailed(screenshot.image)}
                        />
                      )}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>

          {itemCount > 1 && (
            <>
              <button
                type="button"
                className={`${styles.arrow} ${styles.arrowPrevious}`}
                onClick={goPrevious}
                aria-label="Show previous screenshot"
              >
                <ChevronLeft size={21} strokeWidth={2} />
              </button>
              <button
                type="button"
                className={`${styles.arrow} ${styles.arrowNext}`}
                onClick={goNext}
                aria-label="Show next screenshot"
              >
                <ChevronRight size={21} strokeWidth={2} />
              </button>
            </>
          )}
        </div>

        {itemCount > 1 && (
          <div className={styles.pagination} role="group" aria-label="Choose screenshot">
            {items.map((screenshot, index) => (
              <button
                key={`${screenshot.title ?? 'screenshot'}-page-${index}`}
                type="button"
                className={`${styles.pageDot} ${index === currentSlide ? styles.pageDotActive : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Show screenshot ${index + 1}: ${screenshot.title ?? 'Preview'}`}
                aria-current={index === currentSlide ? 'true' : undefined}
              />
            ))}
          </div>
        )}
      </section>

      {activeScreenshot &&
        createPortal(
          <div
            className={styles.lightbox}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closePreview();
            }}
          >
            <section
              className={styles.lightboxPanel}
              role="dialog"
              aria-modal="true"
              aria-label={activeScreenshot.title ?? 'Screenshot preview'}
            >
              <header className={styles.lightboxHeader}>
                <div>
                  <span className={styles.lightboxEyebrow}>APPLICATION PREVIEW</span>
                  <h2>{activeScreenshot.title ?? 'Screenshot preview'}</h2>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className={styles.closeButton}
                  onClick={closePreview}
                  aria-label="Close preview"
                >
                  <X size={21} />
                </button>
              </header>

              <div className={styles.lightboxContent}>
                {activeScreenshot.image && !failedImages.has(activeScreenshot.image) ? (
                  <img
                    src={activeScreenshot.image}
                    alt={
                      activeScreenshot.alt ??
                      activeScreenshot.title ??
                      'Application screenshot'
                    }
                    className={styles.lightboxImage}
                    onError={() => markFailed(activeScreenshot.image)}
                  />
                ) : (
                  renderFallback(true)
                )}
              </div>

              {activeScreenshot.description && (
                <p className={styles.lightboxDescription}>
                  {activeScreenshot.description}
                </p>
              )}

              {itemCount > 1 && (
                <div className={styles.lightboxNavigation}>
                  <button
                    type="button"
                    className={styles.closeButton}
                    onClick={() =>
                      setActiveIndex((index) => (index - 1 + itemCount) % itemCount)
                    }
                    aria-label="Previous preview"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <span>
                    {activeIndex + 1} / {itemCount}
                  </span>
                  <button
                    type="button"
                    className={styles.closeButton}
                    onClick={() => setActiveIndex((index) => (index + 1) % itemCount)}
                    aria-label="Next preview"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </section>
          </div>,
          document.body
        )}
    </>
  );
}

export default ScreenshotGallery;
