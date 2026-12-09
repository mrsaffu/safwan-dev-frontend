import { Stagger, StaggerItem } from '../../../components/animation';
import { BrandIcon } from '../../../components/common/BrandIcons';
import styles from './TechStackDetailGrid.module.css';

/**
 * TechStackDetailGrid — compact stack tiles using the shared brand icon
 * registry, with a consistent fallback for technologies without a logo.
 */
function TechStackDetailGrid({ items = [] }) {
  if (items.length === 0) return null;

  return (
    <Stagger className={styles.grid}>
      {items.map((item) => (
        <StaggerItem key={item.name}>
          <article className={styles.tile}>
            <BrandIcon name={item.name} className={styles.icon} />
            <div>
              <p className={styles.name}>{item.name}</p>
              <p className={styles.role}>{item.role}</p>
            </div>
          </article>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export default TechStackDetailGrid;
