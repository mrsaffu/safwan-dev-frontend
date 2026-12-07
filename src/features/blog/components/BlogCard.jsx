import { ArrowUpRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import BlogArtwork from './BlogArtwork';
import styles from './BlogCard.module.css';

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function BlogCard({ post, compact = false }) {
  return (
    <article className={`${styles.card} ${compact ? styles.compact : ''}`}>
      <Link
        to={`/blog/${post.slug}`}
        className={styles.link}
        aria-label={`Read ${post.title}`}
      >
        <div className={styles.cover}>
          <BlogArtwork theme={post.coverTheme} compact />
          <span className={styles.open}>
            <ArrowUpRight size={17} />
          </span>
        </div>
        <div className={styles.body}>
          <span className={styles.category}>{post.category}</span>
          <h3 className={styles.title}>{post.title}</h3>
          {!compact && <p className={styles.excerpt}>{post.excerpt}</p>}
          <div className={styles.meta}>
            <span className={styles.author}>
              <span className={styles.avatar}>SA</span> Safwan Ahmad
            </span>
            <span className={styles.dot} aria-hidden="true">
              ·
            </span>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span className={styles.dot} aria-hidden="true">
              ·
            </span>
            <span className={styles.readTime}>
              <Clock size={13} /> {post.readingTime} min
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default BlogCard;
