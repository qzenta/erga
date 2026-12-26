@AGENTS.md

# Erga website

The website of **Erga Concepts (Pty) Ltd**, trading as **Erga Properties**: www.erga.co.za.
Electrical services come first. Property is second.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, npm. Imports use `@/`. There is no `src/` folder.

```
npm run dev
npm run lint
npm run build
```

On Windows PowerShell use `npm.cmd` if `npm` is blocked.

## Going live

A push or merge to `master` publishes the live site through Vercel. Work on a branch and open a pull request.
Never push to `master`, and never merge, without Daniel's yes.

## Rules for the content

- No claim without proof on file: no registration, certificate, membership, rating, year of experience or figure that has not been confirmed.
- Certificates of Compliance: Erga arranges it, and "a qualified, registered person" inspects, tests and issues it. Use those words everywhere. Never say that Erga or its electrician issues certificates or is registered.
- Do not name the electrician, and do not use "he" or "she" for the electrician.
- Owner services (letting, rental management, rent collection) are switched off in `lib/site.ts` until a Fidelity Fund Certificate exists.
- Photos show real work and came from Erga's electrician, who agreed to their use. Do not say more than that. No stock photos and no generated people.
- The phone number is not displayed. The WhatsApp link stays, and info@erga.co.za is shown.
- The logo files are in `public/logo`, and the browser icons in `app`. Use `components/Logo.tsx`; never redraw, recolor or stretch the logo.
- Plain words, short sentences, no em dashes.

## Look

- Tokens are in `app/globals.css` under `@theme`: navy `#1B2A4A`, deep navy `#101B33`, gold `#C2A14D` (lines, buttons, text on navy), gold ink `#7A5E1A` (text on white), mist `#F4F5F7`.
- Titles use Cormorant Garamond (`display-xl`, `display-lg`, `display-md`, `display-sm`). Everything else uses DM Sans, 16px or larger.
- Layout classes: `wrap` (page width), `band` (section spacing), `split` (two columns), `btn` with `btn-gold`, `btn-navy` or `btn-line`.
- `run` on a band draws the gold line down the left on wide screens, and `run-tap` on its title joins the title to it. It is the one signature detail, so do not add other ornaments.
- Motion: `--speed-fast` 160ms, `--speed-base` 280ms, `--speed-slow` 640ms, in CSS only. Everything must be readable with motion switched off.

## Where things are

- `lib/site.ts`: company details, WhatsApp link, owner services switch
- `lib/electrical.ts`: electrical services, their pages, the booking choices and the callout fee
- `lib/faqs.ts`: questions and answers
- `lib/guides.ts`: printable guides, with the laws they rest on and the date they were checked
- `lib/calculators.ts`: calculator sums, with the source and date of every rate and fee. Check them each April (deeds office, SARS), each July (attorneys) and when prime changes
- `lib/contact.ts`: what a message can be about; `/contact?about=repair` opens the form on that choice
- `components/FormParts.tsx`: labels, errors and choice lists for both forms
- `components/BookingForm.tsx`: the four-step booking at `/book`; `/book?type=emergency` opens on the second step
- `lib/consent.ts` and `components/AnalyticsConsent.tsx`: Google Analytics and Clarity load only after Accept
- `lib/seo.ts`: titles, descriptions, share cards and facts for search engines. Every page uses `pageMeta`
- `lib/forms.ts`: the checks and the mail layout that both forms share on the server
- `lib/brevo.ts`: sends mail through Brevo. `NOTIFY_EMAIL_COPY` in Vercel adds a second address that gets every enquiry
- `app/api/contact` and `app/api/electrical-booking`: the two forms
- `next.config.ts`: redirects and security headers. A new outside service must be added to the content policy there, or the browser blocks it

## Secrets

`BREVO_API_KEY` lives in Vercel and in `.env.local`. Never commit an `.env` file, and never print a value.
Test forms with synthetic details on a local build, because the live forms send real mail.
