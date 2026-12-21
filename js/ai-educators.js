/* ai-educators.html: course overview with the lesson list and video player.
   Lessons and their YouTube links live in educators-data.js. */
(function () {
  "use strict";
  const ui = {
    en: {
      skip: "Skip to content", brand: "EUA AI Academy", allCourses: "All courses", language: "Language", navLessons: "Lessons", back: "← All courses", about: "About the academy",
      eyebrow: "Online video course in Armenian", title: "AI for Educators",
      intro: "Short video lessons for university teachers. Each one takes a single everyday task, such as a syllabus, exam tickets or a slide deck, and shows how to do it with AI on a real course.",
      seeLessons: "See the lessons <span aria-hidden=\"true\">↓</span>", getReminder: "Get a reminder",
      comingSoon: "Coming soon", available: (n) => n === 1 ? "1 lesson available" : `${n} lessons available`,
      factsLabel: "Course format", facts: [["8", "modules"], ["33", "short video lessons"], ["1", "ready result from each lesson"], ["Armenian", "language of the lessons"]],
      forWhomEyebrow: "Who it is for", forWhomTitle: "For university teachers in any discipline.",
      forWhomCopy: "Mathematics, finance, management or any other subject, with or without a technical background. You don't need experience with AI. The demos work in the free version of a general AI assistant.",
      ruleTitle: "Three rules for the whole course", ruleCopy: "AI is a drafting partner, not a source of truth. You check every fact, number and reference. The lesson, the grade and the publication stay your responsibility.",
      outcomesEyebrow: "By the end, you will be able to",
      outcomes: ["Write prompts that give checkable results specific to your course", "Build a content plan, syllabus, session plans and course materials with AI as a drafting partner", "Produce presentations, study packs, short videos and a course webpage", "Create question banks, exam tickets, rubrics and feedback faster, while you make every grading decision", "Redesign assignments so they still measure learning when students have AI", "Apply AI in your own discipline, whether it is built on formulas, data or cases", "Use AI for literature work, data analysis and academic writing, and verify what it returns", "Handle email, reports and paperwork, and run a faculty social media page and webpage", "Write a clear AI policy for your course and explain it to students"],
      lessonsEyebrow: "Course content", lessonsTitle: "8 modules, 33 lessons.",
      lessonsNone: "The lessons are being recorded. Open a module to see what each lesson covers and what you will have at the end of it.",
      lessonsSome: "Lessons marked “Watch” are ready. The others will appear here as they are published.",
      module: "Module", lesson: "Lesson", lessonCount: (n) => `${n} lessons`, ready: (n) => `${n} ready`, output: "You leave with", watch: "Watch", close: "Close video", soon: "Coming soon", onYouTube: "Open on YouTube ↗", playerTitle: (t) => `Video: ${t}`,
      formatEyebrow: "How each lesson works", formatTitle: "The same five steps every time.",
      format: [["The problem", "One teaching task, and the finished result on screen."], ["The idea", "The one concept you need, with no extra theory."], ["Live demo", "A screen recording on a real course, with every prompt visible."], ["Where it goes wrong", "A real error from the demo, and how to catch it."], ["Your turn", "One task to try on your own course before the next lesson."]],
      toolsEyebrow: "Tools", toolsTitle: "We teach tasks, not products.",
      toolsCopy: "Each kind of tool is shown with one example, and the alternatives are named, so what you learn still applies when products change.",
      tools: [["General assistants", "ChatGPT, Claude, Gemini, Microsoft Copilot"], ["Answers from your own readings", "NotebookLM"], ["Course tutors", "Custom GPTs, Gemini Gems, Claude Projects"], ["Slides and visuals", "Gamma, Canva, Copilot in PowerPoint"], ["Spreadsheets, maths and code", "Excel, Google Sheets, Google Colab"], ["Classroom interaction", "Mentimeter, Wooclap, Google Forms"], ["Research", "Elicit, Consensus, Perplexity"], ["Video and voice", "HeyGen, ElevenLabs"]],
      authorLabel: "Course author", authorName: "Nairi Baghdasaryan, PhD", authorRole: "Dean of the Faculty of Information Security and Artificial Intelligence, EUA", authorCopy: "The lessons are recorded on a real university course, with real answers from the tools, including their mistakes.", linkedin: "LinkedIn profile ↗",
      reminderEyebrow: "New lessons", reminderTitle: "Hear when new lessons come out.", reminderCopy: "Leave your email and we will write to you when new lessons are published. We use your details only for this course.",
      firstName: "First name *", lastName: "Last name *", email: "Email *", phone: "Phone <span>(optional)</span>", message: "What do you teach? <span>(optional)</span>", submit: "Remind me",
      saving: "Saving your reminder…", success: "Thank you! We will write to you when new lessons are published.", error: "We could not save your reminder. Please try again."
    },
    hy: {
      skip: "Անցնել բովանդակությանը", brand: "ՀԵՀ ԱԲ ակադեմիա", allCourses: "Բոլոր դասընթացները", language: "Լեզու", navLessons: "Դասեր", back: "← Բոլոր դասընթացները", about: "Ակադեմիայի մասին",
      eyebrow: "Հայերեն առցանց տեսադասընթաց", title: "ԱԲ դասավանդողների համար",
      intro: "Կարճ տեսադասեր բուհերի դասախոսների համար։ Յուրաքանչյուր դաս վերցնում է մեկ առօրյա առաջադրանք՝ առարկայի ծրագիր, քննական տոմսեր կամ ներկայացում, և ցույց է տալիս, թե ինչպես այն կատարել ԱԲ-ի օգնությամբ՝ իրական առարկայի օրինակով։",
      seeLessons: "Տեսնել դասերը <span aria-hidden=\"true\">↓</span>", getReminder: "Ստանալ հիշեցում",
      comingSoon: "Շուտով", available: (n) => `Հասանելի է ${n} դաս`,
      factsLabel: "Դասընթացի ձևաչափը", facts: [["8", "մոդուլ"], ["33", "կարճ տեսադաս"], ["1", "պատրաստի արդյունք յուրաքանչյուր դասից"], ["Հայերեն", "դասերի լեզուն"]],
      forWhomEyebrow: "Ում համար է", forWhomTitle: "Բուհերի դասախոսների համար՝ ցանկացած մասնագիտությամբ։",
      forWhomCopy: "Մաթեմատիկա, ֆինանսներ, կառավարում կամ ցանկացած այլ առարկա՝ տեխնիկական կրթությամբ կամ առանց դրա։ ԱԲ-ի հետ աշխատելու փորձ պետք չէ։ Ցուցադրվող օրինակները աշխատում են ԱԲ օգնականների անվճար տարբերակում։",
      ruleTitle: "Երեք կանոն ամբողջ դասընթացի համար", ruleCopy: "ԱԲ-ը սևագրի գործընկեր է, ոչ թե ճշմարտության աղբյուր։ Յուրաքանչյուր փաստ, թիվ և հղում ստուգում եք դուք։ Դասի, գնահատականի և հրապարակման պատասխանատուն դուք եք։",
      outcomesEyebrow: "Դասընթացի ավարտին դուք կկարողանաք",
      outcomes: ["Գրել հրահանգներ, որոնք տալիս են ձեր առարկային համապատասխան և ստուգելի արդյունք", "ԱԲ-ի օգնությամբ կազմել թեմատիկ պլան, առարկայի ծրագիր, դասի պլաններ և ուսումնական նյութեր", "Պատրաստել ներկայացումներ, ուսումնական փաթեթներ, կարճ տեսանյութեր և առարկայի վեբ էջ", "Ավելի արագ ստեղծել հարցերի բանկեր, քննական տոմսեր, գնահատման չափանիշներ և հետադարձ կապ, իսկ գնահատականը միշտ որոշում եք դուք", "Վերանախագծել առաջադրանքներն այնպես, որ դրանք ստուգեն գիտելիքը նաև այն դեպքում, երբ ուսանողներն օգտվում են ԱԲ-ից", "Կիրառել ԱԲ-ը ձեր առարկայում՝ լինի այն հիմնված բանաձևերի, տվյալների, թե դեպքերի վրա", "Օգտագործել ԱԲ-ը գրականության ուսումնասիրության, տվյալների վերլուծության և գիտական տեքստերի համար և ստուգել արդյունքը", "Պատրաստել նամակներ, հաշվետվություններ և փաստաթղթեր, վարել ֆակուլտետի սոցիալական էջն ու վեբ էջը", "Գրել ԱԲ-ի կիրառման հստակ կանոններ ձեր առարկայի համար և բացատրել դրանք ուսանողներին"],
      lessonsEyebrow: "Դասընթացի բովանդակությունը", lessonsTitle: "8 մոդուլ, 33 դաս։",
      lessonsNone: "Դասերը ձայնագրվում են։ Բացեք մոդուլը՝ տեսնելու, թե ինչի մասին է յուրաքանչյուր դասը և ինչ կունենաք դրա ավարտին։",
      lessonsSome: "«Դիտել» նշումով դասերը պատրաստ են։ Մյուսները կհայտնվեն այստեղ հրապարակմանը զուգահեռ։",
      module: "Մոդուլ", lesson: "Դաս", lessonCount: (n) => `${n} դաս`, ready: (n) => `${n}-ը պատրաստ է`, output: "Դասի արդյունքը", watch: "Դիտել", close: "Փակել տեսանյութը", soon: "Շուտով", onYouTube: "Բացել YouTube-ում ↗", playerTitle: (t) => `Տեսանյութ՝ ${t}`,
      formatEyebrow: "Ինչպես է կառուցված յուրաքանչյուր դասը", formatTitle: "Միշտ նույն հինգ քայլը։",
      format: [["Խնդիրը", "Դասավանդման մեկ առաջադրանք և պատրաստի արդյունքը էկրանին։"], ["Գաղափարը", "Միայն այն հասկացությունը, որն անհրաժեշտ է, առանց ավելորդ տեսության։"], ["Ցուցադրություն", "Էկրանի ձայնագրություն իրական առարկայի օրինակով՝ բոլոր հրահանգները տեսանելի են։"], ["Որտեղ է սխալվում", "Իրական սխալ ցուցադրությունից և ինչպես այն նկատել։"], ["Ձեր հերթն է", "Մեկ առաջադրանք՝ ձեր առարկայի վրա փորձելու համար մինչև հաջորդ դասը։"]],
      toolsEyebrow: "Գործիքներ", toolsTitle: "Սովորեցնում ենք առաջադրանքը, ոչ թե ծրագիրը։",
      toolsCopy: "Գործիքների յուրաքանչյուր տեսակ ցուցադրվում է մեկ օրինակով, և նշվում են այլընտրանքները։ Այդպես սովորածը կիրառելի է մնում նաև այն դեպքում, երբ ծրագրերը փոխվում են։",
      tools: [["Ընդհանուր ԱԲ օգնականներ", "ChatGPT, Claude, Gemini, Microsoft Copilot"], ["Պատասխաններ ձեր նյութերից", "NotebookLM"], ["Առարկայի ԱԲ օգնականներ", "Custom GPTs, Gemini Gems, Claude Projects"], ["Սլայդներ և պատկերներ", "Gamma, Canva, Copilot in PowerPoint"], ["Աղյուսակներ, մաթեմատիկա և կոդ", "Excel, Google Sheets, Google Colab"], ["Աշխատանք լսարանում", "Mentimeter, Wooclap, Google Forms"], ["Հետազոտություն", "Elicit, Consensus, Perplexity"], ["Տեսանյութ և ձայն", "HeyGen, ElevenLabs"]],
      authorLabel: "Դասընթացի հեղինակ", authorName: "Նաիրի Բաղդասարյան, տ․գ․թ", authorRole: "Տեղեկատվական անվտանգության և արհեստական բանականության ֆակուլտետի դեկան (ՀԵՀ)", authorCopy: "Դասերը ձայնագրված են իրական բուհական առարկայի օրինակով՝ գործիքների իրական պատասխաններով և դրանց սխալներով։", linkedin: "LinkedIn էջ ↗",
      reminderEyebrow: "Նոր դասեր", reminderTitle: "Իմացեք, երբ նոր դասեր հրապարակվեն։", reminderCopy: "Թողեք ձեր էլ. փոստը, և մենք կգրենք ձեզ, երբ նոր դասեր հրապարակվեն։ Ձեր տվյալները կօգտագործենք միայն այս դասընթացի համար։",
      firstName: "Անուն *", lastName: "Ազգանուն *", email: "Էլ. փոստ *", phone: "Հեռախոս <span>(ոչ պարտադիր)</span>", message: "Ի՞նչ եք դասավանդում <span>(ոչ պարտադիր)</span>", submit: "Հիշեցնել ինձ",
      saving: "Պահպանում ենք ձեր հարցումը…", success: "Շնորհակալությո՛ւն։ Կգրենք ձեզ, երբ նոր դասեր հրապարակվեն։", error: "Չհաջողվեց պահպանել հարցումը։ Փորձեք կրկին։"
    }
  };

  const { modules, videoId, published } = window.EuaEducators;
  let language = window.euaLanguageToggle.storedLanguage();
  let playing = "";   // lesson number whose video is open
  const open = new Set([0]);
  const $ = (id) => document.getElementById(id);

  function lessonRow(lesson, t) {
    const id = videoId(lesson.video);
    const text = lesson[language];
    const on = playing === lesson.n;
    const action = id
      ? `<button type="button" class="lesson-watch" data-watch="${lesson.n}" aria-expanded="${on}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>${on ? t.close : t.watch}</button>`
      : `<span class="lesson-soon">${t.soon}</span>`;
    const player = on ? `<div class="lesson-player"><div class="lesson-frame"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${t.playerTitle(text.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">${t.onYouTube}</a></div>` : "";
    return `<li class="lesson${id ? " is-ready" : ""}" id="lesson-${lesson.n.replace(".", "-")}">
      <span class="lesson-number"><span class="visually-hidden">${t.lesson} </span>${lesson.n}</span>
      <div class="lesson-text"><h4>${text.title}</h4><p><strong>${t.output}:</strong> ${text.output}</p></div>
      ${action}${player}
    </li>`;
  }

  function renderModules(t) {
    $("modules").innerHTML = modules.map((module, index) => {
      const ready = module.lessons.filter((lesson) => videoId(lesson.video)).length;
      const text = module[language];
      const shown = open.has(index);
      return `<section class="module${shown ? " is-open" : ""}">
        <h3><button type="button" class="module-toggle" data-module="${index}" aria-expanded="${shown}" aria-controls="module-${index}">
          <span class="module-number">${t.module} ${index + 1}</span>
          <span class="module-title">${text.title}</span>
          <span class="module-meta">${t.lessonCount(module.lessons.length)}${ready ? ` · <b>${t.ready(ready)}</b>` : ""}</span>
          <svg class="module-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </button></h3>
        <div class="module-body" id="module-${index}"${shown ? "" : " hidden"}><p class="module-copy">${text.copy}</p><ol class="lesson-list">${module.lessons.map((lesson) => lessonRow(lesson, t)).join("")}</ol></div>
      </section>`;
    }).join("");
  }

  function render() {
    const t = ui[language];
    const count = published();
    document.documentElement.lang = language;
    document.title = `${t.title} · ${t.brand}`;
    $("meta-description").content = t.intro;
    document.querySelectorAll("[data-copy]").forEach((el) => { if (typeof t[el.dataset.copy] === "string") el.innerHTML = t[el.dataset.copy]; });
    document.querySelectorAll("[data-copy-aria]").forEach((el) => el.setAttribute("aria-label", t[el.dataset.copyAria]));
    window.euaLanguageToggle.syncLanguageButtons(language);
    $("status-badge").textContent = count ? t.available(count) : t.comingSoon;
    $("lessons-copy").textContent = count ? t.lessonsSome : t.lessonsNone;
    $("facts").innerHTML = t.facts.map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join("");
    $("outcomes").innerHTML = t.outcomes.map((item) => `<li>${item}</li>`).join("");
    $("format-steps").innerHTML = t.format.map(([title, copy]) => `<li><h3>${title}</h3><p>${copy}</p></li>`).join("");
    $("tools").innerHTML = t.tools.map(([kind, names]) => `<div><dt>${kind}</dt><dd lang="en">${names}</dd></div>`).join("");
    renderModules(t);
  }

  $("modules").addEventListener("click", (event) => {
    const toggle = event.target.closest(".module-toggle");
    const watch = event.target.closest("[data-watch]");
    if (toggle) {
      const index = Number(toggle.dataset.module);
      if (open.has(index)) open.delete(index); else open.add(index);
      // Closing a module also stops a video playing inside it.
      if (!open.has(index) && modules[index].lessons.some((lesson) => lesson.n === playing)) playing = "";
      renderModules(ui[language]);
      document.querySelector(`[data-module="${index}"]`).focus();
    } else if (watch) {
      playing = playing === watch.dataset.watch ? "" : watch.dataset.watch;
      renderModules(ui[language]);
      const button = document.querySelector(`[data-watch="${watch.dataset.watch}"]`);
      button.focus({ preventScroll: true });
      if (playing) button.closest(".lesson").scrollIntoView({ block: "nearest" });
    }
  });

  window.euaLanguageToggle.bindLanguageToggle(() => language, (next) => { language = next; }, render);
  $("year").textContent = new Date().getFullYear();
  render();

  // A link such as ai-educators.html#lesson-1-2 opens that lesson's module.
  const target = location.hash.match(/^#lesson-(\d)-\d$/);
  if (target && modules[target[1] - 1]) { open.add(target[1] - 1); renderModules(ui[language]); document.querySelector(location.hash)?.scrollIntoView(); }

  const form = $("reminder-form");
  const status = $("form-status");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const trapped = Boolean(data.website);
    delete data.website;
    data.course_slug = "educators";
    status.className = "form-status";
    status.textContent = ui[language].saving;
    try {
      // Bots fill the hidden field; they get the thank-you but nothing is saved.
      if (!trapped) await window.EuaInterest.submit("/api/course-interest", data, { ...data, course: "AI for Educators", form_type: "Course reminder" });
      form.reset();
      form.classList.add("is-sent");
      status.className = "form-status success";
      status.textContent = ui[language].success;
    } catch (_error) {
      status.className = "form-status error";
      status.textContent = ui[language].error;
    }
  });
})();
