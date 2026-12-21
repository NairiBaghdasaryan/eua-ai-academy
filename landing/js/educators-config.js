/* AI for Educators: settings for the shared course scripts
   (js/explorers-overview.js on ai-educators.html, js/explorers-program.js on
   educators-course.html). Load this file before them.

   The lessons live in content/educators/video-program.json.
   TO PUBLISH A LESSON: paste its YouTube link into that lesson's "youtube"
   value. A lesson with an empty "youtube" shows as "coming soon". */
(function (global) {
  'use strict';
  global.EuaCourse = {
    slug: 'educators',
    page: 'educators-course.html',
    content: 'content/educators/video-program.json?v=20261221-ed2',
    art: 'assets/educators/module-',
    progressKey: 'eua-educators-progress',
    quizKey: 'eua-educators-quiz',
    parts: 8,
    videos: 33,
    gatedPreview: true,
    availableFact: true,

    /* Course player */
    ui: {
      en: {
        title: 'AI for Educators', motto: 'One everyday task in every lesson.',
        chapters: 'Modules', part: 'Module', video: 'lesson', lessonOf: 'lesson',
        output: 'What you will make',
        pendingCopy: 'The video for this lesson will appear here as soon as it is published.'
      },
      hy: {
        title: 'ԱԲ դասավանդողների համար', motto: 'Ամեն դասում՝ մեկ առօրյա առաջադրանք։',
        chapters: 'Մոդուլներ', part: 'Մոդուլ', video: 'դաս', lessonOf: 'դաս',
        output: 'Դասի արդյունքը',
        pendingCopy: 'Այս դասի տեսանյութը կհայտնվի այստեղ հրապարակվելուն պես։'
      }
    },

    /* Course overview page */
    overview: {
      en: {
        title: 'AI for Educators', eyebrow: 'Online video course in Armenian',
        motto: 'One everyday task in every lesson.',
        intro: 'Short video lessons for university teachers. Each one takes a single everyday task, such as a syllabus, exam tickets or a slide deck, and shows how to do it with AI on a real course.',
        previewTitle: 'The lessons open after you log in',
        pathLabel: 'The eight modules of the course',
        lessons: 'modules', cases: 'short video lessons', duration: 'lessons available now',
        learn: 'From the first prompt to your own weekly routine.',
        learnCopy: 'Watch the lessons in order. Every lesson ends with one result you can use in your own course. New lessons are added as they are recorded; the videos are in Armenian.',
        readyCopy: 'The lessons open after you log in. New here? Create a free account on the log-in page.',
        approach: 'The lessons are recorded on a real university course, with real answers from the tools, including their mistakes.'
      },
      hy: {
        title: 'ԱԲ դասավանդողների համար', eyebrow: 'Հայերեն առցանց տեսադասընթաց',
        motto: 'Ամեն դասում՝ մեկ առօրյա առաջադրանք։',
        intro: 'Կարճ տեսադասեր բուհերի դասախոսների համար։ Յուրաքանչյուր դաս վերցնում է մեկ առօրյա առաջադրանք՝ առարկայի ծրագիր, քննական տոմսեր կամ ներկայացում, և ցույց է տալիս, թե ինչպես այն կատարել ԱԲ-ի օգնությամբ՝ իրական առարկայի օրինակով։',
        previewTitle: 'Դասերը բացվում են մուտք գործելուց հետո',
        pathLabel: 'Դասընթացի ութ մոդուլները',
        lessons: 'մոդուլ', cases: 'կարճ տեսադաս', duration: 'դաս արդեն հասանելի է',
        learn: 'Առաջին հրահանգից մինչև ձեր շաբաթական աշխատակարգը։',
        learnCopy: 'Դիտեք դասերը հերթականությամբ։ Յուրաքանչյուր դասի վերջում ունենում եք մեկ արդյունք, որը կարող եք կիրառել ձեր առարկայում։ Նոր դասերն ավելացվում են ձայնագրվելուն զուգահեռ։',
        readyCopy: 'Դասերը բացվում են մուտք գործելուց հետո։ Առաջի՞ն անգամ եք այստեղ։ Մուտքի էջում ստեղծեք անվճար հաշիվ։',
        approach: 'Դասերը ձայնագրված են իրական բուհական առարկայի օրինակով՝ գործիքների իրական պատասխաններով և դրանց սխալներով։'
      }
    },
    labels: {
      en: { chapter: 'Module', videos: 'lessons', showAll: n => `Show all ${n} lessons`, start: 'Start this module', soon: 'coming soon' },
      hy: { chapter: 'Մոդուլ', videos: 'դաս', showAll: n => `Ցույց տալ բոլոր ${n} դասերը`, start: 'Սկսել մոդուլը', soon: 'շուտով' }
    }
  };
}(window));
