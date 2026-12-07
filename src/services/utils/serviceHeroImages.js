import webApplicationHero from '../../assets/images/serviceDetails/hero/service-details-hero-bg.jpg';
import responsiveFrontendHero from '../../assets/images/serviceDetails/hero/responsive-frontend.jpg';
import backendApiHero from '../../assets/images/serviceDetails/hero/BackendAPIDevelopment.jpg';
import authenticationHero from '../../assets/images/serviceDetails/hero/Authentication&AccessControl.jpg';
import databaseHero from '../../assets/images/serviceDetails/hero/Database Design&Optimization.jpg';
import deploymentHero from '../../assets/images/serviceDetails/hero/Deployment & Cloud Solutions.jpg';
import maintenanceHero from '../../assets/images/serviceDetails/hero/Maintenance & Support.jpg';
import GuidanceHero from '../../assets/images/serviceDetails/hero/Consultation & Technical Guidance.jpg';



const SERVICE_HERO_IMAGES = {
    'web-application-development': webApplicationHero,
    'responsive-frontend-development': responsiveFrontendHero,
    'backend-api-development': backendApiHero,
    'authentication-access-control': authenticationHero,
    'database-design-optimization': databaseHero,
    'deployment-cloud-solutions': deploymentHero,
    'maintenance-support': maintenanceHero,
    'consultation-technical-guidance': GuidanceHero,

};

export function getServiceHeroImage(slug) {
    if (!slug || typeof slug !== 'string') {
        return null;
    }

    return SERVICE_HERO_IMAGES[slug] || null;
}

export default SERVICE_HERO_IMAGES;
