import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Pause, Play, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

import BlogArtwork from './BlogArtwork';
import styles from './FeaturedArticles.module.css';

const AUTOPLAY_INTERVAL = 5000;

const formatDate = (date) => {
  if (!date) return '';

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return '';

  return parsedDate.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  });
};

function FeaturedArticles({ featuredArticle, articles = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const slides = useMemo(() => {
    const candidates = [
      ...(featuredArticle ? [featuredArticle] : []),
      ...articles.filter((article) => article?.featured === true),
    ];

    return Array.from(
      new Map(
        candidates
          .filter((article) => article?.slug)
          .map((article) => [article.slug, article])
      ).values()
    );
  }, [featuredArticle, articles]);

  const slideCount = slides.length;
  const safeIndex = slideCount ? activeIndex % slideCount : 0;
  const activeArticle = slides[safeIndex];

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateMotionPreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    updateMotionPreference();
    mediaQuery.addEventListener('change', updateMotionPreference);

    return () => {
      mediaQuery.removeEventListener('change', updateMotionPreference);
    };
  }, []);

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % slideCount);
  };

  const previousSlide = () => {
    setActiveIndex((current) => (current <= 0 ? slideCount - 1 : current - 1));
  };

  const goToSlide = (index) => {
    setActiveIndex(index);
  };

  // Automatic slider
  useEffect(() => {
    if (slideCount < 2 || isPaused || isHovered || prefersReducedMotion) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slideCount);
    }, AUTOPLAY_INTERVAL);

    return () => window.clearInterval(interval);
  }, [slideCount, isPaused, isHovered, prefersReducedMotion]);

  const handleTouchStart = (event) => {
    setTouchStart(event.changedTouches[0].clientX);
  };

  const handleTouchEnd = (event) => {
    if (touchStart === null || slideCount < 2) return;

    const touchEnd = event.changedTouches[0].clientX;
    const difference = touchStart - touchEnd;

    if (Math.abs(difference) > 45) {
      difference > 0 ? nextSlide() : previousSlide();
    }

    setTouchStart(null);
  };

  if (!activeArticle) return null;

  return (
    <section
      className={styles.featuredSection}
      aria-labelledby="featured-articles-heading"
    >
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle} id="featured-articles-heading">
          <Star size={25} strokeWidth={1.9} aria-hidden="true" />
          Featured Article
        </h2>

        {slideCount > 1 && (
          <div className={styles.sliderControls}>
            <div className={styles.sliderCounter} aria-live="off">
              <span>{String(safeIndex + 1).padStart(2, '0')}</span>
              <span className={styles.counterDivider}>/</span>
              {String(slideCount).padStart(2, '0')}
            </div>

            <button
              type="button"
              className={styles.playPauseButton}
              onClick={() => setIsPaused((previous) => !previous)}
              aria-label={isPaused ? 'Play automatic slider' : 'Pause automatic slider'}
              title={isPaused ? 'Play slider' : 'Pause slider'}
            >
              {isPaused ? <Play size={15} /> : <Pause size={15} />}
            </button>
          </div>
        )}
      </div>

      <div
        className={styles.slider}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className={styles.sliderTrack}
          style={{
            transform: `translate3d(-${safeIndex * 100}%, 0, 0)`,
          }}
        >
          {slides.map((article, index) => (
            <article
              className={styles.slide}
              key={article.slug}
              aria-hidden={index !== safeIndex}
            >
              <Link
                to={`/blog/${article.slug}`}
                className={styles.featuredCard}
                tabIndex={index === safeIndex ? 0 : -1}
                aria-label={`Read ${article.title}`}
              >
                <div className={styles.visual}>
                  <BlogArtwork theme={article.coverTheme} />
                </div>

                <div className={styles.information}>
                  <span className={styles.category}>{article.category}</span>

                  <h3 className={styles.articleTitle}>{article.title}</h3>

                  <p className={styles.excerpt}>{article.excerpt}</p>

                  <div className={styles.cardFooter}>
                    <div className={styles.author}>
                      <span className={styles.avatar}>SA</span>

                      <span className={styles.authorInfo}>
                        <strong>Safwan Ahmad</strong>

                        <small>
                          {formatDate(article.publishedAt)}
                          <span className={styles.metaDot}>•</span>
                          {article.readingTime} min read
                        </small>
                      </span>
                    </div>

                    <span className={styles.readLink}>
                      Read Article
                      <ArrowRight size={18} />
                    </span>
                  </div>
                </div>
              </Link>

              {slideCount > 1 && (
                <button
                  type="button"
                  className={styles.nextButton}
                  onClick={nextSlide}
                  aria-label="Next featured article"
                  tabIndex={index === safeIndex ? 0 : -1}
                >
                  <ArrowRight size={21} />
                </button>
              )}
            </article>
          ))}
        </div>
      </div>

      {slideCount > 1 && (
        <div className={styles.pagination}>
          <div className={styles.paginationDots}>
            {slides.map((article, index) => (
              <button
                type="button"
                key={article.slug}
                className={`${styles.paginationDot} ${
                  safeIndex === index ? styles.activeDot : ''
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Show featured article ${index + 1}`}
                aria-current={safeIndex === index ? 'true' : undefined}
              />
            ))}
          </div>

          <span className={styles.slideCount}>
            {safeIndex + 1} of {slideCount}
          </span>
        </div>
      )}
    </section>
  );
}

export default FeaturedArticles;
