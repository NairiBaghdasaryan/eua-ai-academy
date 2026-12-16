(function () {
  "use strict";

  const copy = {
    en: {
      skip: "Skip to content", brand: "EUA AI Academy", navOnline: "Online AI courses", navInPerson: "In-person<span class=\"nav-long\"> courses</span>", navAbout: "About", language: "Language", contact: "Contact",
      heroEyebrow: "About EUA AI Academy", heroTitle: "Learn to use artificial intelligence confidently and responsibly", heroCopy: "EUA AI Academy is an initiative of the European University of Armenia. Through short video lessons in Armenian and practical examples, you learn to choose the right AI tool for the task, phrase your question clearly, and check the answer you get.",
      beliefEyebrow: "Why we created the academy", beliefQuote: "When working with AI, the final decision is made by a person.", beliefCopy: "A chatbot can answer a question in seconds. But how do you know whether the answer is accurate, what data you can give the tool, and when you need a specialist's assessment? Our courses are built around exactly these questions.",
      missionLabel: "Available now", missionTitle: "AI Explorers", missionCopy: "The course includes 40 video lessons in Armenian, about two and a half hours in total. Across six parts you will get to know how AI works, learn to phrase questions and tasks, check answers, and choose the right tool. You will then see how AI can be used in everyday work and how to decide at which stage a person's check is needed.",
      visionTitle: "Upcoming courses", visionCopy: "We are preparing three more courses: for students, educators, and public-sector professionals. Start dates have not been set yet. On the page of the course that interests you, you can leave your email address, and we will let you know by email when it starts.",
      standardsTitle: "How we teach", 
      teamEyebrow: "Our team", teamTitle: "Professional expertise. Human perspective.", teamCopy: "Our faculty combines academic knowledge, industry experience, teaching skill, and responsible AI practice. The profiles below are structured templates ready for the final lecturer names and credentials.",
      facultyEyebrow: "Faculty standard", facultyTitle: "Every lecturer teaches from practice.", facultyCopy: "Faculty profiles should demonstrate relevant professional experience, subject expertise, teaching ability, responsible AI awareness, and a clear connection to the course outcomes they lead.",
      authorEyebrow: "Course author", authorName: "Nairi Baghdasaryan", authorCopy: "Candidate of Technical Sciences, Dean of the Faculty of Information Security and Artificial Intelligence at the European University of Armenia, and author of the AI Explorers course.", authorLink: "LinkedIn page ↗", coursesEyebrow: "Our courses", missionCopy2: "No prior programming knowledge is required. At the end of each part you can check your knowledge by answering five questions.", missionLink: "See the AI Explorers course →", ctaTitle: "Start with the AI Explorers course", explore: "Go to the course →", talk: "Write to us", profileLink: "Profile link placeholder ↗", meta: "EUA AI Academy is an initiative of the European University of Armenia: short video lessons in Armenian on using AI confidently and responsibly."
    },
    hy: {
      skip: "Անցնել բովանդակությանը", brand: "ՀԵՀ ԱԲ ակադեմիա", navOnline: "Առցանց ԱԲ դասընթացներ", navInPerson: "Առկա<span class=\"nav-long\"> դասընթացներ</span>", navAbout: "Մեր մասին", language: "Լեզու", contact: "Կապ",
      heroEyebrow: "ՀԵՀ ԱԲ ակադեմիայի մասին", heroTitle: "Սովորեք վստահ և պատասխանատու կիրառել արհեստական բանականությունը", heroCopy: "ՀԵՀ ԱԲ ակադեմիան Հայաստանի եվրոպական համալսարանի նախաձեռնությունն է։ Այստեղ հայերեն կարճ տեսադասերի և գործնական օրինակների միջոցով սովորում եք ընտրել առաջադրանքին համապատասխան ԱԲ գործիք, հստակ ձևակերպել հարցը և ստուգել ստացված պատասխանը։",
      beliefEyebrow: "Ինչու ստեղծեցինք ակադեմիան", beliefQuote: "ԱԲ-ի հետ աշխատելիս վերջնական որոշումը մարդն է կայացնում։", beliefCopy: "Չաթբոտը կարող է վայրկյանների ընթացքում պատասխանել հարցին։ Իսկ ինչպե՞ս հասկանալ՝ պատասխանը ճշգրի՞տ է, ի՞նչ տվյալներ կարելի է տրամադրել գործիքին, և ե՞րբ է անհրաժեշտ մասնագետի գնահատականը։ Մեր դասընթացները կառուցված են հենց այս հարցերի շուրջ։",
      missionLabel: "Արդեն հասանելի է", missionTitle: "«ԱԲ բացահայտողներ»", missionCopy: "Դասընթացը ներառում է 40 հայերեն տեսադաս՝ շուրջ երկուսուկես ժամ ընդհանուր տևողությամբ։ Վեց բաժիններում կծանոթանաք ԱԲ-ի աշխատանքի սկզբունքներին, կսովորեք հարցեր և առաջադրանքներ ձևակերպել, ստուգել պատասխանները և ընտրել համապատասխան գործիք։ Այնուհետև կտեսնեք, թե ինչպես կարելի է ԱԲ-ն կիրառել առօրյա աշխատանքում և որոշել՝ որ փուլում է անհրաժեշտ մարդու ստուգումը։",
      visionTitle: "Առաջիկա դասընթացներ", visionCopy: "Պատրաստում ենք ևս երեք դասընթաց՝ ուսանողների, դասավանդողների և հանրային ոլորտի մասնագետների համար։ Մեկնարկի ժամկետները դեռ որոշված չեն։ Ձեզ հետաքրքրող դասընթացի էջում կարող եք թողնել ձեր էլեկտրոնային փոստի հասցեն․ մեկնարկի մասին կտեղեկացնենք նամակով։",
      standardsTitle: "Ինչպես ենք դասավանդում", 
      teamEyebrow: "Մեր թիմը", teamTitle: "Մասնագիտական փորձ։ Մարդկային տեսանկյուն։", teamCopy: "Մեր դասախոսական կազմը միավորում է ակադեմիական գիտելիքը, ոլորտային փորձը, դասավանդման հմտությունն ու պատասխանատու ԱԲ կիրառումը։ Ստորև ներկայացված պրոֆիլները կառուցվածքային ձևանմուշներ են՝ դասախոսների վերջնական անուններով և տվյալներով լրացնելու համար։",
      facultyEyebrow: "Դասախոսական չափանիշ", facultyTitle: "Յուրաքանչյուր դասախոս սովորեցնում է գործնական փորձից։", facultyCopy: "Դասախոսների պրոֆիլները պետք է ներկայացնեն համապատասխան մասնագիտական փորձ, ոլորտային գիտելիք, դասավանդման կարողություն, պատասխանատու ԱԲ իրազեկություն և հստակ կապ իրենց վարած դասընթացի արդյունքների հետ։",
      authorEyebrow: "Դասընթացի հեղինակը", authorName: "Նաիրի Բաղդասարյան", authorCopy: "Տեխնիկական գիտությունների թեկնածու, Հայաստանի եվրոպական համալսարանի տեղեկատվական անվտանգության և արհեստական բանականության ֆակուլտետի դեկան, «ԱԲ բացահայտողներ» դասընթացի հեղինակ։", authorLink: "LinkedIn-ի էջ ↗", coursesEyebrow: "Մեր դասընթացները", missionCopy2: "Ծրագրավորման նախնական գիտելիքներ չեն պահանջվում։ Յուրաքանչյուր բաժնի ավարտին կարող եք ստուգել ձեր գիտելիքները՝ պատասխանելով հինգ հարցի։", missionLink: "Դիտել «ԱԲ բացահայտողներ» դասընթացը →", ctaTitle: "Սկսեք «ԱԲ բացահայտողներ» դասընթացից", explore: "Անցնել դասընթացին →", talk: "Գրել մեզ", profileLink: "Պրոֆիլի հղման տեղապահ ↗", meta: "ՀԵՀ ԱԲ ակադեմիան Հայաստանի եվրոպական համալսարանի նախաձեռնությունն է՝ հայերեն կարճ տեսադասեր ԱԲ-ի վստահ և պատասխանատու կիրառման մասին։"
    }
  };

  const standards = {
    en: [
      ["Short video lessons", "Each lesson is devoted to one idea. Most lessons run 2–6 minutes, so you can also learn during short breaks."],
      ["Real-life examples", "An accountant's tasks, the cost of an event, the daily routine of a training centre: familiar situations help you see where you can apply what you have learned."],
      ["Self-checks", "At the end of each part, a few questions help you see what you have already mastered and what you may want to repeat. Self-checks are not graded."],
      ["Attention to AI's limitations", "With examples, we show how a convincing-sounding answer can contain an invented fact or outdated information. You learn to recognise the situations where you need to check the result yourself or turn to a specialist."]
    ],
    hy: [
      ["Կարճ տեսադասեր", "Յուրաքանչյուր տեսադաս նվիրված է մեկ գաղափարի։ Դասերի մեծ մասը տևում է 2–6 րոպե, այնպես որ կարող եք սովորել նաև կարճ ընդմիջումների ընթացքում։"],
      ["Օրինակներ իրական կյանքից", "Հաշվապահի առաջադրանքներ, միջոցառման ծախսերի հաշվարկ, ուսումնական կենտրոնի առօրյա․ ծանոթ իրավիճակներն օգնում են տեսնել, թե որտեղ կարող եք կիրառել սովորածը։"],
      ["Ինքնաստուգում", "Յուրաքանչյուր բաժնի վերջում մի քանի հարց օգնում է հասկանալ՝ ինչն եք արդեն յուրացրել և ինչը կցանկանաք կրկնել։ Ինքնաստուգումները չեն գնահատվում։"],
      ["Ուշադրություն ԱԲ-ի սահմանափակումներին", "Օրինակներով ցույց ենք տալիս, թե ինչպես կարող է համոզիչ հնչող պատասխանը պարունակել հորինված փաստ կամ հնացած տեղեկություն։ Սովորում եք ճանաչել այն իրավիճակները, երբ անհրաժեշտ է ինքնուրույն ստուգել արդյունքը կամ դիմել մասնագետի։"]
    ]
  };

  const team = {
    en: [
      ["Academy leadership", "Lecturer name", "Academy Director / Programme Lead", "Add a concise 3-4 sentence biography covering leadership experience, academic or industry background, major achievements, and responsibility within the Academy.", ["AI strategy", "Leadership", "Responsible adoption"]],
      ["Lead faculty", "Lecturer name", "Lead Lecturer / Applied AI", "Add the lecturer's years of experience, specialist background, organizations or sectors served, teaching experience, and the practical perspective they bring to participants.", ["Applied AI", "Automation", "Professional practice"]],
      ["Specialist faculty", "Lecturer name", "Industry Lecturer / Specialization", "Add a course-specific biography highlighting subject expertise, representative projects, relevant credentials, and the specialization this lecturer leads.", ["Industry expertise", "Case studies", "Course delivery"]],
      ["Learning and standards", "Lecturer name", "Learning, Ethics & Safety Lead", "Add experience in learning design, assessment, responsible technology, policy, research, or safeguarding, plus the standards this person oversees.", ["Learning design", "Ethics", "Safety and quality"]]
    ],
    hy: [
      ["Ակադեմիայի ղեկավարում", "Դասախոսի անուն", "Ակադեմիայի տնօրեն / ծրագրի ղեկավար", "Ավելացրեք 3-4 նախադասությամբ ամփոփ կենսագրություն՝ ղեկավարության փորձի, ակադեմիական կամ ոլորտային անցյալի, հիմնական ձեռքբերումների և ակադեմիայում պատասխանատվության մասին։", ["ԱԲ ռազմավարություն", "Առաջնորդություն", "Պատասխանատու ներդրում"]],
      ["Առաջատար դասախոս", "Դասախոսի անուն", "Առաջատար դասախոս / կիրառական ԱԲ", "Ավելացրեք դասախոսի աշխատանքային տարիները, մասնագիտական ուղղությունը, սպասարկած կազմակերպությունները կամ ոլորտները, դասավանդման փորձը և այն գործնական տեսանկյունը, որը նա փոխանցում է մասնակիցներին։", ["Կիրառական ԱԲ", "Ավտոմատացում", "Մասնագիտական փորձ"]],
      ["Ոլորտային դասախոս", "Դասախոսի անուն", "Ոլորտային դասախոս / մասնագիտացում", "Ավելացրեք դասընթացին համապատասխան կենսագրություն՝ ընդգծելով ոլորտային գիտելիքը, օրինակելի նախագծերը, համապատասխան որակավորումները և դասախոսի ղեկավարած մասնագիտացումը։", ["Ոլորտային գիտելիք", "Իրական դեպքեր", "Դասընթացի վարում"]],
      ["Ուսուցում և չափանիշներ", "Դասախոսի անուն", "Ուսուցման, էթիկայի և անվտանգության ղեկավար", "Ավելացրեք ուսումնական նախագծման, գնահատման, պատասխանատու տեխնոլոգիայի, քաղաքականության, հետազոտության կամ պաշտպանության փորձը և այս մասնագետի վերահսկած չափանիշները։", ["Ուսումնական նախագծում", "Էթիկա", "Անվտանգություն և որակ"]]
    ]
  };

  let language = window.euaLanguageToggle.storedLanguage();
  const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

  function render() {
    const text = copy[language];
    document.documentElement.lang = language;
    document.title = language === "hy" ? "Մեր մասին · ՀԵՀ ԱԲ ակադեմիա" : "About · EUA AI Academy";
    document.getElementById("meta-description").setAttribute("content", text.meta);
    document.querySelectorAll("[data-copy]").forEach((element) => { if (text[element.dataset.copy]) element.innerHTML = text[element.dataset.copy]; });
    document.querySelectorAll("[data-copy-aria]").forEach((element) => {
      const value = text[element.dataset.copyAria];
      if (value) element.setAttribute("aria-label", value);
    });
    window.euaLanguageToggle.syncLanguageButtons(language);
    document.getElementById("standards-grid").innerHTML = standards[language].map((item, index) => `<article class="standard-card"><span>0${index + 1}</span><h3>${esc(item[0])}</h3><p>${esc(item[1])}</p></article>`).join("");
    const teamGrid = document.getElementById("team-grid");
    if (teamGrid) teamGrid.innerHTML = team[language].map((member) => `<article class="team-card"><div class="team-photo-placeholder" aria-hidden="true"></div><div class="team-card-meta"><span class="team-position">${esc(member[0])}</span><h3>${esc(member[1])}</h3><p class="team-headline">${esc(member[2])}</p><p class="team-bio">${esc(member[3])}</p><ul class="team-expertise">${member[4].map((item) => `<li>${esc(item)}</li>`).join("")}</ul><a class="team-profile" href="#" data-placeholder-link>${esc(text.profileLink)}</a></div></article>`).join("");
    document.querySelectorAll("[data-placeholder-link]").forEach((link) => link.addEventListener("click", (event) => event.preventDefault()));
  }

  window.euaLanguageToggle.bindLanguageToggle(
    () => language,
    (next) => { language = next; },
    () => render()
  );
  document.getElementById("year").textContent = new Date().getFullYear();
  render();
})();
