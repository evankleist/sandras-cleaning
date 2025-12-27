import { defineCollection, z } from 'astro:content';

const services = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    shortDescription: z.string(),
    icon: z.string().optional(),
    order: z.number().default(0),
    bulletPoints: z.array(z.string()).optional(),
    pricingNote: z.string().optional(),
  }),
});

const testimonials = defineCollection({
  type: 'data',
  schema: z.object({
    clientName: z.string(),
    propertyType: z.string().optional(),
    quote: z.string(),
    rating: z.number().min(1).max(5).optional(),
    featured: z.boolean().default(false),
    visible: z.boolean().default(true),
  }),
});

const faqs = defineCollection({
  type: 'data',
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    category: z.enum(['general', 'cleaning', 'management', 'design', 'consulting', 'pricing']).default('general'),
    order: z.number().default(0),
  }),
});

const pages = defineCollection({
  type: 'data',
  schema: z.object({
    // Home page fields
    heroHeadline: z.string().optional(),
    heroSubheadline: z.string().optional(),
    heroCta: z.string().optional(),
    introText: z.string().optional(),
    // About page fields
    headline: z.string().optional(),
    story: z.string().optional(),
    philosophy: z.string().optional(),
    // SEO
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

const settings = defineCollection({
  type: 'data',
  schema: z.object({
    email: z.string().optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
    serviceAreas: z.array(z.string()).optional(),
    calendlyUrl: z.string().optional(),
  }),
});

const siteStats = defineCollection({
  type: 'data',
  schema: z.object({
    yearsExperience: z.number().default(5),
    propertiesManaged: z.number().default(50),
    fiveStarRating: z.boolean().default(true),
    responseTime: z.string().default('24hr'),
  }),
});

const guarantees = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().optional(),
    order: z.number().default(0),
  }),
});

const caseStudies = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    location: z.string(),
    propertyType: z.string(),
    beforeImage: z.string().optional(),
    afterImage: z.string().optional(),
    ratingBefore: z.number().optional(),
    ratingAfter: z.number().optional(),
    revenueIncrease: z.string().optional(),
    occupancyBefore: z.string().optional(),
    occupancyAfter: z.string().optional(),
    nightlyRateIncrease: z.string().optional(),
    servicesUsed: z.array(z.string()).optional(),
    testimonialQuote: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = {
  services,
  testimonials,
  faqs,
  pages,
  settings,
  siteStats,
  guarantees,
  caseStudies,
};
