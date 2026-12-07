import { GraduationCap, Award, ExternalLink, ArrowRight } from 'lucide-react';
import Section from '../../../components/layout/Section';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import { Stagger, StaggerItem } from '../../../components/animation';
import styles from './EducationCertifications.module.css';

function getInitials(value = '') {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

function EducationCertifications({
  education = [],
  certifications = [],
  certificatesUrl = '#certifications',
}) {
  if (!education.length && !certifications.length) return null;

  return (
    <Section background="secondary">
      <div className={styles.educationSection}>
        <div className={styles.grid}>
          {/* EDUCATION COLUMN */}
          <section className={styles.educationColumn}>
            <div className={styles.columnHeader}>
              <div className={styles.headingGroup}>
                <GraduationCap
                  className={styles.headingIcon}
                  size={37}
                  strokeWidth={1.8}
                />
                <h2 className={styles.columnTitle}>Education</h2>
              </div>

              <Button
                href={certificatesUrl}
                variant="ghost"
                size="sm"
                icon={<ArrowRight size={16} />}
                iconPosition="right"
                className={styles.viewButton}
              >
                View Certificates
              </Button>
            </div>

            <Stagger className={styles.educationList}>
              {education.map((entry, index) => (
                <StaggerItem key={entry.id || `${entry.degree}-${index}`}>
                  <Card padding="none" className={styles.educationCard}>
                    <div className={styles.institutionLogo}>
                      {entry.logo || entry.institutionLogo ? (
                        <img
                          src={entry.logo || entry.institutionLogo}
                          alt={`${entry.institution} logo`}
                          loading="lazy"
                        />
                      ) : (
                        <span>{getInitials(entry.institution)}</span>
                      )}
                    </div>

                    <div className={styles.entryContent}>
                      <h3 className={styles.entryTitle}>{entry.degree}</h3>

                      <p className={styles.entrySubtitle}>{entry.institution}</p>

                      <p className={styles.entryMeta}>
                        {entry.startYear && (
                          <span>
                            {entry.startYear}
                            {entry.endYear && ` – ${entry.endYear}`}
                          </span>
                        )}

                        {entry.startYear && entry.score && (
                          <span className={styles.metaDivider}>|</span>
                        )}

                        {entry.score && <span>{entry.score}</span>}
                      </p>
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </Stagger>
          </section>

          {/* CERTIFICATIONS COLUMN */}
          <section className={styles.certificationColumn} id="certifications">
            <div className={styles.columnHeader}>
              <div className={styles.headingGroup}>
                <Award className={styles.headingIcon} size={37} strokeWidth={1.8} />
                <h2 className={styles.columnTitle}>Certifications</h2>
              </div>
            </div>

            <Stagger className={styles.certificationList}>
              {certifications.map((cert, index) => (
                <StaggerItem key={cert.id || `${cert.title}-${index}`}>
                  <Card padding="none" className={styles.certificationCard}>
                    <div className={styles.certificationLogo}>
                      {cert.logo || cert.issuerLogo ? (
                        <img
                          src={cert.logo || cert.issuerLogo}
                          alt={`${cert.issuer} logo`}
                          loading="lazy"
                        />
                      ) : (
                        <span>{getInitials(cert.issuer)}</span>
                      )}
                    </div>

                    <div className={styles.certificationContent}>
                      <h3 className={styles.entryTitle}>{cert.title}</h3>

                      <p className={styles.entrySubtitle}>{cert.issuer}</p>
                    </div>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.credentialLink}
                        aria-label={`View ${cert.title} credential`}
                      >
                        <ExternalLink size={20} strokeWidth={2} />
                      </a>
                    )}
                  </Card>
                </StaggerItem>
              ))}
            </Stagger>
          </section>
        </div>

        <div className={styles.bottomDivider} />
      </div>
    </Section>
  );
}

export default EducationCertifications;
