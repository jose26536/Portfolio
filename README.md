# Jose Barros — Portfolio

Personal portfolio site for Jose Barros, Senior Full Stack Engineer.

## Tech stack

| Technology    | Purpose                       |
| ------------- | ----------------------------- |
| Next.js       | Application framework         |
| React         | UI development                |
| TypeScript    | Type-safe development         |
| Tailwind CSS  | Styling and responsive design |
| shadcn/ui     | Modern UI components          |
| Framer Motion | Animations                    |
| Vercel        | Deployment and hosting        |

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

All text on the site (bio, experience, impact highlights, skills, contact links) lives in
[`src/lib/data.ts`](src/lib/data.ts). Edit that file and the page updates.

- **GitHub link:** set `profile.github` to your GitHub URL.
- **Resume button:** add a PDF to `public/` (for example `public/resume.pdf`) and set `profile.resume` to `"/resume.pdf"`.

## Project structure

```
src/
  app/            layout, page, metadata, favicon and social image
  components/
    sections/     hero, about, experience, impact, skills, contact
    ui/           shadcn/ui components (button, badge, sheet)
  lib/data.ts     all portfolio content
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository. The defaults for Next.js work as-is.
3. Optional: once you add a custom domain, set the `NEXT_PUBLIC_SITE_URL` environment variable to it
   (for example `https://josebarros.dev`) so social previews use the right URL.
