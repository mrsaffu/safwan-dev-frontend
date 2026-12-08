import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageContainer from '../../../components/layout/PageContainer';
import { BrandIcon } from '../../../components/common/BrandIcons';
import { Stagger, StaggerItem } from '../../../components/animation';
import styles from './ProjectsTechnologySection.module.css';

const TECHNOLOGIES_PER_PAGE = 18;
const SHAPES = ['hexagon', 'circle', 'rounded', 'polygon'];

function getTechnologyName(item) {
  if (typeof item === 'string') return item.trim();
  return String(item?.name || item?.title || item?.label || '').trim();
}

function getDisplayName(name) {
  if (name === 'Role-Based Access Control (RBAC)') return 'RBAC';
  if (name === 'Reusable Component Architecture') return 'Reusable UI';
  if (name === 'Responsive Design') return 'Responsive';
  if (name === 'React Router') return 'React Router';
  return name;
}

function ProjectsTechnologySection({ technologies = [] }) {
  const items = technologies.map(getTechnologyName).filter(Boolean);
  const totalPages = Math.max(1, Math.ceil(items.length / TECHNOLOGIES_PER_PAGE));
  const [currentPage, setCurrentPage] = useState(1);
  const visibleItems = items.slice(
    (currentPage - 1) * TECHNOLOGIES_PER_PAGE,
    currentPage * TECHNOLOGIES_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage((page) => Math.min(page, totalPages));
  }, [totalPages]);

  function changePage(page) {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages));
  }

  if (!items.length) return null;

  return (
    <section className={styles.section} aria-labelledby="technology-title">
      <PageContainer className={styles.panel}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>
            <span />
            Technology Stack
          </p>
          <h2 id="technology-title">
            Technologies <strong>We Use</strong>
          </h2>
          <p className={styles.description}>
            A modern tech stack to build scalable, secure and high-performance
            applications.
          </p>
          <Link to="/skills" className={styles.skillsLink}>
            View All Skills <ArrowRight size={14} />
          </Link>
        </div>

        <div className={styles.showcase}>
          <Stagger
            key={currentPage}
            className={styles.iconGrid}
            aria-live="polite"
            aria-atomic="true"
            staggerDelay={0.025}
          >
            {visibleItems.map((name, index) => (
              <StaggerItem className={styles.technology} key={`${name}-${index}`}>
                <span
                  className={styles.iconContainer}
                  data-shape={SHAPES[index % SHAPES.length]}
                >
                  <BrandIcon name={name} className={styles.brandIcon} />
                </span>
                <span className={styles.name}>{getDisplayName(name)}</span>
              </StaggerItem>
            ))}
          </Stagger>

          {totalPages > 1 && (
            <nav className={styles.pagination} aria-label="Technology showcase pages">
              <button
                type="button"
                onClick={() => changePage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous technology page"
              >
                <ChevronLeft size={15} />
              </button>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  className={page === currentPage ? styles.activePage : ''}
                  onClick={() => changePage(page)}
                  aria-current={page === currentPage ? 'page' : undefined}
                  aria-label={`Technology page ${page}`}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                onClick={() => changePage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next technology page"
              >
                <ChevronRight size={15} />
              </button>
            </nav>
          )}
        </div>
      </PageContainer>
    </section>
  );
}

export default ProjectsTechnologySection;
