(function () {
  "use strict";
  const LANGUAGE_KEY = "eua-ai-language";
  const PROGRESS_KEY = "eua-explorers-progress";
  const QUIZ_KEY = "eua-explorers-quiz";
  const CONTENT_VERSION = "20261130-slack1";
  const EXPLORERS = "ai-explorers";

  const language = (() => {
    try { return localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "hy"; } catch (_error) { return "hy"; }
  })();

  const ui = {
    en: {
      skip: "Skip to content", brand: "EUA AI Academy", myCourses: "My courses", profile: "Profile", logout: "Log out", account: "Account",
      myAcademy: "My academy", loading: "Loading your courses…", yourProfile: "Your profile",
      profileCopy: "Keep your academy contact information up to date.", firstName: "First name", lastName: "Last name", email: "Email",
      phone: "Phone <span>(optional)</span>", save: "Save profile", failed: "Request failed", saved: "Profile saved.",
      welcome: "Welcome", demoNote: "Demo mode", otherLanguage: "Հայերեն",
      statusNew: "Your course is ready. Start with the welcome video.",
      statusProgress: (done, total) => `You have watched ${done} of ${total} videos.`,
      statusPart: (n) => `You have finished part ${n}.`,
      statusDone: "You have completed the course. Well done.",
      statusNone: "You are not enrolled in a course yet.",
      continueKicker: "Continue learning", startKicker: "Start your course", doneKicker: "Course completed",
      next: "Next", part: "Part", videos: "videos", videosOf: (done, total) => `${done} of ${total} videos`,
      resume: "Continue", start: "Start the course", again: "Watch again", courseHome: "Course overview",
      partsTitle: "Your progress by part", selfCheck: "Self-check", notTaken: "not taken", open: "Open",
      completed: "Completed", enrolled: "Enrolled", coming: "Coming soon", available: "Available",
      joinTelegram: "Join the Telegram group ↗", joinSlack: "Join the Slack community ↗", continueCourse: "Continue course", enroll: "Enroll", reminder: "Get a reminder",
      availableTitle: "Open for enrollment", comingTitle: "Coming soon", comingCopy: "We will let you know when these courses open.",
      emptyTitle: "No courses yet", emptyCopy: "Choose a course from the academy catalogue to begin.", browse: "Browse all courses",
      modules: "modules", tests: "tests", video: "video", slides: "slides & reading",
      loadError: "We could not load your courses. Check your connection and try again.", retry: "Try again",
      promoLabel: "Promo code", promoPlaceholder: "Enter code", enrollError: "Enrollment failed. Check the promo code."
    },
    hy: {
      skip: "Անցնել բովանդակությանը", brand: "ՀԵՀ ԱԲ ակադեմիա", myCourses: "Իմ դասընթացները", profile: "Անձնական տվյալներ", logout: "Ելք", account: "Հաշիվ",
      myAcademy: "Իմ ակադեմիան", loading: "Բեռնվում են ձեր դասընթացները…", yourProfile: "Ձեր անձնական տվյալները",
      profileCopy: "Թարմ պահեք ակադեմիայի համար ձեր կոնտակտային տվյալները։", firstName: "Անուն", lastName: "Ազգանուն", email: "Էլ. փոստ",
      phone: "Հեռախոս <span>(ոչ պարտադիր)</span>", save: "Պահպանել", failed: "Հարցումը չհաջողվեց", saved: "Տվյալները պահպանված են։",
      welcome: "Բարի գալուստ", demoNote: "Դեմո ռեժիմ", otherLanguage: "English",
      statusNew: "Ձեր դասընթացը պատրաստ է։ Սկսեք ողջույնի տեսանյութից։",
      statusProgress: (done, total) => `Դիտել եք ${total} տեսադասից ${done}-ը։`,
      statusPart: (n) => `Ավարտել եք ${n}-ին բաժինը։`,
      statusDone: "Դուք ավարտել եք դասընթացը։ Շնորհավորում ենք։",
      statusNone: "Դեռ գրանցված չեք որևէ դասընթացի։",
      continueKicker: "Շարունակեք սովորել", startKicker: "Սկսեք դասընթացը", doneKicker: "Դասընթացն ավարտված է",
      next: "Հաջորդը", part: "Բաժին", videos: "տեսադաս", videosOf: (done, total) => `${done} / ${total} տեսադաս`,
      resume: "Շարունակել", start: "Սկսել դասընթացը", again: "Դիտել կրկին", courseHome: "Դասընթացի ծրագիրը",
      partsTitle: "Առաջընթացն ըստ բաժինների", selfCheck: "Ինքնաստուգում", notTaken: "չի անցել", open: "Բացել",
      completed: "Ավարտված", enrolled: "Գրանցված եք", coming: "Շուտով", available: "Հասանելի է",
      joinTelegram: "Միանալ Telegram խմբին ↗", joinSlack: "Միանալ Slack համայնքին ↗", continueCourse: "Շարունակել դասընթացը", enroll: "Գրանցվել", reminder: "Ստանալ հիշեցում",
      availableTitle: "Բաց է գրանցման համար", comingTitle: "Շուտով", comingCopy: "Կտեղեկացնենք, երբ այս դասընթացները բացվեն։",
      emptyTitle: "Դեռ դասընթաց չկա", emptyCopy: "Սկսելու համար ընտրեք դասընթաց ակադեմիայի ցանկից։", browse: "Դիտել բոլոր դասընթացները",
      modules: "մոդուլ", tests: "թեստ", video: "տեսանյութ", slides: "սլայդներ և տեքստ",
      loadError: "Չհաջողվեց բեռնել ձեր դասընթացները։ Ստուգեք կապը և կրկին փորձեք։", retry: "Կրկին փորձել",
      promoLabel: "Զեղչի կոդ", promoPlaceholder: "Մուտքագրեք կոդը", enrollError: "Գրանցումը չհաջողվեց։ Ստուգեք զեղչի կոդը։"
    }
  }[language];

  const courseHy = {
    "ai-explorers": ["ԱԲ բացահայտողներ", "Ուսանողներ, դասախոսներ և մասնագետներ", "Հայերեն տեսադասընթաց վեց բաժնով՝ ինքնաստուգումներով։"],
    students: ["ԱԲ ուսանողների համար", "Համալսարանի ուսանողներ", "Հետազոտեք, սովորեք և ստեղծեք՝ պահպանելով ակադեմիական ազնվությունը։"],
    educators: ["ԱԲ դասավանդողների համար", "Դասավանդողներ և պրոֆեսորադասախոսական կազմ", "Նախագծեք ուսումնառությունը, հետադարձ կապը և ԱԲ-ի լսարանային կիրառումը։"],
    government: ["ԱԲ-ը հանրային կառավարման և պետական հատվածի համար", "Հանրային ծառայության մասնագետներ", "Պատասխանատու կերպով կիրառեք ԱԲ-ը հանրային ոլորտի աշխատանքում։"]
  };

  const $ = (id) => document.getElementById(id);
  let profile = null;
  let program = null;

  document.documentElement.lang = language;
  document.title = language === "hy" ? "Իմ ակադեմիան · ՀԵՀ ԱԲ ակադեմիա" : "My Academy · EUA AI Academy";
  document.querySelectorAll("[data-copy]").forEach((element) => { element.innerHTML = ui[element.dataset.copy]; });
  document.querySelectorAll("[data-copy-label]").forEach((element) => { element.setAttribute("aria-label", ui[element.dataset.copyLabel]); });
  $("btn-language").textContent = ui.otherLanguage;

  async function api(path, options = {}) {
    if (window.EuaDemo?.isDemo()) return window.EuaDemo.handle(path, options);
    let staticHost = false;
    try {
      const response = await fetch(path, {
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        ...options
      });
      staticHost = Boolean(window.EuaPlatform?.noServer?.(response));
      const data = await response.json().catch(() => ({}));
      if (response.status === 401) throw new Error(data.error || ui.failed);
      if (!response.ok) throw new Error(data.error || ui.failed);
      if (window.EuaPlatform) window.EuaPlatform._apiLive = true;
      return data;
    } catch (error) {
      if (staticHost || window.EuaPlatform?.allowDemo()) {
        window.EuaDemo?.enterDemo();
        return window.EuaDemo.handle(path, options);
      }
      throw error;
    }
  }

  function escapeHtml(value) {
    return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
  }

  function readMap(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_error) { return {}; }
  }

  function pick(item, key) {
    return language === "hy" ? (item[`${key}_hy`] || item[`${key}_en`] || "") : (item[`${key}_en`] || item[`${key}_hy`] || "");
  }

  function localized(course) {
    if (language === "hy" && courseHy[course.slug]) return courseHy[course.slug];
    const summary = course.slug === EXPLORERS ? "An Armenian six-part video course with a self-check after each part." : course.summary;
    return [course.title, course.audience, summary];
  }

  function formatMinutes(minutes) {
    if (!minutes) return ui.slides;
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;
    return language === "hy" ? `${hours} ժ${remainder ? ` ${remainder} ր` : ""} ${ui.video}` : remainder ? `${hours}h ${remainder}m video` : `${hours}h video`;
  }

  function lessonUrl(moduleId, lessonId) {
    return "course.html?" + new URLSearchParams({ chapter: moduleId, lesson: lessonId, lang: language }).toString();
  }

  /* Progress comes from the lesson player, which stores watched videos and self-check scores in this browser. */
  function explorersProgress() {
    if (!program || !Array.isArray(program.modules)) return null;
    const watched = readMap(PROGRESS_KEY);
    const quizzes = readMap(QUIZ_KEY);
    let total = 0, done = 0, next = null, lastFinishedPart = null;
    /* Resume after the most recently reached lesson, so a learner who skipped an earlier video is not sent back to it. */
    const order = program.modules.flatMap((module) => module.lessons.map((lesson) => ({ module, lesson })));
    let lastWatched = -1;
    order.forEach((item, index) => { if (watched[`${item.module.id}:${item.lesson.id}`]) lastWatched = index; });
    const resume = order.slice(lastWatched + 1).find((item) => !watched[`${item.module.id}:${item.lesson.id}`]);
    const parts = [];
    for (const module of program.modules) {
      let moduleDone = 0, moduleNext = null;
      for (const lesson of module.lessons) {
        total += 1;
        if (watched[`${module.id}:${lesson.id}`]) { done += 1; moduleDone += 1; }
        else {
          if (!moduleNext) moduleNext = lesson;
          if (!next) next = { module, lesson };
        }
      }
      if (module.group === "course") {
        const quiz = quizzes[`quiz:${module.id}`];
        const complete = moduleDone === module.lessons.length;
        if (complete) lastFinishedPart = module.id;
        parts.push({
          module, done: moduleDone, total: module.lessons.length, complete,
          quiz: quiz && Number.isFinite(quiz.score) && Number.isFinite(quiz.total) ? quiz : null,
          href: lessonUrl(module.id, (moduleNext || module.lessons[0]).id)
        });
      }
    }
    return { total, done, next: resume || next, parts, lastFinishedPart, complete: total > 0 && done === total };
  }

  function bar(done, total, label) {
    const percent = total ? Math.round((done / total) * 100) : 0;
    return `<div class="dash-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}" aria-label="${escapeHtml(label)}"><span style="width:${percent}%"></span></div>`;
  }

  function telegramLink(course) {
    const slack = course.slug === EXPLORERS && program && typeof program.community_url === "string" && /^https:\/\//.test(program.community_url) ? program.community_url : "";
    if (slack) return `<a class="course-community" href="${escapeHtml(slack)}" target="_blank" rel="noopener noreferrer">${ui.joinSlack}</a>`;
    return course.telegram_url
      ? `<a class="course-community" href="${escapeHtml(course.telegram_url)}" target="_blank" rel="noopener">${ui.joinTelegram}</a>`
      : "";
  }

  function heroMarkup(course, progress) {
    const [title, , summary] = localized(course);
    if (!progress) {
      return `<article class="dash-hero dash-hero--plain">
        <div class="dash-hero-body">
          <p class="dash-kicker">${ui.continueKicker}</p>
          <h2>${escapeHtml(title)}</h2>
          <p class="dash-hero-copy">${escapeHtml(summary)}</p>
          <div class="dash-hero-actions"><a class="btn btn-primary" href="course.html?lang=${language}">${ui.continueCourse}</a>${telegramLink(course)}</div>
        </div>
      </article>`;
    }
    const started = progress.done > 0;
    const target = progress.next || { module: program.modules[0], lesson: program.modules[0].lessons[0] };
    const artId = target.module.group === "course" ? String(target.module.id).padStart(2, "0") : (target.module.group === "end" ? "06" : "01");
    const kicker = progress.complete ? ui.doneKicker : started ? ui.continueKicker : ui.startKicker;
    const partLabel = target.module.group === "course" ? `${ui.part} ${target.module.id} · ` : "";
    const nextLine = progress.complete
      ? `<p class="dash-hero-copy">${escapeHtml(ui.statusDone)}</p>`
      : `<p class="dash-next"><span>${ui.next}</span>${escapeHtml(partLabel + pick(target.lesson, "title"))}</p>`;
    const action = progress.complete ? ui.again : started ? ui.resume : ui.start;
    const badge = progress.complete ? `<span class="dash-pill dash-pill--done">${ui.completed}</span>` : `<span class="dash-pill">${ui.enrolled}</span>`;
    return `<article class="dash-hero ${progress.complete ? "is-complete" : ""}">
      <a class="dash-hero-art" href="${escapeHtml(lessonUrl(target.module.id, target.lesson.id))}" tabindex="-1" aria-hidden="true">
        <img src="assets/explorers/module-${artId}.svg" width="1536" height="864" alt="" decoding="async">
      </a>
      <div class="dash-hero-body">
        <div class="dash-hero-top"><p class="dash-kicker">${kicker}</p>${badge}</div>
        <h2>${escapeHtml(title)}</h2>
        ${nextLine}
        <div class="dash-hero-progress">
          ${bar(progress.done, progress.total, ui.videosOf(progress.done, progress.total))}
          <span>${ui.videosOf(progress.done, progress.total)}</span>
        </div>
        <div class="dash-hero-actions">
          <a class="btn btn-primary" href="${escapeHtml(lessonUrl(target.module.id, target.lesson.id))}">${action} <span aria-hidden="true">→</span></a>
          <a class="dash-link" href="ai-explorers.html">${ui.courseHome}</a>
          ${telegramLink(course)}
        </div>
      </div>
    </article>`;
  }

  function partsMarkup(progress) {
    if (!progress || !progress.parts.length) return "";
    return `<section class="dash-section" aria-labelledby="parts-title">
      <h2 class="dash-section-title" id="parts-title">${ui.partsTitle}</h2>
      <ol class="dash-parts">${progress.parts.map((part) => {
        const quiz = part.quiz ? `${part.quiz.score}/${part.quiz.total}` : ui.notTaken;
        return `<li><a class="dash-part ${part.complete ? "is-complete" : ""}" href="${escapeHtml(part.href)}">
          <span class="dash-part-number" aria-hidden="true">${part.complete ? "✓" : escapeHtml(part.module.id)}</span>
          <span class="dash-part-main">
            <span class="dash-part-label">${ui.part} ${escapeHtml(part.module.id)}</span>
            <strong>${escapeHtml(pick(part.module, "title"))}</strong>
            ${bar(part.done, part.total, ui.videosOf(part.done, part.total))}
            <span class="dash-part-meta"><span>${ui.videosOf(part.done, part.total)}</span><span>${ui.selfCheck}${language === "hy" ? "՝" : ":"} ${escapeHtml(quiz)}</span></span>
          </span>
        </a></li>`;
      }).join("")}</ol>
    </section>`;
  }

  function courseMeta(course) {
    return `<span>${formatMinutes(course.video_minutes)}</span><span>${course.module_count} ${ui.modules}</span><span>${course.exam_count} ${ui.tests}</span>`;
  }

  function cardMarkup(course, enrolled) {
    const [title, audience, summary] = localized(course);
    const needsPromo = !enrolled && course.slug === EXPLORERS;
    const promoField = needsPromo
      ? `<label class="dash-promo"><span>${ui.promoLabel}</span><input type="text" data-promo-for="${escapeHtml(course.slug)}" autocomplete="off" placeholder="${escapeHtml(ui.promoPlaceholder)}" maxlength="80"></label><p class="dash-enroll-error hidden" data-enroll-error="${escapeHtml(course.slug)}" role="alert"></p>`
      : "";
    const action = enrolled
      ? `<a class="btn btn-primary" href="course.html?lang=${language}">${ui.continueCourse}</a>${telegramLink(course)}`
      : `<button class="btn btn-primary" type="button" data-enroll="${escapeHtml(course.slug)}">${ui.enroll}</button>`;
    return `<article class="dashboard-course-card ${enrolled ? "is-enrolled" : ""}">
      <div class="dashboard-card-top"><span class="dash-audience">${escapeHtml(audience)}</span><span class="dash-pill">${enrolled ? ui.enrolled : ui.available}</span></div>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(summary)}</p>
      <div class="course-meta">${courseMeta(course)}</div>
      ${promoField}
      <div class="dashboard-card-actions">${action}</div>
    </article>`;
  }

  function comingMarkup(courses) {
    if (!courses.length) return "";
    return `<section class="dash-section dash-section--quiet" aria-labelledby="coming-title">
      <h2 class="dash-section-title" id="coming-title">${ui.comingTitle}</h2>
      <p class="dash-section-copy">${ui.comingCopy}</p>
      <ul class="dash-coming">${courses.map((course) => {
        const [title, audience] = localized(course);
        return `<li>
          <span class="dash-coming-main"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(audience)}</span></span>
          <a class="dash-link" href="track.html?track=${encodeURIComponent(course.slug)}#reminder">${ui.reminder}</a>
        </li>`;
      }).join("")}</ul>
    </section>`;
  }

  function updateStatus(enrolledCount, progress) {
    let text = ui.statusNone;
    if (enrolledCount) {
      if (!progress) text = "";
      else if (progress.complete) text = ui.statusDone;
      else if (!progress.done) text = ui.statusNew;
      else {
        text = ui.statusProgress(progress.done, progress.total);
        if (progress.lastFinishedPart) text = `${ui.statusPart(progress.lastFinishedPart)} ${text}`;
      }
    }
    $("welcome-status").textContent = text;
  }

  function renderCourses() {
    const container = $("dashboard-learning");
    const courses = profile.courses || [];
    const enrolled = courses.filter((course) => course.enrollment_status === "active");
    const coming = courses.filter((course) => course.enrollment_status !== "active" && course.course_status === "coming_soon");
    const available = courses.filter((course) => course.enrollment_status !== "active" && course.course_status !== "coming_soon");
    const explorers = enrolled.find((course) => course.slug === EXPLORERS);
    const progress = explorers ? explorersProgress() : null;
    let html = "";

    if (explorers) html += heroMarkup(explorers, progress) + partsMarkup(progress);
    const otherEnrolled = enrolled.filter((course) => course.slug !== EXPLORERS);
    if (otherEnrolled.length) html += `<div class="dashboard-course-grid">${otherEnrolled.map((course) => cardMarkup(course, true)).join("")}</div>`;
    if (!enrolled.length) {
      html += `<div class="dash-empty"><h2>${ui.emptyTitle}</h2><p>${ui.emptyCopy}</p><a class="btn btn-primary" href="index.html#courses">${ui.browse}</a></div>`;
    }
    if (available.length) {
      html += `<section class="dash-section" aria-labelledby="available-title"><h2 class="dash-section-title" id="available-title">${ui.availableTitle}</h2><div class="dashboard-course-grid">${available.map((course) => cardMarkup(course, false)).join("")}</div></section>`;
    }
    html += comingMarkup(coming);
    if (enrolled.length) html += `<p class="dash-browse"><a class="dash-link" href="index.html#courses">${ui.browse} <span aria-hidden="true">→</span></a></p>`;

    container.innerHTML = html;
    window.EuaModuleMotion?.start(container.querySelectorAll(".dash-hero-art img"), { host: ".dash-hero", language });
    container.querySelectorAll("[data-enroll]").forEach((button) => button.addEventListener("click", () => enroll(button.dataset.enroll)));
    updateStatus(enrolled.length, progress);
    prefillPromoAndMaybeEnroll();
  }

  function promoFor(courseSlug) {
    const input = document.querySelector(`[data-promo-for="${courseSlug}"]`);
    let code = input?.value.trim() || "";
    if (!code) {
      try { code = sessionStorage.getItem("eua-pending-promo") || ""; } catch (_error) { /* optional */ }
    }
    return code;
  }

  async function enroll(courseSlug) {
    const errorEl = document.querySelector(`[data-enroll-error="${courseSlug}"]`);
    errorEl?.classList.add("hidden");
    const promo_code = courseSlug === EXPLORERS ? promoFor(courseSlug) : "";
    if (courseSlug === EXPLORERS && !promo_code) {
      if (errorEl) { errorEl.textContent = ui.promoPlaceholder; errorEl.classList.remove("hidden"); }
      document.querySelector(`[data-promo-for="${courseSlug}"]`)?.focus();
      return;
    }
    try {
      await api("/api/enrollments", {
        method: "POST",
        body: JSON.stringify({ course_slug: courseSlug, promo_code })
      });
      try { sessionStorage.removeItem("eua-pending-promo"); } catch (_error) { /* optional */ }
      profile = await api("/api/profile");
      renderCourses();
    } catch (error) {
      if (errorEl) { errorEl.textContent = error.message || ui.enrollError; errorEl.classList.remove("hidden"); }
    }
  }

  function prefillPromoAndMaybeEnroll() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("enroll") !== EXPLORERS) return;
    try {
      const pending = sessionStorage.getItem("eua-pending-promo");
      if (pending) {
        const input = document.querySelector(`[data-promo-for="${EXPLORERS}"]`);
        if (input && !input.value) input.value = pending;
      }
    } catch (_error) { /* optional */ }
    if (params.get("auto") === "1") enroll(EXPLORERS);
  }

  function populateProfile() {
    const user = profile.user;
    const demo = Boolean(window.EuaDemo?.isDemo());
    const parts = (user.name || "").trim().split(/\s+/).filter(Boolean);
    const first = user.first_name || parts[0] || "";
    const last = user.last_name || parts.slice(1).join(" ") || "";
    $("welcome-title").textContent = demo || !first ? ui.welcome : `${ui.welcome}, ${first}`;
    $("demo-pill").hidden = !demo;
    $("user-initials").textContent = demo ? "" : `${first[0] || ""}${last[0] || ""}`.toUpperCase();
    $("user-avatar").classList.toggle("is-anonymous", demo || !first);
    $("user-menu-name").textContent = demo ? ui.demoNote : `${first} ${last}`.trim();
    $("user-menu-email").textContent = demo ? "" : (user.email || "");
    $("user-menu-email").hidden = demo || !user.email;
    $("profile-first-name").value = first;
    $("profile-last-name").value = last;
    $("profile-email").value = user.email || "";
    $("profile-phone").value = user.phone || "";
  }

  function showView(view) {
    document.querySelectorAll("[data-view]").forEach((item) => {
      const active = item.dataset.view === view;
      item.classList.toggle("active", active);
      if (active) item.setAttribute("aria-current", "page"); else item.removeAttribute("aria-current");
    });
    $("courses-view").classList.toggle("hidden", view !== "courses");
    $("profile-view").classList.toggle("hidden", view !== "profile");
  }

  function setMenu(open) {
    $("user-menu-list").hidden = !open;
    $("user-avatar").setAttribute("aria-expanded", String(open));
  }

  document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => showView(button.dataset.view)));

  $("user-avatar").addEventListener("click", (event) => {
    event.stopPropagation();
    setMenu($("user-menu-list").hidden);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".user-menu")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !$("user-menu-list").hidden) {
      setMenu(false);
      $("user-avatar").focus();
    }
  });

  document.querySelector('[data-menu="profile"]').addEventListener("click", () => {
    setMenu(false);
    showView("profile");
    $("dashboard-main").focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  });

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
    button.addEventListener("click", () => {
      if (button.dataset.language === language) return;
      try { localStorage.setItem(LANGUAGE_KEY, button.dataset.language); } catch (_error) { /* optional */ }
      window.location.reload();
    });
  });

  $("btn-language").addEventListener("click", () => {
    try { localStorage.setItem(LANGUAGE_KEY, language === "hy" ? "en" : "hy"); } catch (_error) { /* optional */ }
    window.location.reload();
  });

  $("btn-logout").addEventListener("click", async () => {
    await api("/api/auth/logout", { method: "POST" });
    window.EuaDemo?.exitDemo();
    window.location.href = "index.html";
  });

  $("profile-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = $("profile-message");
    try {
      await api("/api/profile", {
        method: "PUT",
        body: JSON.stringify({
          first_name: $("profile-first-name").value,
          last_name: $("profile-last-name").value,
          phone: $("profile-phone").value
        })
      });
      message.textContent = ui.saved;
    } catch (error) { message.textContent = error.message; }
  });

  function loadProgram() {
    return fetch(`content/explorers/video-program.json?v=${CONTENT_VERSION}`)
      .then((response) => (response.ok ? response.json() : null))
      .catch(() => null);
  }

  function load() {
    Promise.all([api("/api/profile"), loadProgram()]).then(([data, content]) => {
      profile = data;
      program = content;
      populateProfile();
      renderCourses();
    }).catch(() => {
      $("dashboard-learning").innerHTML = `<div class="dash-empty" role="alert"><p>${ui.loadError}</p><button class="btn btn-primary" type="button" id="retry-load">${ui.retry}</button></div>`;
      $("retry-load").addEventListener("click", load);
    });
  }

  /* Returning from a lesson (including via the back button) should show fresh progress. */
  window.addEventListener("pageshow", (event) => { if (event.persisted && profile) renderCourses(); });

  load();
})();
