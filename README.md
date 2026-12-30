# Sagar Choudhary — portfolio

This is a single-page React site. The artwork, icons and fonts are served locally.

## Local development

Use Node 22.12+ or 24 and npm. Install with `npm ci`, then run `npm run dev`. The development URL appears in the terminal.

## Content

- Update the contact email, services, project stories and credentials in `src/content.js`.
- Edit the bio, availability and introduction in `src/main.jsx`.
- Edit the colors, spacing and responsive layouts in `src/style.css`.
- The project dialog prepares a mailto draft. Visitors review and send through their email app. The site stores no submissions. A copyable address is provided for people without a configured email app.

## Checks and deployment

Run `npx playwright test` with Google Chrome installed. This checks responsive layouts, navigation, case study interactions and the email draft. It does not send email.

Run `npm run build` to regenerate the static site in `docs/`. Use `npm run preview` for a local production preview. Relative asset paths let the build run under the project URL.

## Publishing

[GitHub Pages](https://sagarjat.github.io/portfolio/) publishes the `docs/` directory from `main`. After editing the site, run `npm run build`, commit the source changes together with the updated `docs/` directory, then push to `main`. Do not edit the generated files directly.
