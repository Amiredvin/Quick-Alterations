/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  priceJustification: string;
  included: string[];
  microCTA: string;
  objection: string;
  deliveryWeeks: number;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  occasion: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "pricing" | "process" | "fabrics" | "general";
}

export interface BookingState {
  serviceId: string;
  date: string;
  timeSlot: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  completed: boolean;
  appointmentId?: string;
}

export interface SEOData {
  title: string;
  metaDesc: string;
  h1: string;
  slug: string;
}

export type SitemapPage = 
  | "home"
  | "services"
  | "process"
  | "gallery"
  | "about"
  | "testimonials"
  | "faq"
  | "contact";
