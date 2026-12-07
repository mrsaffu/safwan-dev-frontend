import {
  Users,
  Infinity as InfinityIcon,
  ChartNoAxesColumnIncreasing,
} from 'lucide-react';
import { FadeIn, SlideUp, Stagger, StaggerItem } from '../../../components/animation';
import styles from './SkillsHero.module.css';
import skillsWorkspace from '../../../assets/images/hero/skillHero.jpg';

const STAT_ICONS = [Users, InfinityIcon, ChartNoAxesColumnIncreasing];

function SkillsHero({ stats = [] }) {
  return (
    <section className={styles.hero}>
      <img
        // src=""
        src={skillsWorkspace}

        className={styles.background}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
      />

      <div className={styles.overlay} />

      <div className={styles.container}>
        <div className={styles.content}>
          <FadeIn className={styles.eyebrow}>
            <span />
            MY SKILLS
          </FadeIn>

          <SlideUp as="h1" delay={0.05} className={styles.headline}>
            Tools for a<span>Bigger Tomorrow</span>
          </SlideUp>

          <SlideUp as="p" delay={0.1} className={styles.description}>
            A blend of technical skills, practical experience, and a constant drive to
            learn — this is what helps me build scalable, secure, and impactful digital
            solutions.
          </SlideUp>

          {stats.length > 0 && (
            <Stagger className={styles.featureRow}>
              {stats.slice(0, 3).map((stat, index) => {
                const Icon = STAT_ICONS[index % STAT_ICONS.length];

                return (
                  <StaggerItem key={stat.label}>
                    <div className={styles.featureCard}>
                      <Icon size={34} strokeWidth={1.8} aria-hidden="true" />
                      <span>{stat.label}</span>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          )}
        </div>
      </div>
    </section>
  );
}

export default SkillsHero;
