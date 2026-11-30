'use strict';
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'landing', 'content', 'explorers', 'video-program.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

/** Per day: lesson id for each of the 5 quiz questions (rewatch hint). */
const lessonForQuestion = {
  '1': ['3', '1', '4', '5', '3'],
  '2': ['1', '2', '3', '4', '5'],
  '3': ['1', '2', '3', '4', '8'],
  '4': ['1', '2', '3', '4', '6'],
  '5': ['1', '2', '3', '4', '7'],
  '6': ['1', '2', '3', '4', '6']
};

for (const mod of data.modules) {
  if (!mod.quiz || mod.group !== 'course') continue;
  const lessons = lessonForQuestion[mod.id] || [];
  mod.quiz.forEach((q, i) => {
    q.lesson = lessons[i] || mod.lessons[Math.min(i, mod.lessons.length - 1)].id;
    const correct = q.options_hy[q.correct] || q.options_en[q.correct];
    if (!q.explain_hy) {
      q.explain_hy = `Ճիշտ պատասխանը՝ «${correct}»։ Եթե սխալվեցիք, կրկին դիտեք համապատասխան տեսանյութը։`;
    }
  });
}

fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log('Enriched quiz feedback for course days.');