# Rahid Khan · AI & Machine Learning Engineer

A Next.js App Router portfolio with three project case studies. The homepage, case studies, navigation, and contact links are rendered as HTML. Project copy, evidence, and source links live in `config/portfolio.json` and are checked against the interfaces in `lib/types.ts`.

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

- `/` serves the homepage. Existing section links include `#hero`, `#projects`, `#skills`, `#about`, `#timeline`, `#certificates`, `#github`, and `#contact`.
- `/projects/<slug>` serves a prerendered case study. The three IDs in the data file are stable route segments.
- `/resume/Rahid_Khan_CV.pdf` serves the existing résumé. `/Rahid_Khan_CV.pdf` permanently redirects to it.
- `/robots.txt` and `/sitemap.xml` use the canonical origin in `lib/data.ts`.
- `public/evidence/ensemble-confusion-matrix.png` comes from the linked classifier repository and is credited in the case study.

## Vercel migration

The Vercel homepage `rahid-khan.vercel.app` serves this repository's previous static implementation at commit `362e0ec89e1692e87b86494bb47cd4bebd0285b1`. The redesign introduces Next.js at the repository root. The résumé redirect, site-verification files, share image, and existing archive remain available at their public URLs.

1. In Vercel, verify the linked repository, production branch, and root directory. Record the current production deployment in case a rollback is needed.
2. Build a preview from the review branch using the repository root, Next.js preset, and npm lockfile. Check for static-site build or output overrides in the project settings. Decide whether to enable EmailJS.
3. Check the homepage, three project routes, both PDF URLs, contact links, site-verification files, sitemap, and robots on the preview.
4. Merge the reviewed change into the production branch when ready. Confirm that `rahid-khan.vercel.app` serves the new deployment and repeat the checks on the public domain.
