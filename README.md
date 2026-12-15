# Tarun Jha — Portfolio

Personal portfolio site: **https://dreamjarvis.github.io/portfolio-react/**

Built with React 19, TypeScript and Vite. It's a single responsive page with Hero, About, Experience, Skills, Projects and Contact sections.

## Requirements

Node.js **20.19 or newer** (Node 22 or 24 LTS recommended).

## Scripts

| Command              | What it does                                              |
| -------------------- | --------------------------------------------------------- |
| `npm install`        | Install dependencies                                      |
| `npm run dev`        | Start the dev server at http://localhost:5173/portfolio-react/ |
| `npm run build`      | Type-check and build the site into `dist/`                |
| `npm run preview`    | Serve the production build locally                        |
| `npm test`           | Run the test suite (Vitest + Testing Library)             |
| `npm run lint`       | Lint with ESLint                                          |
| `npm run deploy`     | Build and publish `dist/` to the `gh-pages` branch        |

## Updating content

All text lives in `src/data/`, so content changes don't touch components:

- `profile.ts`: name, headline, summary, About text, education, social links and the contact email
- `experience.ts`: work history (wrap text in `**double asterisks**` to bold it)
- `skills.ts`: skill groups
- `projects.ts`: project cards and their links

## Contact form

The form sends enquiries through [Web3Forms](https://web3forms.com), with no backend needed. Messages go to the email address the access key was created for.

**Setup:** on web3forms.com, enter your email to create an access key (no account needed; the key arrives by email). Paste it into `WEB3FORMS_ACCESS_KEY` in `src/data/profile.ts`. The key is meant to be public, so it's fine in front-end code.

FormSubmit was used before but was replaced, because security software such as Seqrite blocks `formsubmit.co` as a phishing site.

If sending fails, visitors see an error with a direct `mailto:` link, so no enquiry is lost.

## Deploying

`npm run deploy` builds the site and pushes `dist/` to the `gh-pages` branch. GitHub Pages must be set to serve from that branch (repo **Settings → Pages**). Links to the old page URLs (`/about`, `/experience`, …) redirect to the matching section through `public/404.html`.
