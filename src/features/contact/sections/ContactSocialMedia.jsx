import { ArrowRight, ArrowUpRight, UsersRound } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import styles from './ContactSocialMedia.module.css';

const SOCIAL_PLATFORMS = [
  {
    name: 'LinkedIn',
    description: 'Follow for professional updates',
    href: 'https://linkedin.com/in/mrrsaffu',
    icon: FaLinkedinIn,
    tone: 'linkedin',
  },
  {
    name: 'GitHub',
    description: 'Explore my code & projects',
    href: 'https://github.com/mrsaffu',
    icon: FaGithub,
    tone: 'github',
  },
  {
    name: 'X (Twitter)',
    description: 'Profile link coming soon',
    href: null,
    icon: FaXTwitter,
    tone: 'x',
    comingSoon: true,
  },
  {
    name: 'YouTube',
    description: 'Coming soon',
    href: null,
    icon: FaYoutube,
    tone: 'youtube',
    comingSoon: true,
  },
  {
    name: 'Instagram',
    description: 'Personal moments',
    href: 'https://www.instagram.com/mrr_saffu/',
    icon: FaInstagram,
    tone: 'instagram',
  },
];

function ContactSocialMedia() {
  return (
    <section className={styles.section} aria-labelledby="social-heading">
      <div className={styles.headingRow}>
        <div className={styles.heading}>
          <span className={styles.headingIcon} aria-hidden="true">
            <UsersRound size={26} strokeWidth={1.8} />
          </span>
          <div>
            <h2 id="social-heading">Let&apos;s Connect on Social Media</h2>
            <p>Follow me on these platforms for updates, thoughts, and more.</p>
          </div>
        </div>
        <p className={styles.annotation} aria-hidden="true">
          Connect<br />Learn<br />Collaborate<br />Grow <ArrowRight size={15} />
        </p>
      </div>
      <ul className={styles.cards}>
        {SOCIAL_PLATFORMS.map(({ name, description, href, icon: Icon, tone, comingSoon }) => (
          <li className={styles.cardItem} key={name}>
            {href ? (
              <a
                className={styles.card}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name}: ${description}`}
              >
                <span className={`${styles.socialIcon} ${styles[tone]}`} aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className={styles.cardCopy}>
                  <strong>{name}</strong>
                  <span>{description}</span>
                </span>
                <ArrowUpRight className={styles.cardArrow} size={15} aria-hidden="true" />
              </a>
            ) : (
              <div className={`${styles.card} ${styles.disabled}`} aria-label={`${name}, coming soon`}>
                <span className={`${styles.socialIcon} ${styles[tone]}`} aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className={styles.cardCopy}>
                  <strong>{name}</strong>
                  <span>{comingSoon ? 'Coming Soon' : description}</span>
                </span>
                <ArrowRight className={styles.cardArrow} size={15} aria-hidden="true" />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ContactSocialMedia;
