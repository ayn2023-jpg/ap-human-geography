# Atlas · AP Human Geography

Atlas is a study space for AP Human Geography. Practice with quizzes, review core
concepts with flashcards, or look up a term while you study.

Created by **Narayan Yadav** ([@ayn2023-jpg](https://github.com/ayn2023-jpg)).

**[Open Atlas](https://atlas.ayn2023.chatgpt.site/)** · **[Use Study Tools without an account](https://atlas.ayn2023.chatgpt.site/tools)** · **[Download offline practice](https://atlas.ayn2023.chatgpt.site/download)**

## Desktop app

Atlas Desktop opens the live study platform in its own window and requires an internet connection. The [desktop release](https://github.com/ayn2023-jpg/ap-human-geography/releases/latest) includes a Windows x64 installer and Mac downloads for Intel and Apple silicon. [Download Atlas for Linux](https://github.com/ayn2023-jpg/ap-human-geography/releases/tag/linux-v2.1.0) for x86-64 or ARM64. Unzip the Mac download to get Atlas.app.

- **Linux on Ubuntu or Debian:** Install the matching .deb with your package manager, then open Atlas from your applications menu.
- **Portable Linux:** Mark the matching AppImage executable and launch it. If it reports a missing FUSE runtime, see the [AppImage FUSE guide](https://docs.appimage.org/user-guide/troubleshooting/fuse.html).

To build locally, run npm ci in the desktop folder, then npm run package with the appropriate target and architecture flags, such as --linux --x64 or --linux --arm64, on the appropriate operating system.

## What you can do

- Practice with **464 questions** across five study modules. Study mode offers hints and
  immediate explanations. Test mode shows the review when you finish.
- Review **50 core flashcards per unit**. Filter by topic, shuffle the deck, or
  mark cards to review again. Full-screen cards support keyboard navigation.
- Use the searchable, printable glossary and population calculator. The calculator
  shows the formulas for birth and death rates, natural increase, and net migration.
- Sign in to save quiz progress and bookmarks or compete on a unit leaderboard. Ranked challenges are available as 50 questions with a fixed timer or 100 untimed questions in units with a large enough bank.

| Unit | Topics |
| --- | --- |
| 1 | Thinking Geographically |
| 2 | Population and Migration |
| 3A | Culture and Language |
| 3B | Religion and Ethnicity, with Blooket-focused practice |
| 4 | Political Geography, based on the Chapter 8 class slides |

- Open the online directory to see Atlas profile pages. Settings controls sharing for ranked accomplishments, study totals, recent results, approximate last visit, and email.
- Play local audio files from Music on Atlas or from Settings. Audio is played in the browser. The local playlist can be resumed after navigation.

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
| `app/` | Quizzes, Study Tools, and account settings |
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
