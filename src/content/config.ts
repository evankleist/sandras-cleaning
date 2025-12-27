import { defineCollection, z } from 'astro:content';

const testimonials = defineCollection({
  type: 'data',
  schema: z.object({
    clientName: z.string(),
    location: z.string().optional(),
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
    category: z.enum(['general', 'services', 'pricing', 'booking']).default('general'),
    order: z.number().default(0),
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
    yearsExperience: z.number().default(10),
    homesServed: z.number().default(200),
    satisfactionRate: z.string().default('100%'),
    responseTime: z.string().default('Same Day'),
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

export const collections = {
  testimonials,
  faqs,
  settings,
  siteStats,
  guarantees,
};
