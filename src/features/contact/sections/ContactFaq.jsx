import { useState } from 'react';
import { ArrowRight, CircleHelp } from 'lucide-react';
import styles from './ContactFaq.module.css';

const FAQS = [
  {
    question: 'Are you open to freelance work?',
    answer: 'Yes! I’m open to freelance projects, part-time opportunities, and full-time roles.',
  },
  {
    question: 'What’s your typical response time?',
    answer: 'I usually respond within 24 hours, often much sooner.',
  },
  {
    question: 'Do you work remotely?',
    answer: 'Yes, I’m open to remote work worldwide, and also available for opportunities in India.',
  },
];

const MORE_FAQS = [
  {
    question: 'What kind of projects do you work on?',
    answer: 'I build modern web applications, APIs, and full-stack products, and I’m happy to discuss an idea at any stage.',
  },
  {
    question: 'Can we discuss an early-stage idea?',
    answer: 'Absolutely. Share what you have in mind and we can work out the next steps together.',
  },
  {
    question: 'How do we get started?',
    answer: 'Send a short note using the form above. I’ll reply so we can talk through the details.',
  },
];

function FaqCard({ question, answer }) {
  return (
    <details className={styles.card} open>
      <summary>
        <span>{question}</span>
        <span className={styles.arrow} aria-hidden="true">›</span>
      </summary>
      <p>{answer}</p>
    </details>
  );
}

function ContactFaq() {
  const [showMore, setShowMore] = useState(false);
  const questions = showMore ? [...FAQS, ...MORE_FAQS] : FAQS;

  return (
    <section className={styles.section} aria-labelledby="faq-heading">
      <div className={styles.headingRow}>
        <div className={styles.heading}>
          <CircleHelp size={30} strokeWidth={1.7} aria-hidden="true" />
          <div>
            <h2 id="faq-heading">Frequently Asked Questions</h2>
            <p>Some quick answers to common questions.</p>
          </div>
        </div>
        <button
          className={styles.moreButton}
          type="button"
          aria-expanded={showMore}
          onClick={() => setShowMore((visible) => !visible)}
        >
          <span>{showMore ? 'Fewer Questions' : 'More Questions'}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
      <div className={styles.grid}>
        {questions.map(({ question, answer }) => (
          <FaqCard question={question} answer={answer} key={question} />
        ))}
      </div>
    </section>
  );
}

export default ContactFaq;
