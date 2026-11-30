(function(){
  'use strict';
  const copy={
    skip:'Անցնել բովանդակությանը',brand:'ՀԵՀ ԱԲ ակադեմիա',all:'Բոլոր դասընթացները',login:'Մուտք',back:'← Բոլոր դասընթացները',title:'ԱԲ բացահայտողներ',headline:'Մարդկային դատողությունն առաջնային է։',intro:'Հայերեն տեսադասընթաց վեց բաժնով՝ ԱԲ-ը հասկանալ, հուշումներ գրել, արդյունքները ստուգել, գործիքներ ընտրել, իրական աշխատանքում կիրառել և գործընթացները սահմանափակել։',start:'Մուտք գործել և սկսել →',format:'Հայերեն տեսադասընթաց',lessons:'տեսաբաժին',cases:'կարճ տեսադաս',languages:'հայերեն',curriculum:'Դասընթացի բովանդակությունը',learn:'Հասկանալուց մինչև պատասխանատու կիրառում։',learnCopy:'Դիտեք ձայնագրված դասերը հերթականությամբ։ Յուրաքանչյուր բաժնի վերջում կա հինգ բազմընտրանքային հարցով ինքնաստուգում։',loading:'Ծրագիրը բեռնվում է…',ready:'Պատրա՞ստ եք սկսել։',readyCopy:'Դասընթացը բացվում է մուտք գործելուց հետո։ Արդեն գրանցվա՞ծ եք։ «Իմ ակադեմիան» էջում ընտրեք «Շարունակել դասընթացը»։',authorLabel:'Դասընթացի հեղինակ',authorName:'Նաիրի Բաղդասարյան, տ․գ․թ',affiliation:'Տեղեկատվական անվտանգության և արհեստական բանականության ֆակուլտետի դեկան (ՀԵՀ)',approach:'Մարդկային դատողությունը, ապացույցները և պատասխանատու կիրառումը առանցքային են ամբողջ դասընթացում։ Յուրաքանչյուր օրվա ինքնաստուգումը ուսուցման համար է, ոչ հավաստագրման քննություն։',linkedin:'LinkedIn էջ ↗',about:'Ակադեմիայի մասին',error:'Ծրագիրը չհաջողվեց բեռնել։ Խնդրում ենք վերաբեռնել էջը։'
  };
  const labels={chapter:'Բաժին',section:'Տեսադաս',checks:'Ստուգում',more:'Բոլոր տեսադասերը',start:'Սկսել բաժինը',watch:'Տեսանյութ'};
  const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  try{localStorage.setItem('eua-ai-language','hy');}catch(_){}
  let program;
  function titleOf(item){return item.title_hy||item.title_en;}
  function start(chapter,lesson){return 'login.html?return='+encodeURIComponent('course.html?'+new URLSearchParams({chapter,lesson,lang:'hy'}));}
  function courseModules(){return (program?.modules||[]).filter(m=>m.group==='course');}
  function videoCount(){return (program?.modules||[]).reduce((n,m)=>n+m.lessons.length,0);}
  function moduleDuration(mod){
    const sec=(mod.lessons||[]).reduce((n,l)=>n+(l.duration_sec||(Number(l.minutes)||0)*60),0);
    if(!sec)return '';
    const m=Math.floor(sec/60), s=sec%60;
    return s?`${m}ր ${s}վ`:`${m} ր`;
  }
  function render(){
    const t=copy;document.documentElement.lang='hy';document.title=t.title+' · '+t.brand;
    document.querySelectorAll('[data-ui]').forEach(el=>el.textContent=t[el.dataset.ui]);
    const photo=document.querySelector('.author-photo');if(photo)photo.alt=t.authorName;
    const first=program?.modules?.[0];
    const startLesson=first?start(first.id,first.lessons[0].id):start('welcome','intro');
    document.querySelectorAll('[data-start]').forEach(el=>el.href=startLesson);
    const meta=document.getElementById('meta-description');if(meta)meta.content=t.intro;
    const partsEl=document.getElementById('fact-parts');
    const videosEl=document.getElementById('fact-videos');
    if(partsEl) partsEl.textContent=String(courseModules().length||6);
    if(videosEl) videosEl.textContent=String(videoCount()||40);
    if(!program)return;
    const row=(s,l,i)=>`<li><a href="${start(s.id,l.id)}"><span><span class="topic-number">${i+1}.</span> ${esc(titleOf(l))}</span><span class="topic-checks" aria-label="${labels.watch}">${l.duration_label||''}</span></a></li>`;
    document.getElementById('curriculum').innerHTML=courseModules().map(s=>{const total=moduleDuration(s);return `<article class="chapter-card"><a class="chapter-art-link" href="${start(s.id,s.lessons[0].id)}" aria-label="${labels.start}: ${esc(titleOf(s))}"><img class="chapter-art" src="assets/explorers/chapter-${s.id.padStart(2,'0')}.png" alt="" width="1536" height="864" loading="lazy"></a><div class="chapter-card-body"><p class="chapter-label">${labels.chapter} ${s.id}${total?` · ${total}`:''}</p><h3><a href="${start(s.id,s.lessons[0].id)}">${esc(titleOf(s))}</a></h3><div class="chapter-table-head"><span>${labels.section}</span><span>ժամ.</span></div><ul class="chapter-topics">${s.lessons.slice(0,3).map((l,i)=>row(s,l,i)).join('')}</ul>${s.lessons.length>3?`<details class="more-topics"><summary>${labels.more} <span>${s.lessons.length}</span></summary><ul class="chapter-topics">${s.lessons.slice(3).map((l,i)=>row(s,l,i+3)).join('')}</ul></details>`:''}<a class="chapter-start" href="${start(s.id,s.lessons[0].id)}">${labels.start}<span aria-hidden="true">→</span></a></div></article>`;}).join('');
  }
  render();
  fetch('content/explorers/video-program.json?v=20261130-todo1').then(r=>{if(!r.ok)throw new Error('load');return r.json();}).then(data=>{program=data;render();}).catch(()=>{document.getElementById('curriculum').textContent=copy.error;});
}());
