(function () {
  "use strict";

  const copy = {
    en: {
      skip: "Skip to content", brand: "EUA AI Academy", navOnline: "Online AI courses", navInPerson: "In person", navAbout: "About", language: "Language", contact: "Contact",
      heroEyebrow: "About EUA AI Academy", heroTitle: "A new academy at the European University of Armenia, teaching people to use AI well.", heroCopy: "We are just starting. Our first course, AI Explorers, is open now, and three more are in preparation.",
      beliefEyebrow: "Why we started", beliefQuote: "Human judgment first.", beliefCopy: "Most people around us already use a chatbot. Far fewer know when to trust its answer, what to give it, and what never to hand over to it. That is what we teach.",
      missionLabel: "Open now", missionTitle: "AI Explorers", missionCopy: "40 short videos in Armenian, about two and a half hours in total, in six parts: understand AI, talk to it, check its answers, choose a tool, use it in real work, and set up a process where a person has the final say. No programming needed. Each part ends with a five-question self-check.",
      visionLabel: "In preparation", visionTitle: "Courses for students, educators, and the public sector.", visionCopy: "Three more courses are being written. We have not set dates yet. You can leave your email on each course page and we will write to you when it opens.",
      standardsEyebrow: "How we teach", standardsTitle: "Four things you will find in every course.", standardsCopy: "We wrote the first course by these rules and will write the next ones the same way.",
      teamEyebrow: "Our team", teamTitle: "Professional expertise. Human perspective.", teamCopy: "Our faculty combines academic knowledge, industry experience, teaching skill, and responsible AI practice. The profiles below are structured templates ready for the final lecturer names and credentials.",
      facultyEyebrow: "Faculty standard", facultyTitle: "Every lecturer teaches from practice.", facultyCopy: "Faculty profiles should demonstrate relevant professional experience, subject expertise, teaching ability, responsible AI awareness, and a clear connection to the course outcomes they lead.",
      authorEyebrow: "Who is behind it", authorName: "Nairi Baghdasaryan, PhD", authorRole: "Dean of the Faculty of Information Security and Artificial Intelligence, EUA", authorCopy: "Nairi is the author of AI Explorers. The academy is an initiative of the European University of Armenia.", authorLink: "LinkedIn profile ↗", ctaEyebrow: "Start here", ctaTitle: "Take a look at AI Explorers.", explore: "See the course →", talk: "Write to us", profileLink: "Profile link placeholder ↗", meta: "Who is behind EUA AI Academy, what it offers today, and how it teaches."
    },
    hy: {
      skip: "Անցնել բովանդակությանը", brand: "ՀԵՀ ԱԲ ակադեմիա", navOnline: "Առցանց ԱԲ դասընթացներ", navInPerson: "Առկա ուսուցում", navAbout: "Մեր մասին", language: "Լեզու", contact: "Կապ",
      heroEyebrow: "ՀԵՀ ԱԲ ակադեմիայի մասին", heroTitle: "Նոր ակադեմիա Հայաստանի եվրոպական համալսարանում՝ ԱԲ-ը ճիշտ կիրառել սովորելու համար։", heroCopy: "Մենք նոր ենք սկսում։ Առաջին դասընթացը՝ «ԱԲ բացահայտողներ»-ը, արդեն բաց է, ևս երեքը պատրաստվում են։",
      beliefEyebrow: "Ինչու սկսեցինք", beliefQuote: "Մարդկային դատողությունն առաջնային է։", beliefCopy: "Մեր շրջապատում շատերն արդեն օգտվում են չաթբոտերից։ Շատ ավելի քչերը գիտեն՝ երբ վստահել պատասխանին, ինչ տեղեկություն տալ և ինչը երբեք չվստահել նրան։ Հենց դա ենք սովորեցնում։",
      missionLabel: "Արդեն բաց է", missionTitle: "ԱԲ բացահայտողներ", missionCopy: "40 կարճ տեսադաս հայերենով, ընդհանուր մոտ երկուսուկես ժամ, վեց բաժնով՝ հասկանալ ԱԲ-ը, խոսել նրա հետ, ստուգել պատասխանները, ընտրել գործիք, կիրառել իրական աշխատանքում և կազմակերպել գործընթաց, որտեղ վերջին խոսքը մարդունն է։ Ծրագրավորում իմանալ պետք չէ։ Յուրաքանչյուր բաժին ավարտվում է հինգ հարցանոց ինքնաստուգմամբ։",
      visionLabel: "Պատրաստվում է", visionTitle: "Դասընթացներ ուսանողների, դասավանդողների և հանրային ոլորտի համար։", visionCopy: "Եվս երեք դասընթաց այժմ գրվում է։ Ժամկետներ դեռ չենք նշանակել։ Յուրաքանչյուր դասընթացի էջում կարող եք թողնել ձեր էլ. փոստը, և մենք կգրենք ձեզ, երբ այն բացվի։",
      standardsEyebrow: "Ինչպես ենք դասավանդում", standardsTitle: "Չորս բան, որ կգտնեք մեր բոլոր դասընթացներում։", standardsCopy: "Այս կանոններով ենք գրել առաջին դասընթացը և նույն կերպ կգրենք հաջորդները։",
      teamEyebrow: "Մեր թիմը", teamTitle: "Մասնագիտական փորձ։ Մարդկային տեսանկյուն։", teamCopy: "Մեր դասախոսական կազմը միավորում է ակադեմիական գիտելիքը, ոլորտային փորձը, դասավանդման հմտությունն ու պատասխանատու ԱԲ կիրառումը։ Ստորև ներկայացված պրոֆիլները կառուցվածքային ձևանմուշներ են՝ դասախոսների վերջնական անուններով և տվյալներով լրացնելու համար։",
      facultyEyebrow: "Դասախոսական չափանիշ", facultyTitle: "Յուրաքանչյուր դասախոս սովորեցնում է գործնական փորձից։", facultyCopy: "Դասախոսների պրոֆիլները պետք է ներկայացնեն համապատասխան մասնագիտական փորձ, ոլորտային գիտելիք, դասավանդման կարողություն, պատասխանատու ԱԲ իրազեկություն և հստակ կապ իրենց վարած դասընթացի արդյունքների հետ։",
      authorEyebrow: "Ով է ակադեմիայի հետևում", authorName: "Նաիրի Բաղդասարյան, տ․գ․թ", authorRole: "Տեղեկատվական անվտանգության և արհեստական բանականության ֆակուլտետի դեկան (ՀԵՀ)", authorCopy: "Նաիրին «ԱԲ բացահայտողներ» դասընթացի հեղինակն է։ Ակադեմիան Հայաստանի եվրոպական համալսարանի նախաձեռնությունն է։", authorLink: "LinkedIn էջ ↗", ctaEyebrow: "Սկսեք այստեղից", ctaTitle: "Ծանոթացեք «ԱԲ բացահայտողներ» դասընթացին։", explore: "Դիտել դասընթացը →", talk: "Գրեք մեզ", profileLink: "Պրոֆիլի հղման տեղապահ ↗", meta: "Ով է ՀԵՀ ԱԲ ակադեմիայի հետևում, ինչ է այն առաջարկում այսօր և ինչպես է դասավանդում։"
    }
  };

  const standards = {
    en: [
      ["Short lessons", "Most videos run two to six minutes. One idea per video, so you can watch during a break."],
      ["Local examples", "An accountant in Yerevan, prices in drams, an Armenian training centre. The examples come from everyday life here, so they are easy to picture."],
      ["Self-checks", "Every part ends with a short self-check. It is there for learning and is not graded."],
      ["Honest about limits", "Alongside what AI does well, we show the cases where it invents things, is out of date, or should not decide for a person."]
    ],
    hy: [
      ["Կարճ դասեր", "Տեսադասերի մեծ մասը տևում է երկուսից վեց րոպե։ Մեկ տեսադաս՝ մեկ գաղափար, որ կարողանաք դիտել ընդմիջման ժամանակ։"],
      ["Տեղական օրինակներ", "Հաշվապահ Երևանում, գներ դրամով, հայկական ուսումնական կենտրոն։ Օրինակները մեր առօրյայից են, ուստի հեշտ է պատկերացնել։"],
      ["Ինքնաստուգում", "Յուրաքանչյուր բաժնի վերջում կա կարճ ինքնաստուգում։ Այն սովորելու համար է և չի գնահատվում։"],
      ["Ազնիվ՝ սահմանների մասին", "ԱԲ-ի ուժեղ կողմերի հետ ցույց ենք տալիս նաև այն դեպքերը, երբ այն հորինում է, հնացած է կամ չպետք է որոշի մարդու փոխարեն։"]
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
