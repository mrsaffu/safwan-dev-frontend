import { ArrowDown } from 'lucide-react';
import styles from './BlogHero.module.css';

function BlogHero({
  articleCount = '25+',
  readCount = '10K+',
  topicLabel = 'Dev  •  Tech  •  Career',
  targetId = 'latest-articles',
}) {
  return (
    <section className={styles.hero} aria-labelledby="blog-hero-title">
      <div className={styles.background} aria-hidden="true" />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <span />
            BLOG
          </p>

          <h1 id="blog-hero-title" className={styles.title}>
            Ideas, Learnings
            <br />
            <span>and Perspectives</span>
          </h1>

          <p className={styles.description}>
            I write about web development, system design, career growth, and everything I
            learn on my journey as a Full-Stack Developer.
          </p>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <strong>{articleCount}</strong>
              <span>Articles</span>
            </div>

            <div className={styles.stat}>
              <strong>{readCount}</strong>
              <span>Reads</span>
            </div>

            <div className={`${styles.stat} ${styles.topicStat}`}>
              <strong>Topics</strong>
              <span>{topicLabel}</span>
            </div>
          </div>

          <a className={styles.explore} href={`#${targetId}`}>
            Explore articles
            <ArrowDown size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default BlogHero;
