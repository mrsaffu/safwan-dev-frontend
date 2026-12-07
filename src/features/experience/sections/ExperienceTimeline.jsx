import { Briefcase, MapPin, Clock3 } from 'lucide-react';
import Section from '../../../components/layout/Section';
import Card from '../../../components/ui/Card';
import { TechBadge } from '../../../components/common';
import { SlideUp } from '../../../components/animation';
import styles from './ExperienceTimeline.module.css';

function formatDate(value) {
  if (!value) return '';
  const [year, month] = value.split('-').map(Number);

  if (!year || !month || month < 1 || month > 12) return '';

  return new Date(year, month - 1).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

function getDateRange(role) {
  if (role.unverified) return { start: '(To Verify)', end: '' };

  return {
    start: formatDate(role.startDate),
    end: role.current ? 'Present' : formatDate(role.endDate),
  };
}

function getCompanyInitials(company = '') {
  return company
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

function ExperienceTimeline({ roles = [] }) {
  if (!roles.length) return null;

  return (
    <Section>
      <div className={styles.experienceSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.headingGroup}>
            <div className={styles.headingIcon}>
              <Briefcase size={23} strokeWidth={2} />
            </div>

            <h2 className={styles.sectionTitle}>
              Professional <span>Experience</span>
            </h2>
          </div>

          <div className={styles.journeyLabel}>
            <Clock3 size={15} />
            <span>My Journey Timeline</span>
            <span className={styles.journeyLine} />
          </div>
        </div>

        <div className={styles.timelineList}>
          {roles.map((role, index) => {
            const date = getDateRange(role);

            return (
              <div
                className={styles.timelineRow}
                key={role.id || `${role.company}-${index}`}
              >
                <div className={styles.dateColumn}>
                  <span className={styles.dateStart}>{date.start}</span>

                  {date.end && (
                    <span
                      className={`${styles.dateEnd} ${role.current ? styles.currentDate : ''}`}
                    >
                      {role.current ? '– ' : '– '}
                      {date.end}
                    </span>
                  )}
                </div>

                <div className={styles.timelineRail}>
                  <span
                    className={`${styles.timelineDot} ${role.current ? styles.activeDot : ''}`}
                  />
                </div>

                <SlideUp>
                  <Card padding="none" className={styles.experienceCard}>
                    <div className={styles.cardLeft}>
                      <div className={styles.companyLogo}>
                        {role.logo || role.companyLogo ? (
                          <img
                            src={role.logo || role.companyLogo}
                            alt={`${role.company} logo`}
                            loading="lazy"
                          />
                        ) : (
                          <span>{getCompanyInitials(role.company)}</span>
                        )}
                      </div>

                      <div className={styles.companyInfo}>
                        <div className={styles.positionRow}>
                          <h3 className={styles.position}>{role.position}</h3>

                          {role.current && (
                            <span className={styles.currentBadge}>Current</span>
                          )}

                          {role.unverified && (
                            <span className={styles.verifyBadge}>To Verify</span>
                          )}
                        </div>

                        <p className={styles.companyName}>{role.company}</p>

                        <div className={styles.companyMeta}>
                          {role.location && (
                            <span className={styles.metaItem}>
                              <MapPin size={14} />
                              {role.location}
                            </span>
                          )}

                          {role.location && role.employmentType && (
                            <span className={styles.metaSeparator}>•</span>
                          )}

                          {role.employmentType && <span>{role.employmentType}</span>}
                        </div>
                      </div>
                    </div>

                    <div className={styles.cardRight}>
                      {role.responsibilities?.length > 0 && (
                        <ul className={styles.responsibilities}>
                          {role.responsibilities.map((item, itemIndex) => (
                            <li key={`${index}-${itemIndex}`}>{item}</li>
                          ))}
                        </ul>
                      )}

                      {role.technologies?.length > 0 && (
                        <div className={styles.techRow}>
                          {role.technologies.map((tech) => (
                            <TechBadge key={tech}>{tech}</TechBadge>
                          ))}
                        </div>
                      )}
                    </div>
                  </Card>
                </SlideUp>
              </div>
            );
          })}
        </div>

        <div className={styles.sectionBottomLine} />
      </div>
    </Section>
  );
}

export default ExperienceTimeline;
