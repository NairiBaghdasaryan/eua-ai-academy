/* One page for every in-person program: in-person.html?program=education&weeks=12 */
(function () {
  "use strict";
  const DATA = "content/in-person/";
<<<<<<< HEAD
  const VERSION = "?v=20261216-ip1";
=======
  const VERSION = "?v=20261216-ip2";
>>>>>>> a35aa15 (Publish Armenian in-person programs on live site (HY JSON, PDFs, downloads).)
  const ui = {
    en: {
      skip: "Skip to content", brand: "EUA AI Academy", allCourses: "In-person courses", language: "Language", registerShort: "Register", back: "← In-person courses",
      eyebrow: "In-person course at EUA", lengthLabel: "Course length", factsLabel: "Course format", registerTop: "Register <span aria-hidden=\"true\">↓</span>", pdf: "Download the program (PDF)",
      weeksOf: (n) => `${n} weeks`, weeks: "weeks", sessions: "in-person sessions", hours: "hours in class", rhythm: "sessions a week, 2 hours each",
      projectEyebrow: "Your project", projectTitle: "What you will work on", forWhom: "Who it is for", outcomesEyebrow: "What you will learn to do",
      roadmapEyebrow: "Roadmap", roadmapTitle: (n) => `Your ${n} weeks, step by step`, roadmapCopy: "Choose a week to see its two sessions and what you will have finished by the end.",
      week: "Week", session: "Session", topics: "Topics", activity: "In the workshop", portfolio: "For your portfolio", more: "Learning goals and session plan", finish: "Certificate of Completion", finishCopy: "Awarded at the end of the course",
      phases: [["Weeks 1–4", "Foundations in your field"], ["Weeks 5–8", "Build a prototype"], ["Weeks 9–12", "Connect, test and present"]],
      toolsEyebrow: "Tools", toolsTitle: "Tools and project milestones", checked: "How you will check it",
      needTitle: "What you need", resourcesTitle: "What you receive", certificateTitle: "Certificate",
      compareTitle: "4 weeks or 12 weeks?", compareNote: "The 4-week and 12-week courses have separate groups and separate dates, so it is not possible to move from one into the other. Please register for the length that suits you.",
      compare: { 4: ["For a first practical result", "You learn the essentials of working with AI and finish one small project from your field."], 12: ["For a deeper program", "You cover the essentials, then build your own AI assistant, automate tasks and test a working prototype."] },
      current: "You are viewing this program", view: "View this program",
      registerEyebrow: "Registration", registerTitle: "Register for the upcoming cohort.", registerCopy: "Dates will be announced later. Register now and we will write to you as soon as the dates for your program are set. We use your details only for this.",
      program: "Program *", firstName: "First name *", lastName: "Last name *", email: "Email *", phone: "Phone", role: "Job or field of study", message: "Question or comment", submit: "Register for the upcoming cohort",
      saving: "Sending your registration…", success: "Thank you! You are registered. We will write to you when the dates are announced.", error: "We could not send your registration. Please try again.",
      notice: "This program is currently available in Armenian only.", loadError: "The program could not be loaded. Please refresh the page."
    },
    hy: {
      skip: "Անցնել բովանդակությանը", brand: "ՀԵՀ ԱԲ ակադեմիա", allCourses: "Առկա դասընթացներ", language: "Լեզու", registerShort: "Գրանցվել", back: "← Առկա դասընթացներ",
      eyebrow: "Առկա դասընթաց ՀԵՀ-ում", lengthLabel: "Դասընթացի տևողությունը", factsLabel: "Դասընթացի ձևաչափը", registerTop: "Գրանցվել <span aria-hidden=\"true\">↓</span>", pdf: "Ներբեռնել ծրագիրը (PDF)",
      weeksOf: (n) => `${n} շաբաթ`, weeks: "շաբաթ", sessions: "առկա հանդիպում", hours: "լսարանային ժամ", rhythm: "հանդիպում շաբաթական՝ 2-ական ժամ",
      projectEyebrow: "Ձեր նախագիծը", projectTitle: "Ինչի վրա եք աշխատելու", forWhom: "Ում համար է", outcomesEyebrow: "Ինչ կսովորեք անել",
      roadmapEyebrow: "Ուսումնական ուղին", roadmapTitle: (n) => `Ձեր ${n} շաբաթը՝ քայլ առ քայլ`, roadmapCopy: "Ընտրեք շաբաթը՝ տեսնելու դրա երկու հանդիպումները և այն, ինչ պատրաստ կունենաք վերջում։",
      week: "Շաբաթ", session: "Հանդիպում", topics: "Թեմաներ", activity: "Գործնական աշխատանք", portfolio: "Ձեր պորտֆոլիոյի համար", more: "Ուսումնական նպատակներ և հանդիպման պլան", finish: "Ավարտական հավաստագիր", finishCopy: "Տրվում է դասընթացի ավարտին",
      phases: [["Շաբաթ 1–4", "Հիմունքներ՝ ձեր ոլորտի օրինակներով"], ["Շաբաթ 5–8", "Նախատիպի ստեղծում"], ["Շաբաթ 9–12", "Միացում, փորձարկում և ներկայացում"]],
      toolsEyebrow: "Գործիքներ", toolsTitle: "Գործիքներ և նախագծի փուլեր", checked: "Ինչպես կստուգեք",
      needTitle: "Ինչ է անհրաժեշտ", resourcesTitle: "Ինչ կստանաք", certificateTitle: "Հավաստագիր",
      compareTitle: "4 շաբա՞թ, թե՞ 12", compareNote: "4 և 12 շաբաթ տևողությամբ դասընթացներն ունեն տարբեր խմբեր և տարբեր ժամկետներ, ուստի մեկից մյուսը տեղափոխվել հնարավոր չէ։ Գրանցվեք ձեզ հարմար տևողությամբ դասընթացին։",
      compare: { 4: ["Առաջին գործնական արդյունքի համար", "Կսովորեք ԱԲ-ի հետ աշխատանքի հիմունքները և կավարտեք մեկ փոքր նախագիծ ձեր ոլորտից։"], 12: ["Ավելի խորացված ծրագիր", "Կյուրացնեք հիմունքները, ապա կստեղծեք ձեր ԱԲ օգնականը, կավտոմատացնեք առաջադրանքներ և կփորձարկեք աշխատող նախատիպ։"] },
      current: "Դուք դիտում եք այս ծրագիրը", view: "Դիտել այս ծրագիրը",
      registerEyebrow: "Գրանցում", registerTitle: "Գրանցվեք առաջիկա խմբում։", registerCopy: "Ժամկետները կհայտարարվեն ավելի ուշ։ Գրանցվեք հիմա, և մենք կգրենք ձեզ, հենց որ ձեր ընտրած ծրագրի ժամկետները հայտնի լինեն։ Ձեր տվյալները կօգտագործենք միայն այս նպատակով։",
      program: "Ծրագիր *", firstName: "Անուն *", lastName: "Ազգանուն *", email: "Էլ. փոստ *", phone: "Հեռախոս", role: "Աշխատանք կամ ուսման ոլորտ", message: "Հարց կամ մեկնաբանություն", submit: "Գրանցվել առաջիկա խմբում",
      saving: "Ուղարկում ենք ձեր գրանցումը…", success: "Շնորհակալությո՛ւն։ Դուք գրանցված եք։ Կգրենք ձեզ, երբ ժամկետները հայտարարվեն։", error: "Չհաջողվեց ուղարկել գրանցումը։ Փորձեք կրկին։",
      notice: "Այս ծրագրի հայերեն տարբերակը պատրաստվում է։ Առայժմ մանրամասները ներկայացված են անգլերեն։", loadError: "Չհաջողվեց բեռնել ծրագիրը։ Թարմացրեք էջը։"
    }
  };

  const { programs, art, url } = window.EuaInPerson;
  const params = new URLSearchParams(location.search);
  const program = programs.find((p) => p.key === params.get("program")) || programs[0];
  const weeks = program.weeks.includes(Number(params.get("weeks"))) ? Number(params.get("weeks")) : program.weeks[0];
  const id = `${program.key}-${weeks}`;
  let language = window.euaLanguageToggle.storedLanguage();
  let openWeek = 1;
  let index = null;
  let turn = 0;
  const $ = (name) => document.getElementById(name);
  const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const list = (items) => items.map((x) => `<li>${esc(x)}</li>`).join("");
  const json = (file) => fetch(DATA + file + VERSION).then((r) => { if (!r.ok) throw new Error(file); return r.json(); });

  // Labels follow the page language; the course text may still be in the other one.
  function sessionCard(day, number, t) {
    const label = (tag, text) => `<${tag} lang="${language}">${text}</${tag}>`;
    return `<article class="session">
      <p class="session-number" lang="${language}">${t.session} ${number}</p>
      <h4>${esc(day.title)}</h4>
      ${label("h5", t.topics)}<ul>${list(day.topics)}</ul>
      ${label("h5", t.activity)}<p>${esc(day.activity)}</p>
      <p class="session-portfolio">${label("strong", t.portfolio)}${esc(day.portfolio)}</p>
      <details>${label("summary", t.more)}<ul>${list(day.learn)}</ul><table>${day.schedule.map(([time, what]) => `<tr><th scope="row">${esc(time)}</th><td>${esc(what)}</td></tr>`).join("")}</table></details>
    </article>`;
  }

  function roadmap(data, t, lang) {
    const groups = weeks === 12 ? [0, 1, 2] : [0];
    $("roadmap-body").innerHTML = groups.map((g) => {
      const cells = [1, 2, 3, 4].map((k) => {
        const w = g * 4 + k;
        const pair = [data.days[w * 2 - 2], data.days[w * 2 - 1]];
        return `<button type="button" class="week" data-week="${w}" aria-expanded="false" aria-controls="week-${w}">
          <span class="week-node" aria-hidden="true">${w}</span>
          <span class="week-text"><span class="week-label">${t.week} ${w}</span><span class="week-topics" lang="${lang}"><span>${esc(pair[0].title)}</span><span>${esc(pair[1].title)}</span></span></span>
        </button>
        <div class="week-panel" id="week-${w}" lang="${lang}" hidden>${sessionCard(pair[0], w * 2 - 1, t)}${sessionCard(pair[1], w * 2, t)}</div>`;
      }).join("");
      const phase = weeks === 12 ? `<h3 class="phase"><span>${t.phases[g][0]}</span>${t.phases[g][1]}</h3>` : "";
      return `${phase}<div class="weeks">${cells}</div>`;
    }).join("") + `<div class="roadmap-finish"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><div><strong>${t.finish}</strong><span>${t.finishCopy}</span></div></div>`;
    showWeek(openWeek);
  }

  function showWeek(week) {
    openWeek = week;
    document.querySelectorAll(".week").forEach((button) => {
      const w = Number(button.dataset.week);
      button.setAttribute("aria-expanded", String(w === week));
      button.classList.toggle("is-reached", w <= week);
      $(`week-${w}`).hidden = w !== week;
    });
  }

  function pdfLinks(t) {
    const langs = (index && index[id].pdf) || [];
    const lang = langs.includes(language) ? language : langs[0];
    ["pdf-top", "pdf-bottom"].forEach((name) => {
      const link = $(name);
      link.hidden = !lang;
      if (!lang) return;
      link.href = `assets/programs/EUA-AI-${id}-weeks-${lang}.pdf`;
      link.textContent = t.pdf + (lang === language ? "" : ` · ${lang === "en" ? "EN" : "ՀՅ"}`);
    });
  }

  function staticText(t) {
    const name = program[language];
    document.documentElement.lang = language;
    document.title = `${name.title} · ${t.weeksOf(weeks)} · ${t.brand}`;
    $("meta-description").content = `${name.title}. ${name.summary}`;
    document.querySelectorAll("[data-copy]").forEach((el) => { if (typeof t[el.dataset.copy] === "string") el.innerHTML = t[el.dataset.copy]; });
    document.querySelectorAll("[data-copy-aria]").forEach((el) => el.setAttribute("aria-label", t[el.dataset.copyAria]));
    window.euaLanguageToggle.syncLanguageButtons(language);
    $("program-title").textContent = name.title;
    $("program-art").innerHTML = art(program.key, "hero-line-art");
    $("program-facts").innerHTML = [[weeks, t.weeks], [weeks * 2, t.sessions], [weeks * 4, t.hours], [2, t.rhythm]].map(([n, label]) => `<div><strong>${n}</strong><span>${label}</span></div>`).join("");
    $("roadmap-title").textContent = t.roadmapTitle(weeks);
    const both = program.weeks.length > 1;
    $("length-switch").hidden = !both;
    $("compare").hidden = !both;
    if (both) {
      $("length-switch").innerHTML = program.weeks.map((n) => `<a href="${url(program.key, n)}"${n === weeks ? ' aria-current="page"' : ""}>${t.weeksOf(n)}</a>`).join("");
      $("compare-grid").innerHTML = program.weeks.map((n) => `<div class="compare-card${n === weeks ? " is-current" : ""}"><p class="compare-length">${t.weeksOf(n)}</p><h3>${t.compare[n][0]}</h3><p>${t.compare[n][1]}</p><p class="compare-facts">${n * 2} ${t.sessions} · ${n * 4} ${t.hours}</p>${n === weeks ? `<span class="compare-current">${t.current}</span>` : `<a href="${url(program.key, n)}">${t.view} →</a>`}</div>`).join("");
    }
    const chosen = $("program").value || id;
    $("program").innerHTML = programs.flatMap((p) => p.weeks.map((n) => `<option value="${p.key}-${n}">${esc(p[language].title)} – ${t.weeksOf(n)}</option>`)).join("");
    $("program").value = chosen;
    pdfLinks(t);
  }

  async function render() {
    const t = ui[language];
    const mine = ++turn;
    staticText(t);
    try {
      index = index || await json("index.json");
      const lang = index[id].content.includes(language) ? language : index[id].content[0];
      const data = await json(`${id}.${lang}.json`);
      if (mine !== turn) return; // the language changed while loading
      pdfLinks(t);
      $("program-notice").hidden = lang === language;
      $("program-notice").textContent = lang === language ? "" : t.notice;
      const put = (name, html) => { $(name).lang = lang; $(name).innerHTML = html; };
      put("program-intro", esc(data.intro));
      put("program-project", esc(data.project));
      put("program-audience", esc(data.facts[5][1]));
      put("program-outcomes", list(data.outcomes));
      put("program-needs", list(data.needs));
      put("program-resources", list(data.resources));
      put("program-certificate", esc(data.certificate));
      $("tools-section").hidden = !data.tools;
      if (data.tools) put("program-tools", data.tools.map(([tool, work, check]) => `<article><h3>${esc(tool)}</h3><p>${esc(work)}</p><p class="milestone-check"><strong lang="${language}">${t.checked}</strong>${esc(check)}</p></article>`).join(""));
      roadmap(data, t, lang);
      $("program-body").hidden = false;
    } catch (_error) {
      if (mine !== turn) return;
      $("program-notice").hidden = false;
      $("program-notice").textContent = t.loadError;
    }
  }

  $("roadmap-body").addEventListener("click", (event) => {
    const button = event.target.closest(".week");
    if (!button) return;
    const week = Number(button.dataset.week);
    showWeek(week === openWeek ? 0 : week);
    // Closing an earlier panel can push the chosen week off a phone screen.
    if (button.getBoundingClientRect().top < 80) button.scrollIntoView({ block: "start" });
  });
  window.euaLanguageToggle.bindLanguageToggle(() => language, (next) => { language = next; }, render);
  $("year").textContent = new Date().getFullYear();
  render();

  const form = $("inperson-form");
  const status = $("form-status");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const trapped = Boolean(data.website);
    const [key, length] = data.program.split("-");
    data.course_slug = data.program;
    delete data.website;
    delete data.program;
    const button = form.querySelector("button[type=submit]");
    button.disabled = true;
    status.className = "form-status";
    status.textContent = ui[language].saving;
    try {
      // The sheet has no column for job or field, so it travels in the message.
      const note = [data.role && `Role: ${data.role}`, data.message].filter(Boolean).join(" | ");
      const course = `${programs.find((p) => p.key === key).en.title} - ${length} weeks`;
      if (!trapped) await window.EuaInterest.submit("/api/in-person-interest", data, { ...data, message: note, course, form_type: "In-person registration" });
      form.reset();
      form.classList.add("is-sent");
      status.className = "form-status success";
      status.textContent = ui[language].success;
    } catch (_error) {
      status.className = "form-status error";
      status.textContent = ui[language].error;
    } finally {
      button.disabled = false;
    }
  });
})();
