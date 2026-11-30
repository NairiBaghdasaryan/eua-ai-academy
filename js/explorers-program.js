/* AI Explorers video course: six recorded parts plus welcome and closing. */
(function () {
  'use strict';

  const BOOK_CHAPTERS = new Set(['guide-1', 'guide-2', '7', '8']);
  const PROGRESS_KEY = 'eua-explorers-progress';
  const CONTENT_VERSION = '20261130-yt2';
  const COURSE_LANG = 'hy';

  const UI = {
    en: {
      skip: 'Skip to lesson', brand: 'EUA AI Academy', allCourses: 'All courses', account: 'My learning ↗',
      title: 'AI Explorers', motto: 'Human judgment first.', contents: 'Course contents', about: 'About the academy',
      start: 'Start here', chapters: 'The course', end: 'Finish', part: 'Part', video: 'video',
      previous: '← Previous video', next: 'Next video →', breadcrumb: 'Breadcrumb', navigation: 'Lesson navigation',
      retry: 'Try again', loadError: 'The lesson could not be loaded. Check your connection and try again.',
      working: 'Loading lesson…', recap: 'After the video', takeaway: 'Keep this',
      check: 'Check your understanding', checkNote: 'Write your reasoning, then compare it with the explanation. This is a self-check, not a graded assessment. Responses stay in this tab only.',
      answer: 'Compare with the explanation', response: 'Your reasoning',
      pendingTitle: 'Video coming next',
      pendingCopy: 'The recording for this lesson will appear here as soon as the YouTube link is added. You can still read the recap and try the check below.',
      videoLang: 'This video is in Armenian. An English recap follows.',
      handbook: 'Reading notes',
      watched: 'Watched',
      overview: 'Overview'
    },
    hy: {
      skip: 'Անցնել դասին', brand: 'ՀԵՀ ԱԲ ակադեմիա', allCourses: 'Բոլոր դասընթացները', account: 'Իմ ուսուցումը ↗',
      title: 'ԱԲ բացահայտողներ', motto: 'Մարդկային դատողությունն առաջնային է։', contents: 'Դասընթացի բովանդակությունը', about: 'Ակադեմիայի մասին',
      start: 'Սկսեք այստեղից', chapters: 'Դասընթացը', end: 'Ավարտ', part: 'Բաժին', video: 'տեսանյութ',
      previous: '← Նախորդ տեսանյութը', next: 'Հաջորդ տեսանյութը →', breadcrumb: 'Նավարկման ուղի', navigation: 'Դասերի նավարկում',
      retry: 'Կրկին փորձել', loadError: 'Դասը չհաջողվեց բեռնել։ Ստուգեք կապը և կրկին փորձեք։',
      working: 'Դասը բեռնվում է…', recap: 'Տեսանյութից հետո', takeaway: 'Պահեք սա',
      check: 'Ստուգեք ձեր ըմբռնումը', checkNote: 'Գրեք հիմնավորումը, ապա համեմատեք բացատրության հետ։ Սա ինքնաստուգում է, ոչ գնահատվող քննություն։ Պատասխանները մնում են միայն այս ներդիրում։',
      answer: 'Համեմատել բացատրության հետ', response: 'Ձեր հիմնավորումը',
      pendingTitle: 'Տեսանյութը շուտով',
      pendingCopy: 'Այս դասի ձայնագրությունը կհայտնվի այստեղ, հենց որ ավելացվի YouTube հղումը։ Կարող եք կարդալ ամփոփումը և կատարել ստուգումը։',
      videoLang: 'Տեսանյութը հայերեն է։',
      handbook: 'Ընթերցանության նշումներ',
      watched: 'Դիտված',
      overview: 'Ակնարկ'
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
  const t = key => UI[language][key];
  const responses = new Map();
  let language = COURSE_LANG, program, section, lesson, requestVersion = 0;

  function lockCourseLanguage() {
    language = COURSE_LANG;
    try { localStorage.setItem('eua-ai-language', COURSE_LANG); } catch (_) { /* optional */ }
  }

  function pick(obj, enKey, hyKey) {
    return language === 'hy' ? (obj[hyKey] || obj[enKey] || '') : (obj[enKey] || obj[hyKey] || '');
  }

  function lessonKey(mod, unit) {
    return `${mod.id}:${unit.id}`;
  }

  function readProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function markWatched(mod, unit) {
    const progress = readProgress();
    progress[lessonKey(mod, unit)] = true;
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch (_) { /* optional */ }
  }

  function youtubeEmbed(raw) {
    if (!raw) return '';
    const s = String(raw).trim();
    const match = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/) || s.match(/^([A-Za-z0-9_-]{11})$/);
    return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : '';
  }

  function sequence() {
    return program.modules.flatMap(m => m.lessons.map(l => ({ m, l })));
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

  function route(chapter, unit) {
    return 'course.html?' + new URLSearchParams({ chapter, lesson: unit, lang: COURSE_LANG }).toString();
  }

  function updateChrome() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-ui]').forEach(el => { el.textContent = t(el.dataset.ui); });
    document.querySelectorAll('[data-language]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.language === COURSE_LANG)));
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
      notice.textContent = language === 'hy'
        ? 'Դեմո նախադիտում․ սա իրական հաշվի մուտք չէ։ Նյութերը հրապարակային են։'
        : 'Demo preview: this is not a real account login. Course files are public.';
    }
  }

  function navigation() {
    const progress = readProgress();
    let html = '', previousGroup;
    for (const s of program.modules) {
      const group = s.group === 'course' ? 'chapters' : s.group === 'end' ? 'end' : 'start';
      if (group !== previousGroup) {
        html += `<p class="nav-label">${t(group)}</p>`;
        previousGroup = group;
      }
      const active = s.id === section.id;
      const title = pick(s, 'title_en', 'title_hy');
      if (s.lessons.length === 1) {
        const watched = progress[lessonKey(s, s.lessons[0])] ? ' is-watched' : '';
        html += `<a class="sidebar-link${watched}" href="${esc(route(s.id, s.lessons[0].id))}" ${active ? 'aria-current="page"' : ''}>${esc(title)}</a>`;
      } else {
        html += `<details class="chapter-nav ${active ? 'active' : ''}" ${active ? 'open' : ''}><summary>${s.group === 'course' ? `<span class="chapter-number">${String(s.id).padStart(2, '0')}</span>` : ''}<span>${esc(title)}</span></summary><ul>${s.lessons.map((l, i) => {
          const watched = progress[lessonKey(s, l)] ? ' is-watched' : '';
          return `<li><a class="${watched.trim()}" href="${esc(route(s.id, l.id))}" ${active && l.id === lesson.id ? 'aria-current="page"' : ''}>${s.group === 'course' ? `${i + 1}. ` : ''}${esc(pick(l, 'title_en', 'title_hy'))}</a></li>`;
        }).join('')}</ul></details>`;
      }
    }
    html += `<p class="nav-label">${t('handbook')}</p><a class="sidebar-link" href="handbook.html">${esc(t('handbook'))}</a>`;
    $('#course-navigation').innerHTML = html;
  }

  function videoStage() {
    const src = youtubeEmbed(lesson.youtube || lesson.youtube_id || lesson.embed_url);
    const title = pick(lesson, 'title_en', 'title_hy');
    if (src) {
      const note = language === 'en'
        ? `<p class="video-lang-note">${esc(t('videoLang'))}</p>`
        : '';
      return `${note}<div class="video-stage"><iframe src="${esc(src)}" title="${esc(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
    }
    return `<div class="video-stage video-stage-pending" role="status"><div class="video-pending"><strong>${esc(t('pendingTitle'))}</strong><p>${esc(t('pendingCopy'))}</p></div></div>`;
  }

  function recap() {
    const paragraphs = lesson.recap_hy || lesson.recap_en;
    const takeaway = pick(lesson, 'takeaway_en', 'takeaway_hy');
    return `<section class="lesson-recap" aria-labelledby="recap-title"><h2 id="recap-title">${t('recap')}</h2>${(paragraphs || []).map(p => `<p>${esc(p)}</p>`).join('')}${takeaway ? `<p class="lesson-takeaway"><strong>${esc(t('takeaway'))}.</strong> ${esc(takeaway)}</p>` : ''}</section>`;
  }

  function selfCheck() {
    const practice = lesson.practice;
    if (!practice) return '';
    const key = `${language}-${section.id}-${lesson.id}`;
    const question = practice.q_hy || practice.q_en;
    const answer = practice.a_hy || practice.a_en;
    return `<section class="self-check" aria-labelledby="self-check-title"><h2 id="self-check-title">${t('check')}</h2><p class="check-note">${t('checkNote')}</p><div class="question"><label for="answer-0">${esc(question)}</label><textarea id="answer-0" data-response="${esc(key)}" placeholder="${t('response')}">${esc(responses.get(key) || '')}</textarea><details><summary>${t('answer')}</summary><p>${esc(answer)}</p></details></div></section>`;
  }

  function render() {
    updateChrome();
    navigation();
    const title = pick(lesson, 'title_en', 'title_hy');
    const sectionTitle = pick(section, 'title_en', 'title_hy');
    const description = pick(section, 'description_en', 'description_hy');
    const first = section.lessons[0].id === lesson.id;
    document.title = `${title} | ${t('title')} | ${t('brand')}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = `${t('title')}: ${sectionTitle}. ${description || title} - Nairi Baghdasaryan, PhD.`;
    $('#breadcrumbs').innerHTML = `<a href="${esc(route('welcome', 'intro'))}">${t('title')}</a><span aria-hidden="true">/</span><a href="${esc(route(section.id, section.lessons[0].id))}">${esc(sectionTitle)}</a>`;
    const art = section.group === 'course'
      ? `<figure class="lesson-hero"><img src="assets/explorers/chapter-${String(section.id).padStart(2, '0')}.png" width="1536" height="864" alt="" loading="eager" decoding="async"></figure>`
      : '';
    const minutes = lesson.minutes ? `<span>${lesson.minutes} ${language === 'hy' ? 'ր' : 'min'} · ${t('video')}</span>` : '';
    $('#lesson').innerHTML = `${art}<div class="lesson-kicker"><span>${esc(partLabel(section))}</span>${minutes}</div><h1 class="lesson-title">${esc(title)}</h1>${first && description ? `<p class="lesson-deck">${esc(description)}</p>` : ''}${videoStage()}<div class="lesson-body">${recap()}${selfCheck()}</div>`;
    $('#lesson').setAttribute('aria-busy', 'false');
    const items = sequence();
    const index = items.findIndex(x => x.m.id === section.id && x.l.id === lesson.id);
    $('#lesson-pagination').innerHTML = [items[index - 1], items[index + 1]].map((item, i) => item
      ? `<a class="${i ? 'next' : 'previous'}" href="${esc(route(item.m.id, item.l.id))}"><small>${t(i ? 'next' : 'previous')}</small><span>${esc(pick(item.l, 'title_en', 'title_hy'))}</span></a>`
      : '<span></span>').join('');
    $('#reader-status').textContent = `${sectionTitle}: ${title}`;
  }

  async function load(focus = false) {
    const version = ++requestVersion;
    if (document.body.dataset.requiresCourseAccess === 'true') {
      const access = window.EuaCourseAccess ? await window.EuaCourseAccess : { allowed: false, reason: 'login' };
      if (!access?.allowed) {
        const el = $('#lesson');
        if (el) el.innerHTML = `<p class="loading-message">${language === 'hy' ? 'Ուղղորդվում է մուտքի էջ…' : 'Redirecting to log in…'}</p>`;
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
        const response = await fetch(`content/explorers/video-program.json?v=${CONTENT_VERSION}`);
        if (!response.ok) throw new Error('Course content unavailable');
        const content = await response.json();
        if (!Array.isArray(content.modules) || !content.modules.length) throw new Error('Invalid course content');
        program = content;
      }
      if (version !== requestVersion) return;
      section = program.modules.find(s => s.id === query.get('chapter')) || program.modules[0];
      lesson = section.lessons.find(l => l.id === query.get('lesson')) || section.lessons[0];
      markWatched(section, lesson);
      history.replaceState(null, '', route(section.id, lesson.id));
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
  });

  document.addEventListener('input', event => {
    if (event.target.matches('[data-response]')) responses.set(event.target.dataset.response, event.target.value);
  });

  window.addEventListener('popstate', () => load(true));
  load();
}());
