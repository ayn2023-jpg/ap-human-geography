# Atlas adaptive study help

The live study coach uses reviewed course content and study strategies. It does not call an external model or consume API credits. The API reports `aiStudy: false` and `studyCoach: true` regardless of whether a local or hosted API key exists. The earlier model-service source is retained but is not imported by the live route.

Each unanswered Study question has one Hint button. Its short, authored clue appears immediately and is persisted in the session. There are no separate clue, step or concept-coach panels in the quiz. After checking an answer, the existing explanation appears automatically. The library retains its examples for dedicated study.

Clue use is saved to the owned session without blocking Next. Results prioritize missed and assisted concepts. Practice these concepts creates an untimed, adaptive Study session of up to ten questions from those concepts in the same unit, preferring new questions where available. Math is excluded from this short practice. It cannot qualify for a leaderboard. New sessions validate the completed source session and ownership on the server.

Active Test sessions do not expose hints, coach clues, explanations or lessons. Guests retain their 10-question sample and sign-in gate. The server accepts only fixed study actions and matching question IDs; it never accepts arbitrary material for grading.

Expired sessions still show their existing results when opened. Completion immediately clears the matching client Resume banner and saved active-session pointer. Bootstrap considers only the newest session, so it cannot resurrect an older unfinished quiz after that completion. Historical results remain available in Recent sessions.

The small Quit link beside Resume asks once before discarding unfinished work. The server records an abandoned-session marker without an attempt, and skips automatic expiry for this action. Old tabs cannot resume or grade a discarded session; completed results cannot be discarded. A one-time owner-requested dashboard reset for release 29 clears activity, bookmarks and leaderboards for all users, preserving profiles. Older reset markers remain so a rollback cannot replay prior clears.
