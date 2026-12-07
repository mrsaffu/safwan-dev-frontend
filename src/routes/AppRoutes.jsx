import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from '../components/animation/PageTransition';
import LoadingState from '../components/common/LoadingState';

const HomePage = lazy(() => import('../features/home/HomePage'));
const AboutPage = lazy(() => import('../features/about/AboutPage'));
const ServicesPage = lazy(() => import('../features/services/ServicesPage'));
const ServiceDetailsPage = lazy(() => import('../features/services/ServiceDetailsPage'));
const ProjectsPage = lazy(() => import('../features/projects/ProjectsPage'));
const ProjectDetailsPage = lazy(() => import('../features/projects/ProjectDetailsPage'));
const ExperiencePage = lazy(() => import('../features/experience/ExperiencePage'));
const SkillsPage = lazy(() => import('../features/skills/SkillsPage'));
const EducationPage = lazy(() => import('../features/education/EducationPage'));
const CertificationsPage = lazy(
  () => import('../features/certifications/CertificationsPage')
);
const BlogPage = lazy(() => import('../features/blog/BlogPage'));
const ArticlePage = lazy(() => import('../features/blog/ArticlePage'));
const ContactPage = lazy(() => import('../features/contact/ContactPage'));
const NotFoundPage = lazy(() => import('./NotFoundPage'));

/**
 * AppRoutes — the full route table. Feature pages replace their matching
 * placeholder routes as they are implemented.
 */
function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense
        fallback={<LoadingState variant="lines" count={4} label="Loading page" />}
      >
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <HomePage />
              </PageTransition>
            }
          />
          <Route
            path="/about"
            element={
              <PageTransition>
                <AboutPage />
              </PageTransition>
            }
          />
          <Route
            path="/services"
            element={
              <PageTransition>
                <ServicesPage />
              </PageTransition>
            }
          />
          <Route
            path="/services/:slug"
            element={
              <PageTransition>
                <ServiceDetailsPage />
              </PageTransition>
            }
          />
          <Route
            path="/projects"
            element={
              <PageTransition>
                <ProjectsPage />
              </PageTransition>
            }
          />
          <Route
            path="/projects/:slug"
            element={
              <PageTransition>
                <ProjectDetailsPage />
              </PageTransition>
            }
          />
          <Route
            path="/experience"
            element={
              <PageTransition>
                <ExperiencePage />
              </PageTransition>
            }
          />
          <Route
            path="/skills"
            element={
              <PageTransition>
                <SkillsPage />
              </PageTransition>
            }
          />
          <Route
            path="/education"
            element={
              <PageTransition>
                <EducationPage />
              </PageTransition>
            }
          />
          <Route
            path="/certifications"
            element={
              <PageTransition>
                <CertificationsPage />
              </PageTransition>
            }
          />
          <Route
            path="/blog"
            element={
              <PageTransition>
                <BlogPage />
              </PageTransition>
            }
          />
          <Route
            path="/blog/:slug"
            element={
              <PageTransition>
                <ArticlePage />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition>
                <ContactPage />
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFoundPage />
              </PageTransition>
            }
          />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default AppRoutes;
