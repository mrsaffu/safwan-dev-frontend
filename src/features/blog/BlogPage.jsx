import { useState } from 'react';
import { ArrowUpRight, Hash, Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import useApi from '../../hooks/useApi';
import { getBlogs } from '../../services/api/blogsApi';

import BlogCard from './components/BlogCard';
import NewsletterCard from './components/NewsletterCard';
import BlogHero from './components/BlogHero';
import FeaturedArticles from './components/FeaturedArticles';
import styles from './BlogPage.module.css';

function SectionTitle({ icon: Icon, children, action }) {
  return (
    <div className={styles.sectionTitleRow}>
      <h2 className={styles.sectionTitle}>
        <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
        {children}
      </h2>
      {action}
    </div>
  );
}

function BlogPage() {
  const [searchParams] = useSearchParams();

  const [category, setCategory] = useState(
    () => searchParams.get('category') || 'All Posts'
  );

  const [search, setSearch] = useState(() => searchParams.get('search') || '');

  const { data, error, isLoading, retry } = useApi(
    () => getBlogs({ category, search }),
    [category, search]
  );

  const posts = data?.posts || [];
  const featured = data?.featured;
  const topics = data?.topics || [];
  const categories = data?.categories || ['All Posts'];

  const recent = posts.filter((post) => !post.featured).slice(0, 4);
  const visiblePosts = recent.length ? recent : posts.slice(0, 4);

  return (
    <main className={styles.page}>
      <BlogHero
        articleCount={data?.stats?.articles ?? '25+'}
        readCount={data?.stats?.reads ?? '10K+'}
      />

      <div className={styles.contentWrap}>
        {/* Category filters and search */}
        <section className={styles.filterBar} aria-label="Filter articles">
          <div className={styles.categoryList}>
            {categories.map((item) => (
              <button
                type="button"
                className={`${styles.filterChip} ${
                  category === item ? styles.selected : ''
                }`}
                key={item}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>

          <label className={styles.searchBox}>
            <span className={styles.srOnly}>Search articles</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search articles..."
            />
            <Search size={17} aria-hidden="true" />
          </label>
        </section>

        {/* Error state */}
        {error && (
          <div className={styles.errorState} role="alert">
            <div>
              <strong>Articles are unavailable right now.</strong>
              <span>Check that the portfolio API is running, then try again.</span>
            </div>
            <button type="button" onClick={retry}>
              Try again
            </button>
          </div>
        )}

        {/* Featured article */}
        {category === 'All Posts' && !search && (
          <FeaturedArticles featuredArticle={featured} articles={posts} />
        )}

        {/* Latest articles */}
        <section
          className={styles.section}
          id="latest-articles"
          aria-labelledby="latest-heading"
        >
          <SectionTitle
            icon={Hash}
            action={
              <span className={styles.resultCount}>{data?.total ?? '—'} articles</span>
            }
          >
            <span id="latest-heading">Latest Articles</span>
          </SectionTitle>

          {isLoading ? (
            <div className={styles.loadingGrid} aria-label="Loading articles">
              {[0, 1, 2, 3].map((item) => (
                <div className={styles.skeleton} key={item} />
              ))}
            </div>
          ) : visiblePosts.length ? (
            <div className={styles.articleGrid}>
              {visiblePosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : !error ? (
            <div className={styles.emptyState}>
              <Search size={22} />
              <strong>No articles found</strong>
              <span>Try another search or topic.</span>
            </div>
          ) : null}
        </section>

        {/* Popular topics */}
        <section className={styles.topicsSection} aria-labelledby="topics-heading">
          <SectionTitle icon={Hash}>
            <span id="topics-heading">Popular Topics</span>
          </SectionTitle>

          <div className={styles.topicList}>
            {topics.map((topic) => (
              <button
                type="button"
                key={topic}
                onClick={() => {
                  setCategory('All Posts');
                  setSearch(topic);
                }}
              >
                # {topic}
              </button>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <NewsletterCard />

        {/* Closing section */}
        <section className={styles.closing} aria-label="A note from Safwan">
          <blockquote>
            <span className={styles.quoteMark}>“</span>

            <div>
              <p>
                Sharing what I learn is my way of giving back to the developer community.
                Because we all grow faster when we learn together.
              </p>

              <cite>— Safwan Ahmad</cite>
            </div>
          </blockquote>

          <div className={styles.values}>
            {[
              ['01', 'Write', 'Document my journey'],
              ['02', 'Share', 'Help the community'],
              ['03', 'Learn', 'Stay curious'],
              ['04', 'Grow', 'Build a better tomorrow'],
            ].map(([number, title, caption]) => (
              <div className={styles.valueCard} key={title}>
                <span>{number}</span>
                <strong>{title}</strong>
                <small>{caption}</small>
              </div>
            ))}
          </div>
        </section>

        <p className={styles.backToTop}>
          <a href="#blog-hero-title">
            Back to top
            <ArrowUpRight size={14} />
          </a>
        </p>
      </div>
    </main>
  );
}

export default BlogPage;
