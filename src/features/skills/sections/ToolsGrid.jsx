import { Wrench, ArrowRight } from 'lucide-react';
import { Stagger, StaggerItem } from '../../../components/animation';
import { ToolIcon } from '../../../components/common/BrandIcons';
import Section from '../../../components/layout/Section';
import styles from './ToolsGrid.module.css';

function ToolsGrid({ tools = [] }) {
  const validTools = tools.filter((tool) => typeof tool === 'string' && tool.trim());

  if (!validTools.length) return null;

  return (
    <Section>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.heading}>
            <Wrench className={styles.headingIcon} aria-hidden="true" />
            <h2 className={styles.title}>Tools I Use</h2>
          </div>

          <a className={styles.viewAll} href="#tools-grid">
            <span>View All Tools</span>
            <ArrowRight className={styles.arrow} aria-hidden="true" />
          </a>
        </header>

        <div className={styles.gridAnchor} id="tools-grid">
          <Stagger className={styles.grid}>
            {validTools.map((tool) => (
              <StaggerItem key={tool}>
                <article className={styles.tile}>
                  <div className={styles.iconWrapper}>
                    <ToolIcon name={tool} className={styles.toolIcon} />
                  </div>

                  <span className={styles.name}>{tool}</span>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  );
}

export default ToolsGrid;
