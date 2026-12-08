# October 30 content and progress update

## Content review

The Culture & Social Media and Language decks linked in the course curriculum were downloaded again. Both contained the same text as the prior verified downloads (139 and 151 slides respectively). All 120 active Unit 3A learning points still map to specific slides and the eight class objectives. Wording, hints, and choices are shorter; scenarios test a concept rather than an isolated country fact. There are no calculations or dated number facts in this bank. The bank has 31 short concept coaches with distinct examples and ungraded practice. Correct choices remain balanced across four positions and options shuffle in every session. No promise is made about a teacher's exact test.

Accuracy clarifications within the existing language objectives:

- Language-family size questions specify speakers. Turkic is treated as a family; an older Altaic grouping is not described as an established synonym. [Glottolog's Turkic record](https://glottolog.org/resource/languoid/id/turk1311).
- The pidgin/creole contrast describes classroom definitions without claiming that every creole historically developed from a pidgin. [APiCS research scope](https://apics-online.info/about).
- Language endangerment focuses on transmission to children, not only speaker totals. [UNESCO Chair overview](https://www.ehu.eus/en/web/mho-unesco-katedra/oinarrizko-datuak).
- The glossary's developing/vigorous distinction explains growing standardized written use alongside intergenerational oral use. [EGIDS authors' definitions](https://scholars.sil.org/sites/scholars/files/gary_f_simons/presentation/simons_and_lewis_icldc_2013.pdf).

These checks clarify existing course concepts; they add no new quiz topic. Unit 2 question and learning files remain byte-identical. Earlier Unit 3A records are preserved under `preserved/unit3a/`.

## One-time global dashboard reset

`lib/progress-reset.ts` uses the constant `fresh-start-2026-10-30`. On the first API request after schema publication it atomically copies prior sessions and attempts into `progress_archives`, then inserts a `progress_resets` marker with a cutoff and aggregate recovery counts. A failed batch exposes no marker. Subsequent requests and deployments reuse the marker. There is no public reset command or client-supplied cutoff.

Original records remain untouched. Profiles and bookmarks are preserved. All account and leaderboard queries use the same server cutoff. Old owned sessions return 410; unauthorized sessions remain 404. Guest samples from before the cutoff are not reclaimed. Browser caches refresh on an epoch change, and stale active IDs are cleared when the server returns 410.

Recovery records contain private session material and must never be exported in the public HTML download or exposed in a public API. An owner-authorized future recovery can use the preserved original records and a deliberate epoch policy change; do not casually edit the cutoff or reset ID. Keeping the ID constant is essential to avoid resetting new work on future releases.

For a fresh local database, apply schema migrations, run `node scripts/verify-dashboard-reset.mjs --prepare` before starting preview, then run it without the flag. The test seeds a second synthetic student, captures a Git-ignored local recovery baseline, races bootstrap requests, compares full recovery snapshots, checks both boards and all dashboard fields, preserves profiles/bookmarks, blocks old resumes, and verifies that new results count without triggering another reset. It has no remote database option.
