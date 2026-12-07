import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  CalendarDays,
  Check,
  Copy,
  Clock3,
  ExternalLink,
  Hash,
  Home,
  Link2,
  List,
  LockKeyhole,
  Share2,
  Zap,
} from 'lucide-react';
import useApi from '../../hooks/useApi';
import { getBlogBySlug } from '../../services/api/blogsApi';
import BlogArtwork from './components/BlogArtwork';
import BlogCard from './components/BlogCard';
import NewsletterCard from './components/NewsletterCard';
import styles from './ArticlePage.module.css';

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function ArticlePage() {
  const { slug = '' } = useParams();
  const {
    data: article,
    error,
    isLoading,
    retry,
  } = useApi(() => getBlogBySlug(slug), [slug]);
  const bodyRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState('');
  const [activeSection, setActiveSection] = useState('');
  const [tocOpen, setTocOpen] = useState(false);

  useEffect(() => {
    const key = `saved-blog:${slug}`;
    try {
      setSaved(localStorage.getItem(key) === 'true');
    } catch {
      setSaved(false);
    }
  }, [slug]);

  useEffect(() => {
    const updateProgress = () => {
      const body = bodyRef.current;
      if (!body) return;

      const articleTop = body.getBoundingClientRect().top + window.scrollY;
      const articleBottom = articleTop + body.offsetHeight;
      const scrollableDistance = Math.max(
        1,
        articleBottom - articleTop - window.innerHeight
      );
      const nextProgress = ((window.scrollY - articleTop) / scrollableDistance) * 100;
      setProgress(Math.max(0, Math.min(100, nextProgress)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [article]);

  useEffect(() => {
    if (!article?.sections?.length) return undefined;

    const sectionNodes = article.sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    if (!sectionNodes.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleEntries[0]) setActiveSection(visibleEntries[0].target.id);
      },
      {
        root: null,
        rootMargin: '-112px 0px -62% 0px',
        threshold: 0,
      }
    );

    sectionNodes.forEach((section) => observer.observe(section));
    if (article.sections[0]) setActiveSection(article.sections[0].id);

    return () => observer.disconnect();
  }, [article]);

  if (isLoading)
    return (
      <main className={styles.state}>
        <span className={styles.spinner} />
        <p>Opening the article…</p>
      </main>
    );
  if (error || !article) {
    return (
      <main className={styles.state}>
        <div className={styles.stateIcon}>
          <BookOpen size={24} />
        </div>
        <h1>{error?.status === 404 ? 'Article not found' : 'Article is unavailable'}</h1>
        <p>
          {error?.status === 404
            ? 'This article may have moved or no longer exists.'
            : 'Check that the portfolio API is running, then try again.'}
        </p>
        {error?.status === 404 ? (
          <Link to="/blog" className={styles.stateButton}>
            <ArrowLeft size={15} /> Back to articles
          </Link>
        ) : (
          <button type="button" className={styles.stateButton} onClick={retry}>
            Try again
          </button>
        )}
      </main>
    );
  }

  const savedKey = `saved-blog:${slug}`;
  function toggleSaved() {
    const next = !saved;
    setSaved(next);
    try {
      localStorage.setItem(savedKey, String(next));
    } catch {
      /* Saving remains available for this visit. */
    }
    setNotice(
      next ? 'Article saved on this device.' : 'Article removed from your reading list.'
    );
    window.setTimeout(() => setNotice(''), 2600);
  }

  async function shareArticle() {
    const shareData = {
      title: article.title,
      text: article.excerpt,
      url: window.location.href,
    };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareData.url);
        setNotice('Link copied to your clipboard.');
        window.setTimeout(() => setNotice(''), 2600);
      }
    } catch (shareError) {
      if (shareError?.name !== 'AbortError')
        setNotice('Unable to share this link right now.');
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link to="/" aria-label="Home">
            <Home size={14} />
          </Link>
          <span>›</span>
          <Link to="/blog">Blogs</Link>
          <span>›</span>
          <Link to={`/blog?category=${encodeURIComponent(article.category)}`}>
            {article.category}
          </Link>
          <span>›</span>
          <span className={styles.currentCrumb}>{article.title}</span>
        </nav>

        <div
          className={styles.progressRow}
          aria-label={`Reading progress ${Math.round(progress)} percent`}
        >
          <strong>Reading Progress</strong>
          <div className={styles.progressTrack}>
            <span style={{ width: `${progress}%` }} />
          </div>
          <strong className={styles.progressValue}>{Math.round(progress)}%</strong>
          <span className={styles.progressDivider} />
          <span className={styles.progressMeta}>
            <BookOpen size={15} /> {article.readingTime} min read
          </span>
          <button
            className={styles.saveButton}
            type="button"
            onClick={toggleSaved}
            aria-pressed={saved}
          >
            <Bookmark size={15} fill={saved ? 'currentColor' : 'none'} />{' '}
            {saved ? 'Saved' : 'Save'}
          </button>
        </div>

        <div className={styles.layout}>
          <aside
            className={`${styles.leftRail} ${styles.panel} ${tocOpen ? styles.tocOpen : ''}`}
            aria-label="Table of contents"
          >
            <button
              className={styles.tocToggle}
              type="button"
              aria-expanded={tocOpen}
              onClick={() => setTocOpen((open) => !open)}
            >
              <span>
                <List size={19} /> Table of Contents
              </span>
              <span className={styles.tocToggleLabel}>{tocOpen ? 'Hide' : 'Show'}</span>
            </button>
            <nav aria-label="Article sections">
              {article.sections.map((section) => (
                <a
                  href={`#${section.id}`}
                  key={section.id}
                  className={activeSection === section.id ? styles.activeTocLink : ''}
                  aria-current={activeSection === section.id ? 'location' : undefined}
                  onClick={() => setTocOpen(false)}
                >
                  <span className={styles.tocDot} />
                  {section.title}
                </a>
              ))}
            </nav>
            <div className={styles.readingTip}>
              <Zap size={15} />
              <span>Take it one section at a time.</span>
            </div>
          </aside>

          <article className={styles.article} ref={bodyRef}>
            <header className={styles.articleHeader}>
              <span className={styles.categoryBadge}>{article.category}</span>
              <h1>
                {article.title.replace(/\s*\(2026\)$/, '')}
                {article.title.endsWith('(2026)') && <span> (2026)</span>}
              </h1>
              <p className={styles.dek}>
                {article.excerpt} Learn the fundamentals, best practices, and strategies
                you can put to work in your next project.
              </p>
              <div className={styles.byline}>
                <span className={styles.authorAvatar}>SA</span>
                <span className={styles.authorName}>
                  <strong>Safwan Ahmad</strong>
                  <small>Full Stack Developer</small>
                </span>
                <span className={styles.bylineDivider} />
                <span className={styles.bylineItem}>
                  <CalendarDays size={14} /> {formatDate(article.publishedAt)}
                </span>
                <span className={styles.bylineDivider} />
                <span className={styles.bylineItem}>
                  <Clock3 size={14} /> {article.readingTime} min read
                </span>
              </div>
              {article.updatedAt && (
                <p className={styles.updated}>Updated: {formatDate(article.updatedAt)}</p>
              )}
              <div className={styles.tagList}>
                {article.tags.map((tag) => (
                  <Link to={`/blog?search=${encodeURIComponent(tag)}`} key={tag}>
                    # {tag}
                  </Link>
                ))}
              </div>
            </header>

            <div className={styles.cover}>
              <BlogArtwork theme={article.coverTheme} />
            </div>

            <div className={styles.prose}>
              {article.sections.map((section, index) => (
                <section
                  className={styles.contentSection}
                  id={section.id}
                  key={section.id}
                >
                  <h2>
                    <span>{index + 1}.</span> {section.title}
                  </h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {section.callout && (
                    <div className={styles.callout}>
                      <div className={styles.calloutHead}>
                        <Zap size={18} />
                        <strong>{section.callout.title}</strong>
                      </div>
                      <ul>
                        {section.callout.items.map((item) => (
                          <li key={item}>
                            <Check size={14} /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {section.table && (
                    <div className={styles.tableWrap}>
                      <table>
                        <thead>
                          <tr>
                            {section.table.headings.map((heading) => (
                              <th key={heading}>{heading}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row[0]}>
                              {row.map((cell, cellIndex) => (
                                <td key={cell}>
                                  {cellIndex === 2 ? (
                                    <a
                                      href={`https://${cell}`}
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      {cell} <ArrowUpRight size={12} />
                                    </a>
                                  ) : (
                                    cell
                                  )}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {section.code && <CodeBlock code={section.code} />}
                </section>
              ))}
            </div>

            <div className={styles.articleFooter}>
              <span>Found this useful?</span>
              <button type="button" onClick={shareArticle}>
                <Share2 size={15} /> Share this article
              </button>
              <button type="button" onClick={toggleSaved}>
                <Bookmark size={15} fill={saved ? 'currentColor' : 'none'} />{' '}
                {saved ? 'Saved' : 'Save for later'}
              </button>
            </div>
            <div className={styles.notice} aria-live="polite">
              {notice}
            </div>
          </article>

          <aside className={styles.rightRail}>
            <section className={`${styles.panel} ${styles.takeaways}`}>
              <h2>
                <Zap size={19} /> Key Takeaways
              </h2>
              <ul>
                {article.takeaways.map((item) => (
                  <li key={item}>
                    <Check size={14} /> <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className={`${styles.panel} ${styles.authorPanel}`}>
              <h2>
                <span className={styles.authorIcon}>♙</span> About the Author
              </h2>
              <div className={styles.authorBio}>
                <span className={styles.authorPortrait}>SA</span>
                <div>
                  <strong>Safwan Ahmad</strong>
                  <small>Full Stack Developer</small>
                </div>
              </div>
              <p>
                I love building scalable web applications, sharing knowledge, and helping
                developers grow through practical, real-world content.
              </p>
              <div className={styles.authorTags}>
                <span>MERN</span>
                <span>DevOps</span>
                <span>System Design</span>
              </div>
              <div className={styles.socials}>
                <a
                  href="https://github.com/mrsaffu"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  GH
                </a>
                <a
                  href="https://linkedin.com/in/mrrsaffu"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  in
                </a>
                <a
                  href="https://www.instagram.com/mrr_saffu/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  ◎
                </a>
              </div>
            </section>
            <section className={`${styles.panel} ${styles.sharePanel}`}>
              <h2>
                <Share2 size={18} /> Share This Article
              </h2>
              <div>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on LinkedIn"
                >
                  in
                </a>
                <a
                  href={`https://x.com/intent/post?url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on X"
                >
                  𝕏
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on Facebook"
                >
                  f
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${article.title} ${window.location.href}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on WhatsApp"
                >
                  ◉
                </a>
                <button
                  type="button"
                  onClick={shareArticle}
                  aria-label="Copy or share article link"
                >
                  <Link2 size={16} />
                </button>
              </div>
            </section>
            <section className={`${styles.panel} ${styles.resources}`}>
              <h2>
                <Link2 size={18} /> Useful Resources
              </h2>
              {[
                ['MERN Stack Documentation', 'https://www.mongodb.com/mern-stack'],
                ['React Official Docs', 'https://react.dev/'],
                ['Node.js Documentation', 'https://nodejs.org/docs/latest/api/'],
                ['MongoDB Learning Path', 'https://learn.mongodb.com/'],
                ['Express.js Guide', 'https://expressjs.com/'],
              ].map(([label, href]) => (
                <a href={href} target="_blank" rel="noreferrer" key={label}>
                  <span>
                    <ExternalLink size={12} /> {label}
                  </span>
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </section>
            <NewsletterCard compact />
          </aside>
        </div>

        <div className={styles.articleNav}>
          {article.previous ? (
            <Link to={`/blog/${article.previous.slug}`}>
              <span>
                <ArrowLeft size={16} /> Previous Article
              </span>
              <strong>{article.previous.title}</strong>
            </Link>
          ) : (
            <span />
          )}
          {article.next ? (
            <Link to={`/blog/${article.next.slug}`} className={styles.nextArticle}>
              <span>
                Next Article <ArrowRight size={16} />
              </span>
              <strong>{article.next.title}</strong>
            </Link>
          ) : (
            <Link to="/blog" className={styles.nextArticle}>
              <span>
                Browse Articles <ArrowRight size={16} />
              </span>
              <strong>Explore the full article library</strong>
            </Link>
          )}
        </div>

        {article.related?.length > 0 && (
          <section className={styles.related}>
            <div className={styles.relatedHead}>
              <h2>
                <LayersIcon /> Related Articles
              </h2>
              <Link to="/blog">
                View All Articles <ArrowRight size={15} />
              </Link>
            </div>
            <div className={styles.relatedGrid}>
              {article.related.map((post) => (
                <BlogCard key={post.slug} post={post} compact />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function LayersIcon() {
  return <Hash size={21} />;
}

function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false);
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code.value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div className={styles.codeBlock}>
      <div className={styles.codeToolbar}>
        <span>
          <TerminalIcon /> {code.label}
        </span>
        <button type="button" onClick={copyCode}>
          {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre>
        <code>{code.value}</code>
      </pre>
    </div>
  );
}

function TerminalIcon() {
  return <LockKeyhole size={13} />;
}

export default ArticlePage;
