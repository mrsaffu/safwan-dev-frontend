import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  UsersRound,
} from 'lucide-react';
import PageContainer from '../../../components/layout/PageContainer';
import heroImage from '../../../assets/images/hero/hero.jpg';
import styles from './ContactHero.module.css';

const BENEFITS = [
  {
    title: 'Quick Response',
    detail: 'Usually within 24 hours',
    icon: MessageCircle,
  },
  {
    title: 'Open to Opportunities',
    detail: 'Full-time, Freelance, Collab',
    icon: UsersRound,
  },
  {
    title: 'Let’s Innovate',
    detail: 'Ideas into Reality',
    icon: ShieldCheck,
  },
];

function ContactHero() {
  return (
    <section className={styles.hero} aria-labelledby="contact-title">
      <div
        className={styles.background}
        style={{ '--contact-hero-image': `url("${heroImage}")` }}
        aria-hidden="true"
      />
      <div className={styles.overlay} aria-hidden="true" />
      <PageContainer className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true" />
            Get in touch
          </p>
          <h1 id="contact-title" className={styles.title}>
            Let’s Build
            <br />
            Something Great
            <br />
            <span>Together</span>
          </h1>
          <p className={styles.description}>
            I&apos;m always open to discussing new opportunities, interesting
            projects, or just having a great conversation. Feel free to reach
            out — I&apos;ll get back to you as soon as possible.
          </p>
          <a className={styles.heroLink} href="#contact-form">
            Start a conversation <ArrowRight size={16} aria-hidden="true" />
          </a>
          <ul className={styles.benefits} aria-label="What to expect">
            {BENEFITS.map(({ title, detail, icon: Icon }) => (
              <li className={styles.benefit} key={title}>
                <span className={styles.benefitIcon} aria-hidden="true">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <span className={styles.benefitCopy}>
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}

export default ContactHero;
