export type ServiceCategory =
  | 'new-project'
  | 'site-visit'
  | 'existing-service'
  | 'documentation';

export type SiteType =
  | 'residential-plot'
  | 'agricultural-farmland'
  | 'commercial-site'
  | 'rural-facility';

export type EquipmentCategory = 'all' | 'vehicles' | 'casing' | 'support';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  category: ServiceCategory;
  title: string;
  tamilHint?: string;
  summary: string;
  includedDetails: string[];
  enquiryValue: string;
  actionLabel: string;
  highlight?: boolean;
}

export interface JourneyStage {
  step: string;
  title: string;
  description: string;
  typicalExchange: string;
}

export interface EquipmentItem {
  id: string;
  category: Exclude<EquipmentCategory, 'all'>;
  title: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
  specs: { label: string; value: string }[];
}

export interface PortfolioItem {
  id: string;
  referenceCode: string;
  title: string;
  siteType: string;
  regionLabel: string;
  scopeSummary: string;
  notes: string[];
  image: string;
  alt: string;
  illustrativeTag: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface EnquiryFormState {
  name: string;
  contactMethod: 'phone-placeholder' | 'email-placeholder' | 'callback-note';
  contactValue: string;
  broadLocality: string;
  requestedService: string;
  siteType: string;
  appointmentPreference: string;
  preferredDay: string;
  notes: string;
}

export interface EnquiryValidationErrors {
  name?: string;
  contactValue?: string;
  broadLocality?: string;
  requestedService?: string;
  siteType?: string;
  appointmentPreference?: string;
}
