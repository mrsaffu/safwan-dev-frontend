import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Target,
  ShieldCheck,
  Database,
  Layers,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

import { useApi } from '../../hooks/useApi';
import { getProjectBySlug } from '../../services/api/projectsApi';
import PageContainer from '../../components/layout/PageContainer';
import Section from '../../components/layout/Section';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { LoadingState, ErrorState, CTABanner } from '../../components/common';
import { GithubIcon } from '../../components/common/BrandIcons';
import { SlideUp, FadeIn, Stagger, StaggerItem } from '../../components/animation';

import FeaturesCarousel from './sections/FeaturesCarousel';
import TechStackDetailGrid from './sections/TechStackDetailGrid';
import ScreenshotGallery from './sections/ScreenshotGallery';
import ChecklistBlock from './sections/ChecklistBlock';

import projectImages from './data/projectImages';
import styles from './ProjectDetailsPage.module.css';

const STAT_ICONS = [ShieldCheck, Database, Layers];

function splitTitle(title = '') {
  const words = title.trim().split(/\s+/);
  const last = words.pop() || '';

  return {
    lead: words.join(' '),
    last,
  };
}

function splitOverview(content = '') {
  return String(content)
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function normalizeTechnology(name = '') {
  return String(name)
    .toLowerCase()
    .replace(/\.js\b/g, '')
    .replace(/[^a-z0-9]+/g, '');
}

function ProjectPreviewPlaceholder({ title, slug }) {
  const isPortfolioPreview = slug === 'safwan-portfolio-website';
  const menuItems = isPortfolioPreview
    ? ['Overview', 'Projects', 'Skills', 'Experience', 'Contact']
    : [
        'Dashboard',
        'Geography',
        'Members',
        'Assignments',
        'Reports',
        'Users',
        'Settings',
      ];

  const metrics = isPortfolioPreview
    ? [
        ['08', 'Projects'],
        ['50+', 'Technologies'],
        ['05', 'Sections'],
        ['100%', 'Responsive'],
      ]
    : [
        ['28', 'States'],
        ['746', 'Districts'],
        ['5,432', 'Booths'],
        ['12,480', 'Members'],
      ];

  const activities = isPortfolioPreview
    ? [
        ['Featured projects', 'Explore the latest work'],
        ['Technical skills', 'Browse the current stack'],
        ['Professional journey', 'Experience and education'],
        ['Contact', 'Start a conversation'],
      ]
    : [
        ['New booth created', '2 minutes ago'],
        ['Member assigned', '12 minutes ago'],
        ['Geography updated', '1 hour ago'],
        ['New user registered', '2 hours ago'],
      ];

  return (
    <div className={styles.previewPlaceholder}>
      <div className={styles.previewTopbar}>
        <span className={styles.previewBrand}>
          <span className={styles.previewBrandMark}>
            {isPortfolioPreview ? 'SA' : 'P'}
          </span>
          {title}
        </span>

        <span className={styles.previewStatus}>Project Preview</span>
      </div>

      <div className={styles.previewBody}>
        <aside className={styles.previewSidebar}>
          {menuItems.map((item, index) => (
            <div
              key={item}
              className={`${styles.previewMenuItem} ${
                index === 1 ? styles.previewMenuActive : ''
              }`}
            >
              <span className={styles.menuDot} />
              {item}
            </div>
          ))}
        </aside>

        <div className={styles.previewDashboard}>
          <div className={styles.previewHeading}>
            <span>
              {isPortfolioPreview ? 'Portfolio Overview' : 'Geography Overview'}
            </span>
            <span className={styles.previewLive}>
              {isPortfolioPreview ? '● Online' : '● Live'}
            </span>
          </div>

          <div className={styles.previewMetrics}>
            {metrics.map(([value, label]) => (
              <div key={label} className={styles.previewMetric}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className={styles.previewLower}>
            {isPortfolioPreview ? (
              <div className={styles.portfolioVisual}>
                <span className={styles.portfolioKicker}>HELLO, I&apos;M SAFWAN</span>
                <p className={styles.portfolioHeadline}>
                  Developer &amp; <strong>problem solver</strong>
                </p>
                <div className={styles.portfolioActions}>
                  <span>Explore projects</span>
                  <span>Get in touch</span>
                </div>
                <div className={styles.portfolioTiles}>
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            ) : (
              <div className={styles.mapPanel}>
                <div className={styles.mapGrid} />

                <div className={styles.mapShape} aria-hidden="true">
                  <svg viewBox="0 0 200 240" role="img" aria-label="Stylized India map">
                    <path
                      d="M64 8 L94 18 L105 36 L130 42 L143 62 L128 79 L151 94 L137 112 L126 132 L113 150 L106 174 L91 205 L79 230 L66 210 L56 185 L47 162 L38 145 L30 123 L18 103 L34 83 L28 65 L47 49 L42 28 Z"
                      fill="#9bb8dc"
                      stroke="#d7e8ff"
                      strokeWidth="2"
                    />
                    <path
                      d="M64 8 L94 18 L105 36 L80 48 L47 49 L42 28 Z"
                      fill="#c5d9f3"
                    />
                    <path
                      d="M80 48 L105 36 L130 42 L143 62 L128 79 L99 80 L75 69 Z"
                      fill="#6f95d1"
                    />
                    <path
                      d="M75 69 L99 80 L128 79 L151 94 L137 112 L105 105 L80 98 Z"
                      fill="#91acd8"
                    />
                    <path
                      d="M80 98 L105 105 L137 112 L126 132 L100 140 L76 122 Z"
                      fill="#547ab6"
                    />
                    <path
                      d="M76 122 L100 140 L106 174 L91 205 L79 230 L66 210 L56 185 L47 162 L38 145 Z"
                      fill="#c2d5ef"
                    />
                  </svg>
                </div>

                <span className={styles.mapCaption}>Geographic Distribution</span>
              </div>
            )}

            <div className={styles.activityPanel}>
              <h3>Recent Activities</h3>

              {activities.map(([activity, time]) => (
                <div key={activity} className={styles.activityItem}>
                  <span className={styles.activityDot} />

                  <div>
                    <p>{activity}</p>
                    <small>{time}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectDetailsPage() {
  const { slug } = useParams();

  const [heroImageFailed, setHeroImageFailed] = useState(false);

  const {
    data: project,
    error,
    isLoading,
    retry,
  } = useApi(() => getProjectBySlug(slug), [slug]);

  useEffect(() => {
    setHeroImageFailed(false);
  }, [slug]);

  if (isLoading) {
    return (
      <PageContainer as="main" style={{ padding: '4rem 0' }}>
        <LoadingState variant="lines" count={6} label="Loading project details" />
      </PageContainer>
    );
  }

  if (error || !project) {
    return (
      <PageContainer as="main" style={{ padding: '4rem 0' }}>
        <ErrorState
          title={error?.status === 404 ? 'Project not found' : 'Something went wrong'}
          message={
            error?.status === 404
              ? "The project you're looking for doesn't exist or may have been renamed."
              : "We couldn't load this project right now."
          }
          onRetry={error?.status === 404 ? undefined : retry}
        />

        <div className={styles.backLinkWrapper}>
          <Button to="/projects" variant="ghost" icon={<ArrowLeft size={16} />}>
            Back to Projects
          </Button>
        </div>
      </PageContainer>
    );
  }

  /*
   * Backend supplies the project content.
   * Frontend supplies images mapped by the project slug.
   */
  const projectVisuals = projectImages[project.slug] ?? {
    hero: null,
    screenshots: [],
  };

  /*
   * Preserve screenshot titles and descriptions from the backend.
   * Add image paths from the frontend mapping by array position.
   */
  const projectScreenshots = (project.screenshots ?? []).map((screenshot, index) => ({
    ...screenshot,
    image: projectVisuals.screenshots[index]?.image ?? null,
    alt: projectVisuals.screenshots[index]?.alt ?? screenshot.title ?? project.title,
  }));
  const extraScreenshots = (projectVisuals.screenshots ?? [])
    .slice(projectScreenshots.length)
    .map((screenshot) => ({
      ...screenshot,
      description: '',
    }));
  const screenshots = [...projectScreenshots, ...extraScreenshots];
  const techStackItems = [...(project.techStackDetailed ?? [])];
  const detailedTechNames = new Set(
    techStackItems.map((item) => normalizeTechnology(item.name))
  );

  (project.technologies ?? []).forEach((name) => {
    const normalizedName = normalizeTechnology(name);
    if (normalizedName && !detailedTechNames.has(normalizedName)) {
      detailedTechNames.add(normalizedName);
      techStackItems.push({ name, role: 'Technology' });
    }
  });

  const { lead, last } = splitTitle(project.title);

  const sections = [
    { id: 'overview', label: 'Overview' },
    project.keyFeatures?.length && {
      id: 'features',
      label: 'Features',
    },
    techStackItems.length && {
      id: 'tech-stack',
      label: 'Tech Stack',
    },
    screenshots.length && {
      id: 'screenshots',
      label: 'Screenshots',
    },
    project.challenges?.length && {
      id: 'challenges',
      label: 'Challenges',
    },
    project.results?.length && {
      id: 'results',
      label: 'Results',
    },
  ].filter(Boolean);

  const liveDemo = project.liveDemo ?? project.liveUrl;
  const viewCode = project.viewCode ?? project.githubUrl;

  return (
    <main className={styles.projectPage}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroGrid} aria-hidden="true" />

        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <FadeIn className={styles.heroMeta}>
              <Button
                to="/projects"
                variant="ghost"
                size="sm"
                icon={<ArrowLeft size={16} />}
                className={styles.backButton}
              >
                Back to Projects
              </Button>
              {project.featured && (
                <span className={styles.featuredBadge}>
                  <Sparkles size={13} aria-hidden="true" />
                  Featured Project
                </span>
              )}
            </FadeIn>

            {project.eyebrow && (
              <FadeIn delay={0.05} className={styles.eyebrow}>
                <span className={styles.eyebrowLine} />
                {project.eyebrow}
              </FadeIn>
            )}

            <SlideUp as="h1" delay={0.1} className={styles.title}>
              {lead && <span>{lead} </span>}
              <span className={styles.highlight}>{last}</span>
            </SlideUp>

            <SlideUp as="p" delay={0.15} className={styles.description}>
              {project.description}
            </SlideUp>

            <FadeIn delay={0.2} className={styles.actions}>
              <a
                href={liveDemo || undefined}
                target={liveDemo ? '_blank' : undefined}
                rel={liveDemo ? 'noopener noreferrer' : undefined}
                aria-disabled={!liveDemo}
                title={
                  liveDemo
                    ? 'Open live project'
                    : 'Add liveDemo URL in project data to enable this link'
                }
                onClick={!liveDemo ? (event) => event.preventDefault() : undefined}
                className={`${styles.primaryAction} ${
                  !liveDemo ? styles.actionDisabled : ''
                }`}
              >
                Live Demo
                <ArrowUpRight size={19} />
              </a>

              <a
                href={viewCode || undefined}
                target={viewCode ? '_blank' : undefined}
                rel={viewCode ? 'noopener noreferrer' : undefined}
                aria-disabled={!viewCode}
                title={
                  viewCode
                    ? 'View source code'
                    : 'Add viewCode URL in project data to enable this link'
                }
                onClick={!viewCode ? (event) => event.preventDefault() : undefined}
                className={`${styles.secondaryAction} ${
                  !viewCode ? styles.actionDisabled : ''
                }`}
              >
                <GithubIcon size={21} />
                View Code
              </a>
            </FadeIn>

            {project.stats?.length > 0 && (
              <Stagger className={styles.statRow}>
                {project.stats.map((stat, index) => {
                  const Icon = STAT_ICONS[index % STAT_ICONS.length];

                  return (
                    <StaggerItem key={stat.label}>
                      <div className={styles.statItem}>
                        <span className={styles.statIcon}>
                          <Icon size={22} />
                        </span>

                        <div>
                          <p className={styles.statValue}>{stat.value}</p>
                          <p className={styles.statLabel}>{stat.label}</p>
                        </div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </Stagger>
            )}
          </div>

          <FadeIn delay={0.2} className={styles.previewColumn}>
            {projectVisuals.hero && !heroImageFailed ? (
              <div className={styles.previewFrame}>
                <img
                  src={projectVisuals.hero}
                  alt={`${project.title} application preview`}
                  className={styles.previewImage}
                  loading="eager"
                  decoding="async"
                  onError={() => setHeroImageFailed(true)}
                />
              </div>
            ) : (
              <ProjectPreviewPlaceholder title={project.title} slug={project.slug} />
            )}

            <div className={styles.previewCaption}>
              <span className={styles.captionLine} />
              <span>Real Solutions. Real Impact.</span>
            </div>
          </FadeIn>
        </div>

        {sections.length > 1 && (
          <nav className={styles.heroNav} aria-label="Project sections">
            {sections.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={index === 0 ? styles.heroNavActive : styles.heroNavItem}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </section>

      {/* OVERVIEW AND FEATURES */}
      <Section id="overview">
        <div className={project.keyFeatures?.length ? styles.overviewGrid : undefined}>
          <div>
            <h2 className={styles.sectionTitle}>
              Project <span className={styles.highlight}>Overview</span>
            </h2>

            <div className={styles.overviewText}>
              {splitOverview(project.overviewDetails).map((paragraph, index) => (
                <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
              ))}
            </div>

            {project.goal && (
              <Card padding="md" className={styles.goalCard}>
                <span className={styles.goalIcon} aria-hidden="true">
                  <Target size={18} />
                </span>

                <div>
                  <p className={styles.goalLabel}>Goal</p>
                  <p className={styles.goalText}>{project.goal}</p>
                </div>
              </Card>
            )}
          </div>

          {project.keyFeatures?.length > 0 && (
            <div id="features">
              <h2 className={styles.sectionTitle}>
                Key <span className={styles.highlight}>Features</span>
              </h2>

              <FeaturesCarousel features={project.keyFeatures} />
            </div>
          )}
        </div>
      </Section>

      {/* TECHNOLOGY STACK */}
      {techStackItems.length > 0 && (
        <Section id="tech-stack" background="secondary">
          <h2 className={styles.sectionTitle}>Technology Stack</h2>

          <TechStackDetailGrid items={techStackItems} />
        </Section>
      )}

      {/* SCREENSHOTS */}
      {screenshots.length > 0 && (
        <Section id="screenshots">
          <h2 className={styles.sectionTitle}>{project.visualsLabel ?? 'Application Screenshots'}</h2>
          <ScreenshotGallery screenshots={screenshots} />
        </Section>
      )}

      {/* CHALLENGES AND RESULTS */}
      {(project.challenges?.length > 0 || project.results?.length > 0) && (
        <Section id="challenges" background="secondary">
          <div className={styles.checklistGrid}>
            {project.challenges?.length > 0 && (
              <ChecklistBlock
                icon={<AlertTriangle size={18} />}
                title="Challenges & Learnings"
                items={project.challenges}
              />
            )}

            {project.results?.length > 0 && (
              <ChecklistBlock
                id="results"
                icon={<TrendingUp size={18} />}
                title="Results & Impact"
                items={project.results}
              />
            )}
          </div>
        </Section>
      )}

      {/* CTA */}
      <CTABanner
        title="Let's Build Something Amazing Together!"
        subtitle="Interested in a similar solution? I'm always open to meaningful projects, collaborations, and opportunities."
      />
    </main>
  );
}

export default ProjectDetailsPage;
