# Scent Stories — Website

> Every chapter has a scent. A personalized perfume collection that tells your life story.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Motion** (Framer Motion) for animations
- **React Hook Form + Zod** for form validation
- **Radix UI + shadcn/ui** for accessible components

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (20 recommended)
- npm, pnpm, or yarn

### Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

The site will be available at [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (fonts, Header, Footer)
│   ├── page.tsx            # Home page
│   ├── product/            # Product pages
│   ├── build-your-story/   # Multi-step questionnaire
│   ├── book-consultation/  # Consultation booking
│   ├── gift/               # Gift landing page
│   ├── about/              # Brand story
│   ├── contact/            # Contact form
│   └── api/                # API routes
├── components/
│   ├── home/               # Home page sections
│   ├── product/            # Product card components
│   ├── story/              # Story Wizard steps
│   ├── ui/                 # shadcn/ui components (restyled)
│   ├── layout/             # Header, Footer
│   └── shared/             # Reusable components
└── lib/
    ├── utils.ts            # cn() helper
    ├── story-form-schema.ts    # Zod schemas
    └── story-form-context.tsx  # Form state management
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, product showcase, testimonials |
| `/product` | Product overview with comparison table |
| `/product/chapters-box` | Flagship product detail |
| `/product/single-chapter` | Entry-level product detail |
| `/build-your-story` | 6-step guided questionnaire |
| `/book-consultation` | Consultation booking form |
| `/gift` | Gift landing page |
| `/about` | Brand story and philosophy |
| `/contact` | Contact form |

## Design System

### Colors
- **Cream** `#F5F0EB` — page background
- **Charcoal** `#1A1A1A` — dark sections, footer
- **Brass** `#C9A96E` — primary accent
- **Walnut** `#5D3A1A` — dark accent
- **Coral** `#E07A5F` — chapter color (past)
- **Teal** `#3D8B8B` — chapter color (present)
- **Sage** `#7C9A72` — chapter color (future)

### Typography
- **Playfair Display** — serif headlines
- **Inter** — body text

## Development Notes

- The Story Wizard persists form state in `localStorage` — users can close and return
- Form submission (`/api/submit-story`) logs to console; connect to your email/CRM in production
- Product images are placeholders (gradient boxes); replace with actual photography
- No e-commerce checkout yet — the site funnels to consultation bookings

## License

Private — Scent Stories © 2026
