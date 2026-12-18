/* One-year MBA in AI: shared by the home spotlight, program page, and downloads list. */
(function (global) {
  "use strict";
  const art = `<svg class="program-art" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><path d="M60 16L10 42l50 26 50-26-50-26z"/><path d="M30 50v26c0 10 14 18 30 18s30-8 30-18V50"/><path class="art-gold" d="M100 42v36"/><circle class="art-gold art-dot" cx="100" cy="82" r="5"/></svg>`;
  const PDF_VERSION = "?v=20261218-pdf1";
  global.EuaMba = {
    pdf: {
      en: "assets/programs/EUA-MBA-artificial-intelligence-one-year-en.pdf" + PDF_VERSION,
      hy: "assets/programs/EUA-MBA-artificial-intelligence-one-year-hy.pdf" + PDF_VERSION
    },
    page: "mba-ai.html",
    art,
    en: {
      eyebrow: "Graduate program at EUA",
      title: "MBA in Artificial Intelligence",
      subtitle: "One academic year · full-time · Yerevan",
      audience: "Managers, founders, analysts and specialists moving into AI leadership",
      summary: "A 60-credit route from business diagnosis through supervised pilots to an applied thesis — built around one real organizational or venture problem per student.",
      cta: "View the program",
      pdf: "Download full proposal (PDF)",
      duration: "12 months"
    },
    hy: {
      eyebrow: "Մագիստրոսական ծրագիր ՀԵՀ-ում",
      title: "Արհեստական բանականության MBA",
      subtitle: "Մեկ ուսումնական տարի · լրիվ դրույք · Երևան",
      audience: "Ղեկավարներ, հիմնադիրներ, վերլուծողներ և մասնագետներ, ովքեր առաջատարություն են ստանձնում ԱԲ ոլորտում",
      summary: "60-կրեդիտանո ծրագիր՝ գործարար խնդրի ախտորոշումից մինչև վերահսկվող փորձնական նախագիծ և կիրառական մագիստրոսական թեզ՝ յուրաքանչյուր ուսանողի մեկ իրական կազմակերպական կամ ձեռնարկատիրական խնդրի վրա։",
      cta: "Դիտել ծրագիրը",
      pdf: "Ներբեռնել ամբողջական առաջարկը (PDF)",
      duration: "12 ամիս"
    }
  };
})(window);