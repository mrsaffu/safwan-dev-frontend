import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  BusFront,
  CalendarDays,
  CarFront,
  Code2,
  Gamepad2,
  Globe2,
  Leaf,
} from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import TechBadge from './TechBadge';
import styles from './ProjectCard.module.css';
import projectImages from '../../features/projects/data/projectImages';

const PROJECT_ARTWORK = {
  'booth-management-system': Building2,
  'al-qalam-academy-web-application': Building2,
  'bus-booking-api': BusFront,
  'fylo-assessment': Leaf,
  'student-teacher-booking-appointment': CalendarDays,
  'gamified-employee-induction-lms': Gamepad2,
  'second-hand-car-buying-application': CarFront,
  'safwan-portfolio-website': Globe2,
};

function ProjectArtwork({ project }) {
  const ArtworkIcon = PROJECT_ARTWORK[project.slug] || Code2;

  return (
    <div className={styles.artwork} data-project={project.slug} aria-hidden="true">
      <div className={styles.artworkGlow} />
      <div className={styles.artworkWindow}>
        <div className={styles.artworkChrome}>
          <i />
          <i />
          <i />
        </div>
        <div className={styles.artworkDashboard}>
          <div className={styles.artworkRail} />
          <div className={styles.artworkContent}>
            <div className={styles.artworkHeading} />
            <div className={styles.artworkMetrics}>
              <i />
              <i />
              <i />
            </div>
            <div className={styles.artworkChart} />
          </div>
        </div>
      </div>
      <span className={styles.artworkIcon}>
        <ArtworkIcon size={25} strokeWidth={1.8} />
      </span>
    </div>
  );
}

/**
 * ProjectCard — the single reusable project card used on Home's Featured
 * Projects preview (Phase 5) and the full Projects listing (Phase 8).
 * Never duplicate this per page — configure via props/variant instead.
 */
function ProjectCard({ project, variant = 'default' }) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageUrl =
    project.slug === 'booth-management-system'
      ? projectImages[project.slug]?.hero
      : project.image;
  const isListing = variant === 'listing';

  return (
    <Card
      as={Link}
      to={`/projects/${project.slug}`}
      padding="none"
      hoverable
      className={`${styles.card} ${styles[`variant-${variant}`]}`}
    >
      <div className={styles.thumbnail} aria-hidden="true">
        {imageUrl && !imageFailed ? (
          <img
            className={styles.thumbnailImage}
            src={imageUrl}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <ProjectArtwork project={project} />
        )}
        {(project.featured || isListing) && (
          <Badge variant="accent" className={styles.featuredBadge}>
            Featured
          </Badge>
        )}
        <span className={styles.externalIcon}>
          <ArrowUpRight size={15} />
        </span>
      </div>

      <div className={styles.body}>
        {!isListing && <p className={styles.category}>{project.category}</p>}
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.shortDescription}</p>

        <div className={styles.techRow}>
          {project.technologies?.slice(0, isListing ? 3 : 4).map((tech) =>
            isListing ? (
              <span key={tech} className={styles.listingTechBadge}>
                {tech}
              </span>
            ) : (
              <TechBadge key={tech}>{tech}</TechBadge>
            )
          )}
        </div>

        {isListing ? (
          <span className={styles.listingFooter}>
            <span className={styles.link}>
              View Details <ArrowRight size={13} />
            </span>
            <span className={styles.detailCircle}>
              <ArrowRight size={13} />
            </span>
          </span>
        ) : (
          <span className={styles.link}>
            View Details <ArrowRight size={14} />
          </span>
        )}
      </div>
    </Card>
  );
}

export default ProjectCard;
