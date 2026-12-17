/* mba-ai.html — one-year MBA program overview (content from content/mba-ai/). */
(function () {
  "use strict";
  const CACHE = "?v=20261217-mba2";
  const factLabels = {
    en: { Duration: "Duration", Curriculum: "Curriculum", Choice: "Student pathway", Workload: "Total workload" },
    hy: { Duration: "Տևողություն", Curriculum: "Ուսումնական պլան", Choice: "Ուսանողի ուղի", Workload: "Ընդհանուր բեռ" }
  };
  const ui = {
    en: {
      skip: "Skip to content", brand: "EUA AI Academy", back: "← Home", eyebrow: "Graduate program at EUA",
      factsLabel: "At a glance", overview: "Program overview", curriculum: "Course sequence", download: "Download full proposal (PDF)",
      register: "Register interest", audience: "Who it prepares",
      langNote: "Armenian UI is available; switch language above for Հայերեն PDF and course text."
    },
    hy: {
      skip: "Անցնել բովանդակությանը", brand: "ՀԵՀ ԱԲ ակադեմիա", back: "← Գլխավոր", eyebrow: "Մագիստրոսական ծրագիր ՀԵՀ-ում",
      factsLabel: "Կարճ համառոտում", overview: "Ծրագրի նկարագիր", curriculum: "Դասընթացների հերթականություն", download: "Ներբեռնել ամբողջական առաջարկը (PDF)",
      register: "Գրանցել հետաքրքրությունը", audience: "Ում է նախատեսված",
      langNote: ""
    }
  };
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  let language = window.euaLanguageToggle.storedLanguage();
  let contentLang = "en";
  const bundles = { en: null, hy: null };

  function render(data) {
    const t = ui[language];
    const promo = window.EuaMba[language];
    document.documentElement.lang = language;
    document.title = `${promo.title} · ${t.brand}`;
    $("meta-description").content = promo.summary;
    document.querySelectorAll("[data-copy]").forEach((el) => {
      const val = t[el.dataset.copy];
      if (val) el.textContent = val;
    });
    document.querySelectorAll("[data-copy-aria]").forEach((el) => el.setAttribute("aria-label", t[el.dataset.copyAria]));
    window.euaLanguageToggle.syncLanguageButtons(language);
    $("mba-title").textContent = data.title || promo.title;
    $("mba-subtitle").textContent = data.subtitle || promo.subtitle;
    $("mba-intro").textContent = data.intro;
    $("mba-audience").textContent = promo.audience;
    $("mba-art").innerHTML = window.EuaMba.art.replace('class="program-art"', 'class="hero-line-art"');
    const note = t.langNote;
    $("mba-lang-note").hidden = !note;
    $("mba-lang-note").textContent = note;
    const labels = factLabels[language];
    $("mba-facts").innerHTML = Object.entries(data.facts).map(([key, val]) =>
      `<div><strong>${esc(labels[key] || key)}</strong><span>${esc(val)}</span></div>`).join("");
    $("mba-sections").innerHTML = data.sections.map((section) =>
      `<article class="mba-block"><h2>${esc(section.title)}</h2>${section.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}</article>`).join("");
    $("mba-courses").innerHTML = `<ol>${data.courses.map((c) => `<li><strong>${esc(c.title)}</strong><p>${esc(c.summary)}</p></li>`).join("")}</ol>`;
    const pdf = window.EuaMba.pdf[contentLang];
    ["mba-pdf-top", "mba-pdf-bottom"].forEach((id) => {
      const link = $(id);
      link.href = pdf;
      link.download = "";
      link.textContent = t.download;
    });
    $("program-body").lang = contentLang;
    $("program-body").hidden = false;
  }

  async function ensureBundle(lang) {
    if (bundles[lang]) return bundles[lang];
    const data = await fetch(`content/mba-ai/${lang}.json${CACHE}`).then((r) => { if (!r.ok) throw new Error(lang); return r.json(); });
    bundles[lang] = data;
    return data;
  }

  async function show() {
    const mine = language;
    const want = language === "hy" ? "hy" : "en";
    try {
      const data = await ensureBundle(want);
      if (mine !== language) return;
      contentLang = want;
      render(data);
    } catch (_error) {
      if (want !== "en") {
        const data = await ensureBundle("en");
        if (mine !== language) return;
        contentLang = "en";
        render(data);
        return;
      }
      $("program-body").hidden = true;
    }
  }

  window.euaLanguageToggle.bindLanguageToggle(() => language, (next) => { language = next; }, show);
  document.getElementById("year").textContent = new Date().getFullYear();
  show();

  const form = $("inperson-form");
  if (form) {
    const status = $("form-status");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      const trapped = Boolean(payload.website);
      payload.course_slug = "mba-ai";
      delete payload.website;
      const button = form.querySelector("button[type=submit]");
      button.disabled = true;
      status.className = "form-status";
      status.textContent = language === "hy" ? "Ուղարկվում է…" : "Sending…";
      try {
        const note = [payload.role && `Role: ${payload.role}`, payload.message].filter(Boolean).join(" | ");
        const course = "MBA in Artificial Intelligence — 12 months";
        if (!trapped) await window.EuaInterest.submit("/api/in-person-interest", payload, { ...payload, message: note, course, form_type: "MBA registration" });
        form.reset();
        form.classList.add("is-sent");
        status.className = "form-status success";
        status.textContent = language === "hy" ? "Շնորհակալություն։ Կկապնվենք ձեզ հետ։" : "Thank you. We will be in touch.";
      } catch (_error) {
        status.className = "form-status error";
        status.textContent = language === "hy" ? "Չհաջողվեց։ Փորձեք կրկին կամ գրեք info@eua.am" : "Could not send. Try again or email info@eua.am.";
      } finally {
        button.disabled = false;
      }
    });
  }
})();