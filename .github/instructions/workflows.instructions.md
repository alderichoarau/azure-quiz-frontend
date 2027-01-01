---
description: GitHub Actions, versions, Dependabot and deployment
applyTo: ".github/workflows/**,.github/dependabot.yml,package.json,package-lock.json,.npmrc,.nvmrc,Dockerfile,nginx.conf,helm/**"
---

# Workflows

## Writing a workflow

- Every step has a name saying what it does, and each file starts with a comment saying why it exists.
- Never put an input, a branch name or a title directly in a `run:`: pass it through `env:` and check it before use (script injection, reported by Sonar).
- No `pull_request_target`: GitHub blocks it by default on public repositories, and the run fails before it starts. A run started by Dependabot only sees the Dependabot secrets, not the Actions ones.
- To recognise Dependabot, trust `github.event.pull_request.user.login`, never `github.actor`.
- Least `permissions`. Azure is reached with OIDC and a GitHub environment, without a stored password.
- Check with `actionlint` when it is installed.

The setup steps come from the `alderichoarau/gha-*` repositories: a fix there is published as a new version, not copied here. GitLab and Bitbucket are read-only mirrors.

## Versions

- Versions in `package.json` are exact, without `^`: install with `npm i -E`.
- `.npmrc` has `legacy-peer-deps=true`, so npm says nothing of packages that do not go together: check `peerDependencies` yourself.
- To look for updates: `npx npm-check-updates`. Update all the `@angular/*` packages together.
- Install scripts of packages are refused, one by one, in `allowScripts` (`package.json`): nothing here needs them. For a new one, `npm install-scripts deny <package>`, or `approve` if it does not work without it.
- TypeScript stays on 6.0 until both `@angular/compiler-cli` and `typescript-eslint` accept 7.
- jsdom stays on 31.2.0 with Vitest 5.1.2: with 31.3.0, Vitest cannot read a Blob, and the tests with images fail. Try again with the next version of Vitest.
- The `Dockerfile` copies `.npmrc` before `npm ci`: without it, npm rejects the lockfile.
- A change of Node is made everywhere at once: `.nvmrc`, `engines`, `Dockerfile`, `.gitlab-ci.yml`, `bitbucket-pipelines.yml`, `README.md` and `CONTRIBUTING.md`.
- After an update: lint, tests, production build, `npm run security:audit`, and a `docker build`.

## Dependabot

Dependabot opens one pull request per kind of update for npm. Patches are approved and merged by `dependabot-auto-merge.yml` once the checks pass; minor and major ones are for a human. To review one, for each package:

1. Read its release notes between the two versions: breaking changes, deprecations, behaviour.
2. Look for what this project uses of it.
3. Run the checks above yourself.

End with a clear recommendation. Do not approve or merge unless asked.

## Deployment

`swa-deploy.yml` (Static Web Apps) and `aks-deploy.yml` (AKS, the image and `helm/`) are started by hand. `release-prepare.yml` opens the pull request of a version; merging it makes `release-push.yml` tag it and deploy it to `nonprod`. Never start one of them, nor merge a release, unless asked.
