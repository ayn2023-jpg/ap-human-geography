> Historical release notes. The current Unit 1 bank is documented in [unit1-class-v19.md](unit1-class-v19.md).

# Unit 1 and Unit 2 core update

## Scope and provenance

Unit 2 now has 100 authored questions replacing the active 300-question bank. The original bank and learning material remain byte-identical in `preserved/unit2/`. New `2-core-` IDs keep revised questions separate from old sessions and bookmarks. The ten topic groups follow the Population and Migration decks' actual “I Can” objectives. Current public decks were read in full: 160 Population slides and 141 Migration slides. `content/unit2-sources.json` records their download hashes and exact page IDs; questions and glossary entries link to their supporting slide.

The bank emphasizes interpretation and application. It includes two calculation questions, about arithmetic density and converting the CBR–CDR difference into NIR percent. Shorter sessions exclude calculations; sampling caps calculation frequency. Population pyramids, a DTM schematic, tables, and movement diagrams are original teaching figures rather than current country data. The 92-term class glossary is retained with accuracy clarifications. Twenty-nine concept coaches cover all 100 questions with rules, examples, common confusions, and separate ungraded practice.

Unit 1 has 100 independently authored practice questions, 61 concept entries, and 25 concept coaches. It follows all seven Unit 1 “Thinking Geographically” topics in the [official AP Human Geography Course and Exam Description](https://apcentral.collegeboard.org/media/pdf/ap-human-geography-course-and-exam-description.pdf), PDF pages 37–43. No teacher materials were supplied for Unit 1, so cards, setup, and the study guide explicitly label it general AP practice. These are original practice questions, not official College Board exam questions or a prediction of the teacher's test. Illustrative map schematics test map types and spatial arrangements.

Unit 3A's 120 questions, 66 entries, and existing curriculum are byte-identical to version 9. The current downloadable set contains 320 active questions and 219 concept entries across all three courses. Earlier bank archives are not mixed into new quizzes.

## Accuracy decisions

- NIR percent is `(CBR − CDR) / 10` when the crude rates are per thousand; migration is separate from natural increase.
- The gravity model predicts greater interaction with larger populations and less with greater distance, other factors equal. The slide's contradictory size/distance wording is not repeated.
- Age-based dependency compares dependent age groups with working-age adults; it does not count employment. Good health care does not by itself guarantee a lower CDR when age structures differ.
- Population momentum can continue after fertility falls. Slower positive natural increase is not the same as natural decrease.
- Refugee protection, internal displacement, and an asylum claim are distinct. Crossing a border after a disaster does not automatically establish refugee status. See the [UNHCR glossary](https://www.unhcr.org/glossary).
- The 1965 reform ended national-origin quotas, not every immigration limit. See [U.S. House historical account](https://history.house.gov/HistoricalHighlight/Detail/25769807545). IRCA combined legalization for certain eligible residents with employer verification/enforcement; see the [USCIS policy account preserved by the Supreme Court](https://www.supremecourt.gov/opinions/URLs_Cited/OT2019/18-725/18-725-1.pdf). Historical policy questions do not assert current individual eligibility.
- Flat-map projections involve trade-offs. Mercator distorts area strongly toward the poles; equal-area projections preserve area rather than every shape. See [USGS projection guidance](https://www.usgs.gov/faqs/how-are-different-map-projections-used).
- GPS determines receiver position using satellite signals; GIS analyzes spatial layers. See [NIST's GPS explanation](https://www.nist.gov/how-do-you-measure-it/how-do-you-measure-your-location-using-gps).

## State and integration

No database migration or new global reset is part of this update. The previous fixed reset ID and cutoff remain unchanged. Existing profiles, scores, unfinished sessions, and bookmarks remain stored. Legacy Unit 2 bookmarks and completed session snapshots still use their original content. New sessions use only the new core bank. Unit 1 receives its own leaderboard through the existing course registry and server-owned eligibility rules.

All modules support Study/Test, 1–100 randomized questions, bookmarking, glossary search, and separate boards. Ranked sessions remain exactly 50 questions with the server-enforced 60-minute timer. Study coaching is available before answers; unfinished Test responses withhold coaching and answer material. A ten-question guest sample is balanced across all courses. Offline practice includes all three banks and the same question visuals; it cannot submit shared ranking scores.

## Verification

`verify-core-courses.mjs --sources` checks both new banks, all coaches, exact slide IDs, objective coverage, balanced answer positions, answer-length distribution, low-math sampling, legacy integrity, and the unchanged reset ID. `verify-new-courses-api.mjs` completes both modes in both new units, checks grading/timing/separate boards and a full 100-question Unit 1 Test, and verifies old/new bookmarks and retained scores. The existing guest/security, Unit 3A, leaderboard, offline, and type checks remain applicable. Source-download verification requires the local `../sources-v10/` evidence files; normal builds use the checked-in index.
