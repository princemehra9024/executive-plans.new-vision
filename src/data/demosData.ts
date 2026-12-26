import projRealestate from '../assets/proj-realestate.png';
import projEnterprise from '../assets/proj-enterprise.png';

import hotelWellingtonImg from '../assets/demos/hotel-wellington.jpg';
import hotelNilsamseeImg from '../assets/demos/hotel-nilsamsee.jpg';
import hotelRelaisrossarImg from '../assets/demos/hotel-relaisrossar.jpg';
import hotelTassoImg from '../assets/demos/hotel-tasso.jpg';
import hotelPopupImg from '../assets/demos/hotel-popup.jpg';
import hotelArrodzImg from '../assets/demos/hotel-arrodz.jpg';
import siteRajputanaImg from '../assets/demos/site-rajputana.jpg';
import siteShreekalyanImg from '../assets/demos/site-shreekalyan.jpg';
import siteAryanheightsImg from '../assets/demos/site-aryanheights.jpg';
import siteSaffronImg from '../assets/demos/site-saffron.jpg';
import siteUrbanthekaImg from '../assets/demos/site-urbantheka.jpg';
import siteApexImg from '../assets/demos/site-apex.jpg';
import siteLuminaImg from '../assets/demos/site-lumina.jpg';

export type WebsiteIndustry =
  | 'Hotels & Resorts'
  | 'Healthcare'
  | 'Real Estate'
  | 'Restaurants & Cafes'
  | 'E-Commerce'
  | 'Corporate & Finance'
  | 'Creative & Agency';

export type WebsitePreviewMode =
  | 'live-url'
  | 'interactive-hotel'
  | 'interactive-restaurant'
  | 'interactive-ecommerce'
  | 'interactive-corporate'
  | 'interactive-creative';

export interface DemoItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  industry: WebsiteIndustry;
  mode: WebsitePreviewMode;
  url?: string;
  displayUrl: string;
  accent: string;
  image: string;
  desc: string;
  tags: string[];
  highlight: string;
  featured?: boolean;
}

export const WEBSITE_INDUSTRIES: WebsiteIndustry[] = [
  'Hotels & Resorts',
  'Healthcare',
  'Real Estate',
  'Restaurants & Cafes',
  'E-Commerce',
  'Corporate & Finance',
  'Creative & Agency'
];

