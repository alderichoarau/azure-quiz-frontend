---
description: API services, stores, interceptors and keys
applyTo: "src/app/core/**,src/environments/**,src/app/app.config.ts"
---

# API and state

- Components never use `HttpClient`: `QuizApiService` is for students, `AdminApiService` for `/api/admin`, `ImageApiService` for images.
- The types in `core/models` follow the DTOs of the backend: change both together. The backend never says which option is correct before the answer is sent.
- Shared state is in stores: injectable classes with signals, no library.
- Interceptors, in this order: `X-Api-Key` on every call to the backend, `X-Admin-Key` on `/admin` only, then the detection of a backend that is off. Each one leaves requests to other addresses untouched.
- A 401 or 403 on an admin request clears the key, which brings back the form that asks for it.
- An error with the status 0 means that the backend did not answer: it is stopped every night to save money. The banner says so; it is not a bug.

In production, `swa-deploy.yml` replaces the placeholders of `environment.ts` by their exact text: renaming one breaks the deployment.
