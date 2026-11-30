/* AI Explorers video course: six recorded parts plus welcome and closing. */
(function () {
  'use strict';

  const BOOK_CHAPTERS = new Set(['guide-1', 'guide-2', '7', '8']);
  const PROGRESS_KEY = 'eua-explorers-progress';
  const QUIZ_KEY = 'eua-explorers-quiz';
  const CONTENT_VERSION = '20261130-ux';
  const COURSE_LANG = 'hy';
  const CHECK_ID = 'check';

  const UI = {
    hy: {
      skip: 'Անցնել դասին', brand: 'ՀԵՀ ԱԲ ակադեմիա', allCourses: 'Բոլոր դասընթացները', account: 'Իմ ուսուցումը ↗',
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
      handbook: 'Ընթերցանության նշումներ'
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
  const t = key => UI.hy[key];
  let language = COURSE_LANG, program, section, lesson, mode = 'video', requestVersion = 0;

  function lockCourseLanguage() {
    language = COURSE_LANG;
    try { localStorage.setItem('eua-ai-language', COURSE_LANG); } catch (_) { /* optional */ }
  }

  function pick(obj, enKey, hyKey) {
    return obj[hyKey] || obj[enKey] || '';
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
    return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : '';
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
    return 'course.html?' + new URLSearchParams({ chapter, lesson: unit, lang: COURSE_LANG }).toString();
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
      notice.textContent = 'Դեմո նախադիտում․ սա իրական հաշվի մուտք չէ։ Նյութերը հրապարակային են։';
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
        const meta = day ? `<span class="chapter-meta">${day.done}/${day.total}</span>` : '';
        html += `<details class="chapter-nav ${active ? 'active' : ''}" ${active ? 'open' : ''}><summary>${s.group === 'course' ? `<span class="chapter-number">${String(s.id).padStart(2, '0')}</span>` : ''}<span class="chapter-summary-text">${esc(title)}</span>${meta}</summary><ul>`;
        html += s.lessons.map((l, i) => {
          const watched = progress[lessonKey(s, l)] ? ' is-watched' : '';
          return `<li><a class="${watched.trim()}" href="${esc(route(s.id, l.id))}" ${active && mode === 'video' && l.id === lesson.id ? 'aria-current="page"' : ''}>${s.group === 'course' ? `${i + 1}. ` : ''}${esc(pick(l, 'title_en', 'title_hy'))}</a></li>`;
        }).join('');
        if (hasQuiz(s)) {
          const done = quizzes[quizKey(s)] ? ' is-watched' : '';
          html += `<li><a class="${done.trim()}" href="${esc(route(s.id, CHECK_ID))}" ${active && mode === 'quiz' ? 'aria-current="page"' : ''}>${esc(t('check'))}</a></li>`;
        }
        html += '</ul></details>';
      }
    }
    $('#course-navigation').innerHTML = html;
  }

  function videoStage() {
    const src = youtubeEmbed(lesson.youtube || lesson.youtube_id || lesson.embed_url);
    const title = pick(lesson, 'title_en', 'title_hy');
    if (src) {
      return `<div class="video-stage"><iframe src="${esc(src)}" title="${esc(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
    }
    return `<div class="video-stage video-stage-pending" role="status"><div class="video-pending"><strong>${esc(t('pendingTitle'))}</strong><p>${esc(t('pendingCopy'))}</p></div></div>`;
  }

  function quizMarkup() {
    const questions = section.quiz || [];
    return `<section class="day-quiz" aria-labelledby="quiz-title">
      <h2 id="quiz-title">${esc(t('checkTitle'))}</h2>
      <p class="check-note">${esc(t('checkNote'))}</p>
      <form id="day-quiz-form" class="day-quiz-form">
        ${questions.map((q, qi) => {
          const options = q.options_hy || q.options_en || [];
          return `<fieldset class="quiz-field" data-quiz-index="${qi}">
            <legend>${qi + 1}. ${esc(q.q_hy || q.q_en)}</legend>
            ${options.map((opt, oi) => `<label class="quiz-option"><input type="radio" name="q${qi}" value="${oi}" required><span>${esc(opt)}</span></label>`).join('')}
            <p class="quiz-feedback" hidden></p>
          </fieldset>`;
        }).join('')}
        <button type="submit" class="small-button quiz-submit">${esc(t('submit'))}</button>
        <p id="quiz-score" class="quiz-score" role="status" aria-live="polite"></p>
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
    $('#breadcrumbs').innerHTML = `<a href="${esc(route('welcome', 'intro'))}">${t('title')}</a><span aria-hidden="true">/</span><a href="${esc(route(section.id, section.lessons[0].id))}">${esc(sectionTitle)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(title)}</span>`;
    const art = section.group === 'course'
      ? `<figure class="lesson-hero lesson-hero--compact"><img src="assets/explorers/chapter-${String(section.id).padStart(2, '0')}.png" width="1536" height="864" alt="" loading="lazy" decoding="async"></figure>`
      : '';
    const minutes = lesson.minutes ? `${lesson.minutes} ր` : '';
    const kickerMeta = [position, minutes].filter(Boolean).join(' · ');
    const deck = (first && description)
      ? `<p class="lesson-deck lesson-deck--section">${esc(description)}</p>`
      : '';
    $('#lesson').className = 'lesson-view lesson-view--video';
    $('#lesson').innerHTML = `${art}<div class="lesson-head"><div class="lesson-kicker"><span>${esc(partLabel(section))}</span>${kickerMeta ? `<span>${esc(kickerMeta)}</span>` : ''}</div><h1 class="lesson-title">${esc(title)}</h1>${deck}</div>${videoStage()}`;
    $('#reader-status').textContent = `${sectionTitle}: ${title}`;
  }

  function renderQuiz() {
    const sectionTitle = pick(section, 'title_en', 'title_hy');
    document.title = `${t('check')} · ${sectionTitle} | ${t('title')}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = `${sectionTitle}: ${t('checkDeck')}`;
    $('#breadcrumbs').innerHTML = `<a href="${esc(route('welcome', 'intro'))}">${t('title')}</a><span aria-hidden="true">/</span><a href="${esc(route(section.id, section.lessons[0].id))}">${esc(sectionTitle)}</a><span aria-hidden="true">/</span><span>${esc(t('check'))}</span>`;
    const art = `<figure class="lesson-hero"><img src="assets/explorers/chapter-${String(section.id).padStart(2, '0')}.png" width="1536" height="864" alt="" loading="eager" decoding="async"></figure>`;
    $('#lesson').className = 'lesson-view lesson-view--quiz';
    $('#lesson').innerHTML = `${art}<div class="lesson-head"><div class="lesson-kicker"><span>${esc(partLabel(section))}</span><span>${t('check')}</span></div><h1 class="lesson-title">${esc(t('checkTitle'))}</h1><p class="lesson-deck lesson-deck--section">${esc(t('checkDeck'))}</p></div><div class="lesson-body">${quizMarkup()}</div>`;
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
      const ok = chosen === q.correct;
      if (ok) score += 1;
      field?.classList.toggle('is-correct', ok);
      field?.classList.toggle('is-wrong', !ok);
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = ok ? t('correct') : t('review');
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
        if (el) el.innerHTML = `<p class="loading-message">Ուղղորդվում է մուտքի էջ…</p>`;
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
      const lessonId = query.get('lesson');
      if (lessonId === CHECK_ID && hasQuiz(section)) {
        mode = 'quiz';
        lesson = { id: CHECK_ID };
        history.replaceState(null, '', route(section.id, CHECK_ID));
      } else {
        mode = 'video';
        lesson = section.lessons.find(l => l.id === lessonId) || section.lessons[0];
        markWatched(section, lesson);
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
    const submit = form.querySelector('.quiz-submit');
    if (submit) {
      submit.textContent = t('tryAgain');
      submit.type = 'button';
      submit.onclick = () => load(true);
    }
  });

  window.addEventListener('popstate', () => load(true));
  load();
}());
