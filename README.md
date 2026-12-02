# Rahid Khan · Junior AI/ML Engineer

A Next.js App Router portfolio with three project case studies. The homepage, case studies, navigation, and contact links are rendered as HTML. The research walkthrough enhances a static transcript, and the contact section keeps a selectable email address alongside the clipboard button. Project copy, evidence, and source links live in `config/portfolio.json` and are checked against the interfaces in `lib/types.ts`. Update semester and graduation in `personal.education` in that file.

## Run locally

Use Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/Rahid-Khan/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Next.js downloads Geist fonts at build time.

```bash
npm run lint
npm run build
npx tsc --noEmit
npm run start
```

## Contact

The email link works without configuration. To add the form, define all three public EmailJS values in `.env.local` before building. Configure the template to use `from_name`, `from_email`, and `message`.

```dotenv
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

The form displays a confirmation after EmailJS accepts the request. A rejected request keeps the draft and offers an email link with the message prefilled.

## Routes and assets

- `/` serves the homepage. Existing section links include `#hero`, `#projects`, `#skills`, `#about`, `#education`, `#timeline`, `#certificates`, `#github`, and `#contact`.
- `/projects/<slug>` serves a prerendered case study. The three IDs in the data file are stable route segments.
- `/resume/Rahid_Khan_CV.pdf` serves the existing résumé. `/Rahid_Khan_CV.pdf` permanently redirects to it.
- `/robots.txt` and `/sitemap.xml` use the canonical origin in `lib/data.ts`.
- `public/evidence/ensemble-confusion-matrix.png` comes from the linked classifier repository and is credited in the case study.

## Portrait and credentials

The local hero image at `public/profile/rahid-khan.jpg` is from Rahid Khan’s public GitHub profile. Replace it with the preferred original headshot when that file is available. The hero shows an RK monogram if the portrait fails to load.

The NAVTTC entry links to the résumé where the training is listed. A separate certificate or verification URL can be configured in the credential record.

## Vercel deployment

`rahid-khan.vercel.app` serves the Next.js application from the root of `Rahid-Khan/portfolio`. Vercel builds review branches as previews and serves `main` on the production domain. Verify the GitHub deployment status and preview before merging a design update. The résumé redirect and existing public asset URLs are covered by the production smoke checks.
