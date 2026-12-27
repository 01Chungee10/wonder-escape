(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const stage = $('#stage'), hud = $('#hud'), panel = $('#panel');
  const worlds = [
    {id:'forest', name:'버섯 숲', spots:[['꽃이 핀 창가',18.5,35,44.5],['나무 상자',21,69,57.5],['토끼의 책장',81,52,51]]},
    {id:'candy', name:'과자 마을', spots:[['쿠키 오븐',22,68,57.5],['사탕 단지',83,30,42],['딸기 케이크',84,58,53]]},
    {id:'pirate', name:'해적선', spots:[['배의 키',14,24,37],['보물 지도',17,66,53.5],['보물 상자',82,66,54]]},
    {id:'space', name:'우주 기지', spots:[['우주 창문',16,31,42],['조종대',16,68,54],['로켓',83,40,46]]}
  ];
  const pictures = {
    key:'열쇠',star:'별',lock:'자물쇠',trophy:'우승컵',carrot:'당근',flower:'꽃',mushroom:'버섯',acorn:'도토리',
    candy:'사탕',berry:'딸기',cake:'컵케이크',cookie:'쿠키',shell:'조개',gem:'보석',planet:'행성',rocket:'로켓'
  };
  function toy(name) {
    const pos = Object.keys(pictures).indexOf(name);
    return `<span class="toy" role="img" aria-label="${pictures[name]}" style="--x:${pos % 4 * 100/3}%;--y:${Math.floor(pos/4)*100/3}%"></span>`;
  }
  const paths = {
    play:'<path d="M7 5 Q7 3.4 8.5 4.4 L20 11 Q21.5 12 20 13 L8.5 19.6 Q7 20.6 7 19Z" fill="currentColor" stroke-width="1.5"/>',
    sound:'<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor" stroke-width="2.6"/><path d="M16 9a5 5 0 0 1 0 6m3-10a10 10 0 0 1 0 14" stroke-width="2.5"/>',
    mute:'<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor" stroke-width="2.6"/><path d="m16 10 5 5m-5 0 5-5" stroke-width="2.5"/>',
    help:'<path d="M6.9 7.5C7.2.9 18 1.6 17.5 7.5c-.3 3.7-5.5 3.5-5.5 7"/><circle cx="12" cy="20" r=".43"/>',
    home:'<path d="M2 11 12 2l10 9h-2v9h-5v-6H9v6H4v-9Z" fill="currentColor" stroke-width="2.4"/>',
    plus:'<path d="M4 12h16M12 4v16" stroke-width="4.2"/>',
    close:'<path d="M5 5l14 14M5 19 19 5"/>',
    check:'<path d="m4 12 5 5L20 6" stroke-width="3.6"/>',
    left:'<path d="M20 12H4m7 7-7-7 7-7"/>',
    right:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
    up:'<path d="M12 21V3m-7 7 7-7 7 7"/>',
    down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',
    undo:'<path d="M3 5v6h6M3 10a9 9 0 1 1 1.9 8"/>',
    bulb:'<path d="M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8ZM10 21h4"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name]}</svg>`;
  const storage = 'wonder-escape.v1';
  const empty = () => ({stars:[0,0,0],key:false,finished:false});
  let save = {rooms:worlds.map(empty),sound:true}, saved = true;
  try {
    const old = JSON.parse(localStorage.getItem(storage));
    if (old?.rooms?.length === 4 && old.rooms.every(r => r.stars?.length === 3 && r.stars.every(n => [0,1,2].includes(n)))) save = old;
  } catch { saved = false; }
  const keep = () => {
    try { localStorage.setItem(storage,JSON.stringify(save)); saved=true; } catch { saved=false; }
  };
  let room = -1, audio, controller, previous;
  const tally = () => save.rooms.filter(r => r.key).length;
  const stars = () => save.rooms[room].stars;
  const count = () => stars().filter(n=>n===2).length;
  const active = () => worlds[room];
  const currentQuest = () => window.quests[room];
  function pop(type = 'tap') {
    if (!save.sound) return;
    try {
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      if(audio.state === 'suspended') audio.resume().catch(()=>{});
      const now=audio.currentTime, osc=audio.createOscillator(), vol=audio.createGain();
      const [start,end,duration] = {tap:[600,880,.08],wrong:[270,170,.15],good:[570,1250,.24],key:[470,1720,.46]}[type];
      osc.frequency.setValueAtTime(start,now);
      osc.frequency.exponentialRampToValueAtTime(end,now+duration*.8);
      vol.gain.setValueAtTime(.0001,now);
      vol.gain.exponentialRampToValueAtTime(.08,now+.008);
      vol.gain.exponentialRampToValueAtTime(.0001,now+duration);
      osc.connect(vol).connect(audio.destination);
      osc.start(now);osc.stop(now+duration);
    } catch {} // The game works even without audio support.
  }
  function burst() {
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = $('#confetti');
    for (let i=0;i<54;i++) {
      const fleck=document.createElement('i');
      root.append(fleck);
      fleck.style.cssText=`left:${Math.random()*100}%;background:${['#ff407a','#ffd133','#42e4bf','#6daaff','#965dff'][i%5]}`;
      fleck.animate([{transform:'translateY(-20px)'},{transform:`translate(${Math.random()*200-100}px,110vh) rotate(${i*54}deg)`}],
        {duration:1400+Math.random()*1500,delay:Math.random()*530}).finished.then(()=>fleck.remove());
    }
  }
  function drawHud() {
    hud.innerHTML = (room===-1 ?
      `<button id="book" class="puff first" aria-label="모은 열쇠 ${tally()}개, 탐험 기록">${toy('key')}${tally()} / 4</button>` :
      `<button id="home" class="puff first" aria-label="섬 지도로 돌아가기">${icon('home')}${active().name}</button>
      <button id="stars" class="puff stars" aria-label="별 ${count()}개, 단서 보기">${stars().map(n=>`<span class="${n===2?'':'dim'}">${toy('star')}</span>`).join('')}</button>`) +
      `<button id="sound" class="puff round" aria-label="효과음" aria-pressed="${save.sound}">${icon(save.sound?'sound':'mute')}</button>
      <button id="help" class="puff round" aria-label="놀이 방법">${icon('help')}</button>`;
    $('#help').onclick=how;
    if (room===-1) $('#book').onclick=book;
    else {
      $('#home').onclick=()=>map(room);
      $('#stars').onclick=clues;
    }
    $('#sound').onclick=e=>{
      save.sound=!save.sound;
      keep();
      e.currentTarget.setAttribute('aria-pressed',save.sound);
      e.currentTarget.innerHTML=icon(save.sound?'sound':'mute');
      if(save.sound) pop();
    };
  }
  function map(focus) {
    closePanel();
    $('#confetti').replaceChildren();
    room=-1;
    document.body.className='';
    const d='M0 80 Q130 -54 260 80T520 80T780 80T1040 80';
    const path=cls=>`<svg class="route ${cls}" viewBox="0 0 1040 115" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;
    stage.innerHTML=`<section class="sky"><div class="map">
      <h1><img class="logo" src="art/logo.webp" alt="태희와 세희의 두근두근 방탈출" width="2172" height="724"></h1>
      <p>어느 섬으로 떠나 볼까?</p>${path('')}${path('mobile')}
      <div class="islands">${worlds.map((w,i)=>`<button class="island i${i}" aria-label="${w.name}${save.rooms[i].finished?', 탈출 성공':''}">
        <span class="cover"></span>${save.rooms[i].key?`<span class="badge">${toy('key')}</span>`:''}
        <span class="plate puff">${w.name}<span class="go">${icon('play')}</span></span>
      </button>`).join('')}</div>
    </div></section>`;
    drawHud();
    document.querySelectorAll('.island').forEach((button,i)=>{
      button.onclick=()=>enter(i);
      if(i===focus) button.focus({preventScroll:true});
    });
    window.scrollTo(0,0);
  }
  function enter(i) {
    closePanel();
    room=i;
    if(save.rooms[i].finished) return finish(false);
    scene();
  }
  function scene(focus) {
    document.body.className='playing';
    const w=active(),ready=count()===3;
    const message=ready?'별이 다 모였어! 문을 눌러 암호를 풀어 봐!':'반짝이는 곳을 눌러 별 3개를 찾아봐!';
    stage.innerHTML=`<section class="room" aria-label="${w.name}" style="--art:url(art/${w.id}.webp)">
      <div class="picture">
        <picture><source media="(max-aspect-ratio: 1/1)" srcset="art/${w.id}-tall.webp">
        <img alt="${w.name}의 잠긴 문" src="art/${w.id}.webp" draggable="false"></picture>
        ${w.spots.map(([text,x,y,tall],j)=>`<button class="spot s${stars()[j]}" style="left:${x}%;--y:${y}%;--tall:${tall}%" aria-label="${text}, 두 문제 중 ${stars()[j]}개 해결">
        <span>${stars()[j]===2?toy('star'):stars()[j]===1?'1/2':icon('plus')}</span></button>`).join('')}
        <button class="door ${ready?'ready':''}" aria-label="${ready?'마지막 암호 풀기':'잠긴 문'}">${ready?`<span>${toy('key')}</span>`:''}</button>
      </div>
      <button class="message puff">${message}</button>
    </section>`;
    drawHud();
    document.querySelectorAll('.spot').forEach((btn,i)=>btn.onclick=()=>stars()[i]===2?clues():puzzle(i));
    $('.door').onclick=()=>ready?puzzle(3):clues();
    $('.message').onclick=()=>ready?puzzle(3):how();
    if(focus) $(focus)?.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  function closePanel(){
    controller?.abort();
    if(panel.open) panel.close();
    if(previous?.isConnected) previous.focus({preventScroll:true});
    previous=null;
  }
  function modal(title,content,dismiss=closePanel,top=''){
    controller?.abort();
    controller=new AbortController();
    if(!panel.open) previous=document.activeElement;
    panel.innerHTML=`<div class="sheet">
      <button class="dismiss" aria-label="닫기">${icon('close')}</button>
      ${top}<h2 id="panel-title" tabindex="-1">${title}</h2>${content}</div>`;
    $('.dismiss').onclick=dismiss;
    panel.oncancel=e=>{e.preventDefault();dismiss()};
    panel.onclick=e=>{if(e.target===panel) dismiss()};
    if(!panel.open) panel.showModal();
    panel.scrollTop=0;
    $('#panel-title').focus({preventScroll:true});
  }
  const action = (label,id='next',cls='primary')=>`<button class="action ${cls}" id="${id}">${label}</button>`;
  function how(){
    const intro=room===-1?'태희와 세희, 마음에 드는 섬을 골라 봐!':'태희와 세희, 번갈아 문제를 풀어 봐!';
    modal('놀이 방법',`<p>${intro}</p>
      <div class="tips">
        <p><span class="mini-plus">${icon('plus')}</span>반짝이는 곳마다 문제가 2개씩 있어.</p>
        <p>${toy('star')}두 문제를 풀면 별과 단서를 얻어.</p>
        <p>${toy('key')}별 3개를 모으고 문의 암호를 풀어 봐!</p>
        <p>${toy('trophy')}네 섬의 열쇠를 모으면 탐험 성공!</p>
      </div><p class="note">시간제한은 없어. 어려울 땐 힌트를 눌러 봐.<br>${saved?'이 브라우저에 진행 상황이 저장돼.':'이 브라우저에서는 진행을 저장할 수 없어.'}</p>
      ${action('알겠어!')}`);
    $('#next').onclick=closePanel;
  }
  function book(){
    modal('우리의 탐험 기록',`<p>황금 열쇠를 ${tally()}개 모았어!</p><div class="log">
      ${worlds.map((w,i)=>`<button class="tile i${i}"><span class="cover"></span>${w.name}
      <span>${save.rooms[i].key?toy('key'):save.rooms[i].stars.reduce((a,b)=>a+b,0)+' / 6'}</span></button>`).join('')}
      </div><p class="note">섬을 누르면 이어서 놀 수 있어.<br>열쇠를 모은 섬은 다시 도전할 수 있어.</p>`);
    document.querySelectorAll('.log button').forEach((b,i)=>b.onclick=()=>enter(i));
  }
  function clues(){
    const n=count();
    modal('별 속의 단서',`<p>${n===3?'세 단서를 모았어. 마지막 암호를 풀어 봐!':`문을 열려면 별이 ${3-n}개 더 필요해.`}</p>
      <div class="log">${active().spots.map(([label],i)=>`<button class="tile" ${stars()[i]===2?'disabled':''}>${toy(stars()[i]===2?'star':'lock')}${label}<span>${stars()[i]===2?currentQuest().clues[i]:stars()[i]+' / 2'}</span></button>`).join('')}</div>
      ${action(n===3?'암호 풀기':'방으로 돌아가기')}`);
    document.querySelectorAll('.log button').forEach((b,i)=>b.onclick=()=>puzzle(i));
    $('#next').onclick=()=>n===3?puzzle(3):closePanel();
  }
  function puzzle(spot){
    const final=spot===3, step=stars()[spot];
    const q=final?currentQuest().door:currentQuest().spots[spot][step];
    const header=final?'마지막 암호':active().spots[spot][0]+'　'+(step+1)+' / 2';
    modal(q.title,`<p class="prompt">${q.prompt}</p><div id="board"></div>
      <p class="feedback" role="status"></p>
      <div class="tools"><button class="help-btn" id="hint" aria-expanded="false">${icon('bulb')}힌트</button>
      <button class="help-btn" id="again">${icon('undo')}다시 풀기</button></div>
      <p class="hint" hidden>${q.hint}</p>`,closePanel,`<div class="chapter">${header}</div>`);
    const signal=controller.signal;
    $('#again').onclick=()=>puzzle(spot);
    $('#hint').onclick=e=>{
      const text=$('.hint');
      text.hidden=!text.hidden;
      e.currentTarget.setAttribute('aria-expanded',!text.hidden);
      if(!text.hidden) text.scrollIntoView({block:'nearest'});
    };
    function feedback(text,wrong){
      if(signal.aborted) return;
      $('.feedback').textContent=text;
      $('.feedback').classList.toggle('wrong',wrong);
      if(wrong) pop('wrong');
    }
    q.start({
      board:$('#board'),icon,toy,signal,
      miss:text=>feedback(text,true),say:text=>feedback(text,false),
      win:(elapsed)=>{
        if(signal.aborted) return;
        if(final){
          save.rooms[room].key=true;save.rooms[room].finished=true;
          keep();pop('key');drawHud();finish(true);return;
        }
        stars()[spot]=step+1;
        keep();pop('good');
        const done=step===1;
        const back=()=>{closePanel();$(count()===3?'.door':'.spot:not(.s2)').focus({preventScroll:true})};
        const extra=done?`<p class="token">단서　<b>${currentQuest().clues[spot]}</b></p>`:
          Number.isFinite(elapsed)?`<p class="token">${elapsed}초 만에 네 쌍을 다 찾았어!</p>`:'';
        modal(done?'별을 찾았어!':'정답이야!',`${extra}<p>${q.why}</p>
          ${action(done?(count()===3?'문으로 가기':'방으로 돌아가기'):'다음 문제 '+icon('right'))}`,back,
          `<div class="award">${toy(done?'star':currentQuest().art)}</div>`);
        $('#next').onclick=done?back:()=>puzzle(spot);
        scene();
        previous=document.querySelectorAll('.spot')[spot];
      }
    });
  }
  function finish(celebrate){
    const w=active(),all=tally()===4;
    const back=()=>map(room);
    modal(all?'네 섬 모두 탈출 성공!':w.name+' 탈출 성공!',`
      <p>${all?'태희와 세희, 둘이서 황금 열쇠를 모두 모았어!':currentQuest().outro}</p>
      <div class="keyrow">${save.rooms.map(r=>`<span class="${r.key?'':'dim'}">${toy('key')}</span>`).join('')}</div>
      ${celebrate?`<p class="note">${currentQuest().door.why}</p>`:''}
      ${action('섬 지도로 가기')}${action(w.name+' 다시 도전','replay','secondary')}`,back,
      `<div class="award">${toy(all?'trophy':'key')}</div>`);
    $('#next').onclick=back;
    $('#replay').onclick=()=>{save.rooms[room]={...empty(),key:true};keep();closePanel();scene()};
    if(celebrate) burst();
  }
  document.addEventListener('click',e=>{
    if(e.target.closest('button:not(#sound):not(:disabled)')) pop();
  },true);
  map();
})();
