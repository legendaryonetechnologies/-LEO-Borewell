import type { NavItem } from '../types/site';

/**
 * Centralized business & demo configuration.
 * Future owners can replace placeholder values below without editing page components.
 */
export const siteConfig = {
  brand: {
    name: 'LEO Borewell',
    shortTag: 'Borewell Contractor',
    tamilSub: 'ஆழ்துளை கிணறு ஒப்பந்ததாரர்',
    demoNotice: 'Fictional business website demo by Legendary One.',
    developerName: 'Legendary One',
    developerTagline: 'Where Innovation Meets Excellence.',
    developerUrl: 'https://www.legendaryone.in',
    developerLogoPath: './legendary-one-logo.png',
    developerLogoFallbackUrl: 'https://www.legendaryone.in/logo.png',
  },

  /**
   * Keep these null/placeholder until verified real contact details are supplied.
   * When left empty, click-to-call, email, and WhatsApp links stay disabled in the UI.
   */
  contactPlaceholders: {
    phone: '', // e.g. '+91 00000 00000'
    email: '', // e.g. 'enquiries@yourdomain.in'
    whatsapp: '', // e.g. '910000000000'
    officeArea: 'Owner-editable broad service region placeholder',
    hoursNote: 'Site visit timings confirmed after enquiry review (placeholder)',
  },

  navigation: [
    { label: 'Services', href: '#services' },
    { label: 'Site Journey', href: '#journey' },
    { label: 'Equipment', href: '#equipment' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'FAQ', href: '#faq' },
  ] satisfies NavItem[],

  hero: {
    eyebrow: 'Borewell Contractor Enquiry Demo',
    headline: 'Talk to a contractor about your site requirements.',
    subheadline:
      'Review enquiry categories, explore stationary field equipment, understand the site visit sequence, and prepare a clear local quote request for residential plots, commercial sites, and rural facilities.',
    primaryCta: 'Request a site visit',
    secondaryCta: 'Browse services',
    image: './images/hero-rig.jpg',
    imageAlt:
      'Stationary blue and charcoal borewell contractor rig truck parked on a dry red-earth rural plot at golden hour',
  },

  seo: {
    canonicalUrl: '', // Set public domain URL when live, e.g. 'https://example.com/'
    indexingEnabled: false,
  },
} as const;
