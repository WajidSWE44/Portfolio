# Editing your portfolio

## Run
`npm install`, copy `.env.example` to `.env.local`, then `npm run dev` (http://localhost:3000).

## Projects (`src/data/projects.ts`)
- **Add:** make `public/images/projects/my-app/`, then add an object to the list:
  `{ ...blank, id: "5", slug: "my-app", title: "My App", category: "Web App", status: "Completed", description: "...", technologies: ["React"], problem: "...", solution: "...", contribution: "...", features: ["..."] },`
  Each `id` and `slug` must be unique. Ids "1" to "4" are taken; id "2" is labelled as feature scope (farm project).
- **Change text:** edit `description`, `contribution`, `challenges` (empty is hidden).
- **Remove:** delete the object.
- **Images** (put after `...blank` so they override it), e.g. for PARSE, files in `public/images/projects/parse/`:
  `cover: "/images/projects/parse/cover.png",`
  `screenshots: ["/images/projects/parse/dashboard.png", "/images/projects/parse/feature-1.png", "/images/projects/parse/feature-2.png"],`
- **Links:** `github: "https://github.com/...",` and `demo: "https://...",`. Empty links are hidden.

## Services (`src/data/services.ts`)
Copy one object, change `title`, `text`, `items`, `tags` and `icon` (import new icons from `lucide-react` at the top).

## Other content
`profile.ts`, `skills.ts`, `experience.ts`, `education.ts`, `certifications.ts` in `src/data/`. Certificate files go in `public/certificates/`.

## Update your CV
Replace `public/resume/Wajid_Ali_CV.pdf` with a file of the same name.

## Contact form (Gmail) and deployment
Turn on 2-Step Verification in your Google account, create an App Password, and set `GMAIL_USER`, `GMAIL_APP_PASSWORD` and `NEXT_PUBLIC_SITE_URL` in `.env.local` and in Vercel. Never commit the password. Redeploy after changing variables.

## Pages
Each page is `src/app/<name>/page.tsx` (home is `src/app/page.tsx`). To add one, create the folder and add its name to `links` in `Navbar.tsx` and the list in `Footer.tsx`.
