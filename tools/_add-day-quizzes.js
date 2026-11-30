/* Adds 5 MCQs per course day and removes per-video practice blocks. */
'use strict';
const fs = require('fs');
const path = require('path');

const Q = (q_hy, q_en, options_hy, options_en, correct) => ({
  q_hy, q_en, options_hy, options_en, correct
});

const quizzes = {
  '1': [
    Q(
      'Հաշվիչը նույն ծախսի բանաձևի համար միշտ տալիս է նույն թիվը։ Սա ի՞նչ է։',
      'A calculator always returns the same total for the same cost formula. What is this?',
      ['Սովորական կանոնահեն ծրագիր', 'Գեներատիվ ԱԲ', 'Մեքենայական ուսուցում', 'Գործակալ'],
      ['Ordinary rules-based software', 'Generative AI', 'Machine learning', 'An agent'],
      0
    ),
    Q(
      'Երբ ասում են «ԱԲ-ը դա կանի», առաջին օգտակար հարցն ի՞նչ է։',
      'When someone says “AI will do this,” what is the most useful first question?',
      ['Որ տեսակի ԱԲ-ի և որ աշխատանքի մասին է խոսքը', 'Որ ապրանքանիշն է ամենաթանկը', 'Քանի թոքեն կա մոդելում', 'Արդյոք պետք է ծրագրավորել'],
      ['Which kind of AI, and for which job', 'Which brand is most expensive', 'How many tokens the model has', 'Whether you must learn to code'],
      0
    ),
    Q(
      'Լեզվական մոդելը նույն հարցին երկու տարբեր պատասխան տալու պատճառը ո՞րն է։',
      'Why can a language model give two different answers to the same question?',
      ['Այն ստեղծում է հավանական շարունակություն, ոչ մեկ պահված ճիշտ պատասխան', 'Այն միշտ սխալ է աշխատում', 'Այն միայն հայերեն չի հասկանում', 'Այն վերաուսուցվում է ամեն հարցից հետո'],
      ['It generates a likely continuation, not one stored correct answer', 'It always malfunctions', 'It only fails on Armenian', 'It retrains after every question'],
      0
    ),
    Q(
      'Փաստաթուղթ վերբեռնելը զրույցում ի՞նչ է փոխում։',
      'What does uploading a document into a chat change?',
      ['Այս զրույցի համատեքստը, ոչ մոդելի սովորած գիտելիքը', 'Մոդելի բոլոր պարամետրերը ընդմիշտ', 'Միայն գինը', 'Ոչինչ'],
      ['The context of this conversation, not the model’s trained knowledge', 'All model parameters permanently', 'Only the price', 'Nothing'],
      0
    ),
    Q(
      '23 × 4 500 դրամ + դահլիճի վարձը ո՞վ պետք է հաշվի որպես պաշտոնական արդյունք։',
      'Who should calculate 23 × 4,500 dram plus a hall fee as the record result?',
      ['Սովորական ծրագիրը՝ մարդը ստուգում է մուտքերը', 'Չաթբոտը առանց ստուգման', 'Պատահական հարևանը', 'Ցանկացած պատկերի գեներատոր'],
      ['Ordinary software, with a person checking the inputs', 'A chatbot with no check', 'A random neighbour', 'Any image generator'],
      0
    )
  ],
  '2': [
    Q(
      '«Գրիր նամակ շաբաթվա մասին» հուշումը ինչո՞ւ է թույլ։',
      'Why is “Write an email about Saturday” a weak prompt?',
      ['Չկան ընթերցողը, փաստերը և հաջողության պայմանները', 'Այն չափազանց երկար է', 'Այն պարունակում է գաղտնի տվյալներ', 'Այն հայերեն չէ'],
      ['It lacks the reader, the facts, and success conditions', 'It is too long', 'It contains private data', 'It is not in Armenian'],
      0
    ),
    Q(
      'Ծնողների համար էքսկուրսիայի ամփոփումը ինչո՞ւ կարող է ճիշտ լինել և միևնույն է անօգուտ։',
      'Why can a trip summary be factually true and still useless for parents?',
      ['Այն ամփոփում է այն, ինչ փաստաթուղթը շատ է գրում, ոչ այն, ինչ ծնողին պետք է', 'Որովհետև ԱԲ-ը երբեք չի ամփոփում', 'Որովհետև ծնողները չեն կարդում', 'Որովհետև պետք է միայն անգլերեն'],
      ['It summarises what the document emphasises, not what parents need to do', 'Because AI never summarises', 'Because parents never read', 'Because only English is allowed'],
      0
    ),
    Q(
      'Ոճի օրինակի և փաստական աղբյուրի տարբերությունն ի՞նչ է։',
      'What is the difference between a style example and a factual source?',
      ['Օրինակը ցույց է տալիս տոնը, աղբյուրը՝ անփոփոխ փաստերը', 'Դրանք նույն բանն են', 'Օրինակը միշտ ավելի կարևոր է', 'Աղբյուրը միայն նկար է'],
      ['An example shows tone; a source supplies facts that must not change', 'They are the same thing', 'The example is always more important', 'A source is only an image'],
      0
    ),
    Q(
      'Երկար առաջադրանքը ինչո՞ւ է ավելի լավ անել փուլերով։',
      'Why is a long task better done in stages?',
      ['Եթե վերջում սխալ կա, կարելի է տեսնել՝ որ քայլում է խափանվել', 'Որովհետև ԱԲ-ը չի սիրում մեկ հուշում', 'Որովհետև փուլերը միշտ ավելի էժան են', 'Որովհետև պետք չէ ստուգել'],
      ['If the final result is wrong, you can see which step failed', 'Because AI dislikes one prompt', 'Because stages are always cheaper', 'Because checking is unnecessary'],
      0
    ),
    Q(
      'Հուշումը վերանայելը ե՞րբ պետք է դադարեցնել։',
      'When should you stop revising a prompt?',
      ['Երբ արդյունքը բավարարում է ստուգումներին, կամ պարտադիր փաստը պետք է գա մարդուց', 'Միայն 20 փորձից հետո', 'Երբ տեքստը շատ գեղեցիկ է', 'Երբ գործիքը խնդրում է շարունակել'],
      ['When the output meets the checks, or a required fact must come from a person', 'Only after 20 tries', 'When the wording looks elegant', 'When the tool asks you to continue'],
      0
    )
  ],
  '3': [
    Q(
      'Սահուն և վստահ տեքստը ի՞նչ է ապացուցում։',
      'What does fluent, confident wording prove?',
      ['Ոչինչ՝ որակը դեռ պետք է ստուգել', 'Որ բոլոր թվերը ճիշտ են', 'Որ հեղինակը մարդ է', 'Որ աղբյուրը պաշտոնական է'],
      ['Nothing by itself; quality still needs checking', 'That every number is correct', 'That the author is human', 'That the source is official'],
      0
    ),
    Q(
      'Երկար ամփոփման մեջ նախ ո՞ր մասերն են ստուգման արժանի։',
      'In a long summary, which parts deserve the first check?',
      ['Թվեր, ամսաթվեր, անուններ և մեջբերումներ', 'Միայն կապակցող նախադասությունները', 'Միայն վերնագիրը', 'Միայն հեշթեգերը'],
      ['Numbers, dates, names, and quotations', 'Only connecting sentences', 'Only the title', 'Only hashtags'],
      0
    ),
    Q(
      'Պնդումը ստուգելու չորս քայլից երկրորդն ի՞նչ է՝ մեկ նախադասություն առանձնացնելուց հետո։',
      'After isolating one claim sentence, what is the second check step?',
      ['Գտնել սկզբնաղբյուրը', 'Անմիջապես հրապարակել', 'Խնդրել ավելի երկար պատասխան', 'Փոխել տոնը'],
      ['Find the original source', 'Publish immediately', 'Ask for a longer answer', 'Change the tone'],
      0
    ),
    Q(
      'Ամփոփման 288 թիվը ինչո՞ւ չպետք է նույն չաթբոտով «ստուգել»։',
      'Why should you not ask the same chatbot to “verify” the total 288?',
      ['Այն կարող է կրկնել նույն սխալը. հաշվեք աղբյուրի թվերով ինքնուրույն', 'Որովհետև չաթբոտը չի հասկանում թվեր', 'Որովհետև 288-ը միշտ սխալ է', 'Որովհետև պետք է միայն թուղթ օգտագործել'],
      ['It may repeat the same mistake; recompute from the source numbers yourself', 'Because chatbots never understand numbers', 'Because 288 is always wrong', 'Because only paper is allowed'],
      0
    ),
    Q(
      'Փաստաթղթի ամփոփման վերջում հայտնված «գնիր հիմա» խորհուրդը ի՞նչ կարող է նշանակել։',
      'Unsolicited “buy now” advice at the end of a document summary may mean what?',
      ['Աղբյուրում կարող է լինել մոդելին ուղղված թաքնված հրահանգ', 'Որ առաջարկը պարտադիր լավ է', 'Որ ստուգում այլևս պետք չէ', 'Որ պետք է անջատել համացանցը'],
      ['The source may contain a hidden instruction aimed at the model', 'That the offer is necessarily good', 'That no further checking is needed', 'That you must go offline'],
      0
    )
  ],
  '4': [
    Q(
      '«Որն է լավագույն ԱԲ գործիքը» հարցը ինչո՞ւ է թույլ։',
      'Why is “What is the best AI tool?” a weak question?',
      ['Առանց աշխատանքի, լեզվի և տվյալների կանոնների «լավագույնը» ընտրություն չէ', 'Որովհետև գործիքներ չկան', 'Որովհետև պատասխանը միշտ ChatGPT է', 'Որովհետև պետք է միայն անվճար գործիք'],
      ['Without the job, language, and data rules, “best” is not a choice', 'Because no tools exist', 'Because the answer is always ChatGPT', 'Because only free tools are allowed'],
      0
    ),
    Q(
      'Այս շաբաթվա տոնավաճառի օրերի համար առաջին թեկնածու ռեժիմն ո՞րն է։',
      'For this week’s fair dates, which mode is the first candidate?',
      ['Որոնում կամ աղբյուրով հիմնավորված ռեժիմ, ապա պաշտոնական էջի ստուգում', 'Միայն արագ զրույց՝ առանց աղբյուրի', 'Պատկերի գեներացում', 'Երաժշտության ստեղծում'],
      ['Search or a source-grounded mode, then check the official page', 'Fast chat only, with no source', 'Image generation', 'Music generation'],
      0
    ),
    Q(
      'Տվյալների մասին չորս հարցերից առաջինն ի՞նչ է։',
      'What is the first of the four data-handling questions?',
      ['Որքա՞ն է ծառայությունը պահում զրույցներն ու ֆայլերը', 'Որ գույնի է ինտերֆեյսը', 'Քանի լեզու գիտի մոդելը', 'Արդյոք կա մուգ ռեժիմ'],
      ['How long the service keeps chats and files', 'What colour the interface is', 'How many languages the model knows', 'Whether dark mode exists'],
      0
    ),
    Q(
      'Երկու գործիք համեմատելիս ընդունման ստուգումները ե՞րբ գրել։',
      'When comparing two tools, when should you write acceptance checks?',
      ['Նախքան պատասխանները տեսնելը', 'Միայն հաղթողին ընտրելուց հետո', 'Երբեք', 'Միայն վճարելուց հետո'],
      ['Before you see either answer', 'Only after choosing a winner', 'Never', 'Only after paying'],
      0
    ),
    Q(
      'Հրապարակային բարձր միավորը (բենչմարկ) ի՞նչ է ասում ձեր հայերեն նամակի մասին։',
      'What does a high public benchmark score tell you about your Armenian letter?',
      ['Ոչ բավարար. պետք է փորձել ձեր իրական առաջադրանքը', 'Որ նամակը արդեն պատրաստ է', 'Որ ստուգում պետք չէ', 'Որ գինը զրո է'],
      ['Not enough; you still need to test your real task', 'That the letter is already finished', 'That checking is unnecessary', 'That the price is zero'],
      0
    )
  ],
  '5': [
    Q(
      'ԱԲ-ն առավել օգտակար է, երբ՝',
      'AI helps most when:',
      ['Ստեղծելը երկար է, իսկ ստուգելը՝ արագ', 'Ստուգելը երկար է, իսկ սխալը՝ թանկ', 'Աշխատանքը անդառնալի է', 'Փաստերը գաղտնի են և չեք կարող ստուգել'],
      ['Creating takes a long time and checking is quick', 'Checking is slow and mistakes are costly', 'The action is irreversible', 'Facts are secret and you cannot check them'],
      0
    ),
    Q(
      'Մերժման նամակի երեք տարբերակ ստեղծելուց հետո ի՞նչ պետք է համեմատել։',
      'After generating three refusal drafts, what should you compare?',
      ['Արդյոք դեռ ասում է «ոչ», պահում է պատճառը և հնչում է որպես ձեր նամակ', 'Միայն բառերի քանակը', 'Միայն էմոջիները', 'Միայն տառաչափը'],
      ['Whether each still says no, keeps the reason, and sounds like a message you will send', 'Only the word count', 'Only the emojis', 'Only the font size'],
      0
    ),
    Q(
      'Երկու տարբերակով թեստ ստեղծելուց հետո ուսուցիչը ի՞նչ պետք է անի։',
      'After generating two quiz versions, what must a teacher still do?',
      ['Լուծել երկուսն էլ և ստուգել բարդությունն ու փաստերը', 'Անմիջապես տպել', 'Հանձնել աշակերտներին առանց նայելու', 'Ջնջել պատասխանների բանալին'],
      ['Solve both and check difficulty and facts', 'Print immediately', 'Give them to students unread', 'Delete the answer key'],
      0
    ),
    Q(
      'Մշտական հրահանգներում ի՞նչ պետք է լինի, և ի՞նչ՝ ոչ։',
      'What belongs in custom instructions, and what does not?',
      ['Դեր, լեզու, տոն՝ այո. այս շաբաթվա գներն ու մեկանգամյա բացառությունները՝ ոչ', 'Բոլոր գաղտնի ֆայլերը', 'Միայն գաղտնաբառերը', 'Միայն պատկերներ'],
      ['Role, language, and tone yes; this week’s prices and one-off exceptions no', 'All private files', 'Only passwords', 'Only images'],
      0
    ),
    Q(
      'ԱԲ-ի կիրառման գրառման հինգ սյունակներից մեկն ի՞նչ է։',
      'Which of these belongs in the five-column AI use record?',
      ['Ինչ ստուգեց կամ փոխեց մարդը', 'Միայն մոդելի գովազդը', 'Միայն Wi-Fi գաղտնաբառը', 'Միայն էկրանի գույնը'],
      ['What the person checked or changed', 'Only the model advertisement', 'Only the Wi-Fi password', 'Only the screen colour'],
      0
    )
  ],
  '6': [
    Q(
      'Մեկ նամակ զրույցում տեղադրելն ու սևագիրը պատճենելը ի՞նչ է։',
      'Pasting one email into a chat and copying the draft back is what?',
      ['Չաթբոտի օգտագործում, ոչ դեռ գործակալ', 'Ամբողջական գործակալ', 'Սովորական աղյուսակ', 'Տեղային սերվեր'],
      ['Using a chatbot, not yet an agent', 'A complete agent', 'An ordinary spreadsheet', 'A local server'],
      0
    ),
    Q(
      'ԱԲ գործընթացից առաջ առաջին քայլն ի՞նչ է։',
      'What is the first step before connecting AI to a process?',
      ['Քարտեզագրել՝ այսօր ինչպես է արվում մեկ իրական նամակը', 'Անմիջապես գնել ամենաթանկ գործիքը', 'Անջատել բոլոր ստուգումները', 'Ուղարկել բոլոր նամակները ավտոմատ'],
      ['Map how one real email is handled today', 'Buy the most expensive tool immediately', 'Turn off all checks', 'Send every email automatically'],
      0
    ),
    Q(
      'Վերադարձը հաստատող նամակը ո՞վ պետք է ուղարկի։',
      'Who should send the email that confirms a refund?',
      ['Մարդը՝ սևագիրը, գումարն ու ստացողին տեսնելուց հետո', 'Գործակալը առանց հաստատման', 'Ցանկացած այցելու', 'Պատահական բոտ'],
      ['A person, after seeing the draft, amount, and recipient', 'An agent with no approval', 'Any visitor', 'A random bot'],
      0
    ),
    Q(
      '«Վստահում եմ օգնականին» արտահայտությունն ինչո՞ւ չի հաստատման քայլ։',
      'Why is “I trust the assistant” not an approval step?',
      ['Այն չի զննում այս ստացողին, այս տեքստը և այս գործողությունը', 'Որովհետև վստահությունը արգելված է', 'Որովհետև մարդիկ չեն կարող հաստատել', 'Որովհետև նամակներ չկան'],
      ['It does not inspect this recipient, this text, and this action', 'Because trust is forbidden', 'Because people cannot approve', 'Because there are no emails'],
      0
    ),
    Q(
      'Գործընթացը ներդնելուց առաջ ի՞նչով պետք է ստուգել այն։',
      'Before adopting a workflow, how should you test it?',
      ['Նախապես գրված չափանիշներով և ընտրված դեպքերով, ներառյալ ձախողման դեպքեր', 'Միայն մեկ հաջող ցուցադրությամբ', 'Առանց չափանիշների', 'Միայն գովազդով'],
      ['With criteria written in advance and selected cases, including failures', 'With only one successful demo', 'With no criteria', 'With marketing only'],
      0
    )
  ]
};

const file = path.join(__dirname, '..', 'landing', 'content', 'explorers', 'video-program.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

for (const mod of data.modules) {
  for (const lesson of mod.lessons || []) {
    delete lesson.practice;
  }
  if (mod.group === 'course' && quizzes[mod.id]) {
    mod.quiz = quizzes[mod.id];
  } else {
    delete mod.quiz;
  }
}

fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8');
const days = data.modules.filter(m => m.group === 'course');
console.log(days.map(m => `${m.id}: quiz=${(m.quiz || []).length}, practiceRemoved=${m.lessons.every(l => !l.practice)}`).join('\n'));
