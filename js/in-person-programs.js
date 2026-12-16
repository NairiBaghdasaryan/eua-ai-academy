/* The in-person programs: names, card text and line drawings shared by the home
   page and in-person.html. Full course content lives in content/in-person/. */
(function (global) {
  "use strict";
  const ART = {
    explorers: '<circle cx="60" cy="60" r="54"/><circle cx="60" cy="60" r="46" opacity=".35"/><path d="M106 60h-6M92.5 92.5l-4.2-4.2M60 106v-6M27.5 92.5l4.2-4.2M14 60h6M27.5 27.5l4.2 4.2M60 14v6M92.5 27.5l-4.2 4.2"/><g class="art-move art-needle"><path class="art-gold" d="M81 39L67 67 53 53z"/><path d="M39 81L53 53 67 67z"/></g><circle class="art-dot" cx="60" cy="60" r="3.5"/>',
    education: '<rect x="8" y="16" width="104" height="66" rx="5"/><path d="M60 82v12M60 94L42 110M60 94L78 110M60 8v8"/><path d="M22 34h30M22 46h22M22 58h26" opacity=".45"/><path d="M64 66V54M78 66V44M92 66V50" opacity=".45"/><path class="art-gold art-move art-rise" d="M84 22q2 10 12 12q-10 2-12 12q-2-10-12-12q10-2 12-12z"/>',
    operations: '<rect x="18" y="16" width="84" height="96" rx="6"/><path d="M44 16v-2a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v8H44z"/><path d="M52 46h36M52 68h36M52 90h24" opacity=".45"/><path d="M30 45l5 5 8-9M30 67l5 5 8-9"/><circle class="art-gold art-move art-rise" cx="36" cy="90" r="6"/>',
    content: '<rect x="8" y="22" width="76" height="76" rx="6"/><path d="M8 80l22-22 18 18 12-12 24 24" opacity=".45"/><circle cx="62" cy="42" r="7" opacity=".45"/><path d="M92 34h14a6 6 0 0 1 6 6v54a6 6 0 0 1-6 6H92"/><path class="art-gold art-move art-rise" d="M38 46l22 14-22 14z"/>',
    business: '<path d="M14 48h92v58H14zM14 48l8-30h76l8 30"/><path d="M14 48a11.5 11.5 0 0 0 23 0a11.5 11.5 0 0 0 23 0a11.5 11.5 0 0 0 23 0a11.5 11.5 0 0 0 23 0"/><path d="M26 106V74h22v32" opacity=".45"/><g class="art-move art-rise"><circle class="art-gold" cx="77" cy="82" r="13"/><path class="art-check" d="M71 82l4.5 4.5 8-9"/></g>'
  };
<<<<<<< HEAD
  // Armenian names are provisional until the translated programs are imported.
=======
>>>>>>> a35aa15 (Publish Armenian in-person programs on live site (HY JSON, PDFs, downloads).)
  const programs = [
    { key: "explorers", weeks: [4],
      en: { title: "AI Explorers for Everyone", audience: "Students, educators and professionals", summary: "Work on one task from your studies or job, from the first prompt to a process a partner can repeat." },
      hy: { title: "ԱԲ բացահայտողներ՝ բոլորի համար", audience: "Ուսանողներ, դասավանդողներ և մասնագետներ", summary: "Աշխատեք ձեր ուսման կամ աշխատանքի մեկ առաջադրանքի վրա՝ առաջին հարցումից մինչև գործընթաց, որը կարող է կրկնել ձեր գործընկերը։" } },
    { key: "education", weeks: [4, 12],
      en: { title: "AI for Education", audience: "Teachers, lecturers, tutors and trainers", summary: "Teach a difficult idea and find out what learners understood." },
      hy: { title: "ԱԲ-ը կրթության մեջ", audience: "Ուսուցիչներ, դասախոսներ և մարզիչներ", summary: "Դասավանդեք բարդ գաղափար և պարզեք, թե ինչ են հասկացել սովորողները։" } },
    { key: "operations", weeks: [4, 12],
      en: { title: "AI for Administration and Operations", audience: "Office managers, administrators and project coordinators", summary: "Reduce missed requests, repeated data entry and delays." },
      hy: { title: "ԱԲ-ը վարչական աշխատանքում և գործառնություններում", audience: "Գրասենյակի ղեկավարներ, վարչական աշխատակիցներ և նախագծերի համակարգողներ", summary: "Նվազեցրեք բաց թողնված հարցումները, տվյալների կրկնակի մուտքագրումը և ուշացումները։" } },
    { key: "content", weeks: [4, 12],
      en: { title: "AI for Content and Digital Marketing", audience: "Bloggers, creators and social media managers", summary: "Turn credible sources into material that reaches a specific audience." },
      hy: { title: "ԱԲ-ը բովանդակության և թվային մարքեթինգի մեջ", audience: "Բլոգերներ, բովանդակություն ստեղծողներ և սոցիալական մեդիայի մասնագետներ", summary: "Վստահելի աղբյուրները վերածեք նյութերի, որոնք հասնում են ձեր լսարանին։" } },
    { key: "business", weeks: [4, 12],
      en: { title: "AI for Entrepreneurship and Small Business", audience: "Founders, freelancers and business owners", summary: "Find out whether a service is worth offering and what it costs to deliver." },
      hy: { title: "ԱԲ-ը ձեռներեցության և փոքր բիզնեսի համար", audience: "Հիմնադիրներ, ֆրիլանսերներ և փոքր բիզնեսի սեփականատերեր", summary: "Պարզեք՝ արժե՞ առաջարկել ծառայությունը և ինչքա՞ն կարժենա այն մատուցելը։" } }
  ];
  const art = (key, cls) => `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true" focusable="false">${ART[key]}</svg>`;
  const url = (key, weeks) => `in-person.html?program=${key}&weeks=${weeks}`;
  global.EuaInPerson = { programs, art, url };
})(window);
