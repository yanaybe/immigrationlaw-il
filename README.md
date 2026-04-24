# Yashar Immigration Law — Website Redesign

A modern, premium, high-converting website for an Israeli immigration law firm. Built with React + Vite + Tailwind CSS.

## Tech Stack

- **React 18** — UI framework
- **Vite** — build tool & dev server
- **Tailwind CSS v3** — utility-first styling
- **Lucide React** — SVG icon library
- **EB Garamond + Lato** — Google Fonts (serif headings, sans-serif body)

## Features

- Sticky header with transparent-to-solid scroll transition
- Hero with strong CTA pair (form + phone + WhatsApp) and animated trust signals
- Animated stat counters (IntersectionObserver-triggered)
- 8-service grid with hover effects
- About section with attorney credentials
- 4-step process section on dark navy background
- 6-testimonial grid with star ratings
- FAQ accordion with sticky left panel on desktop
- Contact form with validation, loading state, and success screen
- WhatsApp floating action button
- Full responsive design (375px to 1440px)
- WCAG AA accessible: contrast, keyboard nav, focus rings, aria labels
- prefers-reduced-motion respected

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:5173
```

## Build for Production

```bash
npm run build
# Output: dist/
```

## Deploy

**Vercel:**
```bash
npx vercel --prod
```

**Netlify:**
```bash
npm run build && npx netlify deploy --prod --dir=dist
```

## Key Customization Points

| What                   | File                                      |
|------------------------|-------------------------------------------|
| Firm name / logo       | Header.jsx, Footer.jsx                    |
| Phone / email / address| Contact.jsx, Footer.jsx                   |
| Services               | Services.jsx                              |
| Attorney bio & photo   | About.jsx                                 |
| Testimonials           | Testimonials.jsx                          |
| FAQ answers            | FAQ.jsx                                   |
| Colors                 | tailwind.config.js                        |
| Fonts                  | index.html + tailwind.config.js           |

## Color System

| Token    | Hex       | Usage                        |
|----------|-----------|------------------------------|
| navy-800 | #1E3A8A   | Primary brand, nav, headings |
| navy-950 | #0F1E4A   | Dark section backgrounds     |
| gold-600 | #B45309   | Accent CTAs, highlights      |
| slate-50 | #F8FAFC   | Light section backgrounds    |

## Form Integration

The contact form simulates submission. To connect a real backend:

- **Formspree**: POST to your Formspree endpoint in handleSubmit
- **EmailJS**: Use emailjs.send() with your template
- **Custom API**: POST the form state object to your backend
