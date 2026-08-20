# Oxford Writes

Oxford Writes is a responsive React website for independent writing, research, editing, tutoring, exam-preparation, and technical study support. The site is built with Vite and deployed as a client-side single-page application.

## Technology stack

- React 19
- React Router
- Vite 8
- Lucide React icons
- Plain CSS
- Vercel hosting
- `mailto:`-based project enquiry flow

## Main features

- Responsive desktop, tablet, and mobile layouts
- Oxford Writes branded logo and identity
- Full-width student-focused hero section
- Home, About, Services, Contact, and 404 routes
- Writing, research, editing, tutoring, and technical-support service cards
- Thesis and dissertation research/editing support
- Proposal, report, and literature-review support
- Mathematics, calculus, algebra, statistics, and STEM tutoring
- Online-class tutoring and assignment guidance
- TEAS, HESI, GED, ALEKS, and certification exam preparation
- Proctored-exam platform preparation and technical readiness for tools such as LockDown Browser, ProctorU, Pearson VUE, and Respondus
- Pricing and recurring-support plans
- Testimonials, FAQs, trust points, and process sections
- Mobile navigation
- Scroll reveal, hover, marquee, and hero animations
- SPA routing support for direct links on Vercel

## Academic integrity

Oxford Writes provides tutoring, research guidance, drafting support, editing, proofreading, study preparation, and technical-readiness assistance.

The service does not take graded tests or examinations on behalf of students, impersonate students, bypass proctoring controls, or guarantee grades.

## Starting rates

| Service | Starting rate |
| --- | ---: |
| Writing, editing, and research support | $10–$15/page |
| Technical and STEM papers | From $15/page |
| Non-technical term support | From $500/term |
| Technical term support | From $600/term |

Final pricing depends on workload, complexity, urgency, length, research requirements, and the agreed scope.

## Contact

- Email: `writesoxford@gmail.com`
- Snapchat: `oxfordwrites`
- Discord username: `oxfordwrites`
- Discord server: `https://discord.gg/75Ynuzczr`

The website contact form does not persist enquiry data. It prepares a pre-filled email in the visitor's default email client.

## Requirements

Use Node.js 22.12 or newer within the Node 22 release line.

Check your versions:

```bash
node --version
npm --version
```

The repository includes `.nvmrc` with Node 22 for tools that support NVM-style version selection.

## Local development

Clone the repository and install dependencies:

```bash
git clone https://github.com/Cypher-KE/Oxford_Writes.git
cd Oxford_Writes
npm install
npm run dev
```

Vite will print the local development URL in the terminal.

## Production build

```bash
npm run build
```

The production files are generated in:

```text
dist/
```

Preview the production build locally with:

```bash
npm run preview
```

## Vercel deployment

The project is configured as a Vite application. `vercel.json` defines:

- dependency installation from the public npm registry
- `npm run build` as the build command
- `dist` as the output directory
- an SPA rewrite to `index.html` so React Router routes such as `/about`, `/services`, and `/contact` work when opened directly

A push to the connected GitHub branch should trigger a deployment automatically.

### Vercel project settings

If Vercel asks for manual settings, use:

| Setting | Value |
| --- | --- |
| Framework Preset | Vite |
| Root Directory | repository root |
| Install Command | use `vercel.json` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Node.js | 22.x |

## Important npm registry note

Do not commit a `package-lock.json` containing private or environment-specific registry URLs.

The lockfile should resolve public npm packages through the normal npm registry rather than hosts such as:

```text
packages.applied-caas-gateway1.internal.api.openai.org
```

To check the lockfile on Windows PowerShell:

```powershell
Select-String -Path package-lock.json -Pattern "applied-caas-gateway|internal.api.openai.org"
```

No matches should be returned.

If the lockfile contains an inaccessible registry, regenerate it:

```powershell
Remove-Item package-lock.json -Force
Remove-Item node_modules -Recurse -Force -ErrorAction SilentlyContinue
npm config set registry https://registry.npmjs.org/ --location=project
npm install
npm run build
```

The repository can also use the included `reset-dependencies.ps1` helper.

## Why `package.json` uses pinned versions

Core build and runtime packages are pinned instead of using `latest`. This prevents a future dependency release from unexpectedly changing the production build during a Vercel deployment.

Current pinned versions:

- React `19.2.7`
- React DOM `19.2.7`
- React Router DOM `7.18.1`
- Lucide React `1.24.0`
- Vite `8.1.4`
- `@vitejs/plugin-react` `6.0.3`

## Project structure

```text
Oxford_Writes/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .npmrc
├── .nvmrc
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
└── vite.config.js
```

## Branding

The site is branded as **Oxford Writes — Academic Helper**. The primary logo is stored with the local source assets and is used in the shared site header/footer branding.

The existing site UI retains its dark, blue, white, rosy-taupe, and almond accent system around the new Oxford Writes identity.

## Deployment troubleshooting

### `EHOSTUNREACH` while installing dependencies

If a Vercel log shows a request to an internal/private package registry followed by `EHOSTUNREACH`, the issue is the dependency registry recorded in the lockfile, not React Router and not the SPA rewrite.

Regenerate `package-lock.json` using the public npm registry and push the corrected lockfile.

### Direct route returns 404

Confirm that `vercel.json` still contains the SPA rewrite to `/index.html`.

### Build works locally but not on Vercel

Check that local and Vercel Node versions match Node 22.x and that `npm run build` succeeds before pushing.

### Stale deployment behavior

After changing dependency configuration, redeploy without the previous Vercel build cache if an old installation error continues to appear.

## Image credits

Student photography by Priscilla Du Preez on Unsplash, used under the Unsplash License.
