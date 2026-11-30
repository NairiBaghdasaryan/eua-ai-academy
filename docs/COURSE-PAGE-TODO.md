# AI Explorers — course page update to-do

From the 30 Nov 2026 review of the live site, the player code and the Day 1 narration scripts.  
Paths are relative to the repository root (`AI course/`).

## 0. Decisions needed first (Nairi)

**Working recommendation (matches current Armenian-first site):**

| Item | Recommendation |
|------|----------------|
| Course name | **«ԱԲ բացահայտողներ»** on site; YouTube may keep “AI Explorers” as search keyword in descriptions |
| Academy name | **«ՀԵՀ ԱԲ ակադեմիա»** |
| Lesson titles | **Site / `video-program.json`** as master; align YouTube title cards in a second pass |
| Form of address | Formal **«Դուք»** in new site copy |
| Fictional centre | **«Լուսակն»** (fix «Լուսին» in 1.3 narration note only unless re-recorded) |
| Demo notice | Keep until real sign-in on `ai.eua.am`; hide on production LMS |
| Completion | Results summary first; certificate only if EUA approves template |

- [ ] **Course name:** «ԱԲ բացահայտողներ» or "AI Explorers"? One form everywhere (site, video title cards, YouTube).
- [ ] **Academy name:** «ՀԵՀ ԱԲ ակադեմիա» or "EUA AI Academy"?
- [ ] **Lesson titles:** which is the master — the site titles or the titles on the video title cards?
- [ ] **Form of address:** formal «Դուք» (as in the narration) on the site too?
- [ ] **Fictional centre name:** «Լուսին» or «Լուսակն»?
- [ ] **Demo notice:** remove at launch, or keep until real sign-in is live?
- [ ] **Completion:** do learners get a certificate or only a results summary?

## 1. Fix first — things that look like errors

- [x] **Real video durations.** Replace the default `minutes: 8` with each video's actual length (1.1 is 2:20).
  - `landing/content/explorers/video-program.json` (all 40 lessons)
  - `tools/_write-video-program.js` (remove the `minutes = 8` default)
  - Tool: `node tools/_fetch-youtube-durations.js`
- [x] **Show total time per part** in the sidebar and on the overview page.
  - `landing/js/explorers-program.js`, `landing/js/explorers-overview.js`
- [x] **Shuffle quiz options.** The correct answer is currently option 1 in all 30 questions.
  - `landing/js/explorers-program.js` → `quizMarkup()` and `gradeQuiz()`
- [x] **Quiz feedback.** On a wrong answer show the correct option, a one-line explanation, and a link to the lesson to rewatch.
  - Add `explain_hy` and `lesson` to each question in `video-program.json`
  - Render them in `gradeQuiz()`
- [ ] **Align lesson titles** across site, video title card and YouTube (after decision 0).
  - Day 1 first: e.g. 1.1 «Սովորական առավոտ՝ ԱԲ-ն արդեն կողքիդ է» vs «Արհեստական բանականությունն արդեն Ձեր օրվա մեջ է»
- [x] **Retitle lesson 1.5** so it names the four limitations (hallucination, bias, outdated knowledge, missing information), not only "two terms".
- [ ] **Fix the centre name** in the script that differs (`Materials_AI explorers/Day 1/AI_Explorers_1.3_narration.txt` uses «Լուսին»; 1.5 and Day 6 use «Լուսակն»). If the audio already says it, note it for a re-record or leave as is.
- [x] **Unify course and academy name** in site copy, including the recap text that says "AI Explorers" / "EUA AI Academy" inside `video-program.json` (welcome recap updated).

## 2. Easier to use

- [x] **Video above the fold.** Remove the decorative banner from lesson pages; order: part label → title → video.
- [x] **Compact mobile header.** Collapse breadcrumbs and course header so the video is visible without scrolling at 375px width.
- [x] **Restore content under the video.** A "Հիմնական միտքը" box (existing `takeaway_hy`) and a collapsible summary (existing `recap_hy`).
- [ ] **Add transcripts.** Collapsible text from the narration files in `Materials_AI explorers/Day N/`.
- [x] **Real progress.** Mark a lesson complete when the video ends (YouTube IFrame API) or via a "Նշել որպես դիտված" button, not on page open.
  - `markWatched()` call in `load()` — button added; auto-end still optional
- [ ] **"Continue where you left off"** link on the overview page and dashboard.
- [x] **Wider sidebar** (about 320px) with each lesson's duration; avoid 3–4 line title wraps.
  - `landing/styles/explorers.css`
- [ ] **Smaller images.** Convert `landing/assets/explorers/chapter-0N.png` (about 1.2 MB each) to WebP at about 150 KB.
- [ ] **"Next lesson" prompt** when a video ends, and a link to the self-check after the last video of a part.

## 3. Professional finish

- [ ] **Demo notice** — remove or replace per decision 0 (`updateChrome()` in `explorers-program.js`, `landing/js/course-access.js`).
- [ ] **YouTube titles.** One format for all 40, with the descriptive lesson title (currently "AI Explorers - Մաս 1.4" vs "AI Explorers | Մաս 1․5").
- [ ] **YouTube playlists.** One per part, in order.
- [ ] **YouTube thumbnails** in EUA branding for every video.
- [ ] **Armenian captions** uploaded for every video.
- [x] **Limit "More videos" suggestions.** Add `rel=0` to the embed URL in `youtubeEmbed()` so suggestions come from the academy channel.
- [ ] **Home page social links.** Replace the six `href="#"` placeholders in `landing/index.html` with real URLs or remove them.
- [ ] **Admin credentials.** Remove `admin@eua.am / admin123` from `README.md` and `platform/README.md`; set the password from an environment variable in `platform/seed.js`.
- [ ] **Completion page.** After the closing video: quiz results per part and, if decided, a certificate.

## 4. Check and release

- [ ] Update the test scripts for changed behaviour (`tools/test_explorers*.cjs`).
- [ ] Bump the cache version (`CONTENT_VERSION` and the `?v=` query strings in `course.html` and `ai-explorers.html`).
- [ ] Check Day 1 end to end on desktop and phone: every video plays, durations match, quiz shuffles and explains.
- [ ] Repeat the title and duration check for Days 2–6.
- [ ] Commit and push to GitHub Pages.