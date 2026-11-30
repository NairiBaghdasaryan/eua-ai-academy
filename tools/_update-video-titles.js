/* Refresh Armenian lesson titles to match recorded narration themes. */
const fs = require('node:fs');
const path = require('node:path');

const file = path.join(__dirname, '..', 'landing', 'content', 'explorers', 'video-program.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const moduleCopy = {
  welcome: {
    description_hy: 'Ինչպես է կազմված վեց բաժինը, ում համար է դասընթացը, և ինչ սպասել յուրաքանչյուր օրվանից։'
  },
  closing: {
    description_hy: 'Վեց բաժինների ամփոփում, հետագա պրակտիկա և պատասխանատու կիրառում։'
  }
};

const titles = {
  'welcome:intro': {
    title_hy: 'Բարի գալուստ դասընթացին',
    title_en: 'Welcome to the course'
  },
  '1:1': {
    title_hy: 'Սովորական առավոտ՝ ԱԲ-ն արդեն կողքիդ է',
    title_en: 'A normal morning already uses AI'
  },
  '1:2': {
    title_hy: 'Մեկ անվանում, տարբեր տեխնոլոգիաներ',
    title_en: 'One umbrella, many technologies'
  },
  '1:3': {
    title_hy: 'Կանոններ ընդդեմ օրինակներից սովորելու',
    title_en: 'Rules versus learning from examples'
  },
  '1:4': {
    title_hy: 'Ինչպես է մոդելը գրում պատասխան',
    title_en: 'How a language model writes a reply'
  },
  '1:5': {
    title_hy: 'Չորս սահմանափակում՝ հորինվածը, կողմնակալությունը, հնությունը, բացակայությունը',
    title_en: 'Four limits: invention, bias, staleness, and gaps'
  },
  '1:6': {
    title_hy: 'Ո՞վ է անում՝ ծրագիր, ԱԲ, թե մարդ',
    title_en: 'Program, AI, or person?'
  },
  '2:1': {
    title_hy: 'Նախ սահմանեք աշխատանքն ու տվյալները',
    title_en: 'Define the job and the inputs first'
  },
  '2:2': {
    title_hy: 'Հինգ տարր՝ ցանկացած առաջադրանքի համար',
    title_en: 'Five building blocks for any prompt'
  },
  '2:3': {
    title_hy: 'Ցույց տալ օրինակով՝ ոչ միայն բառերով',
    title_en: 'Show the pattern, not only describe it'
  },
  '2:4': {
    title_hy: 'Երկար առաջադրանքը բաժանել փուլերի',
    title_en: 'Break long jobs into stages'
  },
  '2:5': {
    title_hy: 'Երկու օրինակ՝ սկզբից մինչև վերջ',
    title_en: 'Two worked examples end to end'
  },
  '3:1': {
    title_hy: 'Մի հավատացեք լավ տեսք ունեցող պատասխանին',
    title_en: 'Do not trust a polished answer'
  },
  '3:2': {
    title_hy: 'Որտեղ են մտածված թվերն ու փաստերը',
    title_en: 'Where invented numbers hide'
  },
  '3:3': {
    title_hy: 'Ինչ է ստուգելի, ինչը՝ ոչ',
    title_en: 'What you can verify and what you cannot'
  },
  '3:4': {
    title_hy: 'Թվերը համեմատեք աղբյուրի հետ',
    title_en: 'Check numbers against the source'
  },
  '3:5': {
    title_hy: 'Մեջբերումները տեքստով ստուգելը',
    title_en: 'Verify quotations in the text'
  },
  '3:6': {
    title_hy: 'Ինչ չվերբեռնել հուշման մեջ',
    title_en: 'What not to put in a prompt'
  },
  '3:7': {
    title_hy: 'Թաքնված հրահանգներ փաստաթղթում',
    title_en: 'Hidden instructions inside a document'
  },
  '3:8': {
    title_hy: 'Կողմնակալություն, հեղինակային իրավունք, բացահայտում',
    title_en: 'Bias, copyright, and disclosure'
  },
  '4:1': {
    title_hy: 'Գործիքը ընտրելուց առաջ՝ որակի կանոններ',
    title_en: 'Quality rules before tool choice'
  },
  '4:2': {
    title_hy: 'Նույն հավելվածը՝ տարբեր ռեժիմներ',
    title_en: 'Same app, different modes'
  },
  '4:3': {
    title_hy: 'Ինչ է անում ծառայությունը ձեր տվյալների հետ',
    title_en: 'What happens to your data'
  },
  '4:4': {
    title_hy: 'Նույն առաջադրանքը՝ երկու գործիքով',
    title_en: 'One task, two tools, fair comparison'
  },
  '4:5': {
    title_hy: 'Չափորոշիչը ձեր աշխատանքը չի պատկերացնում',
    title_en: 'Benchmarks are not your job'
  },
  '4:6': {
    title_hy: 'Թոքենից դեպի ծախս և սահմանաչափ',
    title_en: 'From tokens to cost and limits'
  },
  '5:1': {
    title_hy: 'Որտեղ է ԱԲ-ն իրոք օգտակար',
    title_en: 'Where AI is actually worth using'
  },
  '5:2': {
    title_hy: 'Նոտերից պատրաստ տեքստ',
    title_en: 'From rough notes to finished writing'
  },
  '5:3': {
    title_hy: 'Միևնույն նյութի տարբեր տարբերակներ',
    title_en: 'Several versions of the same material'
  },
  '5:4': {
    title_hy: 'Աղյուսակներ, բանաձևեր և ստուգում',
    title_en: 'Spreadsheets, formulas, and checks'
  },
  '5:5': {
    title_hy: 'Նոր զրույցը միայն թվում է թարմ',
    title_en: 'A new chat is not a fresh brief'
  },
  '5:6': {
    title_hy: 'Ձևանմուշներ, որոնք կրկին չեք գրում',
    title_en: 'Reusable prompt templates'
  },
  '5:7': {
    title_hy: 'ԱԲ-ի կիրառման գրառում',
    title_en: 'Keep a simple AI use log'
  },
  '6:1': {
    title_hy: 'Չաթբոտ, գործընթաց և գործակալ',
    title_en: 'Chatbot, workflow, and agent'
  },
  '6:2': {
    title_hy: 'Նախ քարտեզագրել գործընթացը',
    title_en: 'Map the process before tools'
  },
  '6:3': {
    title_hy: 'Յուրաքանչյուր քայլում՝ ով է անում',
    title_en: 'Who does each step'
  },
  '6:4': {
    title_hy: 'Մարդկային հաստատում, որը իսկապես աշխատում է',
    title_en: 'Human approval that actually works'
  },
  '6:5': {
    title_hy: 'Ռիսկերը, սահմանները և կանգառներ',
    title_en: 'Risks, limits, and stop points'
  },
  '6:6': {
    title_hy: 'Գնահատել՝ նախքան ամբողջությամբ ներդնելը',
    title_en: 'Evaluate before full adoption'
  },
  'closing:outro': {
    title_hy: 'Շնորհակալություն և հաջորդ քայլեր',
    title_en: 'Thank you and next steps'
  }
};

for (const mod of data.modules) {
  const patch = moduleCopy[mod.id];
  if (patch) Object.assign(mod, patch);
  for (const lesson of mod.lessons) {
    const key = `${mod.id}:${lesson.id}`;
    const next = titles[key];
    if (!next) {
      console.warn('missing', key);
      continue;
    }
    Object.assign(lesson, next);
  }
}

fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${Object.keys(titles).length} lesson titles.`);