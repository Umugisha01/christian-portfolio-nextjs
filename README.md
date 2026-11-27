# Christian — Software Engineer Portfolio

An original editorial-style portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion and next-themes.

## Included

- Responsive homepage with editorial hero and selected projects
- Project listing and dynamic project case-study pages
- About, experience and contact pages
- Dark/light theme toggle
- Reusable project, skill, timeline and navigation components
- Contact API route with Zod validation and optional Resend email delivery
- SEO metadata and reduced-motion support
- Resume PDF copied into `public/resume.pdf` when supplied

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Contact form setup

The contact form validates submissions locally. To deliver messages by email, configure these variables in `.env.local` and your deployment provider:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=umugishaone@gmail.com
CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
```

Use a sender domain verified with your email provider before production. Never expose the API key in client-side code.

## Before publishing

1. Confirm the CSR employment dates.
2. Confirm the final SU Connect implementation stack (the CV lists Django/React/PostgreSQL/Ollama).
3. Add the verified Bravo OS repository URL.
4. Add your actual LinkedIn URL.
5. Add real project screenshots and demo URLs. The current project art is explicitly conceptual and is not a screenshot of the applications.
6. Review whether your phone number should be public.
7. Replace the placeholder `metadataBase` domain by setting `NEXT_PUBLIC_SITE_URL`.
8. Review every project description and link.
9. Configure email delivery and test the contact form.
10. Add your professional portrait and certificate images if desired.

## Content accuracy

Project details are based on the supplied CV and information previously provided by Christian. The site deliberately flags details that still need confirmation rather than inventing them. It does not claim unverified performance metrics, client outcomes, testimonials or production deployment status.

## Deployment

Deploy the repository to Vercel. Set `NEXT_PUBLIC_SITE_URL`, and the contact environment variables if email delivery is enabled. Add the custom domain in Vercel and update DNS as instructed by the provider.
