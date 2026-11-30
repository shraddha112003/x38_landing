# X38 AI Labs — landing page

Next.js 16 (App Router, JavaScript) landing page with a scroll-driven Three.js particle background.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your SMTP details
npm run dev
```

Open http://localhost:3000.

## Project structure

```
src/
  app/
    layout.js              Root layout, Archivo font (next/font), metadata
    page.js                Composes the page from sections
    globals.css            All design styles (Tailwind is also available)
    api/contact/route.js   POST endpoint: validates the brief and emails it over SMTP
  components/
    ParticleField.jsx      Three.js particle cloud that morphs per scene
    ScrollChrome.jsx       Header, progress bar, chapter rail, reveal + parallax logic
    Scene.jsx              Full-screen section wrapper
    SplitHeading.jsx       Word-by-word heading reveal
    ServiceIcon.jsx        Animated SVG icon for each service
    sections/              Hero, About, ServiceScene, Journey, Contact, ContactForm
  lib/
    content.js             All page copy: services, steps, pillars, scene list
```

### Editing content

Text, services and process steps live in `src/lib/content.js`. Adding a service to a chapter
there adds its card and its contact-form chip automatically.

If you add a whole new scene, also add a shape and a layout entry in
`src/components/ParticleField.jsx` (shapes are matched to scenes by order).

## Contact form (SMTP)

The form posts to `/api/contact`, which sends the brief with Nodemailer. Set these in `.env.local`:

| Variable | Example |
|---|---|
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `587` (STARTTLS) or `465` (SSL) |
| `SMTP_USER` / `SMTP_PASS` | SMTP login (for Gmail/Google Workspace use an App Password) |
| `SMTP_FROM` | `"X38 AI Labs Website <you@yourdomain.com>"` |
| `CONTACT_TO_EMAIL` | Inbox that receives messages (never shown on the site) |

If SMTP is not configured or sending fails, the form offers a WhatsApp chat with the message pre-filled.
The visitor's address is set as Reply-To, so you can reply directly from your inbox.

The phone numbers (`PHONE_NUMBERS`, used for calls and WhatsApp), office and Instagram details shown in "Get in touch" live in
`CONTACT_CHANNELS` in `src/lib/content.js`.
