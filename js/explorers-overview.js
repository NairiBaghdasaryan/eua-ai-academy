(function(){
  'use strict';
  const language=(()=>{try{return localStorage.getItem('eua-ai-language')==='en'?'en':'hy';}catch(_){return 'hy';}})();
  const EN=language==='en';
  const CFG=window.EuaCourse||null;
  const PAGE=CFG?.page||'course.html';
  const ART=CFG?.art||'assets/explorers/module-';
  const copy=EN?{
    skip:'Skip to content',brand:'EUA AI Academy',all:'All courses',login:'Log in',back:'← All courses',title:'AI Explorers',eyebrow:'Video course in Armenian',motto:'Human judgment first.',byline:'By Nairi Baghdasaryan',intro:'In six parts you will learn how AI works, how to phrase questions and tasks, how to check the answers and how to choose the right tool. You will then see how AI can be used in everyday work and decide at which stage a human check is needed.',duration:'total duration',previewTitle:'Welcome to the course: introduction video',pathLabel:'The six parts of the course',start:'Log in and start →',format:'Video course in Armenian',lessons:'video parts',cases:'short videos',languages:'language of instruction',langName:'Armenian',curriculum:'Course contents',learn:'From understanding to responsible use.',learnCopy:'Watch the videos in order. Each part ends with a five-question self-check. The videos are in Armenian; summaries and self-checks are also available in English.',loading:'Loading the programme…',ready:'Ready to start?',readyCopy:'The course opens after you log in. Already registered? On the My academy page choose “Continue course”.',authorLabel:'Course author',authorName:'Nairi Baghdasaryan, PhD',affiliation:'Dean of the Faculty of Information Security and Artificial Intelligence (EUA)',approach:'Human judgment, evidence and responsible use are central to the whole course. The self-checks are for learning, not certification exams.',linkedin:'LinkedIn profile ↗',about:'About the academy',error:'The programme could not be loaded. Please reload the page.'
  }:{
    skip:'Անցնել բովանդակությանը',brand:'ՀԵՀ ԱԲ ակադեմիա',all:'Բոլոր դասընթացները',login:'Մուտք',back:'← Բոլոր դասընթացները',title:'ԱԲ բացահայտողներ',eyebrow:'Հայերեն տեսադասընթաց',motto:'Մարդկային դատողությունն առաջնային է։',byline:'Հեղինակ՝ Նաիրի Բաղդասարյան',intro:'Վեց բաժիններում կծանոթանաք ԱԲ-ի աշխատանքի սկզբունքներին, կսովորեք հարցեր և առաջադրանքներ ձևակերպել, ստուգել պատասխանները և ընտրել համապատասխան գործիք։ Այնուհետև կտեսնեք, թե ինչպես կարելի է ԱԲ-ն կիրառել առօրյա աշխատանքում և որոշել՝ որ փուլում է անհրաժեշտ մարդու ստուգումը։',duration:'ընդհանուր տևողություն',previewTitle:'Բարի գալուստ դասընթաց. ողջույնի տեսանյութ',pathLabel:'Դասընթացի վեց բաժինները',start:'Մուտք գործել և սկսել →',format:'Հայերեն տեսադասընթաց',lessons:'տեսաբաժին',cases:'կարճ տեսադաս',languages:'դասավանդման լեզու',curriculum:'Դասընթացի բովանդակությունը',learn:'Հասկանալուց մինչև պատասխանատու կիրառում։',learnCopy:'Դիտեք տեսադասերը հերթականությամբ։ Յուրաքանչյուր բաժնի վերջում կա հինգ հարցանոց ինքնաստուգում։',loading:'Ծրագիրը բեռնվում է…',ready:'Պատրա՞ստ եք սկսել։',readyCopy:'Դասընթացը բացվում է մուտք գործելուց հետո։ Արդեն գրանցվա՞ծ եք։ «Իմ ակադեմիան» էջում ընտրեք «Շարունակել դասընթացը»։',authorLabel:'Դասընթացի հեղինակ',authorName:'Նաիրի Բաղդասարյան, տ․գ․թ',affiliation:'Տեղեկատվական անվտանգության և արհեստական բանականության ֆակուլտետի դեկան (ՀԵՀ)',approach:'Մարդկային դատողությունը, ապացույցները և պատասխանատու կիրառումը առանցքային են ամբողջ դասընթացում։ Յուրաքանչյուր օրվա ինքնաստուգումը ուսուցման համար է, ոչ հավաստագրման քննություն։',linkedin:'LinkedIn էջ ↗',about:'Ակադեմիայի մասին',error:'Ծրագիրը չհաջողվեց բեռնել։ Խնդրում ենք վերաբեռնել էջը։'
  };
  if(!EN)copy.langName='Հայերեն';
  Object.assign(copy,CFG?.overview?.[language]||{});
  const labels=EN?{chapter:'Part',videos:'videos',showAll:n=>`Show all ${n} videos`,check:'Self-check',checkMeta:'5 questions',start:'Start this part',duration:'Duration'}:{chapter:'Բաժին',videos:'տեսադաս',showAll:n=>`Ցույց տալ բոլոր ${n} տեսադասերը`,check:'Ինքնաստուգում',checkMeta:'5 հարց',start:'Սկսել բաժինը',duration:'Տևողությունը'};
  Object.assign(labels,CFG?.labels?.[language]||{});
  const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let program;
  function titleOf(item){return EN?(item.title_en||item.title_hy):(item.title_hy||item.title_en);}
  function start(chapter,lesson){return 'login.html?return='+encodeURIComponent(PAGE+'?'+new URLSearchParams({chapter,lesson,lang:language}));}
  function courseModules(){return (program?.modules||[]).filter(m=>m.group==='course');}
  function videoCount(){return (program?.modules||[]).reduce((n,m)=>n+m.lessons.length,0);}
  function moduleDuration(mod){
    const sec=(mod.lessons||[]).reduce((n,l)=>n+(l.duration_sec||(Number(l.minutes)||0)*60),0);
    if(!sec)return '';
    const m=Math.floor(sec/60), s=sec%60;
    if(EN)return s?`${m}m ${s}s`:`${m} min`;
    return s?`${m}ր ${s}վ`:`${m} ր`;
  }
  function totalDuration(){
    const sec=(program?.modules||[]).reduce((n,m)=>n+m.lessons.reduce((k,l)=>k+(l.duration_sec||0),0),0);
    if(!sec)return '';
    const h=Math.floor(sec/3600), m=Math.round((sec%3600)/60);
    if(EN)return h?`${h}h ${m}m`:`${m} min`;
    return h?`${h} ժ ${m} ր`:`${m} ր`;
  }
  function publishedCount(){return (program?.modules||[]).reduce((n,m)=>n+m.lessons.filter(l=>youtubeId(l.youtube)).length,0);}
  function youtubeId(raw){
    const match=String(raw||'').trim().match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/)||String(raw||'').trim().match(/^([A-Za-z0-9_-]{11})$/);
    return match?match[1]:'';
  }
  function renderPreview(){
    const box=document.getElementById('hero-preview');
    if(!box||!box.dataset||box.dataset.ready)return;
    if(CFG?.gatedPreview){
      /* No public playback: a still of the first module that leads to the log-in page. */
      box.dataset.ready='1';
      box.innerHTML=`<a class="preview-poster preview-locked" data-start href="${document.querySelector('[data-start]')?.href||'login.html'}"><img src="${ART}01.svg" alt="" width="1536" height="864"><span class="preview-label">${esc(copy.previewTitle)}</span></a>`;
      return;
    }
    const id=youtubeId(program?.modules?.[0]?.lessons?.[0]?.youtube);
    if(!id)return;
    box.dataset.ready='1';
    const frame=auto=>`<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1${auto?'&autoplay=1':''}" title="${esc(copy.previewTitle)}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    box.innerHTML=`<button type="button" class="preview-poster" aria-label="${esc(copy.previewTitle)}"><img src="assets/explorers/module-01.svg" alt="" width="1536" height="864"><span class="preview-play" aria-hidden="true"></span><span class="preview-label">${esc(copy.previewTitle)}</span></button>`;
    box.querySelector('button').addEventListener('click',()=>{box.innerHTML=frame(true);});
  }
  function render(){
    const t=copy;document.documentElement.lang=language;document.title=t.title+' · '+t.brand;
    document.querySelectorAll('[data-ui]').forEach(el=>{if(t[el.dataset.ui]!==undefined)el.textContent=t[el.dataset.ui];});
    const photo=document.querySelector('.author-photo');if(photo)photo.alt=t.authorName;
    const first=program?.modules?.[0];
    const startLesson=first?start(first.id,first.lessons[0].id):CFG?'login.html?return='+encodeURIComponent(PAGE+'?lang='+language):start('welcome','intro');
    document.querySelectorAll('[data-start]').forEach(el=>el.href=startLesson);
    const meta=document.getElementById('meta-description');if(meta)meta.content=t.intro;
    const partsEl=document.getElementById('fact-parts');
    const videosEl=document.getElementById('fact-videos');
    const durationEl=document.getElementById('fact-duration');
    if(partsEl) partsEl.textContent=String(courseModules().length||CFG?.parts||6);
    if(videosEl) videosEl.textContent=String(videoCount()||CFG?.videos||40);
    if(!program)return;
    if(CFG?.availableFact){if(durationEl) durationEl.textContent=String(publishedCount());}
    else if(durationEl&&totalDuration()) durationEl.textContent=totalDuration();
    renderPreview();
    const path=document.getElementById('course-path');
    if(path){
      if(typeof path.setAttribute==='function')path.setAttribute('aria-label',t.pathLabel);
      path.innerHTML=courseModules().map(s=>`<li><a href="#part-${esc(s.id)}"><span class="path-number" aria-hidden="true">${esc(s.id)}</span><span>${esc(titleOf(s))}</span></a></li>`).join('');
    }
    const row=(s,l,i)=>`<li><a href="${start(s.id,l.id)}"><span><span class="topic-number">${i+1}.</span> ${esc(titleOf(l))}</span>${l.duration_label?`<span class="topic-time"><span class="sr-only">${labels.duration} </span>${esc(l.duration_label)}</span>`:labels.soon&&!youtubeId(l.youtube)?`<span class="topic-time">${esc(labels.soon)}</span>`:''}</a></li>`;
    document.getElementById('curriculum').innerHTML=courseModules().map(s=>{
      const total=moduleDuration(s);
      const href=start(s.id,s.lessons[0].id);
      const description=(EN?(s.description_en||s.description_hy):(s.description_hy||s.description_en))||'';
      const quiz=Array.isArray(s.quiz)&&s.quiz.length?`<li><a href="${start(s.id,'check')}"><span>${labels.check}</span><span class="topic-time">${labels.checkMeta}</span></a></li>`:'';
      return `<article class="chapter-card" id="part-${esc(s.id)}"><a class="chapter-art-link" href="${href}" tabindex="-1" aria-hidden="true"><img class="chapter-art" src="${ART}${s.id.padStart(2,'0')}.svg" alt="" width="1536" height="864" loading="lazy"></a><div class="chapter-card-body"><p class="chapter-label">${labels.chapter} ${esc(s.id)}</p><h3><a href="${href}">${esc(titleOf(s))}</a></h3>${description?`<p class="chapter-description">${esc(description)}</p>`:''}<p class="chapter-meta-line">${s.lessons.length} ${labels.videos}${total?` · ${total}`:labels.soon?` · ${labels.soon}`:''}</p><details class="more-topics"><summary>${labels.showAll(s.lessons.length)}</summary><ul class="chapter-topics">${s.lessons.map((l,i)=>row(s,l,i)).join('')}${quiz}</ul></details><a class="chapter-start" href="${href}">${labels.start}<span aria-hidden="true">→</span></a></div></article>`;
    }).join('');
    window.EuaModuleMotion?.start(document.querySelectorAll('#curriculum img.chapter-art'));
  }
  render();
  document.querySelectorAll('[data-language]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
    button.addEventListener('click', () => {
      if (button.dataset.language === language) return;
      try { localStorage.setItem('eua-ai-language', button.dataset.language); } catch (_) { /* optional */ }
      location.reload();
    });
  });
  fetch(CFG?.content||'content/explorers/video-program.json?v=20261130-ov1').then(r=>{if(!r.ok)throw new Error('load');return r.json();}).then(data=>{program=data;render();}).catch(()=>{document.getElementById('curriculum').textContent=copy.error;});
}());
