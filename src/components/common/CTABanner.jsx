import { ArrowRight, Rocket, CheckCircle2, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import Section from '../layout/Section';
import { Reveal } from '../animation';
import styles from './CTABanner.module.css';

/**
 * CTABanner — premium portfolio call-to-action.
 *
 * Backward-compatible props:
 * eyebrow, title, subtitle, buttonLabel, to,
 * checklist, email, secondaryLabel.
 */
function CTABanner({
  eyebrow = "Let's Build Together",
  title = 'Have a project in mind?',
  subtitle = "Let's turn your ideas into powerful digital solutions.",
  buttonLabel = "Let's Talk",
  to = '/contact',
  checklist,
  email,
  secondaryLabel,
}) {
  return (
    <Section>
      <Reveal as="div" className={styles.banner}>
        {/* LEFT: ROCKET ICON */}
        <div className={styles.iconRail}>
          <span className={styles.iconWrapper} aria-hidden="true">
            <Rocket className={styles.rocketIcon} />
          </span>
        </div>

        {/* CENTER: CTA CONTENT */}
        <div className={styles.copy}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}

          <h2 className={styles.title}>{title}</h2>

          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}

          {checklist?.length > 0 && (
            <ul className={styles.checklist}>
              {checklist.map((item) => (
                <li key={item} className={styles.checklistItem}>
                  <CheckCircle2 className={styles.checkIcon} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* RIGHT: PRIMARY ACTION */}
        <div className={styles.actions}>
          <Link to={to} className={styles.button}>
            <span>{buttonLabel}</span>
            <ArrowRight className={styles.buttonArrow} aria-hidden="true" />
          </Link>

          {email && (
            <div className={styles.emailRow}>
              {secondaryLabel && (
                <span className={styles.emailLabel}>{secondaryLabel}</span>
              )}

              <a href={`mailto:${email}`} className={styles.emailLink}>
                <Mail aria-hidden="true" />
                <span>{email}</span>
              </a>
            </div>
          )}
        </div>
      </Reveal>
    </Section>
  );
}

export default CTABanner;
