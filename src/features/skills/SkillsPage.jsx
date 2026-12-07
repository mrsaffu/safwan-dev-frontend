import { useMemo, useState } from 'react';
import { useApi } from '../../hooks/useApi';
import { getSkillsOverview } from '../../services/api/skillsApi';
import PageContainer from '../../components/layout/PageContainer';
import Section from '../../components/layout/Section';

import { LoadingState, ErrorState, CTABanner, StatCard } from '../../components/common';
import { Stagger, StaggerItem } from '../../components/animation';
import SkillsHero from './sections/SkillsHero';
import SkillsFilterBar from './sections/SkillsFilterBar';
import SkillsGrid from './sections/SkillsGrid';
import ToolsGrid from './sections/ToolsGrid';
import SoftSkillsAndLearning from './sections/SoftSkillsAndLearning';
import { Activity, ArrowRight } from 'lucide-react';
import { Code2, Folder, UserRound, TrendingUp } from 'lucide-react';
import styles from './SkillsPage.module.css';

/**
 * SkillsPage — Phase 11. Fetches GET /api/v1/skills once; category
 * filtering happens client-side since the full skill set is small.
 *
 *
 */

const STAT_ICONS = {
  Technologies: Code2,
  'Projects Built': Folder,
  'Years Experience': UserRound,
  'Learning Mindset': TrendingUp,
};
function SkillsPage() {
  const { data, error, isLoading, retry } = useApi(getSkillsOverview, []);
  const [activeCategory, setActiveCategory] = useState('All Skills');

  const filteredSkills = useMemo(() => {
    if (!data?.skills) return [];
    if (activeCategory === 'All Skills') return data.skills;
    return data.skills.filter((skill) => skill.category === activeCategory);
  }, [data, activeCategory]);

  if (isLoading) {
    return (
      <PageContainer as="main" style={{ padding: '4rem 0' }}>
        <LoadingState variant="grid" count={8} label="Loading skills" />
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer as="main" style={{ padding: '4rem 0' }}>
        <ErrorState message="We couldn't load skills right now." onRetry={retry} />
      </PageContainer>
    );
  }

  return (
    <main>
      <SkillsHero stats={data?.heroStats} />

      <SkillsFilterBar
        categories={data?.categories || []}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <Section>
        <div className={styles.technicalHeader}>
          <div className={styles.technicalTitle}>
            <Activity aria-hidden="true" />
            <h2>Technical Skills</h2>
          </div>

          <div className={styles.technicalHint}>
            <span>Core technologies & proficiency</span>
            <ArrowRight aria-hidden="true" />
          </div>
        </div>

        <SkillsGrid skills={filteredSkills} />
      </Section>

      <ToolsGrid tools={data?.tools} />

      <SoftSkillsAndLearning
        softSkills={data?.softSkills}
        learningApproach={data?.learningApproach}
      />

      {data?.footerStats?.length > 0 && (
        <Section>
          <Stagger className={styles.footerStatsGrid}>
            {data.footerStats.map((stat) => {
              const Icon = STAT_ICONS[stat.label] || Code2;

              return (
                <StaggerItem key={stat.label}>
                  <StatCard icon={<Icon />} value={stat.value} label={stat.label} />
                </StaggerItem>
              );
            })}
          </Stagger>
        </Section>
      )}

      <CTABanner
        eyebrow="Let's Build Together"
        title="Let's Build Something Amazing Together"
        subtitle="I'm always open to new opportunities, collaborations, or just a tech conversation. Feel free to reach out!"
        buttonLabel="Let's Talk"
        to="/contact"
      />
    </main>
  );
}

export default SkillsPage;
