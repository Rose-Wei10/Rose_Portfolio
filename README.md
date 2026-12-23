# Rong (Rose) Wei · Full-Stack Software Engineer

[Portfolio](https://rosewei.xyz/) · [Vercel production site](https://rose-portfolio-roses-projects-d4f37c87.vercel.app/) · [Download résumé](public/Rong_Resume.pdf)

My portfolio covers my work at MehtA+ and TradingFlow, computer science studies, and projects in web, mobile, and data engineering.

## Selected work

| Project | What it does |
| --- | --- |
| [Careerpath](https://rosewei.xyz/#career-path) | Matches Gmail messages to job applications and tracks interviews and follow-ups. |
| [YourGrocer Data Pipeline](https://rosewei.xyz/#yourgrocer) | Builds household profiles and consent-filtered partner exports in Databricks. |
| [Forma](https://rosewei.xyz/#forma) | Tracks weight and lets users review meal estimates from photos or descriptions. |
| [Academic World Dashboard](https://rosewei.xyz/#academic-world) | Combines relational, document, and graph queries to compare research activity. |
| [GeoEngineers Anniversary Report Tool](https://rosewei.xyz/#anniversary-report) | Imports employee records and sends anniversary reminders. |

The projects section also includes The Wizard’s Apprentice, a Unity platformer.

## Run locally

With Node.js and npm installed, run these commands from the repository root.

```sh
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000). The portfolio runs as a static React 19 and TypeScript app using Create React App, Ant Design, and Framer Motion. No backend or API keys are required.

## Test and build

```sh
CI=true npm test -- --watchAll=false --runInBand
npm run build
```

The production output is in `build/`. Before publishing, check the mobile menu, keyboard navigation, reduced motion, project disclosures, and résumé download.

## Update the portfolio

- Edit experience and projects in [src/data.ts](src/data.ts). Keep project IDs stable so shared links continue working.
- Edit education and skills in [Resume.tsx](src/components/Resume.tsx).
- Replace [public/Rong_Resume.pdf](public/Rong_Resume.pdf) in place to preserve the download URL.
- Adjust colors, spacing, and typography in [src/App.css](src/App.css). Fraunces and Inter are served locally under their [Fraunces](public/fraunces-LICENSE.txt) and [Inter](public/inter-LICENSE.txt) licenses.

Vercel builds production from `main`. Verify both the Vercel URL and the custom domain after each release.
