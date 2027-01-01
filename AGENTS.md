# azure-quiz-frontend

Angular app to revise the Microsoft Azure certifications (AZ-900, AZ-104), by module or with a mock exam, without an account. It uses the REST API of `../azure-quiz-backend`; the Azure resources are created by `../azure-infra-terraform`.

## Language

- Texts of the interface: French and English, French by default, in `public/i18n/fr.json` and `en.json`. Never write one in a component, and keep the same keys in both files.
- Everything in Git is in English: commit messages, code, identifiers, comments, docs.
- Conventional commits, small (`feat:`, `fix:`, `chore:`, `test:`, `docs:`). The owner commits straight to `main`: open a branch or a pull request only when asked. Never commit or push unless asked.
- Never add a `Co-Authored-By` trailer, a "Generated with" line or a session link to commits or pull requests.

## Stack

- Angular 22: standalone components, signals, no zone.js, `OnPush` everywhere. Angular Material, ngx-translate.
- Strict TypeScript, ESLint (`angular-eslint`), Prettier, Husky. Vitest through `ng test`, axe-core.
- Node 26 only: `.nvmrc`, `engines` in `package.json` and `engine-strict` in `.npmrc`, which makes npm refuse any other version.

## Commands

- `npm ci`: install. `npm start`: <http://localhost:4200>, with the backend expected on `localhost:8080`.
- `npm run lint`, `npm run test:coverage`, `npm run build:prod`: the three must pass before a change is done.
- `npx prettier --write <files>` on the files you touch. `npm run format:check` still reports older files: do not reformat them in an unrelated change.
- `npm run a11y`: accessibility of a running app, when a change touches the screens.

The pre-commit hook runs the lint and the tests. Never skip it.

## Architecture

```
src/app/
  core/            models, API services, stores, interceptors; no screen
  features/        one folder per page: certifications, modules, quiz, results, admin
  shared/          components and pipes used by several features
src/environments/  address of the API, placeholders only for production
public/i18n/       every text, in French and in English
helm/, nginx.conf  the AKS track
```

Import across folders with the aliases `@core`, `@features`, `@shared`, `@environments`. A feature never imports another one: what they share goes in `core/` or `shared/`.

## Rules of each part

The rules above and below are for the whole project. Before changing one of these parts, also read its file: GitHub Copilot adds it by itself, from its `applyTo`, and `CLAUDE.md` imports them all.

- `.github/instructions/screens.instructions.md`: components, templates, texts, accessibility.
- `.github/instructions/api.instructions.md`: API services, stores, interceptors, keys.
- `.github/instructions/tests.instructions.md`: tests.
- `.github/instructions/workflows.instructions.md`: GitHub Actions, versions, Dependabot, deployment.

A rule is written once: here when it concerns everything, otherwise in the file of its part. `.github/copilot-instructions.md` only sends there the versions of Copilot that do not read this file.

## Security

- This repository is public, and so is everything in the bundle. No secret in Git: `src/environments/environment.ts` only has placeholders, replaced during the deployment.
- The admin key is typed by the user and kept in `sessionStorage` only. Never put it in an environment file, a log or an address.
- The security headers are written in two places, `public/staticwebapp.config.json` and `nginx.conf` (twice there): change them together. Calls are only allowed to the origin of the API, which the `Dockerfile` and `swa-deploy.yml` put in place of a placeholder. The policy allows no inline script and no script from another site. That is why `inlineCritical` is off in `angular.json`: it needs an inline script, and without it the global styles would never apply.

`src/app/core/version.ts` is generated from `package.json` at each install: do not edit it.
