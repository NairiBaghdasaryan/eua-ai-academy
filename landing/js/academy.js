(function () {
  "use strict";
  const copy = {
    en: {
      brand: "EUA AI Academy",
      skip: "Skip to content", navCourses: "Online<span class=\"nav-long\"> AI courses</span>", navInPerson: "In-person<span class=\"nav-long\"> courses</span>", navAbout: "About", login: "Log in", languageLabel: "Language selection",
      heroEyebrow: "European University of Armenia", heroTitle: "AI learning,<br><em>built around you.</em>",
      heroCopy: "Practical courses for the way you study, teach, and serve.", explore: "Explore courses <span aria-hidden=\"true\">↓</span>",
      coursesEyebrow: "Learn online", coursesTitle: "Online AI courses.", coursesSubtitle: "Choose your path.", explorersCopy: "An Armenian video course on understanding, using, and checking AI.",
      available: "Enrollment open", comingSoon: "Coming soon", lessonsAvailable: (n) => n === 1 ? "1 lesson available" : `${n} lessons available`,
      explorersTitle: "AI Explorers",
      studentsTitle: "AI for Students", studentsCopy: "Study smarter. Research better. Create responsibly.",
      educatorsTitle: "AI for Educators", educatorsCopy: "Short video lessons for university teachers: one everyday task at a time.",
      governmentTitle: "AI for Public Sector & Governance", governmentCopy: "Use AI with confidence, care, and public purpose.",
      aboutEyebrow: "EUA AI Academy", aboutTitle: "Human judgment first.", aboutCopy: "Learn by doing, questioning, and applying AI to real work.",
      contact: "Contact us <span aria-hidden=\"true\">↗</span>",
      contactEyebrow: "Get in touch", contactTitle: "Contact EUA AI Academy",
      contactLead: "Write to us and we will get back to you.",
      contactName: "Full name", contactEmail: "Email", contactMessage: "Message",
      contactSubmit: "Submit", contactSuccess: "Thank you. Your message was sent.",
      contactRequired: "Please fill in all fields.", contactInvalidEmail: "Enter a valid email address.",
      contactFailed: "Could not send. Please try again.",
      myAcademy: "My academy", admin: "Admin",
      offlineEyebrow: "Learn at EUA", offlineTitle: "In-person courses.", offlineIntro: "Two sessions a week, two hours each. No programming experience is required.",
      weeksOf: (n) => `${n} weeks`,
      mbaEyebrow: "Graduate program", mbaPdf: "Download proposal (PDF)"
    },
    hy: {
      brand: "ՀԵՀ ԱԲ ակադեմիա",
      skip: "Անցնել բովանդակությանը", navCourses: "Առցանց<span class=\"nav-long\"> ԱԲ դասընթացներ</span>", navInPerson: "Առկա<span class=\"nav-long\"> դասընթացներ</span>", navAbout: "Մեր մասին", login: "Մուտք", languageLabel: "Լեզվի ընտրություն",
      heroEyebrow: "Հայաստանի Եվրոպական Համալսարան", heroTitle: "ԱԲ կրթություն՝<br><em>ձեզ համար։</em>",
      heroCopy: "Սովորեք կիրառել ԱԲ-ը ձեր ուսման, դասավանդման և աշխատանքի մեջ։", explore: "Տեսնել դասընթացները <span aria-hidden=\"true\">↓</span>",
      coursesEyebrow: "Սովորեք առցանց", coursesTitle: "Առցանց ԱԲ դասընթացներ։", coursesSubtitle: "Ընտրեք ձեր ուղին։", explorersCopy: "Հայերեն տեսադասընթաց՝ ԱԲ-ը հասկանալ, կիրառել և ստուգել։",
      available: "Գրանցումը բաց է", comingSoon: "Շուտով", lessonsAvailable: (n) => `Հասանելի է ${n} դաս`,
      explorersTitle: "ԱԲ բացահայտողներ",
      studentsTitle: "ԱԲ ուսանողների համար", studentsCopy: "Սովորել, հետազոտել և ստեղծել պատասխանատու կերպով։",
      educatorsTitle: "ԱԲ դասավանդողների համար", educatorsCopy: "Կարճ տեսադասեր բուհերի դասախոսների համար՝ ամեն դասում մեկ առօրյա առաջադրանք։",
      governmentTitle: "ԱԲ-ը հանրային կառավարման և պետական հատվածի համար", governmentCopy: "ԱԲ-ը կիրառել վստահ, հոգատար և հանրային նպատակով։",
      aboutEyebrow: "ՀԵՀ ԱԲ ակադեմիա", aboutTitle: "Նախ՝ մարդկային դատողությունը։", aboutCopy: "Սովորեք գործելով, հարցադրելով և ԱԲ-ը կիրառելով իրական աշխատանքում։",
      contact: "Կապվել մեզ հետ <span aria-hidden=\"true\">↗</span>",
      contactEyebrow: "Կապ", contactTitle: "Կապ ՀԵՀ ԱԲ ակադեմիայի հետ",
      contactLead: "Գրեք մեզ, և մենք կպատասխանենք։",
      contactName: "Անուն ազգանուն", contactEmail: "Էլ. փոստ", contactMessage: "Հաղորդագրություն",
      contactSubmit: "Ուղարկել", contactSuccess: "Շնորհակալություն։ Ձեր հաղորդագրությունն ուղարկված է։",
      contactRequired: "Խնդրում ենք լրացնել բոլոր դաշտերը։", contactInvalidEmail: "Մուտքագրեք վավեր էլ. փոստ։",
      contactFailed: "Չհաջողվեց ուղարկել։ Փորձեք կրկին։",
      myAcademy: "Իմ ակադեմիան", admin: "Կառավարում",
      offlineEyebrow: "Սովորեք ՀԵՀ-ում", offlineTitle: "Առկա դասընթացներ։", offlineIntro: "Շաբաթական երկու հանդիպում՝ երկուական ժամ։ Ծրագրավորման փորձ անհրաժեշտ չէ։",
      weeksOf: (n) => `${n} շաբաթ`,
      mbaEyebrow: "Մագիստրոսական ծրագիր", mbaPdf: "Ներբեռնել առաջարկը (PDF)"
    }
  };

  let language = localStorage.getItem("eua-ai-language") === "en" ? "en" : "hy";

  function t(key) {
    return copy[language][key] || copy.en[key] || key;
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-copy]").forEach((element) => {
      const value = copy[language][element.dataset.copy];
      if (value) element.innerHTML = value;
    });
    document.querySelectorAll("[data-copy-aria]").forEach((element) => {
      const value = copy[language][element.dataset.copyAria];
      if (value) element.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-language]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
    renderPrograms();
    renderEducatorsStatus();
    renderMbaSpotlight();
  }

  function renderMbaSpotlight() {
    const box = document.getElementById("mba-spotlight");
    const mba = window.EuaMba;
    if (!box || !mba) return;
    const text = copy[language];
    const promo = mba[language];
    box.innerHTML = `<article class="program-card program-card-main mba-card">
      <div>
        <p class="eyebrow mba-eyebrow">${text.mbaEyebrow}</p>
        <h2>${promo.title}</h2>
        <p class="program-for">${promo.subtitle}</p>
        <p>${promo.summary}</p>
        <p class="program-for">${promo.audience}</p>
        <div class="program-lengths">
          <a class="program-length" href="${mba.page}">${promo.cta}<span aria-hidden="true">→</span></a>
          <a class="program-length program-length-muted" href="${mba.pdf[language]}" download>${text.mbaPdf}<span aria-hidden="true">↓</span></a>
        </div>
      </div>
      ${mba.art}
    </article>`;
  }

  // The educators card says how many lessons are out once the first is published.
  function renderEducatorsStatus() {
    const status = document.getElementById("educators-status");
    if (!status || !educatorsPublished) return;
    status.textContent = copy[language].lessonsAvailable(educatorsPublished);
    status.classList.add("catalog-status-open");
  }
  var educatorsPublished = 0;
  fetch("content/educators/video-program.json?v=20261221-ed2")
    .then((response) => (response.ok ? response.json() : null))
    .then((program) => {
      educatorsPublished = (program?.modules || []).reduce((n, m) => n + m.lessons.filter((l) => String(l.youtube || "").trim()).length, 0);
      renderEducatorsStatus();
    })
    .catch(() => { /* the card keeps "Coming soon" */ });

  function renderPrograms() {
    const box = document.getElementById("program-cards");
    const { programs, art, url } = window.EuaInPerson || {};
    if (!box || !programs) return;
    const text = copy[language];
    box.innerHTML = programs.map((program) => {
      const name = program[language];
      const links = program.weeks.map((n) => `<a class="program-length" href="${url(program.key, n)}" aria-label="${name.title}, ${text.weeksOf(n)}">${text.weeksOf(n)}<span aria-hidden="true">→</span></a>`).join("");
      return `<article class="program-card${program.weeks.length === 1 ? " program-card-main" : ""}">
        <div><h3>${name.title}</h3><p class="program-for">${name.audience}</p><p>${name.summary}</p><div class="program-lengths">${links}</div></div>
        ${art(program.key, "program-art")}
      </article>`;
    }).join("");
  }

  document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => {
    language = button.dataset.language;
    localStorage.setItem("eua-ai-language", language);
    applyLanguage();
  }));
  const siteHeader = document.querySelector(".site-header");
  const markScrolled = () => siteHeader?.classList.toggle("is-scrolled", window.scrollY > 24);
  window.addEventListener("scroll", markScrolled, { passive: true });
  markScrolled();
  document.getElementById("year").textContent = new Date().getFullYear();
  applyLanguage();
  document.querySelectorAll("[data-placeholder-link]").forEach((link) => link.addEventListener("click", (event) => event.preventDefault()));

  const contactBtn = document.getElementById("contact-btn");
  const contactModal = document.getElementById("contact-modal");
  const contactClose = document.getElementById("contact-modal-close");
  const contactForm = document.getElementById("contact-form");
  const contactError = document.getElementById("contact-error");
  const contactToast = document.getElementById("contact-toast");
  const contactSubmit = document.getElementById("contact-submit");

  function openContactModal(event) {
    event.preventDefault();
    contactModal?.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    contactError?.classList.add("hidden");
    contactToast?.classList.add("hidden");
    document.getElementById("contact-name")?.focus();
  }

  function closeContactModal() {
    contactModal?.classList.add("hidden");
    document.body.style.overflow = "";
    contactError?.classList.add("hidden");
    contactToast?.classList.add("hidden");
  }

  function showError(message) {
    if (!contactError) return;
    contactError.textContent = message;
    contactError.classList.remove("hidden");
    contactToast?.classList.add("hidden");
  }

  contactBtn?.addEventListener("click", openContactModal);
  contactClose?.addEventListener("click", closeContactModal);
  contactModal?.addEventListener("click", (event) => {
    if (event.target === contactModal) closeContactModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeContactModal();
  });

  contactForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = document.getElementById("contact-name")?.value.trim() || "";
    const email = document.getElementById("contact-email")?.value.trim() || "";
    const message = document.getElementById("contact-message")?.value.trim() || "";

    if (!name || !email || !message) {
      showError(t("contactRequired"));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError(t("contactInvalidEmail"));
      return;
    }

    contactSubmit.disabled = true;
    contactError?.classList.add("hidden");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        contactForm.reset();
        contactToast?.classList.remove("hidden");
        setTimeout(closeContactModal, 1800);
        return;
      }

      const data = await response.json().catch(() => null);
      if (data?.error) {
        showError(data.error);
        return;
      }

      // Static hosts (e.g. GitHub Pages) have no API — open email client instead.
      const subject = encodeURIComponent("EUA AI Academy contact");
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:info@eua.am?subject=${subject}&body=${body}`;
      contactForm.reset();
      contactToast?.classList.remove("hidden");
      setTimeout(closeContactModal, 1200);
    } catch (error) {
      const subject = encodeURIComponent("EUA AI Academy contact");
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:info@eua.am?subject=${subject}&body=${body}`;
      contactForm.reset();
      contactToast?.classList.remove("hidden");
      setTimeout(closeContactModal, 1200);
    } finally {
      contactSubmit.disabled = false;
    }
  });

  fetch("/api/auth/me", { credentials: "same-origin" })
    .then((response) => response.json())
    .then(({ user }) => {
      if (!user) return;
      const accountLink = document.getElementById("account-link");
      accountLink.href = user.role === "admin" ? "/admin.html" : "/dashboard.html";
      accountLink.dataset.copy = user.role === "admin" ? "admin" : "myAcademy";
      applyLanguage();
    })
    .catch(() => {});
})();
