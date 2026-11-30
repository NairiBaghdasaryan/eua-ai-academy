/* One-shot builder for landing/content/explorers/video-program.json */
'use strict';
const fs = require('fs');
const path = require('path');

const L = (id, title_en, title_hy, recap_en, recap_hy, takeaway_en, takeaway_hy, q_en, q_hy, a_en, a_hy, minutes = 8) => ({
  id, youtube: '', minutes, title_en, title_hy, recap_en, recap_hy, takeaway_en, takeaway_hy,
  practice: { q_en, q_hy, a_en, a_hy }
});

const program = {
  version: '2.0',
  video_language: 'hy',
  title_en: 'AI Explorers',
  title_hy: 'ԱԲ բացահայտողներ',
  motto_en: 'Human judgment first.',
  motto_hy: 'Մարդկային դատողությունն առաջնային է։',
  modules: [
    {
      id: 'welcome',
      group: 'start',
      title_en: 'Welcome',
      title_hy: 'Բարի գալուստ',
      description_en: 'How the six-part video course works, and who it is for.',
      description_hy: 'Ինչպես է կազմված վեցբաժին տեսադասընթացը և ում համար է այն։',
      lessons: [
        L('intro',
          'Welcome to AI Explorers',
          'Բարի գալուստ AI Explorers',
          [
            'AI Explorers is a practical Armenian video course from EUA AI Academy. It is for students, educators, professionals, and anyone who wants useful results from AI without needing to program.',
            'You will watch six parts in order: understanding AI, talking to it, checking answers, choosing tools, using AI for real work, and turning repeated tasks into bounded workflows. After each video, try a small task from your own study or job, then check the result.'
          ],
          [
            '«AI Explorers»-ը EUA AI Academy-ի հայերեն գործնական տեսադասընթաց է։ Այն նախատեսված է ուսանողների, դասախոսների, մասնագետների և բոլոր նրանց համար, ովքեր ցանկանում են ԱԲ-ից ստանալ կիրառելի արդյունք՝ առանց ծրագրավորում իմանալու։',
            'Դիտեք վեց բաժինները հերթականությամբ՝ հասկանալ, հուշել, ստուգել, ընտրել գործիք, կիրառել և կազմակերպել գործընթաց։ Յուրաքանչյուր տեսանյութից հետո փորձեք ձեր ուսումից կամ աշխատանքից վերցված փոքր առաջադրանք և ստուգեք արդյունքը։'
          ],
          'Watch in order, then practise on a small real task you can check.',
          'Դիտեք հերթականությամբ, ապա փորձեք փոքր իրական առաջադրանք, որը կարող եք ստուգել։',
          'What should you do after watching a lesson?',
          'Ի՞նչ պետք է անել դասը դիտելուց հետո։',
          'Try the idea on a small task from your own work, decide in advance what a good result looks like, and check important facts before using the output.',
          'Գաղափարը փորձեք ձեր աշխատանքից վերցված փոքր առաջադրանքի վրա, նախապես որոշեք՝ ինչն է լավ արդյունք, և կարևոր փաստերը ստուգեք նախքան կիրառելը։',
          4)
      ]
    },
    {
      id: '1',
      group: 'course',
      title_en: 'Understanding AI',
      title_hy: 'Հասկանալ ԱԲ-ը',
      description_en: 'What AI is, how it learns, and what its answers can actually tell you.',
      description_hy: 'Ինչ է ԱԲ-ը, ինչպես է սովորում, և ինչ կարող է իրականում ասել պատասխանը։',
      lessons: [
        L('1',
          'Everyday AI around you',
          'Ամենօրյա ԱԲ-ը ձեր շուրջը',
          [
            'Ani’s ordinary morning in Yerevan already includes several AI systems: unlocking a phone, sorting email, recommending a route, and drafting a message. The course is not about collecting product names. It is about judging what those systems can and cannot do.',
            'The six parts that follow answer six questions: what you are working with, how to explain a task, whether you can trust the result, which tool fits, how to finish useful work, and when a repeated job can become a bounded workflow.'
          ],
          [
            'Անիի սովորական առավոտը Երևանում արդեն ներառում է ԱԲ համակարգեր՝ հեռախոնի բացում, նամակների դասակարգում, երթուղու առաջարկ, հաղորդագրության սևագիր։ Դասընթացը գործիքների անուններ հավաքելը չէ, այլ դատելը՝ ինչ կարող են և ինչ չեն կարող անել այդ համակարգերը։',
            'Հաջորդ վեց բաժինները պատասխանում են վեց հարցի. ինչի հետ եք աշխատում, ինչպես բացատրել առաջադրանքը, կարելի՞ է վստահել արդյունքին, որ գործիքն է համապատասխանում, ինչպես ավարտել օգտակար աշխատանքը, և երբ կրկնվող գործը կարող է դառնալ սահմանափակ գործընթաց։'
          ],
          'AI is already in ordinary tools. The skill is judging the job, not naming the brand.',
          'ԱԲ-ը արդեն կա սովորական գործիքներում։ Հմտությունը գործի գնահատումն է, ոչ ապրանքանիշի անունը։',
          'Why does the course start with an ordinary morning rather than a product list?',
          'Ինչո՞ւ է դասընթացը սկսվում սովորական առավոտից, ոչ թե գործիքների ցանկից։',
          'Because the same judgment applies to many products: identify the task, the information the system can use, and the human decision that remains.',
          'Որովհետև նույն դատողությունը վերաբերում է շատ արտադրանքների. առանձնացրեք առաջադրանքը, այն տեղեկությունը, որ համակարգը կարող է օգտագործել, և մարդու որոշումը, որը մնում է։'),
        L('2',
          'What belongs under the AI umbrella',
          'Ինչ է ԱԲ-ի հովանու տակ',
          [
            '“Artificial intelligence” is an umbrella name, not one technology. Under it sit systems that classify, predict, recommend, recognise speech or images, and generate new text or media.',
            'When someone says “AI will do this,” the useful first question is which kind of AI, and whether the job actually needs a learned pattern, a fixed rule, generated content, or a person’s judgment.'
          ],
          [
            '«Արհեստական բանականություն»-ը հովանոցային անուն է, ոչ մեկ տեխնոլոգիա։ Դրա տակ կան համակարգեր, որոնք դասակարգում, կանխատեսում, առաջարկում, ճանաչում են խոսք կամ պատկեր և ստեղծում նոր տեքստ կամ մեդիա։',
            'Երբ ասում են «ԱԲ-ը դա կանի», առաջին օգտակար հարցն է՝ որ տեսակի ԱԲ-ի մասին է խոսքը, և արդյոք աշխատանքին պետք է սովորած օրինաչափություն, կանոն, ստեղծված բովանդակություն, թե մարդու դատողություն։'
          ],
          'Name the job first, then the type of system. Not every smart feature is generative AI.',
          'Նախ անվանեք աշխատանքը, ապա համակարգի տեսակը։ Յուրաքանչյուր խելացի գործառույթ գեներատիվ ԱԲ չէ։',
          'A calculator always returns 163,500 for the same event-cost formula. Is that AI?',
          'Հաշվիչը նույն ծախսի բանաձևի համար միշտ տալիս է 163 500։ Դա ԱԲ է՞։',
          'No. A fixed arithmetic rule is ordinary software. AI is more relevant when the system must learn patterns or generate new content, and a person still checks the result.',
          'Ոչ։ Հաստատուն թվաբանական կանոնը սովորական ծրագիր է։ ԱԲ-ն առավել տեղին է, երբ համակարգը պետք է սովորի օրինաչափություններ կամ ստեղծի նոր բովանդակություն, և մարդը դեռ ստուգում է արդյունքը։'),
        L('3',
          'Rules versus learning from examples',
          'Կանոններն ու օրինակներից սովորելը',
          [
            'A spreadsheet that always applies the same formula is a rules-based system: same inputs, same output. A language model is different. It learned patterns from many examples and can give two fluent answers to the same question.',
            'Training, evaluation, and later use are separate stages. A system can look capable on familiar examples and still fail on a new case, especially if it learned a shortcut instead of the intended pattern.'
          ],
          [
            'Աղյուսակը, որը միշտ կիրառում է նույն բանաձևը, կանոնահեն համակարգ է. նույն մուտքը՝ նույն ելքը։ Լեզվական մոդելը այլ է. այն սովորել է օրինաչափություններ շատ օրինակներից և կարող է նույն հարցին տալ երկու սահուն պատասխան։',
            'Ուսուցումը, գնահատումն ու հետագա կիրառումը տարբեր փուլեր են։ Համակարգը ծանոթ օրինակների վրա կարող է լավ երևալ և նոր դեպքում ձախողվել, հատկապես եթե սովորել է կարճ ճանապարհ, ոչ նախատեսված օրինաչափությունը։'
          ],
          'Same inputs do not guarantee the same generated answer. Check the case in front of you.',
          'Նույն մուտքը չի երաշխավորում նույն ստեղծված պատասխանը։ Ստուգեք ձեր առջևի դեպքը։',
          'Why can a chatbot answer the same question two different ways?',
          'Ինչո՞ւ չաթբոտը նույն հարցին կարող է երկու տարբեր պատասխան տալ։',
          'It generates a likely continuation from learned patterns and the current context. That is not a lookup of one stored correct answer.',
          'Այն սովորած օրինաչափություններից և ընթացիկ համատեքստից ստեղծում է հավանական շարունակություն։ Դա մեկ պահված ճիշտ պատասխանի որոնում չէ։'),
        L('4',
          'How a language model generates a response',
          'Ինչպես է լեզվական մոդելը պատասխան գրում',
          [
            'A model’s life has two stages people often mix up. In training it adjusts internal parameters from many examples, like a cook who has worked in many kitchens and gained a sense of what goes with what. In use it predicts the next piece of text from the prompt and conversation in front of it.',
            'It does not “look up” a private fact you never supplied. Fluent wording is a generated continuation, not proof that the content is true or complete.'
          ],
          [
            'Մոդելի կյանքում կա երկու փուլ, որոնք հաճախ շփոթում են։ Ուսուցման ժամանակ այն շատ օրինակներից կարգավորում է ներքին պարամետրերը, ինչպես խոհարարը, որ շատ խոհանոցներում է աշխատել։ Կիրառման ժամանակ այն կանխատեսում է հաջորդ տեքստը ձեր հուշումից և զրույցից։',
            'Այն չի «գտնում» գաղտնի փաստ, որը դուք չեք տվել։ Սահուն ձևակերպումը ստեղծված շարունակություն է, ոչ ապացույց, որ բովանդակությունը ճիշտ կամ ամբողջական է։'
          ],
          'Training built the skill. Your prompt and context shape this answer. Neither is a guarantee of truth.',
          'Ուսուցումը կառուցել է հմտությունը։ Ձեր հուշումն ու համատեքստը ձևավորում են այս պատասխանը։ Ոչ մեկը ճշմարտության երաշխիք չէ։',
          'If you never told the assistant the hall rental is 60,000 dram, can it know that number?',
          'Եթե օգնականին չեք ասել, որ դահլիճի վարձը 60 000 դրամ է, կարող է արդյոք այն իմանալ այդ թիվը։',
          'Only if that figure appears in its training patterns or in the text you supplied. Otherwise it may invent a plausible number. Give the authorised figure and check the output.',
          'Միայն եթե այդ թիվը կա ուսուցման օրինաչափություններում կամ ձեր տված տեքստում։ Հակառակ դեպքում կարող է հորինել հավանական թիվ։ Տվեք հաստատված թիվը և ստուգեք արդյունքը։'),
        L('5',
          'Where an assistant gets information',
          'Որտեղից է օգնականը տեղեկություն ստանում',
          [
            'Embeddings place similar meanings near each other in numbers, which helps a model work with language. That is not the same as understanding a private fact about your organisation.',
            'An assistant may use trained knowledge, the current conversation, an uploaded file, a search result, or another tool. Each source has different freshness, permission, and error risks. Uploading a document is not retraining the model.'
          ],
          [
            'Էմբեդինգը մոտ իմաստները թվերով մոտեցնում է իրար, ինչը օգնում է լեզվի հետ աշխատելուն։ Դա ձեր կազմակերպության գաղտնի փաստը հասկանալը չէ։',
            'Օգնականը կարող է օգտվել սովորած գիտելիքից, ընթացիկ զրույցից, վերբեռնված ֆայլից, որոնման արդյունքից կամ այլ գործիքից։ Յուրաքանչյուր աղբյուր ունի տարբեր թարմություն, թույլտվություն և սխալի ռիսկ։ Փաստաթուղթ վերբեռնելը մոդելի վերաուսուցում չէ։'
          ],
          'Ask where this sentence came from: training, your file, a search, or a guess.',
          'Հարցրեք՝ այս նախադասությունը որտեղից է. ուսուցում, ձեր ֆայլ, որոնում, թե կռահում։',
          'You paste this week’s approved notice into the chat. What did you change?',
          'Այս շաբաթվա հաստատված տեղեկությունը տեղադրում եք զրույցում։ Ի՞նչ փոխեցիք։',
          'You supplied current context for this conversation. You did not update the model’s trained knowledge, and the assistant can still misread or omit a line.',
          'Այս զրույցի համար տվեցիք արդիական համատեքստ։ Մոդելի սովորած գիտելիքը չփոխեցիք, և օգնականը դեռ կարող է սխալ կարդալ կամ բաց թողնել տող։'),
        L('6',
          'Capabilities, limits, and human judgment',
          'Հնարավորություններ, սահմաններ և մարդկային դատողություն',
          [
            'Three familiar jobs need three different owners. Exact repeated arithmetic belongs to ordinary software. Drafting a notice can use AI if you supply the facts. Deciding whether to publish, promise, or spend remains a person’s judgment.',
            'Use AI when the objective is clear, the information is authorised, the output can be inspected, and a mistake would still be acceptable to catch. Do not use it as an authority to act.'
          ],
          [
            'Երեք ծանոթ աշխատանք ունեն երեք տեր։ Ճշգրիտ կրկնվող հաշիվը սովորական ծրագրի գործն է։ Հայտարարության սևագիրը կարող է ԱԲ-ով արվել, եթե տալիս եք փաստերը։ Հրապարակելը, խոստանալը կամ ծախսելը մնում է մարդու որոշումը։',
            'ԱԲ կիրառեք, երբ նպատակը հստակ է, տեղեկությունը թույլատրված է, արդյունքը կարելի է ստուգել, և սխալը դեռ կարելի է բռնել։ Մի դարձրեք այն գործելու իրավասություն։'
          ],
          'Software calculates, AI drafts, a person decides. Keep those roles visible.',
          'Ծրագիրը հաշվում է, ԱԲ-ը գրում է սևագիր, մարդը որոշում է։ Այդ դերերը պահեք տեսանելի։',
          'Who should add up 23 × 4,500 dram plus a 60,000 hall fee?',
          'Ո՞վ պետք է հաշվի 23 × 4 500 դրամը գումարած 60 000 դահլիճի վարձը։',
          'Ordinary software, with a person checking the inputs. Do not ask a language model to be the calculator of record.',
          'Սովորական ծրագիրը՝ մարդը ստուգում է մուտքերը։ Լեզվական մոդելին մի դարձրեք պաշտոնական հաշվիչ։')
      ]
    },
    {
      id: '2',
      group: 'course',
      title_en: 'Talking to AI',
      title_hy: 'Խոսել ԱԲ-ի հետ',
      description_en: 'Turn a vague request into a clear, testable instruction.',
      description_hy: 'Անորոշ խնդրանքը վերածեք հստակ, ստուգելի հրահանգի։',
      lessons: [
        L('1',
          'Define the job before the prompt',
          'Նախ սահմանեք աշխատանքը',
          [
            'David coordinates the fictional Green Step volunteer group. “Write an email about Saturday” fails because the assistant does not know the reader, the facts, or what would count as a good letter.',
            'Before you write a prompt, name the reader, the outcome, the evidence you can give, and the conditions the text must keep. If missing information would change the result, ask the assistant to question you rather than invent.'
          ],
          [
            'Դավիթը համակարգում է հորինված «Կանաչ քայլ» կամավորական խումբը։ «Գրիր նամակ շաբաթվա մասին»-ը ձախողվում է, որովհետև օգնականը չգիտի ընթերցողին, փաստերը և ինչն է լավ նամակ։',
            'Հուշում գրելուց առաջ անվանեք ընթերցողին, արդյունքը, ապացույցը, որը կարող եք տալ, և պայմանները, որոնք տեքստը պետք է պահի։ Եթե բացակայող տեղեկությունը կփոխի արդյունքը, խնդրեք հարցնել, ոչ հորինել։'
          ],
          'A short request is enough only when the job is simple and the facts are already in view.',
          'Կարճ խնդրանքը բավարար է միայն երբ աշխատանքը պարզ է, և փաստերն արդեն երևում են։',
          'What must David decide before asking for the Saturday email?',
          'Ի՞նչ պետք է Դավիթը որոշի՝ նախքան շաբաթվա նամակը խնդրելը։',
          'Who will read it, what they must do, which facts are approved, and what the letter must not invent.',
          'Ով կկարդա, ինչ պետք է անեն, որ փաստերն են հաստատված, և ինչ չպետք է հորինի նամակը։'),
        L('2',
          'Build a useful prompt',
          'Կազմեք օգտակար հուշում',
          [
            'Nune’s first prompt, “Summarise this document,” is accurate about the museum rooms and useless for parents, who need departure time, what to bring, and what to do beforehand.',
            'A useful prompt states context, the lead task, the evidence to use, the audience and acceptance checks, and the response format. This is a memory aid, not a magic formula. Preserve dates and conditions before polishing style.'
          ],
          [
            'Նունեի առաջին հուշումը՝ «Ամփոփիր այս փաստաթուղթը», ճիշտ է թանգարանի սրահների մասին և անօգուտ ծնողների համար, որոնց պետք է մեկնման ժամը, ինչ բերել և ինչ անել նախապես։',
            'Օգտակար հուշումը նշում է համատեքստը, գլխավոր առաջադրանքը, օգտագործվող ապացույցը, լսարանն ու ընդունման ստուգումները և պատասխանի ձևը։ Սա հիշողության օգնական է, ոչ կախարդական բանաձև։ Ամսաթվերն ու պայմանները պահեք ոճը հղկելուց առաջ։'
          ],
          'Tell the assistant what the reader needs, not only what the document talks about most.',
          'Ասեք, թե ընթերցողին ինչ է պետք, ոչ միայն այն, ինչի մասին փաստաթուղթը շատ է գրում։',
          'Why was Nune’s museum summary true and still unusable?',
          'Ինչո՞ւ էր Նունեի թանգարանի ամփոփումը ճիշտ, բայց անօգտագործելի։',
          'It summarised what the source emphasised, not what the parents had to do. The prompt must name the audience and the facts that matter to them.',
          'Այն ամփոփեց այն, ինչ աղբյուրը շեշտում էր, ոչ այն, ինչ ծնողները պետք է անեին։ Հուշումը պետք է անվանի լսարանը և նրանց համար կարևոր փաստերը։'),
        L('3',
          'Examples, roles, and structured outputs',
          'Օրինակներ, դերեր և կառուցվածքային պատասխան',
          [
            'When you cannot describe the Green Step tone in words, show a short example. Without an example, David gets a generic announcement with a long greeting and hashtags the group does not use.',
            'Keep style examples separate from factual sources. A role such as “write as a coordinator” is a perspective, not a credential. Ask for a table or fixed fields when you need to check and reuse the result, and say what to do if a value is missing.'
          ],
          [
            'Երբ «Կանաչ քայլի» տոնը բառերով դժվար է նկարագրել, ցույց տվեք կարճ օրինակ։ Առանց օրինակի Դավիթը ստանում է ընդհանուր հայտարարություն երկար ողջույնով և հեշթեգերով, որ խումբը չի օգտագործում։',
            'Ոճի օրինակը պահեք փաստական աղբյուրից առանձին։ «Գրիր որպես համակարգող» դերը տեսանկյուն է, ոչ վկայական։ Աղյուսակ կամ հաստատուն դաշտեր խնդրեք, երբ պետք է ստուգել ու կրկին օգտագործել արդյունքը, և ասեք՝ ինչ անել, եթե արժեքը բացակայում է։'
          ],
          'Show the pattern you want. Do not let a style example replace the approved facts.',
          'Ցույց տվեք ուզած օրինաչափությունը։ Ոճի օրինակը հաստատված փաստերը թող չփոխարինի։',
          'What is the difference between a style example and a source document?',
          'Ի՞նչ տարբերություն կա ոճի օրինակի և աղբյուր փաստաթղթի միջև։',
          'A style example shows tone and shape. A source document supplies facts that must not change. Mixing them invites invented details in the house style.',
          'Ոճի օրինակը ցույց է տալիս տոնն ու ձևը։ Աղբյուրը տալիս է փաստեր, որոնք չպետք է փոխվեն։ Դրանք խառնելը հրավիրում է հորինված մանրամասներ տան ոճով։'),
        L('4',
          'Work in stages and revise',
          'Աշխատեք փուլերով և վերանայեք',
          [
            'Asking one prompt to read ten pages, extract dates, build a table, and write the email hides the error. If the final letter is wrong, you cannot see which step failed.',
            'List sections, check. Extract dates with locations, check two or three. Only then write the email. Change one weakness at a time and protect facts you already accepted.'
          ],
          [
            'Մեկ հուշումով տասը էջ կարդալ, ժամկետներ հանել, աղյուսակ կազմել և նամակ գրելը թաքցնում է սխալը։ Եթե վերջնական նամակը սխալ է, չեք տեսնում՝ որ քայլում է խափանվել։',
            'Թվարկեք բաժինները, ստուգեք։ Հանեք ժամկետները՝ նշելով տեղը, ստուգեք երկու-երեքը։ Միայն դրանից հետո գրեք նամակը։ Միաժամանակ փոխեք մեկ թույլ կողմ և պահեք արդեն ընդունված փաստերը։'
          ],
          'Stage the work so you can find the mistake. Do not debug a whole chain at once.',
          'Աշխատանքը բաժանեք, որ սխալը գտնեք։ Միանգամից ամբողջ շղթան մի ուղղեք։',
          'The volunteer reminder invented a meeting time. What do you check first?',
          'Կամավորների հիշեցումը հորինել է հանդիպման ժամը։ Ի՞նչն եք նախ ստուգում։',
          'The extraction step against the source, not only the final wording. If the time was never in the list, the letter cannot invent it.',
          'Աղբյուրի հետ համեմատած հանման քայլը, ոչ միայն վերջնական ձևակերպումը։ Եթե ժամը ցանկում չկար, նամակը չի կարող այն հորինել։'),
        L('5',
          'Two complete examples',
          'Երկու ամբողջական օրինակ',
          [
            'The first worked example turns a six-point volunteer sheet into a reminder: list duties with item numbers, check that all six appear, then draft the message from the checked list.',
            'The second example shows a full revision cycle: diagnose one problem, change the prompt, compare the new output with the requirements, and stop when the facts are intact and remaining uncertainty is visible.'
          ],
          [
            'Առաջին օրինակը վեց կետանոց կամավորի հուշաթերթը դարձնում է հիշեցում. թվարկել պարտականությունները կետերի համարներով, ստուգել, որ վեցն էլ կան, ապա գրել նամակը ստուգված ցանկից։',
            'Երկրորդ օրինակը ցույց է տալիս ամբողջ վերանայման շրջանը. գտնել մեկ խնդիր, փոխել հուշումը, համեմատել նոր արդյունքը պահանջների հետ և կանգնել, երբ փաստերը պահպանված են, իսկ մնացած անորոշությունը երևում է։'
          ],
          'Save the prompt that worked, the check you ran, and the limit of the result.',
          'Պահեք աշխատած հուշումը, կատարած ստուգումը և արդյունքի սահմանը։',
          'When should you stop revising a prompt?',
          'Ե՞րբ դադարեցնել հուշումը վերանայելը։',
          'When the output meets the stated checks, a required fact is missing and must come from a person, or further regeneration is only adding polish.',
          'Երբ արդյունքը բավարարում է նշված ստուգումներին, պարտադիր փաստը բացակայում է և պետք է գա մարդուց, կամ նոր գեներացիան միայն հղկում է ավելացնում։')
      ]
    },
    {
      id: '3',
      group: 'course',
      title_en: 'Checking AI',
      title_hy: 'Ստուգել ԱԲ-ը',
      description_en: 'A fluent answer is not evidence. Learn where to look and what to protect.',
      description_hy: 'Սահուն պատասխանը ապացույց չէ։ Սովորեք՝ ուր նայել և ինչ պաշտպանել։',
      lessons: [
        L('1',
          'Do not trust a polished answer',
          'Մի հավատացեք լավ տեսք ունեցող պատասխանին',
          [
            'Lilit, administrator of the fictional Vahagn sports club, gave a clear prompt and the internal report. The summary still contained confident errors: wrong totals, a claim the report did not make, and a quotation nobody said.',
            'Length, polish, and a calm tone are not quality measures. Separate a fact, an interpretation, a prediction, and a recommendation before you reuse any sentence.'
          ],
          [
            'Լիլիթը՝ հորինված «Վահագն» մարզական ակումբի ադմինիստրատորը, տվել է հստակ հուշում և ներքին հաշվետվությունը։ Ամփոփումը մնացել է վստահ սխալներով. սխալ գումար, պնդում, որ հաշվետվությունը չի արել, և մեջբերում, որը ոչ ոք չի ասել։',
            'Երկարությունը, հղկվածությունն ու հանգիստ տոնը որակի չափանիշ չեն։ Նախքան որևէ նախադասություն կիրառելը տարբերակեք փաստը, մեկնաբանությունը, կանխատեսումն ու խորհուրդը։'
          ],
          'Fluency can hide a wrong number, a missing condition, or a fabricated quote.',
          'Սահուն տեքստը կարող է թաքցնել սխալ թիվ, բացակայող պայման կամ հորինված մեջբերում։',
          'Lilit’s prompt was clear. Why was the summary still unsafe to send to the board?',
          'Լիլիթի հուշումը հստակ էր։ Ինչո՞ւ ամփոփումը դեռ վտանգավոր էր խորհրդին ուղարկել։',
          'A good prompt improves fit. It does not verify totals, quotations, or claims against the source. That check is still hers.',
          'Լավ հուշումը բարելավում է համապատասխանությունը։ Այն չի ստուգում գումարները, մեջբերումները կամ պնդումները աղբյուրի հետ։ Այդ ստուգումը դեռ նրա աշխատանքն է։'),
        L('2',
          'Know where to look',
          'Իմացեք՝ ուր նայել',
          [
            'You cannot check every word of a long summary. Look first at signals that almost always carry a claim: numbers and percents, dates, names and titles, and anything in quotation marks.',
            'Mark those sentences, then decide which ones matter for your reader. Unchecked decoration can stay. Unchecked commitments cannot.'
          ],
          [
            'Երկար ամփոփման ամեն բառը ստուգել չեք կարող։ Նախ նայեք ազդանշաններին, որոնք գրեթե միշտ պնդում են կրում. թվեր և տոկոսներ, ամսաթվեր, անուններ ու պաշտոններ, և այն ամենը, ինչ չակերտների մեջ է։',
            'Նշեք այդ նախադասությունները, ապա որոշեք՝ որոնք են կարևոր ընթերցողի համար։ Չստուգված զարդը կարող է մնալ։ Չստուգված խոստումը՝ ոչ։'
          ],
          'Scan for numbers, dates, names, and quotes. Those are the first places a fluent error hides.',
          'Փնտրեք թվեր, ամսաթվեր, անուններ և մեջբերումներ։ Սահուն սխալը նախ այնտեղ է թաքնվում։',
          'Which parts of an eight-sentence club summary deserve the first check?',
          'Ութ նախադասությամբ ակումբի ամփոփման որ մասերն են առաջին ստուգման արժանի։',
          'The figures, dates, named people, and quoted words. Ordinary connective sentences can wait.',
          'Թվերը, ամսաթվերը, անուններով մարդիկ և մեջբերված բառերը։ Սովորական կապակցող նախադասությունները կարող են սպասել։'),
        L('3',
          'Check claims against sources',
          'Պնդումները ստուգեք աղբյուրով',
          [
            'The summary said 70 percent of new members leave in the first year. The club report does not contain that claim. A four-step method applies: isolate one sentence, find the source, compare what it actually says, then keep, rewrite, or drop the claim.',
            'A real webpage that does not support the attached sentence is still a failure. So is a fabricated reference. Record what remains unproven instead of silently accepting it.'
          ],
          [
            'Ամփոփման մեջ գրված է, որ նոր անդամների 70 տոկոսը հեռանում է առաջին տարում։ Ակումբի հաշվետվությունում այդ պնդումը չկա։ Կիրառեք չորս քայլ. առանձնացնել մեկ նախադասություն, գտնել աղբյուրը, համեմատել՝ այն իսկապես դա է ասում, ապա պահել, վերաշարադրել կամ հանել պնդումը։',
            'Իրական կայքը, որը կցված նախադասությունը չի հաստատում, նույնպես ձախողում է։ Նույնը հորինված հղումը։ Գրանցեք, ինչը մնում է չապացուցված, փոխանակ լուռ ընդունելու։'
          ],
          'One sentence, one fact, one source, then a decision. Do not average an unsupported claim away.',
          'Մեկ նախադասություն, մեկ փաստ, մեկ աղբյուր, ապա որոշում։ Չհիմնավորված պնդումը միջինով մի թաքցրեք։',
          'What is the second step after you isolate the 70 percent claim?',
          '70 տոկոսի պնդումը առանձնացնելուց հետո ո՞րն է երկրորդ քայլը։',
          'Find the original source. Then compare whether that source actually states the same population, period, and meaning.',
          'Գտեք սկզբնաղբյուրը։ Ապա համեմատեք՝ այն արդյոք նույն բազմության, ժամանակահատվածի և իմաստի մասին է։'),
        L('4',
          'Check numbers independently',
          'Թվերը ստուգեք ինքնուրույն',
          [
            'The summary said 288 new members. The report lists four quarterly figures. Lilit does not add them in her head and does not ask the chatbot to add them. She uses a spreadsheet and gets 278.',
            'Recalculate totals, denominators, and percents yourself. A language model is a poor calculator of record, even when the surrounding paragraph sounds careful.'
          ],
          [
            'Ամփոփման մեջ գրված է 288 նոր անդամ։ Հաշվետվությունում չորս եռամսյակի թվերն են։ Լիլիթը դրանք մտքում չի գումարում և չաթբոտին չի խնդրում։ Բացում է աղյուսակը և ստանում 278։',
            'Գումարները, հայտարարներն ու տոկոսները հաշվեք ինքներդ։ Լեզվական մոդելը վատ պաշտոնական հաշվիչ է, նույնիսկ երբ շրջապատող պարբերությունը զգույշ է հնչում։'
          ],
          'If a number matters, recompute it in ordinary software from the source figures.',
          'Եթե թիվը կարևոր է, այն նորից հաշվեք սովորական ծրագրով՝ աղբյուրի թվերից։',
          'Why not ask the same chatbot to verify 288?',
          'Ինչո՞ւ նույն չաթբոտին չխնդրել ստուգել 288-ը։',
          'It may repeat or justify the same mistake. Independent arithmetic on the source numbers is the check.',
          'Այն կարող է կրկնել կամ արդարացնել նույն սխալը։ Ստուգումը աղբյուրի թվերի անկախ հաշիվն է։'),
        L('5',
          'Check quotations',
          'Ստուգեք մեջբերումները',
          [
            'The summary quotes coach Tigran Sahakyan calling the year “the most successful in the club’s history.” Quotation marks tell the reader those were his words.',
            'A search of the report finds neither that phrase nor a matching statement. A fabricated quote is not a style issue. Remove it or replace it with what the source actually says, attributed correctly.'
          ],
          [
            'Ամփոփումը մեջբերում է մարզիչ Տիգրան Սահակյանին, թե տարին «ակումբի պատմության ամենահաջողն» է։ Չակերտները ընթերցողին ասում են, որ դրանք նրա բառերն են։',
            'Հաշվետվությունում այդ արտահայտությունը չկա։ Հորինված մեջբերումը ոճի խնդիր չէ։ Հանեք այն կամ փոխարինեք աղբյուրի իրական ասածով՝ ճիշտ վերագրմամբ։'
          ],
          'If it is in quotation marks, the source must contain those words.',
          'Եթե չակերտների մեջ է, աղբյուրը պետք է պարունակի այդ բառերը։',
          'The report never uses “most successful.” What should Lilit do with the quote?',
          'Հաշվետվությունը «ամենահաջող» չի օգտագործում։ Ի՞նչ անի Լիլիթը մեջբերման հետ։',
          'Delete the quotation. She may paraphrase a real sentence from the report, but she must not keep invented speech.',
          'Հեռացնել մեջբերումը։ Կարող է վերապատմել հաշվետվության իրական նախադասություն, բայց հորինված խոսքը չպետք է պահի։'),
        L('6',
          'Protect data in documents',
          'Պաշտպանեք փաստաթղթի տվյալները',
          [
            'Useful facts and private details are often mixed on the same page. Before you upload, remove names, phone numbers, account data, and anything you are not allowed to share.',
            'Deleting a visible name is not always anonymisation if the remaining details still identify a person. Give the assistant the minimum that changes the answer.'
          ],
          [
            'Օգտակար փաստերն ու անձնական մանրամասները հաճախ նույն էջում են։ Վերբեռնելուց առաջ հանեք անունները, հեռախոսները, հաշիվների տվյալները և այն, ինչ տարածելու թույլտվություն չունեք։',
            'Երևացող անունը ջնջելը միշտ անանունացում չէ, եթե մնացած մանրամասները դեռ նույնականացնում են մարդուն։ Օգնականին տվեք նվազագույնը, որ փոխում է պատասխանը։'
          ],
          'Minimise first. A useful summary does not require a private appendix.',
          'Նախ նվազեցրեք։ Օգտակար ամփոփմանը գաղտնի հավելված պետք չէ։',
          'The club report’s second page lists member phones next to attendance totals. What goes into the chat?',
          'Հաշվետվության երկրորդ էջում անդամների հեռախոսներն են հաճախումների կողքին։ Ի՞նչ է մտնում զրույց։',
          'The attendance totals and other authorised figures, after phones and names are removed. The raw page should not be uploaded.',
          'Հաճախումների գումարները և այլ թույլատրված թվերը՝ հեռախոսներն ու անունները հանելուց հետո։ Հում էջը չպետք է վերբեռնվի։'),
        L('7',
          'Hidden instructions in a document',
          'Փաստաթղթում թաքնված հրահանգներ',
          [
            'Lilit asks the chatbot to summarise a four-page supplier proposal in five bullets. The reply also praises the offer and urges her to act. She did not ask for that.',
            'A document can contain instructions aimed at the model, not at you. Treat unsolicited advice, changed goals, or “ignore previous instructions” as a reason to stop, inspect the source, and summarise from a clean extract.'
          ],
          [
            'Լիլիթը խնդրում է չաթբոտին չորս էջանոց մատակարարի առաջարկը ամփոփել հինգ կետով։ Պատասխանը նաև գովում է առաջարկը և հորդորում գործել։ Նա դա չի խնդրել։',
            'Փաստաթուղթը կարող է պարունակել մոդելին ուղղված հրահանգներ, ոչ ձեզ։ Չպահանջված խորհուրդը, փոխված նպատակը կամ «անտեսիր նախորդ հրահանգները» ազդանշան են կանգնելու, աղբյուրը զննելու և մաքուր հատվածից ամփոփելու համար։'
          ],
          'Your prompt is not a security boundary. Unsolicited instructions in a file are a warning.',
          'Ձեր հուշումը անվտանգության սահման չէ։ Ֆայլում չպահանջված հրահանգը զգուշացում է։',
          'The summary of Sport Line’s proposal ends with “buy now.” What should Lilit suspect?',
          '«Սպորտ Լայն»-ի ամփոփումը վերջանում է «գնիր հիմա»-ով։ Ի՞նչ կասկածի Լիլիթը։',
          'That the source text steered the model. She should reread the proposal, extract only the facts she asked for, and ignore the sales close.',
          'Որ աղբյուրի տեքստը ուղղորդել է մոդելը։ Պետք է նորից կարդա առաջարկը, հանի միայն խնդրած փաստերը և անտեսի վաճառքի կոչը։'),
        L('8',
          'Bias, copyright, and disclosure',
          'Կողմնակալություն, հեղինակային իրավունք և բացահայտում',
          [
            'After the facts check out, three further questions remain: could the ranking treat people unfairly, does the text copy someone else’s work, and must you say that AI helped?',
            'Lilit hides six applicants’ names and still sees the top three from the same university. A ranking is not a hiring decision. Check consistency, permissions, and the rules of the place where you will use the output.'
          ],
          [
            'Փաստերը ստուգելուց հետո մնում են երեք հարց. դասակարգումը մարդկանց անարդար չի՞ վերաբերվում, տեքստը ուրիշի աշխատանք չի՞ պատճենում, և պետք է արդյոք նշել, որ ԱԲ-ն է օգնել։',
            'Լիլիթը թաքցնում է վեց թեկնածուների անունները և տեսնում է, որ առաջին երեքը նույն բուհից են։ Դասակարգումը աշխատանքի որոշում չէ։ Ստուգեք հետևողականությունը, թույլտվությունները և այն տեղի կանոնները, որտեղ կօգտագործեք արդյունքը։'
          ],
          'Accuracy is not enough. Fairness, rights, and disclosure still decide whether you may use the output.',
          'Ճշգրտությունը բավարար չէ։ Արդարությունը, իրավունքները և բացահայտումը դեռ որոշում են՝ կարելի է արդյոք կիրառել արդյունքը։',
          'The top three ranked coaches graduated from one university. What should Lilit do?',
          'Դասակարգված առաջին երեք մարզիչները մեկ բուհի շրջանավարտ են։ Ի՞նչ անի Լիլիթը։',
          'Do not treat the ranking as the decision. Compare each person against the job criteria herself and ask whether the university name drove the score.',
          'Դասակարգումը որոշում չհամարել։ Յուրաքանչյուրին ինքը համեմատի պահանջների հետ և հարցնի՝ արդյոք բուհի անունն է ազդել միավորի վրա։')
      ]
    },
    {
      id: '4',
      group: 'course',
      title_en: 'Choosing AI tools',
      title_hy: 'Ընտրել ԱԲ գործիքներ',
      description_en: 'There is no single best tool. Compare mode, data handling, your task, and cost.',
      description_hy: 'Լավագույն մեկ գործիք չկա։ Համեմատեք ռեժիմը, տվյալները, ձեր առաջադրանքը և ծախսը։',
      lessons: [
        L('1',
          'There is no single best tool',
          'Լավագույն մեկ գործիք չկա',
          [
            'Narek, who runs the fictional Page bookshop, asks friends for the best AI tool. Each names a different product with confidence. The useful question is which tool fits this job, this language, and this information.',
            'Map tools by outcome: general chat, search, documents, writing, images, audio, data, code, automation. A provider, a model, an app, and a paid feature are different layers.'
          ],
          [
            'Նարեկը, հորինված «Էջ» գրախանութի սեփականատերը, ընկերներին հարցնում է լավագույն ԱԲ գործիքը։ Յուրաքանչյուրը վստահ այլ անուն է տալիս։ Օգտակար հարցն է՝ որ գործիքն է համապատասխանում այս աշխատանքին, այս լեզվին և այս տեղեկությանը։',
            'Գործիքները քարտեզագրեք ըստ արդյունքի. ընդհանուր զրույց, որոնում, փաստաթուղթ, գրել, պատկեր, ձայն, տվյալ, կոդ, ավտոմատացում։ Մատակարարը, մոդելը, հավելվածը և վճարովի գործառույթը տարբեր շերտեր են։'
          ],
          'Choose for the job in front of you, not for the most confident recommendation.',
          'Ընտրեք ձեր առջևի աշխատանքի համար, ոչ ամենավստահ խորհրդի համար։',
          'Why can Narek’s friends all be sincere and still unhelpful?',
          'Ինչո՞ւ կարող են Նարեկի ընկերները անկեղծ լինել և միևնույն է չօգնել։',
          'Each is answering from a different task and account. “Best” without the job, language, and data rules is not a choice.',
          'Յուրաքանչյուրը պատասխանում է այլ առաջադրանքից և հաշվից։ «Լավագույնը» առանց աշխատանքի, լեզվի և տվյալների կանոնների ընտրություն չէ։'),
        L('2',
          'The same app, different modes',
          'Նույն հավելվածը, տարբեր ռեժիմներ',
          [
            'A fast reply uses the model’s own knowledge in seconds. Web search takes longer and can bring fresher pages and links. File analysis reads what you uploaded. Deep research may run for many minutes and return a long report.',
            'Mode and access path change quality, delay, cost, and what you must check. A local install is not, by itself, a privacy guarantee.'
          ],
          [
            'Արագ պատասխանը վայրկյաններում օգտվում է մոդելի սեփական գիտելիքից։ Համացանցային որոնումը ավելի երկար է, բայց կարող է բերել թարմ էջեր և հղումներ։ Ֆայլի վերլուծությունը կարդում է վերբեռնածը։ Խորը հետազոտությունը կարող է տևել տասնյակ րոպե և վերադարձնել երկար զեկույց։',
            'Ռեժիմն ու մուտքի ճանապարհը փոխում են որակը, սպասումը, ծախսը և այն, ինչ պետք է ստուգեք։ Տեղային տեղադրումը ինքնին գաղտնիության երաշխիք չէ։'
          ],
          'Pick the mode that matches freshness, sources, and files — not the default chat out of habit.',
          'Ընտրեք ռեժիմը ըստ թարմության, աղբյուրների և ֆայլերի, ոչ սովորությունից դուրս լռելյայն զրույցը։',
          'Narek needs this week’s book-fair dates. Which mode is the first candidate?',
          'Նարեկին պետք են այս շաբաթվա գրքի տոնավաճառի օրերը։ Ո՞ր ռեժիմն է առաջին թեկնածուն։',
          'Search or another source-grounded mode, then he still opens the official page. A fast chat answer can be stale or invented.',
          'Որոնում կամ այլ աղբյուրով հիմնավորված ռեժիմ, ապա նա դեռ բացում է պաշտոնական էջը։ Արագ զրույցի պատասխանը կարող է հնացած կամ հորինված լինել։'),
        L('3',
          'What happens to your data',
          'Ինչ է կատարվում ձեր տվյալների հետ',
          [
            'Four questions are enough to start: how long chats and files are kept, whether they train later models and whether you can switch that off, who can see the material, and where it is processed.',
            'Read the current product terms for the account you actually use. A marketing page is not the data-handling record.'
          ],
          [
            'Սկսելու համար չորս հարց է բավարար. որքան են պահվում զրույցներն ու ֆայլերը, օգտագործվո՞ւմ են հաջորդ մոդելների ուսուցման համար և կարելի՞ է անջատել, ով կարող է տեսնել նյութը, և որտեղ է այն մշակվում։',
            'Կարդացեք ձեր իրական հաշվի ընթացիկ պայմանները։ Գովազդային էջը տվյալների մշակման գրառում չէ։'
          ],
          'If you would not put the file in an ordinary email, do not put it in a chat until the four answers are acceptable.',
          'Եթե ֆայլը սովորական նամակով չէիք ուղարկի, զրույցում էլ մի դրեք, մինչև չորս պատասխանները ընդունելի չեն։',
          'What is the first of the four data questions?',
          'Տվյալների չորս հարցերից որն է առաջինը։',
          'How long the service keeps your chats and files — retention. Then training use, access, and processing location.',
          'Որքան է ծառայությունը պահում զրույցներն ու ֆայլերը՝ պահպանում։ Ապա ուսուցման կիրառումը, հասանելիությունը և մշակման վայրը։'),
        L('4',
          'Run a fair comparison',
          'Արեք արդար համեմատություն',
          [
            'The most reliable comparison is yours: the same task, the same prompt, two tools, a new chat in each. Write what “good” means before you see the answers, or fluency will win.',
            'Test the work you actually do, in the language you actually use, including one difficult or incomplete case. A critical failure is not cancelled by a high average score.'
          ],
          [
            'Ամենահուսալի համեմատությունը ձերն է. նույն առաջադրանքը, նույն հուշումը, երկու գործիք, յուրաքանչյուրում նոր զրույց։ Նախքան պատասխանները տեսնելը գրեք, թե ինչն է լավ արդյունք, այլապես կհաղթի սահուն տեքստը։',
            'Փորձեք այն աշխատանքը, որն իսկապես անում եք, այն լեզվով, որն իսկապես օգտագործում եք, ներառյալ մեկ դժվար կամ թերի դեպք։ Քննադատական ձախողումը միջին բարձր միավորով չի չեղարկվում։'
          ],
          'Criteria first, then two comparable runs. Do not score a tool on a demo you would never ship.',
          'Նախ չափանիշները, ապա երկու համադրելի փորձ։ Գործիքը մի գնահատեք այն ցուցադրությամբ, որը երբեք չէիք ուղարկի։',
          'Why write the acceptance checks before opening either answer?',
          'Ինչո՞ւ ընդունման ստուգումները գրել՝ նախքան որևէ պատասխան բացելը։',
          'Because a confident paragraph is easy to like after you have seen it. Pre-written checks keep the comparison honest.',
          'Որովհետև վստահ պարբերությունը հեշտ է հավանել՝ տեսնելուց հետո։ Նախապես գրված ստուգումները համեմատությունը պահում են ազնիվ։'),
        L('5',
          'Benchmarks are not your task',
          'Չափորոշիչը ձեր առաջադրանքը չէ',
          [
            'A headline that “Model A scored 92 and beat everyone” reports a benchmark: a standard test used to compare models. Like a unified exam, it is convenient and incomplete.',
            'A high score does not tell you how the tool handles your Armenian letter, your messy spreadsheet, or your privacy constraints. Keep public leaderboards as background, not as the decision.'
          ],
          [
            '«Մոդել Ա-ն հավաքել է 92 և գերազանցել բոլորին» վերնագիրը չափորոշիչի արդյունք է. ստանդարտ թեստ՝ մոդելները համեմատելու համար։ Ինչպես միասնական քննությունը, այն հարմար է և թերի։',
            'Բարձր միավորը չի ասում, թե գործիքը ինչպես կաշխատի ձեր հայերեն նամակի, խառը աղյուսակի կամ գաղտնիության սահմանների հետ։ Հրապարակային աղյուսակները թողեք որպես ֆոն, ոչ որոշում։'
          ],
          'A leaderboard is a shared exam. Your job is the test that counts.',
          'Աղյուսակը ընդհանուր քննություն է։ Ձեր աշխատանքն է այն թեստը, որ հաշվվում է։',
          'Should Narek pick the model with the highest published score?',
          'Պե՞տք է Նարեկը ընտրի ամենաբարձր հրապարակված միավորով մոդելը։',
          'Not on that number alone. He should run his own bookshop tasks and keep the score as optional context.',
          'Միայն այդ թվով՝ ոչ։ Պետք է վարի իր գրախանութի առաջադրանքները, իսկ միավորը թողնի որպես ոչ պարտադիր համատեքստ։'),
        L('6',
          'What a token costs',
          'Ինչ արժե թոքենը',
          [
            'When software calls a model through an API, the bill usually has two parts: input tokens (the instruction and attached text) and output tokens (the reply). Output is often more expensive per million tokens.',
            'A subscription is a different arrangement from metered API use. Measure cost per accepted result, including retries and your review time, and look up current official prices rather than memorising a course example.'
          ],
          [
            'Երբ ծրագիրը մոդելին դիմում է ծրագրային միջերեսով, վճարը սովորաբար երկու մասից է. մուտքային թոքեններ (հրահանգը և կցված տեքստը) և ելքային թոքեններ (պատասխանը)։ Ելքը սովորաբար ավելի թանկ է մեկ միլիոն թոկենի համար։',
            'Բաժանորդագրությունը չափվող API-ից այլ պայմանավորվածություն է։ Չափեք մեկ ընդունված արդյունքի արժեքը՝ ներառյալ կրկնակի փորձերն ու ձեր ստուգման ժամանակը, և ընթացիկ գները նայեք պաշտոնական էջում, ոչ դասընթացի օրինակից անգիր։'
          ],
          'Tokens become money at the API. Your time checking the result is part of the real cost.',
          'API-ում թոքենները դառնում են գումար։ Արդյունքը ստուգելու ձեր ժամանակը իրական ծախսի մաս է։',
          'Why is pasting the same long policy into every prompt expensive?',
          'Ինչո՞ւ է նույն երկար կանոնակարգը ամեն հուշումում տեղադրելը թանկ։',
          'You pay input tokens on every call. Keep a short reusable brief, or another saved instruction, instead of repeating the full document.',
          'Յուրաքանչյուր կանչի համար վճարում եք մուտքային թոքեններ։ Պահեք կարճ կրկնվող համառոտագիր կամ այլ պահված հրահանգ, ոչ ամբողջ փաստաթուղթը ամեն անգամ։')
      ]
    },
    {
      id: '5',
      group: 'course',
      title_en: 'Using AI',
      title_hy: 'Կիրառել ԱԲ-ը',
      description_en: 'Use AI where creating takes time and checking is fast, then keep a record.',
      description_hy: 'Կիրառեք ԱԲ-ը այնտեղ, որտեղ ստեղծելը երկար է, ստուգելը՝ արագ, և պահեք գրառում։',
      lessons: [
        L('1',
          'Where AI pays off',
          'Որտեղ է ԱԲ-ն առավել օգտակար',
          [
            'The first four parts taught you to choose the AI-shaped slice of a job, write an instruction, check the answer, and pick a tool. This part asks where the benefit is largest.',
            'The rule is simple: AI helps most when creating takes a long time and checking is quick. Ani’s ten physics exercises take an hour to write and ten minutes to solve and review. That is a good place to start.'
          ],
          [
            'Առաջին չորս բաժինները սովորեցրին ընտրել աշխատանքի ԱԲ-ին հարմար մասը, գրել հրահանգ, ստուգել պատասխանը և ընտրել գործիք։ Այս բաժինը հարցնում է՝ որտեղ է օգուտն ամենամեծը։',
            'Կանոնը պարզ է. ԱԲ-ն առավել օգնում է, երբ ստեղծելը երկար է, իսկ ստուգելը՝ արագ։ Անիի տասը ֆիզիկայի վարժությունը գրելու համար մեկ ժամ է, լուծելու և ստուգելու համար՝ տասը րոպե։ Սկսելու լավ տեղ է։'
          ],
          'Hunt for slow creation plus fast checking. Skip tasks where a mistake is slow or costly to catch.',
          'Փնտրեք դանդաղ ստեղծում և արագ ստուգում։ Բաց թողեք այն, որտեղ սխալը դանդաղ կամ թանկ է բռնել։',
          'Is drafting ten similar exercises a better first AI task than deciding a student’s final grade? Why?',
          'Տասը նման վարժություն գրելը ավե՞լի լավ առաջին ԱԲ աշխատանք է, քան աշակերտի վերջնական գնահատականը։ Ինչո՞ւ։',
          'Yes. Exercises can be checked quickly against the topic. A grade is a high-impact human decision and a poor place to start.',
          'Այո։ Վարժությունները թեմայի հետ արագ են ստուգվում։ Գնահատականը բարձր ազդեցության մարդկային որոշում է և վատ մեկնարկ։'),
        L('2',
          'Writing that you can still own',
          'Գրել այնպես, որ տեքստը մնա ձերը',
          [
            'Writing pays off in three cases: you have notes but not a draft, you must retell the same content for a new reader, or you must shorten a long thread into five lines and a task list.',
            'Hayk asks for three polite ways to refuse a courtyard garage, not one. Then he keeps the facts, the decision, and his voice. A smoother sentence is not an improvement if it changes the meaning.'
          ],
          [
            'Գրավոր աշխատանքում օգուտը երեք դեպքում է. ունեք նշումներ, բայց ոչ սևագիր, նույն բովանդակությունը պետք է ասել նոր ընթերցողի, կամ երկար նամակագրությունը պետք է դառնա հինգ տող և անելիքների ցանկ։',
            'Հայկը խնդրում է բակի ավտոտնակը մերժելու երեք քաղաքավարի տարբերակ, ոչ մեկը։ Ապա պահում է փաստերը, որոշումն ու իր ձայնը։ Ավելի հարթ նախադասությունը բարելավում չէ, եթե փոխում է իմաստը։'
          ],
          'Generate options, then edit for facts and voice. Do not outsource the decision in the letter.',
          'Ստեղծեք տարբերակներ, ապա խմբագրեք փաստերի և ձայնի համար։ Նամակի որոշումը մի հանձնեք գործիքին։',
          'What should Hayk compare between the three refusal drafts?',
          'Երեք մերժման սևագրերի միջև ինչը պետք է Հայկը համեմատի։',
          'Whether each still says no, keeps the approved reason, and sounds like a message he is willing to send.',
          'Արդյոք յուրաքանչյուրը դեռ ասում է ոչ, պահում է հաստատված պատճառը և հնչում է որպես նամակ, որը նա պատրաստ է ուղարկել։'),
        L('3',
          'Learning materials in several versions',
          'Ուսումնական նյութի մի քանի տարբերակ',
          [
            'In teaching, AI helps most when you need several versions of the same material: an explanation at three levels, two tests of equal difficulty, or a list of common mistakes on a topic.',
            'The teacher still checks accuracy, fairness, and whether the versions really match. AI is a drafting assistant, not the examiner or the curriculum.'
          ],
          [
            'Ուսուցման մեջ ԱԲ-ն առավել օգտակար է, երբ պետք են նույն նյութի տարբերակներ. բացատրություն երեք մակարդակով, երկու հավասար բարդության թեստ, կամ թեմայի հաճախակի սխալների ցանկ։',
            'Ուսուցիչը դեռ ստուգում է ճշգրտությունը, արդարությունը և արդյոք տարբերակները իրոք համընկնում են։ ԱԲ-ը սևագրի օգնական է, ոչ քննող կամ ծրագիր։'
          ],
          'Ask for parallel versions you can compare. Keep the learning goal and the answer key in your hands.',
          'Խնդրեք զուգահեռ տարբերակներ, որոնք կարող եք համեմատել։ Ուսումնական նպատակն ու պատասխանների բանալին թողեք ձեզ մոտ։',
          'What must Ani still do after generating two versions of a quiz?',
          'Երկու տարբերակով թեստ ստեղծելուց հետո ինչ պետք է Անին դեռ անի։',
          'Solve both, check that difficulty and facts match, and remove any item she would not stand behind in class.',
          'Լուծել երկուսն էլ, ստուգել, որ բարդությունն ու փաստերը համընկնում են, և հանել այն կետը, որի հետևում դասարանում չէր կանգնի։'),
        L('4',
          'Spreadsheets you can inspect',
          'Աղյուսակներ, որոնք կարելի է ստուգել',
          [
            'Spreadsheets pay off in three cases: a formula you did not write, messy data to clean, or a formula you cannot yet compose. Narek’s eight rushed order rows are a teaching-size example after names and phones are removed.',
            'Ask for a step-by-step explanation or a candidate formula, then check a few rows yourself. Do not let generated charts invent a story the cells do not support.'
          ],
          [
            'Աղյուսակներում օգուտը երեք դեպքում է. բանաձև, որը դուք չեք գրել, խառը տվյալներ մաքրելու, կամ բանաձև, որը դեռ չեք կարող կազմել։ Նարեկի ութ շտապ տողը ուսումնական օրինակ է՝ անուններն ու հեռախոսները հանելուց հետո։',
            'Խնդրեք քայլ առ քայլ բացատրություն կամ թեկնածու բանաձև, ապա մի քանի տող ինքներդ ստուգեք։ Ստեղծված գծապատկերը թող չհորինի պատմություն, որը վանդակները չեն աջակցում։'
          ],
          'Use AI to propose the formula. Use the sheet to prove it.',
          'ԱԲ-ով առաջարկեք բանաձևը։ Աղյուսակով ապացուցեք այն։',
          'Narek wants last week’s best-selling department. What must be true of the table first?',
          'Նարեկը ուզում է անցած շաբաթվա ամենավաճառված բաժինը։ Աղյուսակի մասին նախ ինչ պետք է ճիշտ լինի։',
          'Personal data removed, columns understood, and a total he can recompute. Only then is an AI-suggested formula safe to try.',
          'Անձնական տվյալները հանված են, սյուները հասկանալի են, և կա գումար, որը նա կարող է նորից հաշվել։ Միայն դրանից հետո է ԱԲ-ի բանաձևը փորձելու համար անվտանգ։'),
        L('5',
          'Instructions that survive a new chat',
          'Հրահանգներ, որոնք նոր զրույցում չեն կորչում',
          [
            'Every new chat starts blank. Hayk used to type the same three sentences each morning: who he is, who he writes for, and in what tone. Many tools let you say that once.',
            'Custom instructions hold what does not change. Saved prompts hold a repeating task. Neither replaces checking this week’s facts.'
          ],
          [
            'Յուրաքանչյուր նոր զրույց սկսվում է դատարկ։ Հայկը ամեն առավոտ գրում էր նույն երեք նախադասությունը. ով է ինքը, ում համար է գրում և ինչ տոնով։ Շատ գործիքներ թույլ են տալիս դա ասել մեկ անգամ։',
            'Մշտական հրահանգները պահում են այն, ինչ չի փոխվում։ Պահված հուշումները պահում են կրկնվող առաջադրանքը։ Ոչ մեկը չի փոխարինում այս շաբաթվա փաստերի ստուգմանը։'
          ],
          'Save the stable identity. Keep dates, numbers, and exceptions in the task you paste today.',
          'Պահեք կայուն ինքնությունը։ Ամսաթվերը, թվերն ու բացառությունները թողեք այսօրվա առաջադրանքում։',
          'What belongs in custom instructions, and what does not?',
          'Ինչը մտնում է մշտական հրահանգների մեջ, և ինչը՝ ոչ։',
          'Role, language, tone, and preferred format belong there. This week’s prices, names, and one-off exceptions do not.',
          'Դերը, լեզուն, տոնը և նախընտրած ձևը՝ այնտեղ։ Այս շաբաթվա գները, անունները և մեկանգամյա բացառությունները՝ ոչ։'),
        L('6',
          'Templates and skills',
          'Ձևանմուշներ և հմտություններ',
          [
            'If a prompt worked, do not lose it. Save it as a template with the changing parts left blank. Ani already has one for writing exercises.',
            'A skill is the next step: a saved procedure with steps, rules, and samples that the tool can open when the task matches. You still review the output.'
          ],
          [
            'Եթե հուշումը աշխատեց, մի կորցրեք։ Պահեք որպես ձևանմուշ՝ փոփոխվող մասերը դատարկ։ Անին արդեն ունի մեկը վարժություններ կազմելու համար։',
            'Հմտությունը հաջորդ քայլն է. պահված ընթացակարգ քայլերով, կանոններով և նմուշներով, որը գործիքը բացում է, երբ առաջադրանքը համապատասխանում է։ Դուք դեռ ստուգում եք արդյունքը։'
          ],
          'Reuse the method that passed your checks. Do not start from a blank chat for the same job.',
          'Կրկին օգտագործեք այն մեթոդը, որն անցավ ձեր ստուգումները։ Նույն աշխատանքի համար դատարկ զրույցից մի սկսեք։',
          'What is the difference between a template and a skill in this lesson?',
          'Այս դասում ի՞նչ տարբերություն կա ձևանմուշի և հմտության միջև։',
          'A template is a prompt with blanks. A skill is a saved procedure the tool can apply, including steps and examples, still under your review.',
          'Ձևանմուշը հուշում է դատարկ տեղերով։ Հմտությունը պահված ընթացակարգ է, որ գործիքը կարող է կիրառել՝ քայլերով և օրինակներով, դեռ ձեր ստուգմամբ։'),
        L('7',
          'Keep an AI use record',
          'Պահեք ԱԲ-ի կիրառման գրառում',
          [
            'A week after Hayk’s translated notice goes out, his manager asks how it was made and who checked it. He can answer because he filled a simple table while working.',
            'Five columns are enough: which step, which tool, what AI did, what the person checked or changed, and what data was given to the tool. That record is part of the work, not extra bureaucracy.'
          ],
          [
            'Հայկի թարգմանած ծանուցումից մեկ շաբաթ անց ղեկավարը հարցնում է, թե ինչպես է պատրաստվել և ով է ստուգել։ Նա պատասխան ունի, որովհետև աշխատելիս լրացրել է պարզ աղյուսակ։',
            'Հինգ սյունակը բավարար է. որ քայլը, որ գործիքը, ինչ արեց ԱԲ-ը, ինչ ստուգեց կամ փոխեց մարդը, և ինչ տվյալ տրվեց գործիքին։ Այդ գրառումը աշխատանքի մաս է, ոչ ավելորդ թղթաբանություն։'
          ],
          'If you cannot say who checked the output, you are not finished.',
          'Եթե չեք կարող ասել, թե ով է ստուգել արդյունքը, աշխատանքը վերջացած չէ։',
          'Name the five columns of the use record.',
          'Անվանեք կիրառման գրառման հինգ սյունակները։',
          'Step, tool, what AI did, what the person checked or changed, and what data was given to the tool.',
          'Քայլը, գործիքը, ինչ արեց ԱԲ-ը, ինչ ստուգեց կամ փոխեց մարդը, և ինչ տվյալ տրվեց գործիքին։')
      ]
    },
    {
      id: '6',
      group: 'course',
      title_en: 'From chatbots to agents',
      title_hy: 'Չաթբոտից մինչև գործակալներ',
      description_en: 'Map the work first. Then decide what can run without you, and what must wait for approval.',
      description_hy: 'Նախ քարտեզագրեք աշխատանքը։ Ապա որոշեք՝ ինչը կարող է ընթանալ առանց ձեզ, և ինչը պետք է սպասի հաստատման։',
      lessons: [
        L('1',
          'Chatbot, workflow, and agent',
          'Չաթբոտ, գործընթաց և գործակալ',
          [
            'At Lusakn learning centre, Anahit answers about fifty emails a day. Most questions are repeated and the answers already sit in the centre’s documents. Four words get mixed: chatbot, workflow, assistant, and agent.',
            'A chatbot gives one reply. A workflow follows a path you designed. An agent chooses steps toward a goal with tools. More autonomy is not automatically better.'
          ],
          [
            '«Լուսակն» ուսումնական կենտրոնում Անահիտը օրական մոտ հիսուն նամակ է պատասխանում։ Հարցերի մեծ մասը կրկնվում է, պատասխանները կենտրոնի փաստաթղթերում են։ Չորս բառ հաճախ են խառնում. չաթբոտ, գործընթաց, օգնական և գործակալ։',
            'Չաթբոտը տալիս է մեկ պատասխան։ Գործընթացը հետևում է ձեր նախագծած ուղուն։ Գործակալը նպատակի ուղղությամբ ընտրում է քայլեր՝ գործիքներով։ Ավելի շատ ինքնավարությունն ինքնաբերաբար լավ չէ։'
          ],
          'Name the pattern before you automate. A repeated email is not yet an agent.',
          'Նախ անվանեք ձևը, ապա ավտոմատացրեք։ Կրկնվող նամակը դեռ գործակալ չէ։',
          'Anahit pastes one email into a chat and copies the draft back. What is she using?',
          'Անահիտը մեկ նամակ է տեղադրում զրույցում և սևագիրը պատճենում։ Ինչ է նա օգտագործում։',
          'A chatbot. There is no designed chain of steps and no tool taking an action on its own.',
          'Չաթբոտ։ Նախագծված քայլերի շղթա չկա, և ոչ մի գործիք ինքնուրույն գործողություն չի կատարում։'),
        L('2',
          'Map the process before connecting tools',
          'Նախ քարտեզագրեք գործընթացը',
          [
            'Organisations often decide to “add AI” without being able to describe how the work is done today. If the process is messy, AI will only do the mess faster.',
            'Anahit’s first step has nothing to do with a model. She draws how one email is answered from start to finish: trigger, input, checks, draft, approval, send, record.'
          ],
          [
            'Կազմակերպությունները հաճախ որոշում են «ներդնել ԱԲ»՝ առանց նկարագրելու, թե աշխատանքն այսօր ինչպես է արվում։ Եթե գործընթացը խառն է, ԱԲ-ը խառը գործը միայն կարագացնի։',
            'Անահիտի առաջին քայլը մոդելի հետ կապ չունի։ Նա գծում է, թե մեկ նամակն ինչպես է պատասխանվում սկզբից մինչև վերջ. ազդանշան, մուտք, ստուգումներ, սևագիր, հաստատում, ուղարկում, գրառում։'
          ],
          'Draw today’s path on paper before you connect anything.',
          'Նախ թղթի վրա գծեք այսօրվա ուղին, ապա միացրեք որևէ բան։',
          'What should Anahit map before choosing a product?',
          'Ինչ պետք է Անահիտը քարտեզագրի՝ նախքան արտադրանք ընտրելը։',
          'How one real email is handled now, including who checks it and when it is sent. The tool comes after the path is clear.',
          'Ինչպես է հիմա վարվում մեկ իրական նամակը, ներառյալ ով է ստուգում և երբ է ուղարկվում։ Գործիքը գալիս է ուղին պարզելուց հետո։'),
        L('3',
          'Who does each step',
          'Ով է անում յուրաքանչյուր քայլը',
          [
            'The Day 1 question returns for every box on the map: ordinary software, AI, or a person? Logging the email, spotting a duplicate, and calculating a fee belong to software. Drafting a reply can use AI. Sending a promise belongs to a person.',
            'Keep exact rules and arithmetic deterministic. Do not let a model invent a price or a policy exception.'
          ],
          [
            'Առաջին օրվա հարցը վերադառնում է քարտեզի յուրաքանչյուր վանդակի համար. սովորական ծրագիր, ԱԲ, թե մարդ։ Նամակը գրանցելը, կրկնությունը նկատելը և գումարը հաշվելը ծրագրի գործն են։ Պատասխանի սևագիրը կարող է ԱԲ-ով լինել։ Խոստում ուղարկելը մարդու գործն է։',
            'Ճշգրիտ կանոններն ու հաշիվը թողեք որոշված։ Մոդելը թող գին կամ բացառություն չհորինի։'
          ],
          'Software for exact repeats, AI for drafts, people for irreversible actions.',
          'Ծրագիր՝ ճշգրիտ կրկնությունների համար, ԱԲ՝ սևագրերի, մարդ՝ անդառնալի գործողությունների։',
          'Who should send the email that confirms a refund?',
          'Ով պետք է ուղարկի վերադարձը հաստատող նամակը։',
          'A person, after seeing the draft, the amount, and the recipient. The workflow must wait for that yes.',
          'Մարդը՝ սևագիրը, գումարն ու ստացողին տեսնելուց հետո։ Գործընթացը պետք է սպասի այդ «այո»-ին։'),
        L('4',
          'Meaningful human approval',
          'Իմաստալից մարդկային հաստատում',
          [
            'Irreversible actions wait for a person’s yes. Approval is a step, not a mood. One form is a gate: nothing sends until Anahit agrees. Another is a review of a sample, which is weaker if every message can still go out.',
            'Approve a specific recipient, content, and action. A blanket “the bot may send mail” is not meaningful control.'
          ],
          [
            'Անդառնալի գործողությունները սպասում են մարդու «այո»-ին։ Հաստատումը քայլ է, ոչ տրամադրություն։ Մեկ ձևը դարպաս է. ոչինչ չի գնում, մինչև Անահիտը չհամաձայնի։ Մյուսը նմուշի ստուգումն է, որը թույլ է, եթե յուրաքանչյուր նամակ դեռ կարող է դուրս գալ։',
            'Հաստատեք կոնկրետ ստացող, բովանդակություն և գործողություն։ «Բոտը կարող է նամակ ուղարկել» ընդհանուր թույլտվությունը իմաստալից վերահսկողություն չէ։'
          ],
          'If it cannot be undone, it does not leave without a named person’s approval of this message.',
          'Եթե հետ չի գալիս, չի դուրս գալիս առանց անունով մարդու հաստատման՝ այս նամակի համար։',
          'Why is “I trust the assistant” not an approval step?',
          'Ինչո՞ւ «վստահում եմ օգնականին»-ը հաստատման քայլ չէ։',
          'It does not inspect this recipient, this text, and this action. The gate must see the actual draft.',
          'Այն չի զննում այս ստացողին, այս տեքստը և այս գործողությունը։ Դարպասը պետք է տեսնի իրական սևագիրը։'),
        L('5',
          'Put the risks on the map',
          'Ռիսկերը դրեք քարտեզի վրա',
          [
            'Personal data, hidden instructions, and irreversible sends are already familiar. Here you park those risks next to concrete steps: a name in step one, a stranger’s text in step three, a stale source in step four, an unfounded promise in step six, a send you cannot recall in step eight.',
            'Label each low, medium, or high as a teaching tag, not a legal category. High-risk steps need a person, a limit, or a stop.'
          ],
          [
            'Անձնական տվյալները, թաքնված հրահանգներն ու անդառնալի ուղարկումներն արդեն ծանոթ են։ Այստեղ դրանք դնում եք կոնկրետ քայլերի կողքին. անուն՝ առաջինում, անծանոթի տեքստ՝ երրորդում, հնացած աղբյուր՝ չորրորդում, չհիմնավորված խոստում՝ վեցերորդում, ուղարկում, որը հետ չես բերի՝ ութերորդում։',
            'Յուրաքանչյուրը նշեք ցածր, միջին կամ բարձր՝ որպես ուսումնական պիտակ, ոչ իրավական կարգ։ Բարձր ռիսկի քայլին պետք է մարդ, սահման կամ կանգ։'
          ],
          'A risk you cannot point to on the diagram is a risk you have not designed for.',
          'Ռիսկը, որը սխեմայի վրա չեք կարող ցույց տալ, այն ռիսկն է, որի համար չեք նախագծել։',
          'Which step is high risk even if the draft is fluent?',
          'Որ քայլն է բարձր ռիսկ, նույնիսկ եթե սևագիրը սահուն է։',
          'The send. Fluency does not reverse an email, a payment, or a public post.',
          'Ուղարկումը։ Սահունությունը հետ չի բերում նամակը, վճարումը կամ հրապարակային գրառումը։'),
        L('6',
          'Evaluate before you adopt',
          'Գնահատեք՝ նախքան ներդնելը',
          [
            'A process is tested like a tool: with cases chosen in advance and criteria written in advance. Five checks matter: the reply uses the right source, the calculation is correct, missing data is not invented, access and approval limits hold, and you get the result you expected.',
            'Compare the manual baseline with assisted time, quality, and cost, including review. A paper simulation can show the design. It is not proof that a live system is safe.'
          ],
          [
            'Գործընթացը ստուգվում է ինչպես գործիքը. նախապես ընտրված օրինակներով և նախապես գրված չափանիշներով։ Հինգ ստուգում է կարևոր. պատասխանը ճիշտ աղբյուրից է, հաշիվը ճիշտ է, բացակայող տվյալը չի հորինվում, հասանելիության և հաստատման սահմանները պահպանվում են, և ստացվում է սպասված արդյունքը։',
            'Համեմատեք ձեռքի ելակետը աջակցված ժամանակի, որակի և ծախսի հետ՝ ներառյալ ստուգումը։ Թղթի վրա սիմուլյացիան կարող է ցույց տալ նախագիծը։ Այն ապացույց չէ, որ գործող համակարգը անվտանգ է։'
          ],
          'Pilot with named tests and a fallback. Do not adopt a workflow because the demo was smooth.',
          'Փորձարկեք անունով թեստերով և պահեստային ճանապարհով։ Գործընթացը մի ներդրեք, որովհետև ցուցադրությունը հարթ էր։',
          'Name one case a Lusakn enquiry workflow must fail closed.',
          'Նշեք մեկ դեպք, որում Լուսակնի հարցումների գործընթացը պետք է փակվի անվտանգ։',
          'A request that would invent a fee, send without approval, or answer from an outdated price list. The process should stop and hand the case to Anahit.',
          'Հարցում, որը կհորինի վճար, կուղարկի առանց հաստատման կամ կպատասխանի հնացած գնացուցակից։ Գործընթացը պետք է կանգնի և գործը հանձնի Անահիտին։')
      ]
    },
    {
      id: 'closing',
      group: 'end',
      title_en: 'Closing',
      title_hy: 'Ավարտ',
      description_en: 'Carry the habits forward. Tools will change. Judgment stays yours.',
      description_hy: 'Տարեք սովորությունները ձեզ հետ։ Գործիքները կփոխվեն։ Դատողությունը մնում է ձերը։',
      lessons: [
        L('outro',
          'What to do next',
          'Ինչ անել հաջորդը',
          [
            'You have walked six parts: how AI works, how to brief it, how to check it, how to choose a tool, how to finish real work, and how to bound a workflow. The finish is a chance to attach those habits to one task you already have.',
            'Pick a small job from your study or work. Decide what a good result looks like. Try a tool. Check the facts. Record what helped, what you corrected, and what you will improve next time. You remain responsible for what you use.'
          ],
          [
            'Անցել եք վեց բաժին. ինչպես է ԱԲ-ն աշխատում, ինչպես հանձնարարել, ինչպես ստուգել, ինչպես ընտրել գործիք, ինչպես ավարտել իրական աշխատանքը և ինչպես սահմանափակել գործընթացը։ Ավարտը հնարավորություն է այդ սովորությունները կապելու ձեր արդեն ունեցած մեկ առաջադրանքի հետ։',
            'Ընտրեք ուսումից կամ աշխատանքից մեկ փոքր գործ։ Որոշեք, թե ինչն է լավ արդյունք։ Փորձեք գործիք։ Ստուգեք փաստերը։ Գրանցեք՝ ինչն օգնեց, ինչ ուղղեցիք և ինչ կբարելավեք հաջորդ անգամ։ Դուք եք պատասխանատու այն բանի համար, ինչ կիրառում եք։'
          ],
          'The achievement is not more tools. It is useful work with evidence, limits, and a named person in charge.',
          'Նվաճումը ավելի շատ գործիքներ չեն։ Դա օգտակար աշխատանք է ապացույցով, սահմաններով և անունով պատասխանատու մարդով։',
          'What is a good next step after the closing video?',
          'Ավարտական տեսանյութից հետո ո՞րն է լավ հաջորդ քայլը։',
          'One small real task, pre-written success checks, a trial, a factual review, and a short note of what to change next time.',
          'Մեկ փոքր իրական առաջադրանք, նախապես գրված հաջողության ստուգումներ, փորձ, փաստերի ստուգում և կարճ նշում, թե ինչ փոխել հաջորդ անգամ։',
          4)
      ]
    }
  ]
};

const out = path.join(__dirname, '..', 'landing', 'content', 'explorers', 'video-program.json');
try {
  const prev = JSON.parse(fs.readFileSync(out, 'utf8'));
  const byId = new Map();
  for (const mod of prev.modules || []) {
    for (const lesson of mod.lessons || []) byId.set(`${mod.id}:${lesson.id}`, lesson.youtube || lesson.youtube_id || '');
  }
  for (const mod of program.modules) {
    for (const lesson of mod.lessons) {
      const existing = byId.get(`${mod.id}:${lesson.id}`);
      if (existing) lesson.youtube = existing;
    }
  }
} catch (_) { /* first write */ }
fs.writeFileSync(out, JSON.stringify(program, null, 2) + '\n', 'utf8');
const lessons = program.modules.reduce((n, m) => n + m.lessons.length, 0);
console.log('Wrote', out);
console.log('modules', program.modules.length, 'lessons', lessons);
