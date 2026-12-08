# ISL pack notes (dormant until the user returns to ISL)

## ISLRTC material (found 2026-12-07)
- Channel `UC3AcGIlqVI4nJWCwHgHFXtg` (@ISLRTC). `node scripts/youtube-list.mjs playlists <channel>` / `videos <playlist>` (metadata only; output goes in gitignored `scripts/cache/`).
- Key playlists: ISL Dictionary – Everyday Terms `PLFjydPMg4Dapq9vcdmGyHs8uJhiqMgUrX` (~4,000 one-sign videos, variants titled "(sign 1)", "(sign 2)"), Numbers `PLFjydPMg4DarnMdkwFwOQz__g-Sj25ISO`, Indian States and Cities `PLFjydPMg4Dar_Ip1RyVLj-a5-xl_ERieZ`, Regional Signs `PLFjydPMg4DaoFednqpyLSCwmFbE4mFliI`, **Online Basic ISL Course (self-learning, 10 modules ending in conversations)** `PLFjydPMg4DapfRTBMokl09Ht-fhMOAYf6` (the ISL lesson path follows it), DISLI P1 Basic Communication (dialogues, facial expressions, handshapes) `PLFjydPMg4DaqDBkYtoBhE34D7RMRQUG6x`, DISLI P2 Advanced `PLFjydPMg4Daq2crkwbr-EK12OkQYhK9Fu`, Orientation Course 1/2.
- Dictionary videos show the English word (and sometimes a picture) in the **left ~40%** and the signer centre-right; quizzes cover the left 40% + the top 24% (YouTube title bar) until answered.
- No single-letter alphabet videos; letters reference the course's Module 2.1 alphabet video.
- Plan for ISL M4: lessons for course modules 3–10 (questions, people, food, colours/money/time, sentences/questions/negatives, facial expressions, DISLI dialogues) + full culture track.

## Turning ISL back on
- `src/ui/pack.js` → export `isl`. Progress is stored per language (`sl.isl.*`), so ASL progress stays.
- The browser check and screenshots are written for ASL; adapt them (and use `?noembed` for screenshots: no ISLRTC frames in the repo).
- Run `npm run verify:isl` first: the check dates are from 2026-12-07.
