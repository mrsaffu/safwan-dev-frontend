import bmsHero from '../../../assets/projects/boothmanagement/BMS-Dashboard.jpg';
import bmsDashboard from '../../../assets/projects/boothmanagement/bmsdashbord0.jpg';
import bmsGeography from '../../../assets/projects/boothmanagement/BMS-geography.jpg';
import bmsMembers from '../../../assets/projects/boothmanagement/BMS-membermanagement.jpg';
import bmsRoles from '../../../assets/projects/boothmanagement/BMS-role.jpg';
import bmsCombined from '../../../assets/projects/boothmanagement/BTM-combine.jpg';

import kidsberryHome from '../../../assets/projects/kidsberry/kidsberry-homepage.jpg';
import kidsberryProducts from '../../../assets/projects/kidsberry/kidsberry-products.jpg';
import kidsberryProductDetails from '../../../assets/projects/kidsberry/kidsberry-product-details.jpg';
import kidsberryCart from '../../../assets/projects/kidsberry/kidsberry-cart.jpg';

import academyHome from '../../../assets/projects/al-qalam-academy/al-qalam-home.jpg';
import academyAcademics from '../../../assets/projects/al-qalam-academy/al-qalam-academics.jpg';
import academyAdmissions from '../../../assets/projects/al-qalam-academy/al-qalam-admissions.jpg';
import academyFaculty from '../../../assets/projects/al-qalam-academy/al-qalam-faculty.jpg';
import academyGallery from '../../../assets/projects/al-qalam-academy/al-qalam-gallery.jpg';
import academyActivities from '../../../assets/projects/al-qalam-academy/al-qalam-activities.jpg';
import academyContact from '../../../assets/projects/al-qalam-academy/al-qalam-contact.jpg';

import busApiArchitecture from '../../../assets/projects/bus-booking-api/bus-api-architecture.svg';
import busSeatReservation from '../../../assets/projects/bus-booking-api/bus-seat-reservation.svg';
import busBookingLifecycle from '../../../assets/projects/bus-booking-api/bus-booking-lifecycle.svg';
import busAdminOperations from '../../../assets/projects/bus-booking-api/bus-admin-operations.svg';

import lmsDashboard from '../../../assets/projects/gamified-employee-induction-lms/lms-learning-dashboard.svg';
import lmsLearningLevels from '../../../assets/projects/gamified-employee-induction-lms/lms-learning-levels.svg';
import lmsKnowledgeCheck from '../../../assets/projects/gamified-employee-induction-lms/lms-knowledge-check.svg';
import lmsCompletionReport from '../../../assets/projects/gamified-employee-induction-lms/lms-completion-report.svg';

import fyloDashboard from '../../../assets/projects/fylo-assessment/fylo-supply-dashboard.svg';
import fyloProductAnalysis from '../../../assets/projects/fylo-assessment/fylo-product-analysis.svg';
import fyloMonthlyTrends from '../../../assets/projects/fylo-assessment/fylo-monthly-trends.svg';
import fyloDataTable from '../../../assets/projects/fylo-assessment/fylo-data-table.svg';

import appointmentOverview from '../../../assets/projects/student-teacher-booking-appointment/appointment-api-overview.svg';
import appointmentScheduling from '../../../assets/projects/student-teacher-booking-appointment/appointment-scheduling.svg';
import appointmentAccess from '../../../assets/projects/student-teacher-booking-appointment/appointment-access-control.svg';
import appointmentMessaging from '../../../assets/projects/student-teacher-booking-appointment/appointment-messaging.svg';

import usedCarsMarketplace from '../../../assets/projects/second-hand-car-buying-application/used-cars-marketplace.svg';
import usedCarsListings from '../../../assets/projects/second-hand-car-buying-application/used-cars-listings.svg';
import usedCarDetails from '../../../assets/projects/second-hand-car-buying-application/used-car-details.svg';
import usedCarFilters from '../../../assets/projects/second-hand-car-buying-application/used-car-search-filters.svg';

import electricalsHome from '../../../assets/projects/bn-electricals/bn-electricals-home.jpg';

import portfolioHome from '../../../assets/projects/safwan-portfolio/portfolio-home.jpg';
import portfolioProjects from '../../../assets/projects/safwan-portfolio/portfolio-projects.jpg';
import portfolioAbout from '../../../assets/projects/safwan-portfolio/portfolio-about.jpg';
import portfolioSkills from '../../../assets/projects/safwan-portfolio/portfolio-skills.jpg';
import portfolioContact from '../../../assets/projects/safwan-portfolio/portfolio-contact.jpg';