export const demosData: DemoItem[] = [
  {
    id: 'nils-am-see-hotel',
    num: '01',
    title: 'NILS am See',
    subtitle: 'Lakeside Adults-Only Boutique Hotel • Austria',
    industry: 'Hotels & Resorts',
    mode: 'live-url',
    url: 'https://www.nilsamsee.at/en',
    displayUrl: 'nilsamsee.at/en',
    accent: '#0EA5E9',
    image: hotelNilsamseeImg,
    desc: 'Minimalist modern boutique lakeside retreat at Lake Neusiedl with lakefront suites, spa saunas, private beach, and regional dining.',
    tags: ['Boutique Hotel', 'Austria', 'Live Site'],
    highlight: 'Lakefront Retreat UX',
    featured: true
  },
  {
    id: 'hotel-wellington-madrid',
    num: '02',
    title: 'Wellington Hotel & Spa Madrid',
    subtitle: 'Historic 5-Star Hotel • Madrid, Spain',
    industry: 'Hotels & Resorts',
    mode: 'live-url',
    url: 'https://www.hotel-wellington.com/en/',
    displayUrl: 'hotel-wellington.com/en',
    accent: '#00D6A0',
    image: hotelWellingtonImg,
    desc: 'Classic European 5-star hotel website located beside Retiro Park in Madrid, featuring spa wellness clubs and Michelin-starred dining.',
    tags: ['5-Star Spa', 'Madrid', 'Live Site'],
    highlight: 'Salamanca Luxury Suites'
  },
  {
    id: 'relais-rossar-italy',
    num: '03',
    title: 'Relais Rossar',
    subtitle: 'Lake Garda Wellness Boutique Hotel • Italy',
    industry: 'Hotels & Resorts',
    mode: 'live-url',
    url: 'https://www.relaisrossar.it/',
    displayUrl: 'relaisrossar.it',
    accent: '#10B981',
    image: hotelRelaisrossarImg,
    desc: 'Tranquil Italian hilltop boutique hotel and wellness retreat overlooking Lake Garda featuring junior suites and outdoor pool experiences.',
    tags: ['Boutique Retreat', 'Lake Garda', 'Live Site'],
    highlight: 'Wellness & Junior Suites'
  },
  {
    id: 'hotel-du-tasso-sorrento',
    num: '04',
    title: 'Hotel du Tasso Sorrento',
    subtitle: 'Historic Coastal Boutique Hotel • Sorrento, Italy',
    industry: 'Hotels & Resorts',
    mode: 'live-url',
    url: 'https://www.hoteldutassosorrento.com/',
    displayUrl: 'hoteldutassosorrento.com',
    accent: '#FF6B35',
    image: hotelTassoImg,
    desc: 'Mediterranean luxury hospitality website set in Sorrento historic center overlooking the Gulf of Naples with garden dining.',
    tags: ['Coastal Hotel', 'Sorrento', 'Live Site'],
    highlight: 'Gulf of Naples Sea Views'
  },
  {
    id: 'the-popup-hotel',
    num: '05',
    title: 'The Pop-Up Hotel',
    subtitle: 'Experiential Luxury Tented Hospitality',
    industry: 'Hotels & Resorts',
    mode: 'live-url',
    url: 'https://thepopuphotel.com/',
    displayUrl: 'thepopuphotel.com',
    accent: '#A855F7',
    image: hotelPopupImg,
    desc: 'High-end experiential hospitality showcase delivering bespoke luxury tented suites and fine dining at iconic international events.',
    tags: ['Experiential Stay', 'Event Suites', 'Live Site'],
    highlight: 'Bespoke Pop-Up Stays'
  },
  {
    id: 'arrodz-hospitality',
    num: '06',
    title: 'Arrodz',
    subtitle: 'Paris Luxury Hotel & Gastronomy Experience',
    industry: 'Hotels & Resorts',
    mode: 'live-url',
    url: 'https://www.arrodz.com/',
    displayUrl: 'arrodz.com',
    accent: '#EC4899',
    image: hotelArrodzImg,
    desc: 'Editorial hospitality & hotel digital brand showcase from Paris crafted for luxury hotels, fine gastronomy, and immersive storytelling.',
    tags: ['Luxury Hospitality', 'Paris', 'Live Site'],
    highlight: 'Hospitality Brand Craft'
  },
  {
    id: 'badrutts-palace-hotel',
    num: '07',
    title: "Badrutt's Palace Hotel",
    subtitle: '5-Star Alpine Luxury Hotel • St. Moritz, Switzerland',
    industry: 'Hotels & Resorts',
    mode: 'live-url',
    url: 'https://badruttspalace.com/en/winter/',
    displayUrl: 'badruttspalace.com/en/winter',
    accent: '#F5B51B',
    image: projRealestate,
    desc: 'Iconic Swiss alpine 5-star luxury palace experience showcasing seasonal winter stays, suites, fine dining, and Engadine views.',
    tags: ['5-Star Hotel', 'Switzerland', 'Live Site'],
    highlight: 'St. Moritz Alpine Luxury'
  },
  {
    id: 'rajputana-hotel-website',
    num: '08',
    title: 'Rajputana Heritage Palace',
    subtitle: 'Interactive Hotel Direct Booking Demo',
    industry: 'Hotels & Resorts',
    mode: 'interactive-hotel',
    displayUrl: 'rajputanapalace.executiveplans.in',
    accent: '#F5B51B',
    image: siteRajputanaImg,
    desc: 'Built-in interactive hotel suite reservation simulator with live guest & night rate calculator and zero-commission booking confirmation.',
    tags: ['Hotel Booking', 'Rate Estimator', 'Interactive'],
    highlight: '+62% Direct Bookings'
  },
  {
    id: 'shree-kalyan-website',
    num: '09',
    title: 'Shree Kalyan Hospital',
    subtitle: 'Live Healthcare & Appointment Website',
    industry: 'Healthcare',
    mode: 'live-url',
    url: 'https://shree-kalyan-hospital-real-site.vercel.app/',
    displayUrl: 'shree-kalyan-hospital-real-site.vercel.app',
    accent: '#00D6A0',
    image: siteShreekalyanImg,
    desc: 'Production hospital website featuring specialist department directories, practitioner schedules, and online patient appointment booking.',
    tags: ['Next.js', 'Healthcare Web', 'Live Site'],
    highlight: '+45% Patient Bookings'
  },
  {
    id: 'aryan-heights-website',
    num: '10',
    title: 'Aryan Heights',
    subtitle: 'Live Real Estate & Residence Portal Website',
    industry: 'Real Estate',
    mode: 'live-url',
    url: 'https://aryanheights.in/',
    displayUrl: 'aryanheights.in',
    accent: '#FF6B35',
    image: siteAryanheightsImg,
    desc: 'Live luxury property showcase website built with architectural galleries, floorplan sections, and buyer inquiry conversion funnels.',
    tags: ['React', 'Real Estate Web', 'Live Site'],
    highlight: '+340% Lead Growth'
  },
  {
    id: 'saffron-table-website',
    num: '11',
    title: 'Saffron Table Bistro',
    subtitle: 'Fine Dining Restaurant & Reservation Website',
    industry: 'Restaurants & Cafes',
    mode: 'interactive-restaurant',
    displayUrl: 'saffrontable.executiveplans.in',
    accent: '#F97316',
    image: siteSaffronImg,
    desc: 'Atmospheric restaurant website combining seasonal tasting menu showcases, private dining galleries, and instant time-slot reservations.',
    tags: ['Restaurant Site', 'Table Booking', 'Digital Menu'],
    highlight: '3x Online Reservations'
  },
  {
    id: 'urbantheka-ecommerce-website',
    num: '12',
    title: 'UrbanTheka Flagship',
    subtitle: 'D2C Brand & Apparel E-Commerce Website',
    industry: 'E-Commerce',
    mode: 'interactive-ecommerce',
    displayUrl: 'urbantheka.executiveplans.in',
    accent: '#EC4899',
    image: siteUrbanthekaImg,
    desc: 'Conversion-focused online storefront website featuring instant variant swatches, quick-add bag drawer, and frictionless express checkout.',
    tags: ['E-Commerce Web', 'D2C Storefront', 'Fast Cart'],
    highlight: '4.6% Checkout Conv.'
  },
  {
    id: 'fortis-enterprise-website',
    num: '13',
    title: 'Fortis Health Network',
    subtitle: 'Live Multi-City Hospital Network Website',
    industry: 'Healthcare',
    mode: 'live-url',
    url: 'https://www.fortishealthcare.com/',
    displayUrl: 'fortishealthcare.com',
    accent: '#7C6FFF',
    image: projEnterprise,
    desc: 'Enterprise healthcare web portal engineered for scale with multi-location routing, specialty finder, and doctor consultation portals.',
    tags: ['Enterprise Web', 'Multi-City', 'Live Site'],
    highlight: '99.99% System Uptime'
  },
  {
    id: 'apex-corporate-website',
    num: '14',
    title: 'Apex Capital Advisors',
    subtitle: 'Wealth Management & FinTech Company Website',
    industry: 'Corporate & Finance',
    mode: 'interactive-corporate',
    displayUrl: 'apexcapital.executiveplans.in',
    accent: '#EAB308',
    image: siteApexImg,
    desc: 'Authoritative corporate finance website with interactive portfolio projection tools, advisory tiers, and investor onboarding requests.',
    tags: ['Corporate Site', 'Advisory UI', 'Modern B2B'],
    highlight: '2.8x Investor Inquiries'
  },
  {
    id: 'lumina-agency-website',
    num: '15',
    title: 'Lumina Architecture Studio',
    subtitle: 'Editorial Creative Portfolio Website',
    industry: 'Creative & Agency',
    mode: 'interactive-creative',
    displayUrl: 'luminastudio.executiveplans.in',
    accent: '#38BDF8',
    image: siteLuminaImg,
    desc: 'Editorial visual storytelling website featuring bold typography, motion transitions, and interactive case-study reels.',
    tags: ['Portfolio Web', 'GSAP Motion', 'Editorial UI'],
    highlight: '60 FPS Storytelling'
  }
];
