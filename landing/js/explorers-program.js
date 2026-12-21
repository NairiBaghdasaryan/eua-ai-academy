/* Video course player. AI Explorers by default; a page that sets window.EuaCourse
   before this script (see js/educators-config.js) plays another course. */
(function () {
  'use strict';

  const CFG = window.EuaCourse || null;
  const BOOK_CHAPTERS = new Set(CFG ? [] : ['guide-1', 'guide-2', '7', '8']);
  const PROGRESS_KEY = CFG?.progressKey || 'eua-explorers-progress';
  const QUIZ_KEY = CFG?.quizKey || 'eua-explorers-quiz';
  const CONTENT_VERSION = '20261130-slack1';
  const CONTENT_URL = CFG?.content || `content/explorers/video-program.json?v=${CONTENT_VERSION}`;
  const PAGE = CFG?.page || 'course.html';
  const ART = CFG?.art || 'assets/explorers/module-';
  const COURSE_LANG = (() => { try { return localStorage.getItem('eua-ai-language') === 'en' ? 'en' : 'hy'; } catch (_) { return 'hy'; } })();
  const CHECK_ID = 'check';

  const UI = {
    en: {
      skip: 'Skip to lesson', brand: 'EUA AI Academy', allCourses: 'All courses', account: 'My learning',
      title: 'AI Explorers', motto: 'Human judgment first.', contents: 'Course contents', about: 'About the academy',
      start: 'Start here', chapters: 'The course', end: 'Finish', part: 'Part', video: 'video', lessonOf: 'video',
      previous: '← Previous', next: 'Next →', breadcrumb: 'Breadcrumb', navigation: 'Lesson navigation',
      retry: 'Try again', loadError: 'The lesson could not be loaded. Check your connection and try again.',
      working: 'Loading the lesson…',
      check: 'Self-check', checkNote: 'Choose one answer for each question, then check. This is a learning exercise, not a graded exam.',
      submit: 'Check answers', score: 'Result', of: 'of', tryAgain: 'Try again',
      pendingTitle: 'Video coming soon',
      pendingCopy: 'The recording for this lesson will appear here as soon as it is published.',
      checkTitle: 'Self-check',
      checkDeck: 'Five questions on the main ideas of this part.',
      needAll: 'Please answer all the questions.',
      correct: 'Correct',
      review: 'Not quite',
      handbook: 'Reading notes',
      mainIdea: 'Main idea',
      recapSummary: 'Summary',
      markWatched: 'Mark as watched',
      watched: '✓ Watched',
      nextLesson: 'Next lesson →',
      nextCheck: 'Go to the self-check →',
      reviewVideo: 'Watch the video again',
      totalTime: 'total',
      communityAsk: 'Have a question or a comment?',
      communityWrite: 'Write to us on Slack ↗',
      communityJoinTitle: 'Join the course Slack community',
      communityJoinCopy: 'Ask questions, share your thoughts and follow the news there.',
      communityJoinButton: 'Join Slack ↗',
      communityFeedbackTitle: 'How did the course go?',
      communityFeedbackCopy: 'Your feedback helps us improve this course and the next ones.',
      communityFeedbackButton: 'Share feedback on Slack ↗',
      communityQuiz: 'How did this part go?',
      videoLanguage: 'The videos are in Armenian. Summaries and self-checks are available in English.',
      demoNotice: 'Demo preview: this is not a real account sign-in. The materials are public.',
      redirecting: 'Redirecting to the log-in page…',
      correctAnswer: 'The correct answer is'
    },
    hy: {
      demoNotice: 'Դեմո նախադիտում․ սա իրական հաշվի մուտք չէ։ Նյութերը հրապարակային են։',
      redirecting: 'Ուղղորդվում է մուտքի էջ…',
      correctAnswer: 'Ճիշտ պատասխանը՝',
      skip: 'Անցնել դասին', brand: 'ՀԵՀ ԱԲ ակադեմիա', allCourses: 'Բոլոր դասընթացները', account: 'Իմ ուսուցումը',
      title: 'ԱԲ բացահայտողներ', motto: 'Մարդկային դատողությունն առաջնային է։', contents: 'Դասընթացի բովանդակությունը', about: 'Ակադեմիայի մասին',
      start: 'Սկսեք այստեղից', chapters: 'Դասընթացը', end: 'Ավարտ', part: 'Բաժին', video: 'տեսանյութ', lessonOf: 'տեսանյութ',
      previous: '← Նախորդը', next: 'Հաջորդը →', breadcrumb: 'Նավարկման ուղի', navigation: 'Դասերի նավարկում',
      retry: 'Կրկին փորձել', loadError: 'Դասը չհաջողվեց բեռնել։ Ստուգեք կապը և կրկին փորձեք։',
      working: 'Դասը բեռնվում է…',
      check: 'Ինքնաստուգում', checkNote: 'Ընտրեք մեկ պատասխան յուրաքանչյուր հարցի համար, ապա ստուգեք։ Սա ուսումնական վարժություն է, ոչ գնահատվող քննություն։',
      submit: 'Ստուգել պատասխանները', score: 'Արդյունք', of: 'ից', tryAgain: 'Կրկին փորձել',
      pendingTitle: 'Տեսանյութը շուտով',
      pendingCopy: 'Այս դասի ձայնագրությունը կհայտնվի այստեղ, հենց որ ավելացվի YouTube հղումը։',
      checkTitle: 'Օրվա ինքնաստուգում',
      checkDeck: 'Հինգ հարց՝ այս բաժնի հիմնական գաղափարների համար։',
      needAll: 'Խնդրում ենք պատասխանել բոլոր հարցերին։',
      correct: 'Ճիշտ է',
      review: 'Սխալ է',
      handbook: 'Ընթերցանության նշումներ',
      mainIdea: 'Հիմնական միտքը',
      recapSummary: 'Ամփոփում',
      markWatched: 'Նշել որպես դիտված',
      watched: '✓ Դիտված է',
      nextLesson: 'Հաջորդ դասը →',
      nextCheck: 'Անցնել ինքնաստուգմանը →',
      reviewVideo: 'Կրկին դիտել տեսանյութը',
      totalTime: 'ընդամենը',
      communityAsk: 'Հարց կամ կարծիք ունե՞ք։',
      communityWrite: 'Գրեք մեզ Slack-ում ↗',
      communityJoinTitle: 'Միացեք դասընթացի Slack համայնքին',
      communityJoinCopy: 'Այնտեղ կարող եք հարցեր տալ, կիսվել կարծիքով և հետևել նորություններին։',
      communityJoinButton: 'Միանալ Slack-ին ↗',
      communityFeedbackTitle: 'Ինչպե՞ս անցավ դասընթացը',
      communityFeedbackCopy: 'Ձեր կարծիքն օգնում է մեզ բարելավել այս և հաջորդ դասընթացները։',
      communityFeedbackButton: 'Կիսվել կարծիքով Slack-ում ↗',
      communityQuiz: 'Ինչպե՞ս անցավ այս բաժինը։'
    }
  };

  const params = new URLSearchParams(location.search);
  if (params.get('book') === '1' || BOOK_CHAPTERS.has(params.get('chapter') || '')) {
    params.delete('book');
    location.replace('handbook.html' + (params.toString() ? '?' + params.toString() : ''));
    return;
  }

  const $ = selector => document.querySelector(selector);
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const t = key => {
    const own = CFG?.ui?.[COURSE_LANG]?.[key];
    if (own !== undefined) return own;
    return UI[COURSE_LANG][key] !== undefined ? UI[COURSE_LANG][key] : UI.hy[key];
  };
  const EN = COURSE_LANG === 'en';
  let language = COURSE_LANG, program, section, lesson, mode = 'video', requestVersion = 0;

  function lockCourseLanguage() {
    language = COURSE_LANG;
  }

  function pick(obj, enKey, hyKey) {
    return EN ? (obj[enKey] || obj[hyKey] || '') : (obj[hyKey] || obj[enKey] || '');
  }

  function lessonKey(mod, unit) {
    return `${mod.id}:${unit.id}`;
  }

  function quizKey(mod) {
    return `quiz:${mod.id}`;
  }

  function readMap(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function writeMap(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* optional */ }
  }

  function markWatched(mod, unit) {
    const progress = readMap(PROGRESS_KEY);
    progress[lessonKey(mod, unit)] = true;
    writeMap(PROGRESS_KEY, progress);
  }

  function markQuizDone(mod, score, total) {
    const progress = readMap(QUIZ_KEY);
    progress[quizKey(mod)] = { score, total, at: Date.now() };
    writeMap(QUIZ_KEY, progress);
  }

  function youtubeEmbed(raw) {
    if (!raw) return '';
    const s = String(raw).trim();
    const match = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/) || s.match(/^([A-Za-z0-9_-]{11})$/);
    if (!match) return '';
    const params = new URLSearchParams({
      rel: '0',
      modestbranding: '1',
      enablejsapi: '1',
      origin: typeof location !== 'undefined' ? location.origin : ''
    });
    return `https://www.youtube-nocookie.com/embed/${match[1]}?${params.toString()}`;
  }

  function durationLabel(unit) {
    if (unit.duration_label) return unit.duration_label;
    if (unit.minutes) return `${unit.minutes} ${EN ? 'min' : 'ր'}`;
    return '';
  }

  function moduleDurationSec(mod) {
    return (mod.lessons || []).reduce((sum, l) => sum + (l.duration_sec || (Number(l.minutes) || 0) * 60), 0);
  }

  function formatDurationTotal(sec) {
    if (!sec) return '';
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    if (EN) return s ? `${m}m ${s}s` : `${m} min`;
    return s ? `${m}ր ${s}վ` : `${m} ր`;
  }

  function shuffleOptions(options, correctIndex, seed) {
    const indexed = options.map((text, i) => ({ text, i }));
    let state = (seed >>> 0) || 1;
    for (let i = indexed.length - 1; i > 0; i--) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      const j = state % (i + 1);
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    return {
      options: indexed.map(x => x.text),
      correct: indexed.findIndex(x => x.i === correctIndex)
    };
  }

  function hasQuiz(mod) {
    return mod.group === 'course' && Array.isArray(mod.quiz) && mod.quiz.length > 0;
  }

  function sequence() {
    const items = [];
    for (const m of program.modules) {
      for (const l of m.lessons) items.push({ m, l, kind: 'video' });
      if (hasQuiz(m)) items.push({ m, l: { id: CHECK_ID, title_hy: t('check'), title_en: 'Self-check' }, kind: 'quiz' });
    }
    return items;
  }

  function groupLabel(mod) {
    if (mod.group === 'start') return t('start');
    if (mod.group === 'end') return t('end');
    return t('chapters');
  }

  function partLabel(mod) {
    if (mod.group === 'course') return `${t('part')} ${mod.id}`;
    return groupLabel(mod);
  }

  function lessonPosition(mod, unit) {
    if (mod.group !== 'course' || !unit?.id) return '';
    const index = mod.lessons.findIndex(l => l.id === unit.id);
    if (index < 0) return '';
    return `${index + 1}/${mod.lessons.length} ${t('lessonOf')}`;
  }

  function dayProgress(mod) {
    if (mod.group !== 'course') return null;
    const progress = readMap(PROGRESS_KEY);
    const done = mod.lessons.filter(l => progress[lessonKey(mod, l)]).length;
    return { done, total: mod.lessons.length };
  }

  function route(chapter, unit) {
    return PAGE + '?' + new URLSearchParams({ chapter, lesson: unit, lang: COURSE_LANG }).toString();
  }

  function homeRoute() {
    const first = program?.modules?.[0];
    return first ? route(first.id, first.lessons[0].id) : PAGE;
  }

  function updateChrome() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-ui]').forEach(el => { el.textContent = t(el.dataset.ui); });
    const nav = $('#course-navigation');
    if (nav) nav.setAttribute('aria-label', t('contents'));
    const crumbs = $('#breadcrumbs');
    if (crumbs) crumbs.setAttribute('aria-label', t('breadcrumb'));
    const pager = $('#lesson-pagination');
    if (pager) pager.setAttribute('aria-label', t('navigation'));
    const motto = document.querySelector('.course-identity p[data-ui="motto"]');
    if (motto) motto.textContent = (program && pick(program, 'motto_en', 'motto_hy')) || t('motto');
    const notice = $('#access-notice');
    if (notice && window.EuaReaderDemo) {
      notice.hidden = false;
      notice.textContent = t('demoNotice');
    }
  }

  function navigation() {
    const progress = readMap(PROGRESS_KEY);
    const quizzes = readMap(QUIZ_KEY);
    let html = '', previousGroup;
    for (const s of program.modules) {
      const group = s.group === 'course' ? 'chapters' : s.group === 'end' ? 'end' : 'start';
      if (group !== previousGroup) {
        html += `<p class="nav-label">${t(group)}</p>`;
        previousGroup = group;
      }
      const active = s.id === section.id;
      const title = pick(s, 'title_en', 'title_hy');
      if (s.lessons.length === 1 && !hasQuiz(s)) {
        const watched = progress[lessonKey(s, s.lessons[0])] ? ' is-watched' : '';
        html += `<a class="sidebar-link${watched}" href="${esc(route(s.id, s.lessons[0].id))}" ${active && mode === 'video' ? 'aria-current="page"' : ''}>${esc(title)}</a>`;
      } else {
        const day = s.group === 'course' ? dayProgress(s) : null;
        const duration = s.group === 'course' ? formatDurationTotal(moduleDurationSec(s)) : '';
        const meta = day
          ? `<span class="chapter-meta">${day.done}/${day.total}${duration ? ` · ${duration}` : ''}</span>`
          : '';
        const thumb = s.group === 'course'
          ? `<img class="chapter-thumb" src="${ART}${String(s.id).padStart(2, '0')}.svg" alt="" width="64" height="64" loading="lazy" decoding="async">`
          : '';
        html += `<details class="chapter-nav ${active ? 'active' : ''}" ${active ? 'open' : ''}><summary>${thumb}<span class="chapter-summary-text"><span class="chapter-summary-title">${s.group === 'course' ? `${esc(s.id)}. ` : ''}${esc(title)}</span>${meta}</span></summary><ul>`;
        html += s.lessons.map((l, i) => {
          const watched = progress[lessonKey(s, l)] ? ' is-watched' : '';
          const dur = durationLabel(l);
          return `<li><a class="sidebar-lesson-link ${watched.trim()}" href="${esc(route(s.id, l.id))}" ${active && mode === 'video' && l.id === lesson.id ? 'aria-current="page"' : ''}><span class="sidebar-lesson-title">${s.group === 'course' ? `${i + 1}. ` : ''}${esc(pick(l, 'title_en', 'title_hy'))}</span>${dur ? `<span class="lesson-duration">${esc(dur)}</span>` : ''}</a></li>`;
        }).join('');
        if (hasQuiz(s)) {
          const done = quizzes[quizKey(s)] ? ' is-watched' : '';
          html += `<li><a class="${done.trim()}" href="${esc(route(s.id, CHECK_ID))}" ${active && mode === 'quiz' ? 'aria-current="page"' : ''}>${esc(t('check'))}</a></li>`;
        }
        html += '</ul></details>';
      }
    }
    $('#course-navigation').innerHTML = html;
    revealCurrentLink();
  }

  /* Keep the current lesson visible in the sticky sidebar without moving the page. */
  function revealCurrentLink() {
    const sidebar = $('.course-sidebar');
    const current = $('#course-navigation [aria-current="page"]');
    if (!sidebar || !current || typeof current.getBoundingClientRect !== 'function' || !(sidebar.scrollHeight > sidebar.clientHeight)) return;
    const box = sidebar.getBoundingClientRect();
    const link = current.getBoundingClientRect();
    if (link.top < box.top + 12 || link.bottom > box.bottom - 12) {
      sidebar.scrollTop += link.top - box.top - (sidebar.clientHeight - link.height) / 2;
    }
  }

  function nextItem() {
    const items = sequence();
    const index = items.findIndex(x => x.m.id === section.id && x.l.id === (mode === 'quiz' ? CHECK_ID : lesson.id));
    return index >= 0 ? items[index + 1] : null;
  }

  function videoStage() {
    const src = youtubeEmbed(lesson.youtube || lesson.youtube_id || lesson.embed_url);
    const title = pick(lesson, 'title_en', 'title_hy');
    const progress = readMap(PROGRESS_KEY);
    const done = progress[lessonKey(section, lesson)];
    if (src) {
      return `<div class="video-stage"><iframe id="lesson-video" src="${esc(src)}" title="${esc(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>${videoActions(done)}`;
    }
    return `<div class="video-stage video-stage-pending" role="status"><div class="video-pending"><strong>${esc(t('pendingTitle'))}</strong><p>${esc(t('pendingCopy'))}</p></div></div>`;
  }

  function videoActions(done) {
    const next = nextItem();
    const nextLink = next
      ? `<a class="video-next" id="video-next-link" href="${esc(route(next.m.id, next.l.id))}">${esc(t(next.kind === 'quiz' ? 'nextCheck' : 'nextLesson'))}</a>`
      : '';
    return `<div class="video-actions"><button type="button" class="mark-watched${done ? ' is-done' : ''}" id="mark-watched-btn" ${done ? 'disabled' : ''}>${esc(done ? t('watched') : t('markWatched'))}</button>${nextLink}</div>`;
  }

  function communityUrl() {
    const url = program && typeof program.community_url === 'string' ? program.community_url.trim() : '';
    return /^https:\/\//.test(url) ? url : '';
  }

  /* Slack link: a full card on the welcome and closing lessons, one quiet line everywhere else. */
  function communityBlock() {
    const url = communityUrl();
    if (!url) return '';
    const link = label => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
    if (section.group === 'start' || section.group === 'end') {
      const end = section.group === 'end';
      return `<aside class="community-card"><div><h2>${esc(t(end ? 'communityFeedbackTitle' : 'communityJoinTitle'))}</h2><p>${esc(t(end ? 'communityFeedbackCopy' : 'communityJoinCopy'))}</p></div><a class="community-button" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(t(end ? 'communityFeedbackButton' : 'communityJoinButton'))}</a></aside>`;
    }
    return `<p class="community-line">${esc(t('communityAsk'))} ${link(t('communityWrite'))}</p>`;
  }

  function lessonSupport() {
    const takeaway = pick(lesson, 'takeaway_en', 'takeaway_hy');
    const paragraphs = (EN ? (lesson.recap_en || lesson.recap_hy) : (lesson.recap_hy || lesson.recap_en)) || [];
    const outputText = pick(lesson, 'output_en', 'output_hy');
    const output = outputText ? `<p class="lesson-output"><strong>${esc(t('output'))}.</strong> ${esc(outputText)}</p>` : '';
    if (!takeaway && !paragraphs.length && !output) return '';
    const recap = paragraphs.length
      ? `<details class="lesson-recap-fold" open><summary>${t('recapSummary')}</summary>${paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}</details>`
      : '';
    return `<section class="lesson-support" aria-label="${esc(t('recapSummary'))}">${takeaway ? `<p class="lesson-takeaway"><strong>${esc(t('mainIdea'))}.</strong> ${esc(takeaway)}</p>` : ''}${output}${recap}</section>`;
  }

  function quizMarkup() {
    const questions = section.quiz || [];
    const seedBase = Number(String(section.id).replace(/\D/g, '')) || 1;
    return `<section class="day-quiz" aria-labelledby="quiz-title">
      <h2 id="quiz-title">${esc(t('checkTitle'))}</h2>
      <p class="check-note">${esc(t('checkNote'))}</p>
      <form id="day-quiz-form" class="day-quiz-form">
        ${questions.map((q, qi) => {
          const baseOptions = (EN ? (q.options_en || q.options_hy) : (q.options_hy || q.options_en)) || [];
          const shuffled = shuffleOptions(baseOptions, Number(q.correct) || 0, seedBase * 997 + qi * 131);
          return `<fieldset class="quiz-field" data-quiz-index="${qi}" data-correct="${shuffled.correct}" data-lesson="${esc(q.lesson || '')}">
            <legend>${qi + 1}. ${esc(EN ? (q.q_en || q.q_hy) : (q.q_hy || q.q_en))}</legend>
            ${shuffled.options.map((opt, oi) => `<label class="quiz-option"><input type="radio" name="q${qi}" value="${oi}" required><span>${esc(opt)}</span></label>`).join('')}
            <p class="quiz-feedback" hidden></p>
          </fieldset>`;
        }).join('')}
        <button type="submit" class="small-button quiz-submit">${esc(t('submit'))}</button>
        <p id="quiz-score" class="quiz-score" role="status" aria-live="polite"></p>
        ${communityUrl() ? `<p class="community-line" id="quiz-community" hidden>${esc(t('communityQuiz'))} <a href="${esc(communityUrl())}" target="_blank" rel="noopener noreferrer">${esc(t('communityWrite'))}</a></p>` : ''}
      </form>
    </section>`;
  }

  function renderPagination() {
    const items = sequence();
    const index = items.findIndex(x => x.m.id === section.id && x.l.id === (mode === 'quiz' ? CHECK_ID : lesson.id));
    $('#lesson-pagination').innerHTML = [items[index - 1], items[index + 1]].map((item, i) => {
      if (!item) return '<span></span>';
      const label = item.kind === 'quiz' ? t('check') : pick(item.l, 'title_en', 'title_hy');
      return `<a class="${i ? 'next' : 'previous'}" href="${esc(route(item.m.id, item.l.id))}"><small>${t(i ? 'next' : 'previous')}</small><span>${esc(label)}</span></a>`;
    }).join('');
  }

  function renderVideo() {
    const title = pick(lesson, 'title_en', 'title_hy');
    const sectionTitle = pick(section, 'title_en', 'title_hy');
    const description = pick(section, 'description_en', 'description_hy');
    const first = section.lessons[0].id === lesson.id;
    const position = lessonPosition(section, lesson);
    document.title = `${title} | ${t('title')} | ${t('brand')}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = `${t('title')}: ${sectionTitle}. ${description || title}`;
    $('#breadcrumbs').innerHTML = `<a href="${esc(homeRoute())}">${t('title')}</a><span aria-hidden="true">/</span><a href="${esc(route(section.id, section.lessons[0].id))}">${esc(sectionTitle)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(title)}</span>`;
    const kickerMeta = [position, durationLabel(lesson)].filter(Boolean).join(' · ');
    const deck = (first && description)
      ? `<p class="lesson-deck lesson-deck--section">${esc(description)}</p>`
      : '';
    const chapterStripe = section.group === 'course' ? ` lesson-head--day-${section.id}` : '';
    const subtitleText = pick(lesson, 'subtitle_en', 'subtitle_hy');
    const subtitle = subtitleText ? `<p class="lesson-subtitle">${esc(subtitleText)}</p>` : '';
    $('#lesson').className = 'lesson-view lesson-view--video';
    $('#lesson').innerHTML = `<div class="lesson-head${chapterStripe}"><div class="lesson-kicker"><span>${esc(partLabel(section))}</span>${kickerMeta ? `<span>${esc(kickerMeta)}</span>` : ''}</div><h1 class="lesson-title">${esc(title)}</h1>${subtitle}${deck}</div>${videoStage()}${lessonSupport()}${communityBlock()}`;
    $('#reader-status').textContent = `${sectionTitle}: ${title}`;
  }

  function renderQuiz() {
    const sectionTitle = pick(section, 'title_en', 'title_hy');
    document.title = `${t('check')} · ${sectionTitle} | ${t('title')}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = `${sectionTitle}: ${t('checkDeck')}`;
    $('#breadcrumbs').innerHTML = `<a href="${esc(homeRoute())}">${t('title')}</a><span aria-hidden="true">/</span><a href="${esc(route(section.id, section.lessons[0].id))}">${esc(sectionTitle)}</a><span aria-hidden="true">/</span><span>${esc(t('check'))}</span>`;
    $('#lesson').className = 'lesson-view lesson-view--quiz';
    $('#lesson').innerHTML = `<div class="lesson-head lesson-head--day-${section.id}"><div class="lesson-kicker"><span>${esc(partLabel(section))}</span><span>${t('check')}</span></div><h1 class="lesson-title">${esc(t('checkTitle'))}</h1><p class="lesson-deck lesson-deck--section">${esc(t('checkDeck'))}</p></div><div class="lesson-body">${quizMarkup()}</div>`;
    $('#reader-status').textContent = `${sectionTitle}: ${t('check')}`;
  }

  function render() {
    updateChrome();
    navigation();
    if (mode === 'quiz') renderQuiz();
    else renderVideo();
    $('#lesson').setAttribute('aria-busy', 'false');
    renderPagination();
  }

  function gradeQuiz(form) {
    const questions = section.quiz || [];
    let score = 0;
    questions.forEach((q, qi) => {
      const field = form.querySelector(`[data-quiz-index="${qi}"]`);
      const selected = form.querySelector(`input[name="q${qi}"]:checked`);
      const feedback = field?.querySelector('.quiz-feedback');
      const chosen = selected ? Number(selected.value) : -1;
      const answer = Number(field?.dataset.correct);
      const ok = chosen === answer;
      if (ok) score += 1;
      field?.classList.toggle('is-correct', ok);
      field?.classList.toggle('is-wrong', !ok);
      if (feedback) {
        feedback.hidden = false;
        if (ok) {
          feedback.textContent = t('correct');
        } else {
          const options = (EN ? (q.options_en || q.options_hy) : (q.options_hy || q.options_en)) || [];
          const correctText = (field?.querySelector(`input[value="${answer}"]`)?.nextElementSibling?.textContent)
            || options[q.correct]
            || '';
          const explain = EN ? (q.explain_en || '') : (q.explain_hy || q.explain_en || '');
          const lessonId = q.lesson || field?.dataset.lesson;
          const link = lessonId
            ? ` <a href="${esc(route(section.id, lessonId))}">${esc(t('reviewVideo'))}</a>`
            : '';
          feedback.innerHTML = `${esc(t('review'))}${EN ? '.' : '։'} ${explain ? esc(explain) : esc(EN ? `${t('correctAnswer')} “${correctText}”.` : `${t('correctAnswer')} «${correctText}»`)}${link}`;
        }
      }
      field?.querySelectorAll('input').forEach(input => { input.disabled = true; });
    });
    markQuizDone(section, score, questions.length);
    navigation();
    return { score, total: questions.length };
  }

  async function load(focus = false) {
    const version = ++requestVersion;
    if (document.body.dataset.requiresCourseAccess === 'true') {
      const access = window.EuaCourseAccess ? await window.EuaCourseAccess : { allowed: false, reason: 'login' };
      if (!access?.allowed) {
        const el = $('#lesson');
        if (el) el.innerHTML = `<p class="loading-message">${esc(t('redirecting'))}</p>`;
        return;
      }
      window.EuaReaderDemo = access.demo;
    }
    const query = new URLSearchParams(location.search);
    lockCourseLanguage();
    updateChrome();
    $('#lesson').setAttribute('aria-busy', 'true');
    try {
      if (!program) {
        const response = await fetch(CONTENT_URL);
        if (!response.ok) throw new Error('Course content unavailable');
        const content = await response.json();
        if (!Array.isArray(content.modules) || !content.modules.length) throw new Error('Invalid course content');
        program = content;
      }
      if (version !== requestVersion) return;
      section = program.modules.find(s => s.id === query.get('chapter')) || program.modules[0];
      const lessonId = query.get('lesson');
      if (lessonId === CHECK_ID && hasQuiz(section)) {
        mode = 'quiz';
        lesson = { id: CHECK_ID };
        history.replaceState(null, '', route(section.id, CHECK_ID));
      } else {
        mode = 'video';
        lesson = section.lessons.find(l => l.id === lessonId) || section.lessons[0];
        history.replaceState(null, '', route(section.id, lesson.id));
      }
      render();
      if (focus) {
        $('#lesson').focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    } catch (_) {
      if (version !== requestVersion) return;
      $('#lesson').setAttribute('aria-busy', 'false');
      $('#lesson').innerHTML = `<div class="error-message" role="alert">${t('loadError')}<button class="small-button" id="retry-load">${t('retry')}</button></div>`;
    }
  }

  document.addEventListener('click', event => {
    if (event.target.closest('#video-next-link') && mode === 'video' && section && lesson) markWatched(section, lesson);
    const link = event.target.closest('a');
    if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
      const url = new URL(link.href, location.href);
      if (url.origin === location.origin && url.pathname === location.pathname && url.searchParams.has('chapter')) {
        event.preventDefault();
        history.pushState(null, '', url);
        document.body.classList.remove('contents-open');
        $('.contents-toggle')?.setAttribute('aria-expanded', 'false');
        load(true);
        return;
      }
    }
    if (event.target.closest('.contents-toggle')) {
      const open = document.body.classList.toggle('contents-open');
      $('.contents-toggle').setAttribute('aria-expanded', String(open));
    }
    if (event.target.closest('#retry-load')) load();
    const markBtn = event.target.closest('#mark-watched-btn');
    if (markBtn && mode === 'video') {
      markWatched(section, lesson);
      markBtn.textContent = t('watched');
      markBtn.disabled = true;
      markBtn.classList.add('is-done');
      navigation();
    }
  });

  document.addEventListener('submit', event => {
    const form = event.target.closest('#day-quiz-form');
    if (!form) return;
    event.preventDefault();
    const unanswered = (section.quiz || []).some((_, qi) => !form.querySelector(`input[name="q${qi}"]:checked`));
    const scoreEl = $('#quiz-score');
    if (unanswered) {
      if (scoreEl) scoreEl.textContent = t('needAll');
      return;
    }
    const { score, total } = gradeQuiz(form);
    if (scoreEl) scoreEl.textContent = `${t('score')}: ${score} ${t('of')} ${total}`;
    const quizCommunity = $('#quiz-community');
    if (quizCommunity) quizCommunity.hidden = false;
    const submit = form.querySelector('.quiz-submit');
    if (submit) {
      submit.textContent = t('tryAgain');
      submit.type = 'button';
      submit.onclick = () => load(true);
    }
  });

  window.addEventListener('popstate', () => load(true));
  load();

  document.querySelectorAll('[data-language]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
    button.addEventListener('click', () => {
      if (button.dataset.language === language) return;
      try { localStorage.setItem('eua-ai-language', button.dataset.language); } catch (_) { /* optional */ }
      location.reload();
    });
  });
}());
