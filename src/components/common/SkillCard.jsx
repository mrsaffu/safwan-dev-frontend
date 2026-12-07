import { motion } from 'framer-motion';
import { BrandIcon } from './BrandIcons';
import useReducedMotion from '../../hooks/useReducedMotion';
import styles from './SkillCard.module.css';

function SkillCard({ skill }) {
  const prefersReduced = useReducedMotion();
  const level = Math.min(100, Math.max(0, Number(skill.level) || 0));

  return (
    <motion.article
      className={styles.card}
      whileHover={prefersReduced ? undefined : { y: -3 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <div className={styles.header}>
        <div className={styles.logo}>
          <BrandIcon name={skill.name} className={styles.brandIcon} />
        </div>

        <div className={styles.details}>
          <h3 className={styles.name}>{skill.name}</h3>
          {skill.subtitle && <p className={styles.subtitle}>{skill.subtitle}</p>}
        </div>
      </div>

      <div className={styles.progressRow}>
        <div
          className={styles.track}
          role="progressbar"
          aria-label={`${skill.name} proficiency`}
          aria-valuenow={level}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <motion.div
            className={styles.fill}
            initial={{ width: prefersReduced ? `${level}%` : '0%' }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true, amount: 0.4 }}
            transition={
              prefersReduced ? { duration: 0 } : { duration: 1, ease: [0.16, 1, 0.3, 1] }
            }
          />
        </div>

        <span className={styles.percentage}>{level}%</span>
      </div>
    </motion.article>
  );
}

export default SkillCard;
