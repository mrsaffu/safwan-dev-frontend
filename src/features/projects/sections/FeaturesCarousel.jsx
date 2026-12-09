import { useState } from 'react';
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Database,
  MapPin,
  ShieldCheck,
  Users,
  Workflow,
} from 'lucide-react';
import { Stagger, StaggerItem } from '../../../components/animation';
import styles from './FeaturesCarousel.module.css';

const PAGE_SIZE = 3;
const FEATURE_ICONS = [MapPin, ShieldCheck, Users, Workflow, BarChart3, Database];

/**
 * FeaturesCarousel — key features shown three at a time with keyboard-
 * accessible previous/next controls and page indicators.
 */
function FeaturesCarousel({ features = [] }) {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(features.length / PAGE_SIZE);

  if (features.length === 0) return null;

  const start = page * PAGE_SIZE;
  const visible = features.slice(start, start + PAGE_SIZE);

  function goTo(nextPage) {
    setPage(((nextPage % totalPages) + totalPages) % totalPages);
  }

  return (
    <div className={styles.carousel}>
      {totalPages > 1 && (
        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowPrevious}`}
          onClick={() => goTo(page - 1)}
          aria-label="Previous features"
        >
          <ChevronLeft size={19} />
        </button>
      )}

      <Stagger className={styles.grid} key={page}>
        {visible.map((feature, index) => {
          const Icon = FEATURE_ICONS[(start + index) % FEATURE_ICONS.length];

          return (
            <StaggerItem key={feature.title}>
              <article className={styles.card}>
                <span className={styles.icon} aria-hidden="true">
                  <Icon size={30} strokeWidth={1.8} />
                </span>
                <div>
                  <h4 className={styles.title}>{feature.title}</h4>
                  <p className={styles.description}>{feature.description}</p>
                </div>
              </article>
            </StaggerItem>
          );
        })}
      </Stagger>

      {totalPages > 1 && (
        <>
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowNext}`}
            onClick={() => goTo(page + 1)}
            aria-label="Next features"
          >
            <ChevronRight size={19} />
          </button>
          <div className={styles.pagination} role="group" aria-label="Feature pages">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                type="button"
                className={`${styles.dot} ${index === page ? styles.dotActive : ''}`}
                onClick={() => goTo(index)}
                aria-label={`Show feature page ${index + 1}`}
                aria-current={index === page ? 'true' : undefined}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default FeaturesCarousel;
