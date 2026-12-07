import { ArrowRight, Rocket } from 'lucide-react';
import styles from './ContactCta.module.css';

function ContactCta() {
  return (
    <section className={styles.cta} aria-label="Start a conversation">
      <span className={styles.rocket} aria-hidden="true">
        <Rocket size={41} strokeWidth={1.7} />
      </span>
      <div className={styles.copy}>
        <span className={styles.eyebrow}>Ready to turn ideas into reality?</span>
        <h2>Let&apos;s create something amazing together!</h2>
        <p>
          Whether it&apos;s a project, a job opportunity, or just a conversation — I&apos;d love to hear from you.
        </p>
      </div>
      <a className={styles.button} href="#contact-form">
        Let&apos;s Talk <ArrowRight size={18} aria-hidden="true" />
      </a>
    </section>
  );
}

export default ContactCta;
