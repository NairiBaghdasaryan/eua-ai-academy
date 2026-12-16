/* programs.html: every in-person program as a PDF download. */
(function () {
  "use strict";
  const ui = {
    en: { skip: "Skip to content", brand: "EUA AI Academy", allCourses: "In-person courses", language: "Language", registerShort: "Register", back: "← In-person courses", title: "Download the programs", intro: "Full plans of our in-person courses, as PDF files.", weeks: "weeks", download: "Download", other: "", loadError: "The list could not be loaded. Please refresh the page." },
<<<<<<< HEAD
    hy: { skip: "Անցնել բովանդակությանը", brand: "ՀԵՀ ԱԲ ակադեմիա", allCourses: "Առկա դասընթացներ", language: "Լեզու", registerShort: "Գրանցվել", back: "← Առկա դասընթացներ", title: "Ներբեռնել ծրագրերը", intro: "Մեր առկա դասընթացների ամբողջական ծրագրերը՝ PDF ֆայլերով։", weeks: "շաբաթ", download: "Ներբեռնել", other: "Հայերեն տարբերակները պատրաստվում են։ Առայժմ հասանելի են անգլերեն ֆայլերը։", loadError: "Չհաջողվեց բեռնել ցանկը։ Թարմացրեք էջը։" }
=======
    hy: { skip: "Անցնել բովանդակությանը", brand: "ՀԵՀ ԱԲ ակադեմիա", allCourses: "Առկա դասընթացներ", language: "Լեզու", registerShort: "Գրանցվել", back: "← Առկա դասընթացներ", title: "Ներբեռնել ծրագրերը", intro: "Մեր առկա դասընթացների ամբողջական ծրագրերը՝ PDF ֆայլերով։", weeks: "շաբաթ", download: "Ներբեռնել", other: "", loadError: "Չհաջողվեց բեռնել ցանկը։ Թարմացրեք էջը։" }
>>>>>>> a35aa15 (Publish Armenian in-person programs on live site (HY JSON, PDFs, downloads).)
  };
  const { programs, art, url } = window.EuaInPerson;
  const names = { en: "English", hy: "Հայերեն" };
  let language = window.euaLanguageToggle.storedLanguage();
  let index = null;

  function render() {
    const t = ui[language];
    document.documentElement.lang = language;
    document.title = `${t.title} · ${t.brand}`;
    document.querySelectorAll("[data-copy]").forEach((el) => { if (t[el.dataset.copy]) el.textContent = t[el.dataset.copy]; });
    document.querySelectorAll("[data-copy-aria]").forEach((el) => el.setAttribute("aria-label", t[el.dataset.copyAria]));
    if (!index) return;
    let missing = false;
    document.getElementById("downloads").innerHTML = programs.map((program) => {
      const name = program[language];
      const files = program.weeks.flatMap((weeks) => {
        const langs = index[`${program.key}-${weeks}`].pdf;
        if (!langs.includes(language)) missing = true;
        // The visitor's own language comes first.
        return [...langs].sort((a, b) => (b === language) - (a === language)).map((lang) =>
          `<a href="assets/programs/EUA-AI-${program.key}-${weeks}-weeks-${lang}.pdf" download aria-label="${t.download}: ${name.title}, ${weeks} ${t.weeks}, PDF, ${names[lang]}"><span>${weeks} ${t.weeks} <span aria-hidden="true">↓</span></span><small lang="${lang}">${names[lang]}</small></a>`);
      }).join("");
      return `<li>${art(program.key, "")}<div><h2><a href="${url(program.key, program.weeks[0])}">${name.title}</a></h2><p>${name.audience}</p></div><div class="downloads-files">${files}</div></li>`;
    }).join("");
    document.getElementById("downloads-note").textContent = missing ? t.other : "";
  }

  window.euaLanguageToggle.bindLanguageToggle(() => language, (next) => { language = next; }, render);
  document.getElementById("year").textContent = new Date().getFullYear();
  render();
<<<<<<< HEAD
  fetch("content/in-person/index.json?v=20261216-ip1").then((r) => { if (!r.ok) throw new Error(); return r.json(); })
=======
  fetch("content/in-person/index.json?v=20261216-ip2").then((r) => { if (!r.ok) throw new Error(); return r.json(); })
>>>>>>> a35aa15 (Publish Armenian in-person programs on live site (HY JSON, PDFs, downloads).)
    .then((data) => { index = data; render(); })
    .catch(() => { document.getElementById("downloads-note").textContent = ui[language].loadError; });
})();
