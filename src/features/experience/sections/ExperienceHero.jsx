import { Briefcase, Code2, Users, TrendingUp } from 'lucide-react';
import { SlideUp, FadeIn, Stagger, StaggerItem } from '../../../components/animation';
import styles from './ExperienceHero.module.css';

const STAT_ICONS = [Briefcase, Code2, Users, TrendingUp];

function getStatIcon(label, index) {
  const value = String(label || '').toLowerCase();

  if (value.includes('project') || value.includes('develop')) return Code2;
  if (value.includes('team') || value.includes('collaborat')) return Users;
  if (value.includes('learn') || value.includes('continu')) return TrendingUp;
  if (value.includes('experience') || value.includes('year')) return Briefcase;

  return STAT_ICONS[index] || Briefcase;
}

function ExperienceHero({ stats = [], quote }) {
  return (
    <section className={styles.heroSection} aria-labelledby="experience-hero-title">
      {/* Background Grid */}
      <div className={styles.heroBackdrop} aria-hidden="true" />

      <div className={styles.heroInner}>
        {/* Main Hero Content */}
        <div className={styles.heroMain}>
          {/* Left Content */}
          <div className={styles.copy}>
            <FadeIn className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              <span>My Experience</span>
            </FadeIn>

            <SlideUp
              as="h1"
              delay={0.05}
              className={styles.headline}
              id="experience-hero-title"
            >
              <span>A Journey</span>
              <span className={styles.highlight}>of Growth</span>
            </SlideUp>

            <SlideUp as="p" delay={0.1} className={styles.subhead}>
              From learning the basics to building real-world applications, here&apos;s a
              timeline of my professional journey, education, certifications, and key
              milestones.
            </SlideUp>

            {/* Quote Card */}
            {quote && (
              <SlideUp delay={0.15} as="blockquote" className={styles.quoteCard}>
                <span className={styles.quoteMark} aria-hidden="true">
                  “
                </span>

                <div className={styles.quoteContent}>
                  <p>“{quote}”</p>
                  <cite>— Safwan Ahmad</cite>
                </div>
              </SlideUp>
            )}
          </div>
        </div>

        {/* Statistics */}
        {stats.length > 0 && (
          <Stagger className={styles.statGrid}>
            {stats.slice(0, 4).map((stat, index) => {
              const Icon = getStatIcon(stat.label, index);

              return (
                <StaggerItem key={`${stat.label}-${index}`}>
                  <div className={styles.statItem}>
                    <div className={styles.statIcon}>
                      <Icon size={30} strokeWidth={1.9} aria-hidden="true" />
                    </div>

                    <div className={styles.statText}>
                      <strong className={styles.statValue}>{stat.value}</strong>

                      <span className={styles.statLabel}>{stat.label}</span>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        )}
      </div>
    </section>
  );
}

export default ExperienceHero;
