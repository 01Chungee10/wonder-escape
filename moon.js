(() => {
  'use strict';
  const cases=[
    {id:'train',name:'달빛 열차',tag:'첫 수사',data:window.moonTrain,
      spots:[['여행 가방',21,68],['승차권 기계',80,48],['노선도',21,35]],
      intro:'열차가 터널에 멈췄어. 돋보기를 눌러 출발 암호를 찾아 줘!',
      hunt:'가방 스티커 중 밤하늘에서 날마다 모양이 달라지는 걸 눌러 봐.',
      found:'초승달 스티커 뒤에서 열쇠가 나왔어!',target:1,zoom:.078,
      details:[[21.9,66,'기관차'],[28.25,64.6,'초승달'],[17.8,74,'성'],[26.2,73,'산']]},
    {id:'post',name:'산호 우체국',tag:'한 걸음 더',data:window.moonPost,
      spots:[['빨간 우체통',15,52],['우표 앨범',81,66],['조개 저울',83,31]],
      intro:'달빛이 든 편지가 사라졌어. 돋보기 세 곳을 살펴봐!',
      hunt:'우표 속에서 먹물을 뿜어 몸을 숨기는 친구를 찾아 눌러 봐!',
      found:'문어 우표에 열쇠가 붙어 있었어!',target:2,zoom:.074,
      details:[[71.5,58,'흰동가리'],[78.4,58,'파란 물고기'],[85,58,'문어'],[92,58,'불가사리']]},
    {id:'tower',name:'구름 시계탑',tag:'최고 난도',data:window.moonTower,
      spots:[['황금 종',18,25],['톱니바퀴',20,68],['별 망원경',84,43]],
      intro:'마을의 시계가 멈췄어. 돋보기 세 곳에서 단서를 찾아 줘!',
      hunt:'금빛 톱니바퀴 두 개와 맞물린 바퀴의 한가운데를 눌러 봐.',
      found:'청록색 바퀴가 돌며 열쇠를 내줬어!',target:0,zoom:.14,
      details:[[19.7,68,'청록색 톱니바퀴'],[12.8,63,'큰 금빛 톱니바퀴'],[26.6,72,'작은 금빛 톱니바퀴'],[50,32,'시계']]}
  ];
  const last={
    kind:'safe',title:'마을의 밤을 밝혀 줘',pieces:cases.map(c=>c.data.prize),
    prompt:'달빛 조각 세 개를 숫자판에 끼웠어. 빈칸에 남은 숫자를 한 번씩만 놓아 봐.',
    story:'가로줄 세 줄과 세로줄 세 줄의 합이 모두 15가 되어야 해.\n놓은 숫자를 다시 누르면 뺄 수 있어.',
    hint:'숫자가 두 개 있는 줄부터 풀어 봐. 맨 윗줄을 채운 다음엔 맨 오른쪽 세로줄이야.',
    hint2:'윗줄의 빈칸은 9, 오른쪽 아래는 6이야. 아래 두 빈칸의 합은 9야. 남은 숫자 중 어느 둘을 더하면 9가 될까?',
    answer:'492357816',
    why:'맨 아래에 남은 두 자리에는 1과 8이 들어가. 1을 왼쪽에 놓으면 그 위에 10이 필요하니까, 8이 왼쪽이야. 이제 가로도 세로도 모두 15야!'
  };
  const lens='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10a3 3 0 0 1 3-3"/></svg>';
  const art=i=>`<span class="m-art ma${i}" aria-hidden="true"></span>`;
  const detectives=['함께','태희','세희'];
  window.startMoon=ctx=>{
    const {stage,hud,panel,modal,closePanel,icon,toy,pop,burst}=ctx;
    const $=s=>document.querySelector(s);
    const listen=(selector,fn)=>document.querySelectorAll(selector).forEach((b,i)=>b.onclick=()=>fn(i));
    const action=label=>`<button class="m-primary" id="m-next">${label} ${icon('right')}</button>`;
    const prefix='wonder-escape.moon.v1.';
    const session=new Map();
    let local=true;
    function get(key){
      try{if(local)return JSON.parse(localStorage.getItem(prefix+key))}catch{local=false}
      return session.get(key);
    }
    function put(key,value){
      session.set(key,value);
      try{if(local)localStorage.setItem(prefix+key,JSON.stringify(value))}catch{local=false}
    }
    const savedWho=get('who');
    let who=[0,1,2].includes(savedWho)?savedWho:0;
    let sound=get('sound')??ctx.sound;
    ctx.setSound(sound);
    const roomKey=i=>who+'.'+cases[i].id;
    const blank=()=>({stars:[0,0,0],mark:false,finished:false,won:false});
    function read(i){
      const r=get(roomKey(i));
      if(!Array.isArray(r?.stars)||r.stars.length!==3||!r.stars.every(n=>[0,1,2].includes(n)))return blank();
      const mark=r.stars.every(n=>n===2)&&r.mark===true, finished=mark&&r.finished===true;
      return {stars:r.stars,mark,finished,won:finished||r.won===true};
    }
    let index=-1,records,ended;
    function refresh(){
      records=cases.map((_,i)=>read(i));
      ended=get(who+'.end')===true&&tally()===3;
    }
    const tally=()=>records.filter(r=>r.won).length;
    const complete=r=>r.stars.filter(n=>n===2).length;
    function keep(replay=false){
      const r=records[index],old=read(index);
      r.won ||= old.won;
      if(!replay){
        r.stars=r.stars.map((v,i)=>Math.max(v,old.stars[i]));
        r.mark ||= old.mark;r.finished ||= old.finished;
      }
      put(roomKey(index),r);
    }
    document.documentElement.classList.add('moon');
    $('meta[name="theme-color"]').content='#1b1b54';
    function toolbar(){
      hud.innerHTML=(index<0?
        `<button id="m-who">${lens} ${detectives[who]} 수사 ${icon('down')}</button>`:
        `<button id="m-home" aria-label="사건 목록으로">${icon('home')} ${cases[index].name}</button>`)+
        `<button id="sound" aria-label="효과음" aria-pressed="${sound}">${icon(sound?'sound':'mute')}</button>
        <button id="m-help" aria-label="놀이 방법">${icon('help')}</button>`;
      $('#sound').onclick=e=>{
        sound=!sound;put('sound',sound);ctx.setSound(sound);pop();
        e.currentTarget.innerHTML=icon(sound?'sound':'mute');
        e.currentTarget.setAttribute('aria-pressed',sound);
      };
      if(index===-1)$('#m-who').onclick=choose;
      else $('#m-home').onclick=()=>go(-1);
      $('#m-help').onclick=()=>{
        modal('탐정 루미의 수사 노트',`
          <p class="m-text">① 방에서 돋보기를 눌러 봐. 한 곳에서 두 문제를 풀면 숫자 단서를 얻어.\n② 단서 세 개를 모으면 방 그림을 잘 살펴봐. 숨은 열쇠를 찾아야 해.\n③ 문에서 암호를 풀면 달빛 조각이 나와. 세 조각을 모아 마지막 사건을 풀어 줘!</p>
          <p class="m-story">시간제한은 없어. 막히면 힌트를 열거나 메모에 적어 봐. 메모는 문제를 닫으면 지워져.</p>
          <p class="m-fine">${local?'이 브라우저에 수사 기록이 저장돼.':'지금은 이 창에서만 기록을 기억할 수 있어.'} 첫 화면 왼쪽에서 탐정을 바꿀 수 있어.</p>
          ${action('수사하러 가기')}`);
        $('#m-next').onclick=closePanel;
      };
    }
    function choose(){
      modal('누가 수사할까?',`<p>탐정마다 모은 단서가 따로 남아.</p>
        <div class="m-list">${detectives.map((d,i)=>`<button aria-pressed="${i===who}" data-who="${i}">${toy(['star','gem','flower'][i])} ${d} 수사 ${i===who?icon('check'):''}</button>`).join('')}</div>`);
      listen('[data-who]',i=>{who=i;put('who',who);go(-1)});
    }
    function go(next){
      closePanel();
      index=next;refresh();
      const url=new URL(location.href);
      if(index<0)url.searchParams.delete('case');
      else {url.searchParams.set('mode','moon');url.searchParams.set('case',cases[index].id)}
      if(url.href!==location.href)try{history.replaceState(null,'',url)}catch{}
      document.title=(index<0?'태희와 세희의':cases[index].name+' |')+' 달빛 탐정단 · 방탈출';
      toolbar();
      if(index<0)home();else scene();
      window.scrollTo(0,0);
    }
    function home(){
      stage.innerHTML=`<section class="m-hub">
        <header class="m-title"><h1><small>태희와 세희의</small>달빛 탐정단</h1>
        <p>달빛 조각 세 개를 모아 마을을 밝혀 줘!</p></header>
        <div class="m-cases">${cases.map((c,i)=>{
          const r=records[i],n=complete(r);
          const status=r.finished?'탈출 성공!':r.mark?'출구 열기':n===3?'숨은 열쇠 찾기':r.stars.some(Boolean)?'단서 '+n+' / 3':c.tag;
          return `<button class="m-card" data-case="${c.id}">
            ${art(i)}<span class="m-badge">사건 ${i+1}</span>
            <span class="m-caption">${c.name}<small>${status}</small></span>
            <span class="m-go">${icon(r.finished?'check':'play')}</span></button>`;
        }).join('')}</div>
        <button id="m-final">${art(3)}<span>${ended?'마을에 돌아온 달빛':'마지막 사건'}<small>${ended?'결말 다시 보기':tally()===3?'달빛 숫자판 풀기':'달빛 조각 '+tally()+' / 3'}</small></span>${tally()===3?icon('right'):toy('lock')}</button>
        <nav class="m-links" aria-label="다른 방탈출"><a href="?mode=kids">${toy('mushroom')} 섬 모험 · 기본편</a><a href="?mode=parents">${toy('trophy')} 엄마·아빠 초고난도</a></nav>
      </section>`;
      listen('[data-case]',go);
      $('#m-final').onclick=finale;
    }
    function finale(){
      refresh();
      if(ended)return ending();
      if(tally()===3)return safe();
      modal('사라진 달빛 조각',`<p>안녕, 난 고양이 탐정 루미야! 세 방에서 흩어진 달빛 조각을 하나씩 찾아 줘.</p>
        <div class="m-list">${cases.map((c,i)=>`<button data-visit="${i}">${art(i)}${c.name}<b>${records[i].won?'조각 획득':'수사하기'}</b></button>`).join('')}</div>`);
      listen('[data-visit]',go);
    }
    function safe(){
      window.moonBoard(ctx,last,{chapter:'마지막 사건 · 달빛 숫자판',back:closePanel,done:()=>{
        ended=true;put(who+'.end',true);home();pop('key');ending();burst();
      }});
    }
    function ending(){
      modal('마을에 달빛이 돌아왔어!',`<p>${['태희와 세희','태희','세희'][who]} 덕분에 열차가 달리고, 편지가 도착하고, 시계탑의 종이 다시 울려. 루미가 탐정 배지를 건넸어!</p>
        <p class="m-story">${last.why}</p>${action('사건 목록으로')}<button class="m-chip" id="m-again">숫자판 다시 풀기</button>`,
        closePanel,`<div class="m-ending">${art(3)}</div>`);
      $('#m-next').onclick=closePanel;$('#m-again').onclick=safe;
    }
    function clues(){
      const r=records[index],c=cases[index];
      return `<div class="m-clues">${c.spots.map(([name],i)=>`<span>${name}<b>${r.stars[i]===2?c.data.clues[i]:'?'}</b></span>`).join('')}</div>`;
    }
    function scene(focus){
      const c=cases[index],r=records[index],n=complete(r),hunting=n===3&&!r.mark;
      const message=r.finished?'탈출 성공! 문을 누르면 다시 도전할 수 있어.':r.mark?'열쇠를 찾았어. 가운데 문에서 암호를 풀어 줘!':hunting?c.hunt:n?'숫자 단서가 '+(3-n)+'개 더 필요해. 남은 돋보기를 눌러 봐!':c.intro;
      stage.innerHTML=`<section class="m-room">
        <h1 class="m-room-title"><small>사건 ${index+1} · ${detectives[who]} 수사</small>${c.name}</h1>
        <div class="m-scene">
          <img src="art/moon-${c.id}.webp" draggable="false" alt="${c.name} 안. 가운데 문과 ${c.spots.map(s=>s[0]).join(', ')}">
          ${hunting?'<button id="m-search" aria-label="그림에서 찾아 누르기, 키보드로 누르면 확대"></button>':
            c.spots.map(([name,x,y],i)=>`<button data-spot="${i}" class="m-pin p${r.stars[i]}" style="left:${x}%;top:${y}%" aria-label="${name}, ${r.stars[i]}문제 해결">${r.stars[i]===2?icon('check'):lens}${r.stars[i]===1?'<b>1</b>':''}</button>`).join('')+
            `<button id="m-door" class="m-pin ${r.mark?'ready':''}" aria-label="출구 ${r.finished?'탈출 완료':r.mark?'암호 풀기':'잠김'}">${toy(r.finished?'trophy':r.mark?'key':'lock')}</button>`}
        </div>
        <div class="m-notebook"><p role="status">${message}</p>${hunting?`<button id="m-zoom">${lens} 확대해서 찾기</button>`:clues()}</div></section>`;
      if(hunting){
        $('#m-search').onclick=e=>{
          if(e.detail===0)return zoom();
          const rect=e.currentTarget.getBoundingClientRect(),[x,y]=c.details[c.target];
          const dx=(e.clientX-rect.left)*100/rect.width-x,dy=(e.clientY-rect.top)*100/rect.height-y;
          if(Math.abs(dx)<4&&Math.abs(dy)<6)return found();
          $('.m-notebook p').textContent='조금 더 살펴봐! '+c.hunt;pop('wrong');
        };
        $('#m-zoom').onclick=zoom;
      }else{
        listen('[data-spot]',spot);$('#m-door').onclick=door;
      }
      if(focus)$(focus)?.focus({preventScroll:true});
    }
    function zoom(){
      const c=cases[index],w=c.zoom,h=w*1.6;
      const crop=(v,size)=>(v-size*50)/(1-size);
      modal('숨은 열쇠 찾기',`<p>${c.hunt}</p><div class="m-choices">${c.details.map(([x,y,name],i)=>
        `<button aria-label="${name}" data-detail="${i}" style="background-image:url(art/moon-${c.id}.webp);background-size:${100/w}% auto;background-position:${crop(x,w)}% ${crop(y,h)}%"></button>`).join('')}</div>
        <p class="m-tip" role="status"></p>`);
      listen('[data-detail]',i=>{
        if(i===c.target)return found();
        $('.m-tip').textContent='다시 봐. 다른 그림이야!';pop('wrong');
      });
    }
    function found(){
      records[index].mark=true;keep();scene();pop('key');
      modal('숨은 열쇠 발견!',`<p>${cases[index].found}</p>${clues()}${action('문 열기')}`,closePanel,`<div class="m-treasure">${toy('key')}</div>`);
      $('#m-next').onclick=door;
    }
    function spot(i){
      const c=cases[index],r=records[index],k=r.stars[i],place=c.spots[i][0];
      if(k===2){
        modal(place+' 단서 · '+c.data.clues[i],c.data.spots[i].map(q=>`<p class="m-story">${q.why}</p>`).join('')+action('방으로'));
        $('#m-next').onclick=closePanel;return;
      }
      const q=c.data.spots[i][k];
      window.moonBoard(ctx,q,{chapter:place+' · '+(k+1)+' / 2',back:closePanel,done:()=>{
        r.stars[i]=k+1;keep();scene();pop('good');
        const first=r.stars[i]===1;
        const back=()=>{closePanel();($(`[data-spot="${i}"]`)||$('#m-zoom'))?.focus({preventScroll:true})};
        modal(first?'첫 문제 해결!':place+' 단서 · '+c.data.clues[i],
          `<p>${q.why}</p>${first?'':clues()}${action(first?'다음 문제':complete(r)===3?'숨은 열쇠 찾기':'다른 곳 살펴보기')}`,
          back,`<div class="m-treasure">${toy(first?'star':'gem')}</div>`);
        $('#m-next').onclick=first?()=>spot(i):back;
      }});
    }
    function door(){
      const r=records[index],c=cases[index];
      if(r.finished)return finish();
      if(!r.mark){
        modal('아직 문이 잠겨 있어',`<p>돋보기 한 곳에 문제 두 개가 있어. 숫자 단서 세 개를 모으면 열쇠를 찾을 수 있어.</p>${clues()}${action('단서 찾기')}`);
        $('#m-next').onclick=closePanel;return;
      }
      window.moonBoard(ctx,c.data.door,{chapter:c.name+' · 출구',clues:clues(),back:closePanel,done:()=>{
        r.finished=true;r.won=true;keep();scene();pop('key');finish();burst();
      }});
    }
    function finish(){
      const c=cases[index],all=tally()===3;
      modal(c.name+' 탈출 성공!',`<p>달빛 조각을 찾았어! 적힌 숫자는 ${c.data.prize}.</p>
        <p class="m-story">${c.data.door.why}</p>${action(all?'마지막 사건으로':'사건 목록으로')}
        <button class="m-chip" id="m-again">이 방 다시 풀기</button>`,closePanel,`<div class="m-treasure">${toy('trophy')}</div>`);
      $('#m-next').onclick=()=>{go(-1);if(all)finale()};
      $('#m-again').onclick=()=>{records[index]={...blank(),won:true};keep(true);closePanel();scene()};
    }
    function sync(){
      if(panel.open)return;
      refresh();
      if(index<0)home();else scene();
    }
    window.addEventListener('storage',e=>{if(e.key?.startsWith(prefix+who+'.'))sync()});
    window.addEventListener('pageshow',e=>{if(e.persisted)sync()});
    go(cases.findIndex(c=>c.id===new URLSearchParams(location.search).get('case')));
  };
})();
