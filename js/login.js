(function () {
  "use strict";

  let language = localStorage.getItem("eua-ai-language") === "en" ? "en" : "hy";
  let mode = "login";
  const EXPLORERS = "ai-explorers";
  const copy = {
    en: {
      skip: "Skip to log in",
      languageLabel: "Language selection",
      academyName: "EUA AI Academy",
      initiative: "An initiative of the European University of Armenia",
      back: "← Back to site",
      asideEyebrow: "EUA AI Academy",
      motto: "Human judgment first.",
      asideLead: "Learn how AI works, use it for real tasks, and keep people responsible for the result — in English and Armenian.",
      missionLabel: "Mission",
      missionTitle: "Make responsible AI capability practical and accessible across Armenia.",
      visionLabel: "Vision",
      visionTitle: "An Armenia where AI strengthens human judgment, opportunity, and progress.",
      belief: "AI should expand human capability — not replace responsibility.",
      formEyebrow: "My academy",
      title: "Log in",
      titleRegister: "Create your account",
      lead: "Sign in with the email and password you used when registering.",
      leadRegister: "Register with your name and email. On the next page, enter your promo code to unlock AI Explorers.",
      email: "Email",
      emailRequired: "Email",
      emailPlaceholder: "name@example.com",
      password: "Password",
      show: "Show", hide: "Hide", loginSubmit: "Log in",
      demoHint: "Preview only: add ?demo=1 to the URL on the static preview site.",
      requiredLogin: "Enter your email and password.",
      requiredRegister: "Fill in name, email, and a password of at least 6 characters.",
      promoIssued: "Your personal promo code (save it):",
      promoNext: "On the next page, enter this code to unlock AI Explorers.",
      login: "Continue to academy",
      loginLink: "Log in",
      noAccount: "Need an account?",
      register: "Register",
      firstName: "First name",
      lastName: "Last name",
      newPassword: "Password (min 6 characters)",
      create: "Create account",
      haveAccount: "Already have an account?",
      failed: "Request failed",
      tooMany: "Too many attempts. Please wait a few minutes and try again.",
      offline: "Opening the shared demo…"
    },
    hy: {
      skip: "Անցնել մուտքին",
      languageLabel: "Լեզվի ընտրություն",
      academyName: "ՀԵՀ ԱԲ ակադեմիա",
      initiative: "Հայաստանի Եվրոպական համալսարանի նախաձեռնություն",
      back: "← Վերադառնալ կայք",
      asideEyebrow: "ՀԵՀ ԱԲ ակադեմիա",
      motto: "Մարդկային դատողությունն առաջնային է։",
      asideLead: "Սովորեք՝ ինչպես է աշխատում ԱԲ-ը, կիրառեք այն իրական առաջադրանքներում և պահպանեք մարդկային պատասխանատվությունը՝ հայերեն և անգլերեն։",
      missionLabel: "Առաքելություն",
      missionTitle: "Պատասխանատու ԱԲ կարողությունները դարձնել գործնական և հասանելի ամբողջ Հայաստանում։",
      visionLabel: "Տեսլական",
      visionTitle: "Հայաստան, որտեղ ԱԲ-ը ուժեղացնում է մարդկային դատողությունը, հնարավորություններն ու առաջընթացը։",
      belief: "ԱԲ-ը պետք է ընդլայնի մարդկային կարողությունները, ոչ թե փոխարինի պատասխանատվությունը։",
      formEyebrow: "Իմ ակադեմիան",
      title: "Մուտք",
      titleRegister: "Ստեղծել հաշիվ",
      lead: "Մուտք գործեք գրանցման ժամանակ օգտագործած էլ. փոստով և գաղտնաբառով։",
      leadRegister: "Գրանցվեք անունով և էլ. փոստով։ Հաջորդ էջում մուտքագրեք ձեր զեղչի կոդը՝ «ԱԲ բացահայտողներ»-ը բացելու համար։",
      email: "Էլ. փոստ",
      emailRequired: "Էլ. փոստ",
      emailPlaceholder: "name@example.com",
      password: "Գաղտնաբառ",
      show: "Ցույց տալ", hide: "Թաքցնել", loginSubmit: "Մուտք գործել",
      demoHint: "Միայն նախադիտման համար․ ավելացրեք ?demo=1 հղման վերջում (GitHub Pages)։",
      requiredLogin: "Մուտքագրեք էլ. փոստը և գաղտնաբառը։",
      requiredRegister: "Լրացրեք անունը, էլ. փոստը և առնվազն 6 նիշանոց գաղտնաբառը։",
      promoIssued: "Ձեր անձնական զեղչի կոդը (պահպանեք).",
      promoNext: "Հաջորդ էջում մուտքագրեք այս կոդը՝ «ԱԲ բացահայտողներ»-ը բացելու համար։",
      login: "Շարունակել դեպի ակադեմիա",
      loginLink: "Մուտք",
      noAccount: "Հաշիվ պե՞տք է։",
      register: "Գրանցվել",
      firstName: "Անուն",
      lastName: "Ազգանուն",
      newPassword: "Գաղտնաբառ (առնվազն 6 նիշ)",
      create: "Ստեղծել հաշիվ",
      haveAccount: "Արդեն ունե՞ք հաշիվ։",
      failed: "Հարցումը չհաջողվեց",
      tooMany: "Չափազանց շատ փորձեր։ Սպասեք մի քանի րոպե և նորից փորձեք։",
      offline: "Բացվում է համօգտագործվող դեմոն…"
    }
  };

  function applyLanguage() {
    const text = copy[language];
    document.documentElement.lang = language;
    document.title = language === "hy" ? "ՀԵՀ ԱԲ ակադեմիա - Մուտք" : "EUA AI Academy - Log in";
    document.querySelectorAll("[data-copy]").forEach((element) => {
      const key = element.dataset.copy;
      if (key === "title") element.textContent = mode === "register" ? text.titleRegister : text.title;
      else if (key === "lead") element.textContent = mode === "register" ? text.leadRegister : text.lead;
      else if (text[key] != null) element.textContent = text[key];
    });
    document.querySelectorAll("[data-copy-placeholder]").forEach((element) => {
      const value = text[element.dataset.copyPlaceholder];
      if (value != null) element.setAttribute("placeholder", value);
    });
    document.querySelectorAll("[data-copy-aria]").forEach((element) => {
      element.setAttribute("aria-label", text[element.dataset.copyAria]);
    });
    document.querySelectorAll("[data-language]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
    document.querySelectorAll("[data-toggle-password]").forEach((button) => {
      button.textContent = button.getAttribute("aria-pressed") === "true" ? text.hide : text.show;
    });
  }

  document.querySelectorAll("[data-toggle-password]").forEach((button) => button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.togglePassword);
    if (!input) return;
    const reveal = input.type === "password";
    input.type = reveal ? "text" : "password";
    button.setAttribute("aria-pressed", String(reveal));
    button.textContent = reveal ? copy[language].hide : copy[language].show;
  }));

  function setMode(next) {
    mode = next;
    document.getElementById("login-panel").classList.toggle("hidden", mode !== "login");
    document.getElementById("register-panel").classList.toggle("hidden", mode !== "register");
    errEl?.classList.add("hidden");
    applyLanguage();
    const focusId = mode === "register" ? "reg-first-name" : "email";
    document.getElementById(focusId)?.focus();
  }

  document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => {
    language = button.dataset.language;
    localStorage.setItem("eua-ai-language", language);
    applyLanguage();
  }));

  const errEl = document.getElementById("auth-error");
  const requestedReturn = new URLSearchParams(window.location.search).get("return") || "dashboard.html";
  function destination() {
    const target = new URL(requestedReturn, window.location.href);
    const base = new URL(".", window.location.href);
    const name = target.pathname.slice(base.pathname.length);
    if (target.origin !== base.origin || !target.pathname.startsWith(base.pathname) || !["course.html", "educators-course.html", "handbook.html", "dashboard.html", "admin.html", "ai-explorers.html", "ai-educators.html"].includes(name)) return "dashboard.html";
    if (name === "course.html" || name === "educators-course.html") {
      target.searchParams.set("lang", language);
    }
    if (name === "handbook.html") target.searchParams.set("lang", language === "hy" ? "hy" : language);
    return name + target.search;
  }

  // The course a person came from, for the sign-up sheet.
  function courseName() {
    return /(^|\/)(educators-course|ai-educators)\.html/.test(requestedReturn) ? "AI for Educators" : "AI Explorers";
  }

  function showError(msg) {
    if (!errEl) return;
    errEl.textContent = msg;
    errEl.classList.remove("hidden");
  }

  function enterDemoAcademy(staticHost) {
    if (!staticHost && !window.EuaPlatform?.allowDemo()) {
      showError(copy[language].failed);
      return;
    }
    window.EuaDemo?.enterDemo();
    window.location.href = destination();
  }

  async function api(path, opts = {}) {
    let res;
    try {
      res = await fetch(path, {
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        ...opts
      });
    } catch (_error) {
      throw new Error("offline");
    }
    if (window.EuaPlatform?.noServer?.(res)) throw new Error("static");
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (res.status === 429) throw new Error(copy[language].tooMany);
      if (res.status === 404 || res.status >= 500) throw new Error("offline");
      throw new Error(data.error || copy[language].failed);
    }
    return data;
  }

  document.getElementById("show-register")?.addEventListener("click", (e) => {
    e.preventDefault();
    setMode("register");
  });

  document.getElementById("show-login")?.addEventListener("click", (e) => {
    e.preventDefault();
    setMode("login");
  });

  document.getElementById("login-panel")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.getElementById("email")?.value.trim() || "";
    const password = document.getElementById("password")?.value || "";

    if (!email || !password) {
      showError(copy[language].requiredLogin);
      return;
    }

    try {
      await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      window.EuaDemo?.exitDemo();
      window.location.href = destination();
    } catch (error) {
      if (error.message === "static") {
        // No server yet: keep the email (never the password), then open the course.
        try {
          await window.EuaInterest?.sendToSheet({ email, course: courseName(), form_type: "Log in" });
        } catch (_error) { /* the course still opens */ }
        enterDemoAcademy(true);
      }
      else if (error.message === "offline") enterDemoAcademy();
      else showError(error.message);
    }
  });

  document.getElementById("register-panel")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const firstName = document.getElementById("reg-first-name")?.value.trim() || "";
    const lastName = document.getElementById("reg-last-name")?.value.trim() || "";
    const email = document.getElementById("reg-email")?.value.trim() || "";
    const password = document.getElementById("reg-password")?.value || "";
    if (!firstName || !lastName || !email || password.length < 6) {
      showError(copy[language].requiredRegister);
      return;
    }
    try {
      const data = await api("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          first_name: firstName,
          last_name: lastName,
          email,
          password,
          name: `${firstName} ${lastName}`.trim()
        })
      });
      window.EuaDemo?.exitDemo();
      if (data.promo_code) {
        try { sessionStorage.setItem("eua-pending-promo", data.promo_code); } catch (_error) { /* optional */ }
        const success = document.getElementById("register-success");
        const codeEl = document.getElementById("issued-promo-code");
        if (success && codeEl) {
          document.getElementById("login-panel")?.classList.add("hidden");
          document.getElementById("register-panel")?.classList.add("hidden");
          codeEl.textContent = data.promo_code;
          success.classList.remove("hidden");
          return;
        }
      }
      window.location.href = `dashboard.html?enroll=${EXPLORERS}`;
    } catch (error) {
      if (error.message === "static") {
        // No server yet: keep the person's contact details (never the password), then open the course.
        try {
          await window.EuaInterest?.sendToSheet({ first_name: firstName, last_name: lastName, email, course: courseName(), form_type: "Sign-up" });
        } catch (_error) { /* the course still opens */ }
        enterDemoAcademy(true);
      }
      else if (error.message === "offline") enterDemoAcademy();
      else showError(error.message);
    }
  });

  document.getElementById("btn-continue-dashboard")?.addEventListener("click", () => {
    window.location.href = `dashboard.html?enroll=${EXPLORERS}`;
  });

  applyLanguage();
  if (new URLSearchParams(window.location.search).get("mode") === "register") setMode("register");
  if (window.EuaPlatform?.allowDemo()) document.getElementById("demo-hint")?.classList.remove("hidden");

  if (window.EuaDemo?.isDemo()) {
    window.location.href = destination();
    return;
  }

  api("/api/auth/me").then(({ user }) => {
    if (user) window.location.href = user.role === "admin" ? "admin.html" : destination();
  }).catch(() => {});
})();
