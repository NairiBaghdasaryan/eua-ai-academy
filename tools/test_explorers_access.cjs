const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {checkAccess}=require('../landing/js/course-access.js');
(async()=>{
  let calls=0;
  const demo=await checkAccess({isDemo:()=>true,fetchSession:async()=>{calls++;throw new Error('not called');}});
  assert.deepEqual(demo,{allowed:true,demo:true});assert.equal(calls,0);
  assert.deepEqual(await checkAccess({isDemo:()=>false,staticDemoHost:()=>true,fetchSession:async()=>{throw new Error('not called');}}),{allowed:true,demo:true});
  assert.deepEqual(await checkAccess({isDemo:()=>false,fetchSession:async()=>({user:null})}),{allowed:false,reason:'login'});
  assert.deepEqual(await checkAccess({isDemo:()=>false,fetchSession:async()=>{throw new Error('offline');}}),{allowed:false,reason:'login'});
  assert.deepEqual(await checkAccess({isDemo:()=>false,fetchSession:async()=>({user:{role:'admin'}})}),{allowed:true,demo:false});
  const session=status=>async endpoint=>endpoint==='/api/auth/me'?{user:{role:'student'}}:{courses:[{slug:'ai-explorers',enrollment_status:status}]};
  assert.deepEqual(await checkAccess({isDemo:()=>false,fetchSession:session('active')}),{allowed:true,demo:false});
  assert.deepEqual(await checkAccess({isDemo:()=>false,fetchSession:session('pending')}),{allowed:false,reason:'enroll'});
  const root=path.resolve(__dirname,'../landing');
  const reader=fs.readFileSync(path.join(root,'course.html'),'utf8');
  const handbook=fs.readFileSync(path.join(root,'handbook.html'),'utf8');
  assert.match(reader,/data-requires-course-access="true"/);assert.match(reader,/js\/course-access.js/);assert.match(reader,/js\/explorers-program.js/);
  assert.doesNotMatch(reader,/js\/course.js|js\/lesson-content.js|js\/explorers\.js/);
  assert.match(handbook,/data-requires-course-access="true"/);assert.match(handbook,/js\/explorers.js/);
  const video=JSON.parse(fs.readFileSync(path.join(root,'content/explorers/video-program.json'),'utf8'));
  assert.equal(video.modules.filter(m=>m.group==='course').length,6);
  assert.equal(video.modules.reduce((n,m)=>n+m.lessons.length,0),40);
  assert.deepEqual(video.modules.filter(m=>m.group==='course').map(m=>[m.id,m.lessons.length]),[['1',6],['2',5],['3',8],['4',6],['5',7],['6',6]]);
  const youtube={
    'welcome:intro':'oWw2NLT8HNY',
    '1:1':'wvO1SPggnkE',
    '1:2':'tjuA31gGCYE',
    '1:3':'w1HgmyLJsvY',
    '1:4':'uzi1ij4DRDo',
    '1:5':'Hnx-ztdEO0k',
    '1:6':'YHULUarHLuk',
    '2:1':'3g19RkT9CQk',
    '2:2':'RB5SROpf3D4',
    '2:3':'JDBP1m_RSwQ',
    '2:4':'8Kv6wynHFeo',
    '2:5':'1WPkErYAZ2g',
    '3:1':'5z2PilQkOJM',
    '3:2':'GA3QJe3S6zM',
    '3:3':'NyLz5UGoC8o',
    '3:4':'_4-zJPBJbWM',
    '3:5':'F4lAzGNASaA',
    '3:6':'GwwQzdNBEHc',
    '3:7':'eouf5Lbzgn8',
    '3:8':'F1gG2iQdtTU',
    '4:1':'cVeoObEgXmU',
    '4:2':'qr6evxmqyW0',
    '4:3':'XqvbuaJKZoo',
    '4:4':'dFlOMLtqq8M',
    '4:5':'yl047n97cEM',
    '4:6':'LuRL2W-92R8',
    '5:1':'U7JeTsOKKVo',
    '5:2':'XZ2x8cWeEqw',
    '5:3':'OQEP_cAveVg',
    '5:4':'_-TVFa96Z-M',
    '5:5':'KQWSyyMAs9w',
    '5:6':'bO__2PTmC0o',
    '5:7':'uEQiWY8u_R4',
    '6:1':'SsMgCh94Lk4',
    '6:2':'y7nu5rTDLbg',
    '6:3':'icqZ1p-rLZo',
    '6:4':'PPk4ayZwTmQ',
    '6:5':'gagxj6I2k3A',
    '6:6':'TbqHT66GAlQ',
    'closing:outro':'OyGtGf01ihQ'
  };
  for (const mod of video.modules) {
    for (const lesson of mod.lessons) {
      assert.equal(lesson.youtube, youtube[`${mod.id}:${lesson.id}`] || '');
      assert.ok(lesson.title_en && lesson.title_hy);
      assert.ok(lesson.recap_en.length && lesson.recap_hy.length);
      assert.equal(lesson.practice, undefined);
    }
    if (mod.group === 'course') {
      assert.equal(mod.quiz.length, 5);
      for (const q of mod.quiz) {
        assert.ok(q.q_hy && q.q_en);
        assert.equal(q.options_hy.length, 4);
        assert.equal(q.options_en.length, 4);
        assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < 4);
      }
    } else {
      assert.equal(mod.quiz, undefined);
    }
  }
  const overview=JSON.parse(fs.readFileSync(path.join(root,'content/explorers/overview.json'),'utf8'));
  for(const lang of ['en','hy']){
    const book=JSON.parse(fs.readFileSync(path.join(root,`content/explorers/${lang}.json`),'utf8'));
    assert.equal(overview[lang].length,8);
    for(const s of overview[lang]){
      assert.ok(fs.existsSync(path.join(root,`assets/explorers/chapter-${s.id.padStart(2,'0')}.png`)));
      const target=book.sections.find(c=>c.id===s.id);assert.ok(target);
      assert.deepEqual(s.lessons.map(l=>l.id),target.lessons.map(l=>l.id));
      assert.equal(s.lessons.filter(l=>Number.isInteger(l.quiz)).length,s.id==='8'?0:1);
    }
  }
  assert.doesNotMatch(reader,/data-language/);
  const vm=require('node:vm');
  const nodes=new Map();
  const handlers={};
  const node=key=>{if(!nodes.has(key)) nodes.set(key,{innerHTML:'',textContent:'',dataset:{},classList:{toggle(){return false;},remove(){}},setAttribute(){},focus(){}});return nodes.get(key);};
  const location={search:'?chapter=1&lesson=1&lang=en',href:'http://localhost/course.html?chapter=1&lesson=1&lang=en',origin:'http://localhost',pathname:'/course.html',replace(){}};
  const history={replaceState(_a,_b,url){const next=new URL(url,location.href);location.search=next.search;location.href=next.href;},pushState(_a,_b,url){const next=new URL(url,location.href);location.search=next.search;location.href=next.href;}};
  const document={body:{dataset:{requiresCourseAccess:'true'},classList:{toggle(){return false;},remove(){}}},documentElement:{},querySelector:selector=>selector==='meta[name="description"]'?{content:''}:node(selector),querySelectorAll:()=>[],addEventListener:(type,fn)=>{handlers[type]=fn;}};
  const stored={};
  vm.runInNewContext(fs.readFileSync(path.join(root,'js/explorers-program.js'),'utf8'),{
    document,window:{EuaCourseAccess:Promise.resolve({allowed:true,demo:true}),addEventListener(){},scrollTo(){}},
    location,history,URL,URLSearchParams,localStorage:{getItem:key=>stored[key]||'en',setItem:(key,value)=>{stored[key]=value;}},
    fetch:async()=>({ok:true,json:async()=>video})
  });
  await new Promise(resolve=>setImmediate(resolve));
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(stored['eua-ai-language'],'hy');
  assert.match(node('#lesson').innerHTML,/youtube-nocookie\.com\/embed\/wvO1SPggnkE/);
  assert.doesNotMatch(node('#lesson').innerHTML,/video-stage-pending/);
  assert.match(node('#lesson').innerHTML,/Սովորական առավոտ՝ ԱԲ-ն արդեն կողքիդ է/);
  assert.doesNotMatch(node('#lesson').innerHTML,/Everyday AI around you/);
  assert.match(node('#lesson').innerHTML,/Հիմնական միտքը/);
  assert.match(node('#lesson').innerHTML,/mark-watched/);
  assert.doesNotMatch(node('#lesson').innerHTML,/day-quiz|lesson-hero|Պահեք սա|Ստուգեք ձեր ըմբռնումը|Համեմատել բացատրության հետ|self-check/);
  assert.match(node('#course-navigation').innerHTML,/chapter-thumb/);
  assert.match(node('#course-navigation').innerHTML,/Հասկանալ ԱԲ-ը/);
  assert.match(node('#course-navigation').innerHTML,/Ինքնաստուգում/);
  assert.match(node('#lesson-pagination').innerHTML,/Մեկ անվանում, տարբեր տեխնոլոգիաներ/);
  const nextHref=node('#lesson-pagination').innerHTML.match(/class="next"[^>]*href="([^"]+)"/)[1];
  const nextUrl=new URL(nextHref.replace(/&amp;/g,'&'),location.href);
  handlers.click({metaKey:false,ctrlKey:false,shiftKey:false,altKey:false,button:0,preventDefault(){},target:{closest:sel=>sel==='a'?{href:nextUrl.href}:null}});
  await new Promise(resolve=>setImmediate(resolve));
  await new Promise(resolve=>setImmediate(resolve));
  assert.match(node('#lesson').innerHTML,/Մեկ անվանում, տարբեր տեխնոլոգիաներ/);
  assert.match(node('#lesson').innerHTML,/youtube-nocookie\.com\/embed\/tjuA31gGCYE/);
  handlers.click({metaKey:false,ctrlKey:false,shiftKey:false,altKey:false,button:0,preventDefault(){},target:{closest:sel=>sel==='a'?{href:'http://localhost/course.html?chapter=1&lesson=check&lang=hy'}:null}});
  await new Promise(resolve=>setImmediate(resolve));
  await new Promise(resolve=>setImmediate(resolve));
  assert.match(node('#lesson').innerHTML,/day-quiz-form/);
  assert.match(node('#lesson').innerHTML,/Օրվա ինքնաստուգում/);
  assert.equal((node('#lesson').innerHTML.match(/quiz-field/g)||[]).length,5);
  assert.doesNotMatch(node('#lesson').innerHTML,/youtube-nocookie/);
  assert.match(node('#lesson-pagination').innerHTML,/Հաջորդը/);
  const overviewSrc=fs.readFileSync(path.join(root,'js/explorers-overview.js'),'utf8');
  const overviewNodes=new Map();
  const oNode=key=>{if(!overviewNodes.has(key)) overviewNodes.set(key,{innerHTML:'',textContent:'',href:'',content:''});return overviewNodes.get(key);};
  vm.runInNewContext(overviewSrc,{
    document:{documentElement:{},querySelector:sel=>sel==='.author-photo'?{alt:''}:null,querySelectorAll:()=>[],getElementById:id=>oNode('#'+id)},
    location:{search:'?lang=en'},history:{replaceState(){}},URLSearchParams,localStorage:{setItem(){}},
    fetch:async()=>({ok:true,json:async()=>video})
  });
  await new Promise(resolve=>setImmediate(resolve));
  await new Promise(resolve=>setImmediate(resolve));
  assert.match(oNode('#curriculum').innerHTML,/Հասկանալ ԱԲ-ը/);
  assert.doesNotMatch(oNode('#curriculum').innerHTML,/Understanding AI/);
  console.log('PASS: explicit demo, signed out, offline, admin, active and pending enrollment; Armenian video course; handbook fallback.');
})().catch(e=>{console.error(e);process.exitCode=1;});
