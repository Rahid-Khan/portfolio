# Rahid Khan · AI/ML Engineer

A Next.js App Router portfolio with a neo-brutalist interface, three project case studies, and a contact form. Homepage sections, case studies, navigation, and contact links render as HTML. Project copy, evidence, and source links live in `config/portfolio.json` and are checked against the interfaces in `lib/types.ts`.

## Run locally

Use Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/Rahid-Khan/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Next.js downloads Space Grotesk and JetBrains Mono at build time.

```bash
npm run lint
npm run build
npx tsc --noEmit
npm run start
```

## Contact

The email link works without configuration. The message form opens a mail draft when EmailJS is unset. To send from the page, define all three public EmailJS values in `.env.local` before building. Configure the template to use `from_name`, `from_email`, and `message`.

```dotenv
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

## Routes and assets

- `/` serves the homepage. Section links include `#top`, `#about`, `#experience`, `#skills`, `#projects`, `#certificates`, `#impact`, and `#contact`.
- `/projects/<slug>` serves a prerendered case study. The three IDs in the data file are stable route segments.
- `/resume/Rahid_Khan_CV.pdf` serves the existing résumé. `/Rahid_Khan_CV.pdf` permanently redirects to it.
- `/robots.txt` and `/sitemap.xml` use the canonical origin in `lib/data.ts`.
- `public/evidence/ensemble-confusion-matrix.png` comes from the linked classifier repository and is credited in the case study.

## Portrait and credentials

The local hero image at `public/profile/rahid-khan-headshot.jpg` is Rahid Khan’s uploaded 600 × 600 headshot. The hero shows an RK monogram if the portrait fails to load.

The NAVTTC entry links to the résumé where the training is listed.

## Vercel deployment

`rahid-khan.vercel.app` serves the Next.js application from the root of `Rahid-Khan/portfolio`.
