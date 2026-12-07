import { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import styles from './NewsletterCard.module.css';

function NewsletterCard({ compact = false }) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setMessage('Thanks for your interest. Newsletter sign-up will open soon.');
    setEmail('');
  }

  return (
    <section
      className={`${styles.card} ${compact ? styles.compact : ''}`}
      aria-labelledby="newsletter-title"
    >
      <div className={styles.lead}>
        <Mail size={compact ? 20 : 26} />
        <div>
          <h2 id="newsletter-title">Stay Updated</h2>
          <p>Get the latest articles, tutorials, and insights in your inbox.</p>
        </div>
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label
          className={styles.srOnly}
          htmlFor={compact ? 'article-newsletter-email' : 'blog-newsletter-email'}
        >
          Your email address
        </label>
        <input
          id={compact ? 'article-newsletter-email' : 'blog-newsletter-email'}
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email address"
          required
        />
        <button type="submit">
          Subscribe <ArrowRight size={14} />
        </button>
        <small aria-live="polite">{message || 'No spam. Unsubscribe anytime.'}</small>
      </form>
    </section>
  );
}

export default NewsletterCard;
