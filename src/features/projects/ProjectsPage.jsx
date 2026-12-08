import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApi } from '../../hooks/useApi';
import { getProjects } from '../../services/api/projectsApi';
import PageContainer from '../../components/layout/PageContainer';

import {
  LoadingState,
  ErrorState,
  ProcessSteps,
  CTABanner,
} from '../../components/common';
import ProjectsHero from './sections/ProjectsHero';
import ProjectsFilterBar from './sections/ProjectsFilterBar';
import ProjectsGrid from './sections/ProjectsGrid';
import ProjectsTechnologySection from './sections/ProjectsTechnologySection';
import styles from './ProjectsPage.module.css';

const DESKTOP_PAGE_SIZE = 8;
const COMPACT_PAGE_SIZE = 4;
const DEFAULT_FILTERS = [
  'All Projects',
  'Web Applications',
  'APIs & Backend',
  'Full Stack',
  'Personal',
];
const PROJECT_DISPLAY_ORDER = [
  'booth-management-system',
  'al-qalam-academy-web-application',
  'bus-booking-api',
  'fylo-assessment',
  'student-teacher-booking-appointment',
  'gamified-employee-induction-lms',
  'second-hand-car-buying-application',
  'safwan-portfolio-website',
];

function matchesCategory(project, category) {
  if (category === 'All Projects') return true;

  const projectCategory = project.category?.toLowerCase() || '';

  if (category === 'Web Applications') {
    return ['full stack', 'frontend development', 'web applications'].includes(
      projectCategory
    );
  }

  if (category === 'APIs & Backend') {
    return projectCategory.includes('backend') || projectCategory.includes('api');
  }

  return projectCategory === category.toLowerCase();
}

function matchesSearch(project, query) {
  if (!query) return true;

  const searchableContent = [
    project.title,
    project.category,
    project.shortDescription,
    ...(project.technologies || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return searchableContent.includes(query.toLowerCase());
}

function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [searchInput, setSearchInput] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [projectsPerPage, setProjectsPerPage] = useState(() =>
    window.innerWidth <= 800 ? COMPACT_PAGE_SIZE : DESKTOP_PAGE_SIZE
  );

  // Fetch the catalogue once; category and search changes stay immediate and local.
  const { data, error, isLoading, retry } = useApi(() => getProjects(), []);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, searchInput]);

  useEffect(() => {
    const updatePageSize = () => {
      setProjectsPerPage(
        window.innerWidth <= 800 ? COMPACT_PAGE_SIZE : DESKTOP_PAGE_SIZE
      );
    };

    window.addEventListener('resize', updatePageSize);
    return () => window.removeEventListener('resize', updatePageSize);
  }, []);

  const projects = useMemo(() => {
    const query = searchInput.trim();
    return (data?.projects || [])
      .slice()
      .sort((first, second) => {
        const firstPosition = PROJECT_DISPLAY_ORDER.indexOf(first.slug);
        const secondPosition = PROJECT_DISPLAY_ORDER.indexOf(second.slug);

        if (firstPosition === -1 && secondPosition === -1) {
          return (first.order || 0) - (second.order || 0);
        }
        if (firstPosition === -1) return 1;
        if (secondPosition === -1) return -1;
        return firstPosition - secondPosition;
      })
      .filter(
        (project) =>
          matchesCategory(project, activeCategory) && matchesSearch(project, query)
      );
  }, [activeCategory, data?.projects, searchInput]);

  const totalPages = Math.max(1, Math.ceil(projects.length / projectsPerPage));
  useEffect(() => {
    setCurrentPage((page) => Math.min(page, totalPages));
  }, [totalPages]);
  const visibleProjects = projects.slice(
    (currentPage - 1) * projectsPerPage,
    currentPage * projectsPerPage
  );
  const filters = data?.filters?.length ? data.filters : DEFAULT_FILTERS;

  const hasActiveFilter = activeCategory !== 'All Projects' || searchInput.length > 0;

  function handleClearFilters() {
    setActiveCategory('All Projects');
    setSearchInput('');
  }

  function goToPage(page) {
    const nextPage = Math.min(Math.max(page, 1), totalPages);
    setCurrentPage(nextPage);
    document.getElementById('projects-grid')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  if (error) {
    return (
      <PageContainer as="main" style={{ padding: '4rem 0' }}>
        <ErrorState message="We couldn't load projects right now." onRetry={retry} />
      </PageContainer>
    );
  }

  return (
    <main className={styles.page}>
      <ProjectsHero stats={data?.stats} />

      <section
        className={styles.projectsSection}
        aria-labelledby="projects-section-title"
      >
        <PageContainer>
          <div className={styles.projectsHeader}>
            <div className={styles.sectionIntro}>
              <p className={styles.eyebrow}>
                <span />
                Featured Projects
              </p>
              <h2 id="projects-section-title">Explore My Work</h2>
            </div>

            <ProjectsFilterBar
              filters={filters}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              search={searchInput}
              onSearchChange={setSearchInput}
            />
          </div>

          <div id="projects-grid" className={styles.gridAnchor}>
            {isLoading ? (
              <LoadingState
                variant="grid"
                count={projectsPerPage}
                label="Loading projects"
              />
            ) : (
              <ProjectsGrid
                projects={visibleProjects}
                hasActiveFilter={hasActiveFilter}
                onClearFilters={handleClearFilters}
                cardVariant="listing"
              />
            )}
          </div>

          {!isLoading && projects.length > 0 && (
            <nav className={styles.pagination} aria-label="Project pages">
              <button
                type="button"
                className={styles.pageButton}
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous projects page"
              >
                <ChevronLeft size={17} />
              </button>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  className={`${styles.pageButton} ${page === currentPage ? styles.pageButtonActive : ''}`}
                  onClick={() => goToPage(page)}
                  aria-current={page === currentPage ? 'page' : undefined}
                  aria-label={`Page ${page}`}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                className={styles.pageButton}
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next projects page"
              >
                <ChevronRight size={17} />
              </button>
            </nav>
          )}
        </PageContainer>
      </section>

      <ProjectsTechnologySection technologies={data?.technologies} />

      {data?.developmentProcess?.length > 0 && (
        <section className={styles.processSection} aria-labelledby="process-title">
          <PageContainer className={styles.processLayout}>
            <div className={styles.processIntro}>
              <p className={styles.eyebrow}>
                <span />
                Development Process
              </p>
              <h2 id="process-title">
                How I Turn Ideas <strong>Into Reality</strong>
              </h2>
              <p className={styles.processDescription}>
                A structured approach to ensure high-quality and scalable solutions.
              </p>
              <Link to="/services" className={styles.learnButton}>
                Learn More <ArrowRight size={15} />
              </Link>
            </div>
            <ProcessSteps steps={data.developmentProcess} variant="projects" />
          </PageContainer>
        </section>
      )}

      <CTABanner
        eyebrow="Let's Build Together"
        title="Have a Project in Mind?"
        subtitle="Let's work together to turn your ideas into something amazing."
        buttonLabel="Contact Me"
      />
    </main>
  );
}

export default ProjectsPage;
