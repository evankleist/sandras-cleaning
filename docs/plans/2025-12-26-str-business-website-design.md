# Short-Term Rental Business Website Design

**Date**: 2025-12-26
**Status**: Approved
**Type**: Lead Generation Website

---

## Overview

A personal business website for short-term rental cleaning and management services. The site serves as a lead generation tool targeting individual Airbnb/VRBO hosts with 1-3 properties.

### Business Context

- **Target Customer**: Individual short-term rental hosts (1-3 properties)
- **Service Area**: Kitsap County and surrounding areas (physical services), global (remote services)
- **Services Offered**:
  - Turnover cleaning and laundry
  - Full property management (guest communication, calendar management)
  - Interior design services
  - Marketing and social media presence
  - Success consulting
- **Business Model**: A la carte available, but goal is full-service relationships

---

## Site Structure

### Pages

| Page | Purpose |
|------|---------|
| **Home** | Hero, service overview, trust signals, primary CTA |
| **Services: Turnover & Cleaning** | Detailed cleaning service info |
| **Services: Property Management** | Guest comms, calendar, coordination |
| **Services: Interior Design** | Styling and design services |
| **Services: Consulting & Marketing** | Remote services, social media, coaching |
| **About** | Personal story, passion, philosophy |
| **Contact** | Form, text/email options, service area |
| **Testimonials** | Client reviews and social proof |
| **FAQ** | Common questions by service type |

### Navigation

- **Header**: Logo, main nav (Home, Services dropdown, About, Testimonials, Contact), CTA button
- **Footer**: Quick links, contact info, social links, service area note

---

## Visual Design

### Aesthetic: Modern Victorian

Clean, contemporary design with Victorian-inspired accents. Elegant but not stuffy. The Victorian details are flourishes, not overwhelming elements.

### Color Palette

| Role | Color | Usage |
|------|-------|-------|
| Primary | Deep teal or forest green | Headers, buttons, accents |
| Secondary | Warm cream/ivory | Backgrounds, cards |
| Accent | Muted gold or dusty rose | Highlights, decorative elements |
| Text | Charcoal gray | Body text (softer than pure black) |

### Typography

- **Headings**: Playfair Display or Cormorant (serif, Victorian elegance)
- **Body**: Inter or DM Sans (clean sans-serif, modern readability)
- **Accents**: Italic serif for testimonials and callouts

### Design Elements

- Subtle ornate dividers between sections
- Decorative frames on key elements (minimal use)
- Generous white space
- High-quality photography of clean, welcoming interiors
- Mobile-first responsive design

### Tone

- Warm and personal
- Passionate and approachable
- Clearly expert ("I love this work AND I'm great at it")
- Intelligent without being stuffy

---

## Technical Architecture

### Stack

| Component | Technology | Cost |
|-----------|------------|------|
| Frontend | Astro (static site generator) | Free |
| Styling | Tailwind CSS | Free |
| Language | TypeScript | Free |
| CMS | Sanity | Free tier |
| Hosting | Netlify or Vercel | Free tier |
| Domain | Namecheap/Porkbun | ~$12/year |
| Forms | Netlify Forms or Formspree | Free tier |

**Total estimated cost: ~$1/month**

### Why This Stack

- **Astro**: Fast static output, great SEO, component-based architecture
- **Sanity**: Excellent non-technical editor experience, generous free tier
- **Netlify/Vercel**: Auto-deploy on code push, webhook rebuilds on content change
- **Tailwind**: Easy to maintain Victorian color palette and consistent styling

### Deployment Flow

1. Developer pushes code changes → auto-deploy
2. Owner edits content in Sanity → saves → webhook triggers rebuild
3. Changes live in ~1-2 minutes

---

## CMS Content Structure

### Owner-Editable Content (Sanity)

**Services**
- Title, description, bullet points
- Optional pricing notes
- Reorderable

**Testimonials**
- Client name
- Property type/location (optional)
- Quote text
- Star rating (optional)
- Show/hide toggle

**FAQ**
- Question + answer pairs
- Organized by category

**Page Content**
- Home hero text, tagline, CTAs
- About page bio and story
- Service page descriptions

**Contact Info**
- Phone, email, text number
- Service area description
- Form recipient email

**Site Settings**
- Business name, tagline
- Social media links
- Footer text
- Meta descriptions per page

### Developer-Controlled (Code)

- Layout and page templates
- Victorian design elements and styling
- Form submission logic
- Component structure

---

## Lead Capture

### Primary CTA

"Get a Free Consultation" - appears in:
- Hero section
- Sticky header
- Bottom of each page

### Contact Form Fields

| Field | Type | Required |
|-------|------|----------|
| Name | Text | Yes |
| Email | Email | Yes |
| Phone | Tel | No ("for text/call back") |
| Number of properties | Dropdown (1, 2-3, 4+) | No |
| Services interested in | Checkboxes | No |
| Message | Textarea | No |
| How did you hear about us? | Dropdown | No |

### Form Behavior

- Email notification to owner immediately
- Friendly confirmation message shown
- Optional auto-reply to lead

### Alternative Contact (displayed near form)

- "Prefer to text? Reach us at [number]"
- "Email directly: [email]"
- Phone listed but not emphasized

---

## SEO Strategy

### On-Page SEO

- Unique meta titles/descriptions per page (editable in Sanity)
- Semantic HTML with proper heading hierarchy
- Alt text for all images
- Fast load times (static site advantage)

### Local SEO

- Target: "Kitsap County short-term rental cleaning" and variants
- Service area mentioned on multiple pages
- Google Business Profile (separate setup, linked from site)
- LocalBusiness schema markup

### Target Keywords

- "Airbnb cleaning Kitsap County"
- "short term rental management Washington"
- "vacation rental turnover service"
- "VRBO property management"
- "Airbnb host consulting"

### Technical SEO

- Auto-generated sitemap
- Clean URLs (/services/cleaning)
- Mobile-friendly design
- Fast Core Web Vitals

### Future Opportunity

Blog capability can be added later for content marketing. Architecture supports this but not in initial build.

---

## Future Considerations

Not in initial scope, but architecture supports:

- Blog/resources section
- Client portal (if business grows)
- Online booking/scheduling integration
- Case studies with before/after galleries
- Email newsletter signup

---

## Success Criteria

1. Owner can edit all content without developer help
2. Site loads fast on mobile
3. Contact form submissions reach owner reliably
4. Site ranks for local STR-related searches
5. Victorian aesthetic is distinctive but not overwhelming
6. Monthly costs stay under $5
