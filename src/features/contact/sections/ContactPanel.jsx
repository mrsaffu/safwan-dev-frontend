import { useState } from 'react';
import {
  Check,
  Copy,
  LockKeyhole,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../../components/common/BrandIcons';
import { CONTACT_EMAIL } from '../../../config/contact';
import Input from '../../../components/ui/Input';
import Textarea from '../../../components/ui/Textarea';
import { submitContactMessage } from '../../../services/api/contactApi';
import styles from './ContactPanel.module.css';

const PHONE_DISPLAY = '+91 95469 48075';
const PHONE_VALUE = '+919546948075';

const CONTACT_ITEMS = [
  {
    label: 'Email',
    value: CONTACT_EMAIL,
    description: 'Feel free to drop me an email anytime.',
    icon: Mail,
    href: `mailto:${CONTACT_EMAIL}`,
    copyValue: CONTACT_EMAIL,
  },
  {
    label: 'Phone',
    value: PHONE_DISPLAY,
    description: 'Available for calls (Mon - Sat, 10 AM - 8 PM).',
    icon: Phone,
    href: `tel:${PHONE_VALUE}`,
    copyValue: PHONE_VALUE,
  },
  {
    label: 'Location',
    value: 'Delhi, India',
    description: 'Open to work remotely worldwide.',
    icon: MapPin,
    href: 'https://maps.google.com/?q=Delhi%2C+India',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/mrrsaffu',
    description: 'Let’s connect on LinkedIn.',
    icon: LinkedinIcon,
    href: 'https://linkedin.com/in/mrrsaffu',
    copyValue: 'https://linkedin.com/in/mrrsaffu',
    social: 'linkedin',
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/mrsaffu',
    description: 'Check out my projects and contributions.',
    icon: GithubIcon,
    href: 'https://github.com/mrsaffu',
    copyValue: 'https://github.com/mrsaffu',
    social: 'github',
    external: true,
  },
];

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

function validateForm(form) {
  const errors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (form.name.trim().length < 2) {
    errors.name = 'Please enter at least 2 characters.';
  }
  if (!emailPattern.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (form.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.';
  }
  if (form.message.trim().length < 10) {
    errors.message = 'Please share a little more (at least 10 characters).';
  }

  return errors;
}

function ContactItem({ item, onCopy, copied }) {
  const Icon = item.icon;

  return (
    <article className={styles.contactItem}>
      <span
        className={`${styles.contactIcon} ${item.social ? styles[item.social] : ''}`}
        aria-hidden="true"
      >
        <Icon size={25} strokeWidth={1.9} />
      </span>
      <div className={styles.contactCopy}>
        <span className={styles.contactLabel}>{item.label}</span>
        <a
          className={styles.contactValue}
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noopener noreferrer' : undefined}
        >
          {item.value}
        </a>
        <span className={styles.contactDescription}>{item.description}</span>
      </div>
      {item.copyValue && (
        <button
          className={styles.copyButton}
          type="button"
          aria-label={`Copy ${item.label.toLowerCase()}`}
          title={`Copy ${item.label.toLowerCase()}`}
          onClick={() => onCopy(item.copyValue, item.label)}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
        </button>
      )}
    </article>
  );
}

function ContactPanel() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus(null);
  }

  async function copyValue(value, label) {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard is unavailable');
      }
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} copied to clipboard.`);
    } catch {
      setCopyStatus(`Copy is unavailable. Use the ${label.toLowerCase()} link instead.`);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    setStatus(null);

    if (Object.keys(nextErrors).length > 0) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        website: form.website,
      });
      setStatus({
        type: 'success',
        message: result?.message || 'Thanks for reaching out. I’ll be in touch soon.',
      });
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Your message could not be sent. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className={styles.section} aria-label="Contact information and message form">
      <div className={styles.details}>
        <div className={styles.sectionHeading}>
          <Send size={27} strokeWidth={1.8} aria-hidden="true" />
          <div>
            <h2>Contact Information</h2>
            <p>Here are the best ways to reach me. Choose what works best for you!</p>
          </div>
        </div>
        <div className={styles.contactList}>
          {CONTACT_ITEMS.map((item) => (
            <ContactItem
              key={item.label}
              item={item}
              onCopy={copyValue}
              copied={copyStatus.startsWith(`${item.label} copied`)}
            />
          ))}
        </div>
        <p className={styles.copyStatus} role="status" aria-live="polite">
          {copyStatus}
        </p>
      </div>

      <div className={styles.formPanel}>
        <div className={styles.formHeading}>
          <MessageCircle size={28} strokeWidth={1.9} aria-hidden="true" />
          <div>
            <h2>Send Me a Message</h2>
            <p>Fill out the form below and I&apos;ll get back to you soon.</p>
          </div>
        </div>
        <form
          id="contact-form"
          className={styles.form}
          onSubmit={handleSubmit}
          noValidate
        >
          <div className={styles.formGrid}>
            <Input
              id="name"
              name="name"
              label="Your Name"
              placeholder="John Doe"
              autoComplete="name"
              required
              maxLength={100}
              value={form.name}
              error={errors.name}
              className={styles.field}
              onChange={updateField}
            />
            <Input
              id="email"
              name="email"
              label="Your Email"
              type="email"
              placeholder="john@example.com"
              autoComplete="email"
              required
              maxLength={254}
              value={form.email}
              error={errors.email}
              className={styles.field}
              onChange={updateField}
            />
          </div>
          <Input
            id="subject"
            name="subject"
            label="Subject"
            placeholder="Let’s discuss a project..."
            required
            maxLength={120}
            value={form.subject}
            error={errors.subject}
            className={styles.field}
            onChange={updateField}
          />
          <Textarea
            id="message"
            name="message"
            label="Your Message"
            placeholder="Tell me about your idea, opportunity, or just say hello..."
            rows={4}
            required
            maxLength={5000}
            value={form.message}
            error={errors.message}
            className={`${styles.field} ${styles.messageField}`}
            onChange={updateField}
          />
          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor="website">Leave this field empty</label>
            <input
              id="website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={updateField}
            />
          </div>
          <button className={styles.submitButton} type="submit" disabled={isSubmitting}>
            <Send size={17} aria-hidden="true" />
            <span>{isSubmitting ? 'Sending…' : 'Send Message'}</span>
            {!isSubmitting && (
              <span className={styles.submitArrow} aria-hidden="true">
                →
              </span>
            )}
          </button>
          {status && (
            <div
              className={`${styles.formStatus} ${
                status.type === 'success' ? styles.success : styles.error
              }`}
              role={status.type === 'error' ? 'alert' : 'status'}
              aria-live="polite"
            >
              {status.type === 'success' ? (
                <Check size={16} aria-hidden="true" />
              ) : (
                <MessageCircle size={16} aria-hidden="true" />
              )}
              <span>{status.message}</span>
              {status.type === 'error' && (
                <a href={`mailto:${CONTACT_EMAIL}`}>Email me directly</a>
              )}
            </div>
          )}
          <p className={styles.privacyNote}>
            <LockKeyhole size={14} aria-hidden="true" />
            Your information is safe with me. I never share your details.
          </p>
        </form>
      </div>
    </section>
  );
}

export default ContactPanel;