// The API provides project copy and screenshot captions. This slug-based map
// keeps the actual image assets in the frontend bundle and avoids mixing media
// between projects.
const projectImages = {
  'booth-management-system': {
    hero: bmsHero,
    screenshots: [
      { title: 'Dashboard', image: bmsDashboard, alt: 'Booth Management System dashboard' },
      { title: 'Geography Management', image: bmsGeography, alt: 'Booth and geographic hierarchy management' },
      { title: 'Member Management', image: bmsMembers, alt: 'Political member management interface' },
      { title: 'Role & Permissions', image: bmsRoles, alt: 'Role-based access and permissions interface' },
      { title: 'Management Suite', image: bmsCombined, alt: 'Booth Management System management screens' },
    ],
  },
  'kidsberry-e-commerce-application': {
    hero: kidsberryHome,
    screenshots: [
      { title: 'Store Homepage', image: kidsberryHome, alt: 'Kidsberry live storefront homepage' },
      { title: 'Product Listings', image: kidsberryProducts, alt: 'Kidsberry product listing with category filters' },
      { title: 'Product Details', image: kidsberryProductDetails, alt: 'Kidsberry product detail page with size and color options' },
      { title: 'Shopping Cart', image: kidsberryCart, alt: 'Kidsberry shopping cart page' },
    ],
  },
  'al-qalam-academy-web-application': {
    hero: academyHome,
    screenshots: [
      { title: 'Homepage', image: academyHome, alt: 'Al-Qalam Academy homepage' },
      { title: 'Academics', image: academyAcademics, alt: 'Al-Qalam Academy academics page' },
      { title: 'Admissions', image: academyAdmissions, alt: 'Al-Qalam Academy admissions page' },
      { title: 'Faculty', image: academyFaculty, alt: 'Al-Qalam Academy faculty page' },
      { title: 'Gallery', image: academyGallery, alt: 'Al-Qalam Academy campus gallery' },
      { title: 'Activities', image: academyActivities, alt: 'Al-Qalam Academy activities page' },
      { title: 'Contact', image: academyContact, alt: 'Al-Qalam Academy contact page' },
    ],
  },
  'bus-booking-api': {
    hero: busApiArchitecture,
    screenshots: [
      { title: 'Reservation API Architecture', image: busApiArchitecture, alt: 'Illustrative bus reservation API workflow, not a captured frontend screen' },
      { title: 'Seat Reservation Flow', image: busSeatReservation, alt: 'Illustrative seat reservation and booking API flow' },
      { title: 'Booking Lifecycle', image: busBookingLifecycle, alt: 'Illustrative booking status lifecycle for the backend API' },
      { title: 'Fleet Administration', image: busAdminOperations, alt: 'Illustrative administrative bus and route API workflows' },
    ],
  },
  'gamified-employee-induction-lms': {
    hero: lmsDashboard,
    screenshots: [
      { title: 'Learning Journey', image: lmsDashboard, alt: 'Illustrative employee induction learning journey' },
      { title: 'Progressive Learning Levels', image: lmsLearningLevels, alt: 'Illustrative progressive onboarding levels and checkpoints' },
      { title: 'Knowledge Challenge', image: lmsKnowledgeCheck, alt: 'Illustrative gamified quiz and knowledge check' },
      { title: 'Completion & Results', image: lmsCompletionReport, alt: 'Illustrative training completion report and certificate state' },
    ],
  },
  'fylo-assessment': {
    hero: fyloDashboard,
    screenshots: [
      { title: 'Supply Overview', image: fyloDashboard, alt: 'Illustrative fertilizer supply analytics dashboard' },
      { title: 'Fertilizer Analysis', image: fyloProductAnalysis, alt: 'Illustrative fertilizer product requirement and availability analysis' },
      { title: 'Monthly Trends', image: fyloMonthlyTrends, alt: 'Illustrative monthly fertilizer supply trend view' },
      { title: 'Supply Records', image: fyloDataTable, alt: 'Illustrative filterable fertilizer supply records table' },
    ],
  },
  'student-teacher-booking-appointment': {
    hero: appointmentOverview,
    screenshots: [
      { title: 'Appointment API Overview', image: appointmentOverview, alt: 'Illustrative student and teacher appointment API workflows' },
      { title: 'Appointment Scheduling', image: appointmentScheduling, alt: 'Illustrative teacher availability and appointment scheduling flow' },
      { title: 'Role-Based Access', image: appointmentAccess, alt: 'Illustrative role-based access and API authorization flow' },
      { title: 'Consultation Coordination', image: appointmentMessaging, alt: 'Illustrative student and teacher messaging workflow' },
    ],
  },
  'second-hand-car-buying-application': {
    hero: usedCarsMarketplace,
    screenshots: [
      { title: 'Marketplace Overview', image: usedCarsMarketplace, alt: 'Illustrative second-hand car marketplace overview' },
      { title: 'Vehicle Listings', image: usedCarsListings, alt: 'Illustrative used-car listing results with vehicle summaries' },
      { title: 'Vehicle Details', image: usedCarDetails, alt: 'Illustrative pre-owned car detail and specification view' },
      { title: 'Search & Filters', image: usedCarFilters, alt: 'Illustrative used-car search and filtering controls' },
    ],
  },
  'bn-electricals-web-application': {
    hero: electricalsHome,
    screenshots: [
      { title: 'Full Website', image: electricalsHome, alt: 'Full-page capture of the BN Electricals live website, including services, projects, gallery, testimonials, and contact sections' },
    ],
  },
  'safwan-portfolio-website': {
    hero: portfolioHome,
    screenshots: [
      { title: 'Homepage', image: portfolioHome, alt: 'Safwan developer portfolio homepage' },
      { title: 'Projects', image: portfolioProjects, alt: 'Portfolio project listing page' },
      { title: 'About', image: portfolioAbout, alt: 'Portfolio about and experience section' },
      { title: 'Skills', image: portfolioSkills, alt: 'Portfolio technical skills section' },
      { title: 'Contact', image: portfolioContact, alt: 'Portfolio contact section and form' },
    ],
  },
};

export default projectImages;
