# Portfolio website

The source of [abarqawi9.github.io/ABarqawi9](https://abarqawi9.github.io/ABarqawi9/). It's a static site built with [Astro](https://astro.build) and TypeScript. `README.md` is kept for the GitHub profile page, so the instructions live here.

## Run it on your computer

You need Node.js 22.12 or newer.

```bash
npm ci
npm run dev
```

Then open the address it prints.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts a local site that updates as you edit |
| `npm run build` | Builds the finished site into `dist/` |
| `npm run preview` | Shows the finished build |
| `npm run check` | Checks types and content |
| `npm run lint` | Checks code style |
| `npm test` | Runs the unit tests |
| `npm run test:e2e` | Tests the finished build in a browser. Run `npx playwright install chromium` once and `npm run build` first |

## Change the content

- **Name, intro, email, links, skills:** `src/data/profile.ts`
- **Jobs:** `src/data/experience.json`
- **Education, certificate, about text:** `src/pages/experience.astro` and `src/pages/about.astro`
- **CV:** replace `public/documents/Abdelrahman_Barqawi_CV.pdf` and keep the file name. The current copy leaves out the phone number because the site is public.
- **Portrait:** replace `src/assets/portrait.png`. The editable drawing is `art/portrait.svg`

### Add a project

Create one file in `src/content/projects/`, for example `my-project.md`. Copy the top section from an existing project and change it. The build stops with a clear message if something is missing.

- The page, homepage picker, work list, search and sitemap update by themselves.
- `formation` picks how the dots are drawn. Reuse one, or add a function to `src/lib/formations.ts`.
- `draft: true` keeps a project off the live site.

### Change colours

Edit `src/styles/tokens.css`. Each colour has a light and a dark value.

## Publish

`.github/workflows/deploy.yml` checks, tests, builds and publishes the site on every push to `main`. You can also start it from the Actions tab.

One setting is needed: **Settings > Pages > Source** must be **GitHub Actions**.

### Use your own domain

1. Add the domain under **Settings > Pages**.
2. In `deploy.yml`, set `SITE_URL` to the full address and `BASE_PATH` to `/` for the build and test steps.

### If publishing fails

- **Page loads without styles:** `BASE_PATH` doesn't match the address. It should be `/ABarqawi9/`, or `/` on your own domain.
- **The deploy step is refused:** check that the Pages source is set to GitHub Actions.
- **`npm ci` fails:** run `npm install` and commit `package-lock.json`.

## Credits

The font is [Archivo](https://github.com/Omnibus-Type/Archivo), under the SIL Open Font License (`public/fonts/OFL.txt`).
