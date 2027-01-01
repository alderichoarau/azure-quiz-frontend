---
description: Unit tests
applyTo: "src/**/*.spec.ts"
---

# Tests

- Vitest, run by Angular: `npm test`, not `npx vitest`. Import `describe`, `it`, `expect` and `vi` from `vitest`.
- The test is next to the file it checks. Each change of behaviour comes with one.
- A component is tested with `TestBed` and fake services given as `useValue`; a `setup()` function at the top of the file takes what changes from one test to the other. No real request.
- Providers of a component with texts include `provideTranslateService({ lang: 'fr', fallbackLang: 'fr' })`.
- An uncaught error fails the run even when every test passes: read the end of the output.
