# Atlas · AP Human Geography

[Study on Atlas](https://atlas.ayn2023.chatgpt.site/) · [Public Study Tools](https://atlas.ayn2023.chatgpt.site/tools)

Atlas includes 400 practice questions across Units 1, 2, 3A, and 3B. The Study Library has 50 core flashcards per unit. Public Study Tools include flashcards, a printable glossary, and a population calculator. The offline study set is available at public/downloads/atlas-complete.html.

## Local development

Install Node.js 22.13 or newer, then run npm ci and npm run dev. Open the local URL printed by the development server. For account-backed features, use the local Sites sign-in and apply the tracked Drizzle migrations to a local D1 database. The deployment uses ChatGPT Sites authentication, a D1 binding named DB, and an R2 binding named BUCKET.

Run npm run build for the production build. Run node scripts/verify-study-decks.mjs and node scripts/verify-offline.mjs to check the study decks and offline bundle.
