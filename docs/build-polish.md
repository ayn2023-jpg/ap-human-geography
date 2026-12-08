# Build polish

The owner explicitly requested a clean study-data state during development, including saved questions, without a reset announcement to players. Version 11 implements that request once, using the fixed `atlas-launch-11` marker in the existing progress ledger.

The server's initial D1 transaction removes attempts, bookmarks, quiz sessions, prior progress archives, and obsolete progress markers, then commits the new marker. It creates no recovery copies. Every statement is conditional on the new marker being absent, so concurrent initial requests and later deployments cannot repeat the clear. Account display settings and question content are outside the study-data clear. There is no client-controlled reset command, arbitrary SQL endpoint, or schema change.

Browser state adopts the new marker and removes stale account caches and session references. Missing or obsolete sessions return to the dashboard with neutral handling. Reset banners, legacy-bank notices, recovery language, and the previous archive notification are absent from the app. The profile API no longer returns the creation timestamp that older clients used to decide whether to show a reset banner.

Interface changes include more consistent course cards and accents, quieter source labels, tighter spacing, stronger search focus, a clear-search button, accurate filtered question/term counts, and a useful empty search state. A–D and 1–4 select quiz choices. Shortcuts are disabled while a modal, input, or save operation is active and never submit an answer automatically.

All three question banks, source links, grading rules, native authentication, the 100-question cap, and the separate 50-question leaderboards remain unchanged. The fixed leaderboard timer remains 60 minutes. Normal study progress saves after the build clean-up.

`node scripts/verify-build-cleanup.mjs --prepare` prepares local-only fixtures before the first v11 request. Running it without a flag verifies the atomic multi-account clear, empty boards, absent notices, and idempotence. It creates no personal-data backup. `--empty` removes local-only QA study records after tests. This helper cannot select a remote database.

Earlier release notes describe their historical behavior; this document supersedes their progress-retention description for the current build.
