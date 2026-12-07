import { SkillCard, EmptyState } from '../../../components/common';
import { Stagger, StaggerItem } from '../../../components/animation';
import styles from './SkillsGrid.module.css';

function SkillsGrid({ skills = [] }) {
  if (!skills.length) {
    return (
      <EmptyState
        title="No skills in this category"
        message="Try a different category."
      />
    );
  }

  return (
    <Stagger className={styles.grid} key={skills.map((skill) => skill.name).join('-')}>
      {skills.map((skill) => (
        <StaggerItem key={skill.name}>
          <SkillCard skill={skill} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export default SkillsGrid;
