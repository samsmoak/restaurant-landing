export interface LeadFormData {
  restaurant_name: string;
  owner_name: string;
  phone: string;
  email: string;
  city_state: string;
  revenue_range: string;
  source?: string;
  message?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TestimonialData {
  quote: string;
  name: string;
  restaurant: string;
  rating: number;
}

export interface FeatureItem {
  label: string;
  description: string;
}

export interface PillarCard {
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  duration: string;
}
