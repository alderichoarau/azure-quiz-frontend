---
description: Components, templates, texts and accessibility
applyTo: "src/app/features/**,src/app/shared/**,src/app/app.*,src/styles.scss,src/index.html,public/i18n/**"
---

# Screens

- Standalone components with `ChangeDetectionStrategy.OnPush`, `inject()` rather than constructor parameters, `input()` and `output()` rather than decorators. Selectors start with `app-`.
- The state of a screen is in signals, what follows from it in `computed()`. There is no zone.js: a plain field that changes does not refresh the page.
- Templates use `@if`, `@for` and `@switch`. Pages are loaded on demand, from `app.routes.ts`.
- A request has three states to show: loading, error, result.
- Write `void this.router.navigate(…)` when nothing waits for the result: Sonar reports a promise left alone.
- Prefer the right HTML element to a `role` (`<output>`, `<button>`, `<nav>`). Everything works with the keyboard, and has a name for screen readers.
- An image of a question goes through `QuestionImage`, never a plain `<img src>`: the API needs a header that the browser would not send. It releases its object URL when it goes away.
- Text written by admins goes through `InlineMarkdownPipe`, which only knows `**bold**`. Never show it as raw HTML.

## Texts

Each text has its key in `fr.json` and `en.json`, used with the `translate` pipe. Singular and plural have two keys (`moduleCount`, `moduleCountPlural`).
