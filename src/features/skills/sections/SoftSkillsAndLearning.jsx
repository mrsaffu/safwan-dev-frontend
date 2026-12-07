import {
  User,
  BookOpenCheck,
  CheckCircle2,
  Lightbulb,
  MessageSquare,
  Users,
  CalendarCheck,
  Compass,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

import Section from '../../../components/layout/Section';
import { Stagger, StaggerItem, SlideUp } from '../../../components/animation';
import styles from './SoftSkillsAndLearning.module.css';

const SOFT_SKILL_ICONS = {
  'problem solving': Lightbulb,
  communication: MessageSquare,
  'team collaboration': Users,
  'time management': CalendarCheck,
  adaptability: Compass,
  'continuous learning': GraduationCap,
};

function SoftSkillsAndLearning({ softSkills = [], learningApproach }) {
  const validSkills = Array.isArray(softSkills)
    ? softSkills.filter((skill) => typeof skill === 'string' && skill.trim())
    : [];

  const learningItems = Array.isArray(learningApproach?.items)
    ? learningApproach.items.filter((item) => typeof item === 'string' && item.trim())
    : [];

  if (!validSkills.length && !learningApproach) return null;

  return (
    <Section background="secondary">
      <div className={styles.grid}>
        {/* LEFT: SOFT SKILLS */}
        {validSkills.length > 0 && (
          <section className={styles.softSkillsSection}>
            <header className={styles.sectionHeader}>
              <User className={styles.headingIcon} aria-hidden="true" />
              <h2 className={styles.title}>Soft Skills</h2>
            </header>

            <Stagger className={styles.skillGrid}>
              {validSkills.map((skill) => {
                const Icon = SOFT_SKILL_ICONS[skill.trim().toLowerCase()] || Sparkles;

                return (
                  <StaggerItem key={skill}>
                    <article className={styles.skillCard}>
                      <Icon className={styles.skillIcon} aria-hidden="true" />
                      <span className={styles.skillName}>{skill}</span>
                    </article>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </section>
        )}

        {/* RIGHT: LEARNING APPROACH */}
        {learningApproach && (
          <section className={styles.learningSection}>
            <div className={styles.learningContent}>
              <header className={styles.sectionHeader}>
                <BookOpenCheck className={styles.headingIcon} aria-hidden="true" />
                <h2 className={styles.title}>My Learning Approach</h2>
              </header>

              {learningItems.length > 0 && (
                <Stagger className={styles.list}>
                  {learningItems.map((item) => (
                    <StaggerItem key={item}>
                      <li className={styles.listItem}>
                        <CheckCircle2 className={styles.check} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    </StaggerItem>
                  ))}
                </Stagger>
              )}
            </div>

            {/* QUOTE AND SIGNATURE */}
            {learningApproach.quote && (
              <SlideUp as="blockquote" className={styles.quote}>
                <p className={styles.quoteText}>&ldquo;{learningApproach.quote}&rdquo;</p>
                <cite className={styles.signature}>— Safwan Ahmad</cite>
              </SlideUp>
            )}
          </section>
        )}
      </div>
    </Section>
  );
}

export default SoftSkillsAndLearning;
