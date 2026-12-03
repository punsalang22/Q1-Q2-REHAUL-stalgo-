# Anytime Fitness Philippines — Concept Redesign

An independent student concept exploring a more detailed, responsive frontend for discovering Anytime Fitness Philippines services. This prototype is not an official Anytime Fitness website and is not affiliated with the company.

> **Coursework note:** This project was created with AI assistance. The supplied assignment says AI is not allowed. Do not present this prototype as unaided work; check with the instructor before using it for assessment.

## Business and reference

- **Business:** Anytime Fitness Philippines.
- **Official website:** [anytimefitness.com/en-ph](https://www.anytimefitness.com/en-ph) (the supplied `anytimefitness.ph` domain redirects here).
- **Original design reference supplied with the brief:** [auron.myfreelanceportfolio.me/gym-page](https://auron.myfreelanceportfolio.me/gym-page). This is a freelance-portfolio page, not the official business domain; it is cited only as the visual reference.
- **Project overview PDF:** [`docs/project-overview.pdf`](docs/project-overview.pdf).

The official Philippines site currently highlights 24-hour access, a network of 6,000+ gyms, personalized plans, personal and group training, free fitness consultations, and app progress tracking. Local prices, staffed hours, facilities, and service availability are not assumed here; check them with the relevant club.

## Why redesign this experience?

The supplied freelance reference is a marketing landing page with a small set of primary navigation items and a strong emphasis on program promotion and joining. The official Philippines website is a separate, authoritative source and is linked throughout this concept.

This concept explores ways to:

- Give programs, trainer profiles, membership information, and contact/location information dedicated routes.
- Make next steps and calls to action easier to find on mobile.
- Add an interactive FAQ and a side-by-side summary of published benefits.
- Avoid presenting location-specific pricing, hours, equipment, or staff as universal facts.

These are design opportunities for this student concept, not claims that the official business website is broken.

## Routes

| Route | Screen |
| --- | --- |
| `/` | Landing page, published benefits, training categories, clearly labeled fictional testimonials, FAQ, and calls to action. |
| `/about` | Business background, the redesign rationale, and concept design principles. |
| `/programs` | Training and wellness categories summarized from published Philippines-site information. |
| `/trainers` | Fictional sample coach profiles, explicitly labeled as concept content and not actual staff. |
| `/membership` | Published membership benefits, local-terms caveat, and a frontend-only form demonstration. |
| `/contact` | Official club-finder guidance and a frontend-only form demonstration. |
| `*` | Friendly not-found screen. |

Internal routes use React Router for SPA navigation. External actions open official Anytime Fitness pages.

## Stack and reusable UI

- React and JavaScript/JSX (no TypeScript).
- Vite.
- React Router.
- Bootstrap CSS utility/layout classes and Bootswatch CSS; no React Bootstrap components or third-party component library.
- Reusable UI in `src/components.jsx`; route screens in `src/App.jsx`.
- Dummy content is organized under `src/data/`.
- Gym and trainer photos are existing Unsplash photographs, not AI-generated images. Google Fonts loads Barlow Condensed and DM Sans.

Forms validate in the browser and display a clear demo message. There is no backend: form data is not transmitted or stored.

## Run locally

Install Node.js (current LTS) and npm, then from the repository root run these commands on Windows, macOS, or Linux:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```sh
npm run build
npm run preview
```

## Sources

- Official Philippines website: <https://www.anytimefitness.com/en-ph>
- Official club finder: <https://www.anytimefitness.com/en-ph/locations>
- Official training page: <https://www.anytimefitness.com/en-ph/training>
- Supplied visual reference: <https://auron.myfreelanceportfolio.me/gym-page>
- Photographic assets: [Unsplash](https://unsplash.com/)
