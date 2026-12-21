/* AI for Educators: modules and lessons, shared by ai-educators.html and the
   home page card.

   TO PUBLISH A LESSON: paste its YouTube link between the quotes of `video`.
   A lesson with an empty `video` shows as "coming soon". */
(function (global) {
  "use strict";
  const L = (n, video, en, enOut, hy, hyOut) => ({ n, video, en: { title: en, output: enOut }, hy: { title: hy, output: hyOut } });
  const modules = [
    { en: { title: "Foundations and first wins", copy: "Get a reliable first result on your own course material." },
      hy: { title: "Հիմունքներ և առաջին արդյունքներ", copy: "Ստացեք առաջին վստահելի արդյունքը ձեր առարկայի նյութերով։" },
      lessons: [
        L("1.1", "https://youtu.be/l7x9Aw6rmpM", "What AI is and how it works", "A realistic picture of what AI does well and where it fails", "Ի՞նչ է արհեստական բանականությունը և ինչպե՞ս է այն աշխատում", "Իրատեսական պատկերացում ԱԲ-ի ուժեղ կողմերի և սխալների մասին"),
        L("1.2", "https://youtu.be/xwcX86vLhg0", "The art of asking: prompting for academics", "A reusable prompt template for your discipline", "Հարց տալու արվեստը", "Ձեր առարկայի համար բազմակի օգտագործման հրահանգի ձևանմուշ"),
        L("1.3", "https://youtu.be/QX9xPINxchQ", "Working from your own materials", "A course notebook that answers only from your sources", "Ինչպե՞ս աշխատել սեփական նյութերի հետ", "Առարկայի նոթատետր, որը պատասխանում է միայն ձեր աղբյուրների հիման վրա"),
        L("1.4", "https://youtu.be/i3WRghIX1oA", "Safe and responsible use of AI", "A one-page personal checklist for privacy, copyright and disclosure", "Արհեստական բանականության անվտանգ և պատասխանատու կիրառում", "Մեկ էջանոց անձնական ստուգաթերթ՝ գաղտնիության, հեղինակային իրավունքի և ԱԲ-ի կիրառումը նշելու համար")
      ] },
    { en: { title: "Course and lesson design", copy: "Build the skeleton of a course, from learning outcomes to adapted materials." },
      hy: { title: "Առարկայի և դասի նախագծում", copy: "Կառուցեք առարկայի հիմքը՝ վերջնարդյունքներից մինչև հարմարեցված նյութեր։" },
      lessons: [
        L("2.1", "", "From a topic list to a syllabus", "A content plan and draft syllabus with an alignment table", "Թեմաների ցանկից մինչև առարկայի ծրագիր", "Թեմատիկ պլան և առարկայի ծրագրի նախագիծ՝ համապատասխանության աղյուսակով"),
        L("2.2", "", "A 90-minute session plan", "A session plan template you can reuse every week", "90 րոպեանոց դասի պլան", "Դասի պլանի ձևանմուշ, որը կարող եք կիրառել ամեն շաբաթ"),
        L("2.3", "", "Cases, examples and problems", "A case and a problem set for one topic", "Դեպքեր, օրինակներ և խնդիրներ", "Մեկ թեմայի դեպք և խնդիրների փաթեթ"),
        L("2.4", "", "Adapting materials", "One resource at two levels of difficulty and in translation", "Նյութերի հարմարեցում", "Մեկ նյութ՝ բարդության երկու մակարդակով և թարգմանությամբ")
      ] },
    { en: { title: "Teaching materials and media", copy: "Turn session plans into slides, study packs, short videos, classroom activities and a course webpage." },
      hy: { title: "Ուսումնական նյութեր և մեդիա", copy: "Դասի պլանները վերածեք սլայդների, ուսումնական փաթեթների, կարճ տեսանյութերի, լսարանային աշխատանքների և առարկայի վեբ էջի։" },
      lessons: [
        L("3.1", "", "From notes to slides", "A 12-slide deck for one session", "Կոնսպեկտից մինչև սլայդներ", "12 սլայդից բաղկացած ներկայացում մեկ դասի համար"),
        L("3.2", "", "Readings into a study pack", "A study pack for one week, ready to share", "Ընթերցանության նյութերից՝ ուսումնական փաթեթ", "Մեկ շաբաթվա ուսումնական փաթեթ՝ պատրաստ ուսանողներին ուղարկելու"),
        L("3.3", "", "Explainer videos and visuals", "One short explainer video and a diagram", "Բացատրական տեսանյութեր և պատկերներ", "Մեկ կարճ բացատրական տեսանյութ և գծապատկեր"),
        L("3.4", "", "AI in the live classroom", "Three ready in-class activities", "ԱԲ-ը լսարանում", "Երեք պատրաստի լսարանային աշխատանք"),
        L("3.5", "", "A course webpage in an hour", "A live course page to share with students", "Առարկայի վեբ էջ մեկ ժամում", "Գործող վեբ էջ՝ ուսանողների հետ կիսվելու համար")
      ] },
    { en: { title: "Assessment, feedback and academic integrity", copy: "Exams, feedback, and fair assessment when every student has AI." },
      hy: { title: "Գնահատում, հետադարձ կապ և ակադեմիական ազնվություն", copy: "Քննություններ, հետադարձ կապ և արդար գնահատում, երբ ԱԲ-ը հասանելի է յուրաքանչյուր ուսանողի։" },
      lessons: [
        L("4.1", "", "Question banks that test thinking", "A reviewed bank of 20 questions", "Հարցերի բանկ, որը ստուգում է մտածողությունը", "20 ստուգված հարցից բաղկացած բանկ"),
        L("4.2", "", "Exam tickets and variants", "A full set of exam tickets with answer keys", "Քննական տոմսեր և տարբերակներ", "Քննական տոմսերի ամբողջական փաթեթ՝ պատասխանների բանալիներով"),
        L("4.3", "", "Rubrics and feedback at scale", "A rubric and a feedback routine", "Գնահատման չափանիշներ և հետադարձ կապ", "Գնահատման սանդղակ և հետադարձ կապի աշխատակարգ"),
        L("4.4", "", "Why AI detectors do not settle a case", "A fair process to follow when you suspect misuse", "Ինչու ԱԲ դետեկտորները վերջնական պատասխան չեն տալիս", "Արդար ընթացակարգ՝ ԱԲ-ի անթույլատրելի կիրառման կասկածի դեպքում"),
        L("4.5", "", "Redesigning an assignment", "One redesigned assignment brief", "Առաջադրանքի վերանախագծում", "Մեկ վերանախագծված առաջադրանք"),
        L("4.6", "", "Assignments that use AI on purpose", "An assignment built around AI, with a disclosure form", "Առաջադրանքներ, որոնցում ԱԲ-ը կիրառվում է նպատակային", "ԱԲ-ի կիրառմամբ առաջադրանք և կիրառման մասին հայտարարության ձև")
      ] },
    { en: { title: "Research and academic writing", copy: "Apply the same skills to your own research, and verify what AI returns." },
      hy: { title: "Հետազոտություն և գիտական տեքստեր", copy: "Կիրառեք նույն հմտությունները ձեր հետազոտության մեջ և ստուգեք ԱԲ-ի տված արդյունքները։" },
      lessons: [
        L("5.1", "", "Literature search you can trust", "A verified reading list of 15 papers", "Գրականության վստահելի որոնում", "15 ստուգված հոդվածի ցանկ"),
        L("5.2", "", "Reading and synthesising papers", "A literature matrix for one topic", "Հոդվածների ընթերցում և համադրում", "Գրականության համեմատական աղյուսակ մեկ թեմայով"),
        L("5.3", "", "Data analysis with AI", "An analysis of your own data that others can reproduce", "Տվյալների վերլուծություն ԱԲ-ի օգնությամբ", "Ձեր տվյալների վերլուծություն, որը հնարավոր է վերարտադրել"),
        L("5.4", "", "Writing, editing and grants", "An edited abstract and an AI-use disclosure statement", "Գրում, խմբագրում և դրամաշնորհային հայտեր", "Խմբագրված ամփոփագիր և ԱԲ-ի կիրառման մասին հայտարարություն")
      ] },
    { en: { title: "AI in your discipline", copy: "The core tasks again, in three families of subjects." },
      hy: { title: "ԱԲ-ը ձեր մասնագիտության մեջ", copy: "Հիմնական առաջադրանքները՝ երեք խումբ առարկաների օրինակներով։" },
      lessons: [
        L("6.1", "", "Mathematics and technical subjects", "A verified problem set with worked solutions", "Մաթեմատիկա և տեխնիկական առարկաներ", "Ստուգված խնդիրների փաթեթ՝ քայլ առ քայլ լուծումներով"),
        L("6.2", "", "Finance, economics and data subjects", "A case built on real data and a spreadsheet exercise", "Ֆինանսներ, տնտեսագիտություն և տվյալների վրա հիմնված առարկաներ", "Իրական տվյալների վրա հիմնված դեպք և աղյուսակային վարժություն"),
        L("6.3", "", "Management, social sciences and humanities", "A case study and one role-play simulation", "Կառավարում, հասարակական և հումանիտար գիտություններ", "Դեպքի ուսումնասիրություն և մեկ դերային խաղ")
      ] },
    { en: { title: "Daily admin, communication and faculty presence", copy: "The work around teaching: messages, paperwork and the faculty's public face." },
      hy: { title: "Վարչական աշխատանք, հաղորդակցություն և ֆակուլտետի հանրային ներկայություն", copy: "Դասավանդմանն ուղեկցող աշխատանքը՝ նամակներ, փաստաթղթեր և ֆակուլտետի հանրային էջեր։" },
      lessons: [
        L("7.1", "", "Email and student communication", "A set of reusable message templates", "Էլ. նամակներ և հաղորդակցություն ուսանողների հետ", "Նամակների բազմակի օգտագործման ձևանմուշներ"),
        L("7.2", "", "Meetings, reports and paperwork", "Meeting minutes and a draft course report", "Նիստեր, հաշվետվություններ և փաստաթղթեր", "Նիստի արձանագրություն և առարկայի հաշվետվության նախագիծ"),
        L("7.3", "", "Faculty social media: a month of content", "A month of posts with visuals, ready to schedule", "Ֆակուլտետի սոցիալական էջը․ մեկ ամսվա բովանդակություն", "Մեկ ամսվա գրառումներ՝ պատկերներով, պատրաստ հրապարակման"),
        L("7.4", "", "Faculty webpage and event promotion", "An event page and a promotion kit", "Ֆակուլտետի վեբ էջ և միջոցառումների լուսաբանում", "Միջոցառման էջ և տարածման նյութերի փաթեթ")
      ] },
    { en: { title: "Students, policy and going further", copy: "AI for your students, a course policy and your own weekly routine." },
      hy: { title: "Ուսանողներ, կանոններ և հաջորդ քայլեր", copy: "ԱԲ-ը ուսանողների համար, առարկայի կանոններ և ձեր շաբաթական աշխատակարգը։" },
      lessons: [
        L("8.1", "", "Build a course tutor", "A working course tutor to share with students", "Ստեղծեք առարկայի ԱԲ օգնական", "Գործող ԱԲ օգնական՝ ուսանողների համար"),
        L("8.2", "", "Your course AI policy", "A course AI policy and a slide for the first lecture", "ԱԲ-ի կիրառման կանոններ ձեր առարկայի համար", "Առարկայի ԱԲ կանոններ և առաջին դասի սլայդ"),
        L("8.3", "", "Your weekly AI workflow", "A personal weekly routine and a 30-day practice plan", "Ձեր շաբաթական աշխատանքը ԱԲ-ի հետ", "Անձնական շաբաթական աշխատակարգ և 30-օրյա գործնական պլան")
      ] }
  ];

  // Accepts a full YouTube link or a bare video id; returns the id or "".
  function videoId(value) {
    const text = String(value || "").trim();
    const match = text.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/) || text.match(/^([\w-]{11})$/);
    return match ? match[1] : "";
  }
  const lessons = modules.flatMap((module) => module.lessons);
  global.EuaEducators = { modules, lessons, videoId, published: () => lessons.filter((lesson) => videoId(lesson.video)).length };
})(window);
