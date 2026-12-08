# Atlas · AP Human Geography

Atlas is a study hub for AP Human Geography. Practice with quizzes, review core
concepts with flashcards, or look up a term while you study.

Created by **Narayan Yadav** ([@ayn2023-jpg](https://github.com/ayn2023-jpg)).

**[Open Atlas](https://atlas.ayn2023.chatgpt.site/)** · **[Use Study Tools without an account](https://atlas.ayn2023.chatgpt.site/tools)** · **[Download offline practice](https://atlas.ayn2023.chatgpt.site/download)**

The [Windows EXE](https://github.com/ayn2023-jpg/ap-human-geography/releases/latest) opens offline practice in your default browser. Rebuild it on Windows with the script in the windows folder.

The [Mac app](https://github.com/ayn2023-jpg/ap-human-geography/releases/download/macos-v1.0.0/Atlas-macOS.zip) opens the same offline practice. Unzip it and open Atlas.app. To rebuild from the repository root, run `bsdtar -a -cf Atlas-macOS.zip @macos/bundle.mtree`.

## What you can do

- Practice with **400 questions** across four units. Study mode offers hints and
  immediate explanations. Test mode shows the review when you finish.
- Review **50 core flashcards per unit**. Filter by topic, shuffle the deck, or
  mark cards to review again. Full-screen cards support keyboard navigation.
- Use the searchable, printable glossary and population calculator. The calculator
  shows the formulas for birth and death rates, natural increase, and net migration.
- Sign in to save quiz progress and bookmarks or compete on a unit leaderboard.

| Unit | Topics |
| --- | --- |
| 1 | Thinking Geographically |
| 2 | Population and Migration |
| 3A | Culture and Language |
| 3B | Religion and Ethnicity |

## Run locally

Install Node.js **22.13 or newer**, then run:

```sh
npm ci
npm run dev
```

Open the URL printed by the development server. The public Study Tools page is
at `/tools`. For account features, use the Sites local sign-in flow and apply the
tracked Drizzle migrations to the local D1 database. Hosted Atlas uses ChatGPT
Sites authentication, D1 for study records, and R2 for profile photos.

```sh
npm run build
node scripts/verify-study-decks.mjs
node scripts/verify-offline.mjs
```

## Where things live

| Path | Contents |
| --- | --- |
| `app/` | Quiz hub, Study Library, and public Study Tools |
| `content/` | Authored course material and class source references |
| `data/` | Generated question banks and curated flashcard lists |
| `public/downloads/atlas-complete.html` | Standalone offline practice |
| `drizzle/` | Database schema migrations |

## License and credits

Atlas’s original code is available under the [MIT License](LICENSE). Bundled
dependencies and fonts retain their own licenses, including
[Inter’s SIL Open Font License](public/fonts/Inter-OFL.txt).

Class slides, third-party diagrams, and other referenced materials remain
subject to their respective rights. The MIT license covers only material the
project can license. Follow the source links in Atlas for class references.
