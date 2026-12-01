# Traverent Bandung — Next.js Production Landing & SEO Web

Modular, SEO-first Next.js (App Router) + TypeScript + Tailwind CSS web application for **Traverent Bandung**, built around **DRY** and **Separation of Concerns** principles. All booking actions connect customers directly to **WhatsApp** with pre-filled unit, schedule, duration, and estimated pricing details.

## Architecture Highlights

- **`src/config/env.ts`**: Centralized environment configuration (zero hardcoded phone numbers, emails, or deployment URLs in UI components).
- **`src/types/index.ts`**: Strict TypeScript contracts including `BaseComponentProps` (`heading`, `subheading`, `text`, `children`, `className`).
- **`src/constants/`**: Strongly-typed content & catalog arrays where every item carries a unique `id` property (`benefits.ts`, `units.ts`, `testimonials.ts`, `blogs.ts`, `faqs.ts`, `navigation.ts`, `dictionary.ts`).
- **`src/components/ui/`**: Reusable functional primitives (`SectionHeader`, `BenefitCard`, `MotorUnitCard`, `TestimonialCard`, `BlogCard`, `FaqAccordionItem`, `SchedulePicker`) with strict conditional rendering and `clsx` + `tailwind-merge` class composition.
- **`src/app/globals.css`**: Centralized reusable design tokens & component classes using responsive fluid units (`rem`, `%`, `svh`, `aspect-*`).
- **SEO & Lighthouse Optimization**:
  - Static Generation (SSG) for `/` and `/blog/[slug]`
  - Dynamic `robots.txt` (`src/app/robots.ts`), `sitemap.xml` (`src/app/sitemap.ts`), and Web App Manifest (`src/app/manifest.ts`)
  - Rich JSON-LD Structured Data (`AutoRental`, `WebSite`, `FAQPage`, `BlogPosting`, `BreadcrumbList`)

## Getting Started

1. Copy `.env.example` to `.env.local` and adjust values if needed:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies and start the development server:
   ```bash
   npm install
   npm run dev
   ```
3. Verify types, linting, and production build:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
