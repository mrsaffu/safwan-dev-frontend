import { FadeIn } from '../../../components/animation';
import styles from './SkillsFilterBar.module.css';

function SkillsFilterBar({ categories = [], activeCategory, onCategoryChange }) {
  return (
    <section className={styles.filterSection}>
      <div className={styles.container}>
        <FadeIn className={styles.navigation}>
          <div
            className={styles.pills}
            role="group"
            aria-label="Filter skills by category"
          >
            {categories.map((category) => {
              const isActive = category === activeCategory;

              return (
                <button
                  key={category}
                  type="button"
                  className={`${styles.pill} ${isActive ? styles.pillActive : ''}`}
                  aria-pressed={isActive}
                  onClick={() => onCategoryChange(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </FadeIn>

        <FadeIn className={styles.quote} delay={0.1}>
          <p>
            &ldquo;The more you learn,
            <span>the more you can create.&rdquo;</span>
          </p>
          <span className={styles.quoteLine} />
        </FadeIn>
      </div>
    </section>
  );
}

export default SkillsFilterBar;
