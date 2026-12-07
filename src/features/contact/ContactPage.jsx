import PageContainer from '../../components/layout/PageContainer';
import ContactHero from './sections/ContactHero';
import ContactPanel from './sections/ContactPanel';
import ContactSocialMedia from './sections/ContactSocialMedia';
import ContactFaq from './sections/ContactFaq';
import ContactCta from './sections/ContactCta';
import styles from './ContactPage.module.css';

function ContactPage() {
  return (
    <main className={styles.page}>
      <ContactHero />
      <div className={styles.content}>
        <PageContainer className={styles.container}>
          <ContactPanel />
          <ContactSocialMedia />
          <ContactFaq />
          <ContactCta />
        </PageContainer>
      </div>
    </main>
  );
}

export default ContactPage;
