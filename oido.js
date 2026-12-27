(() => {
  'use strict';
  // Numbers follow the museum's exhibition plan. The game data below is fictional.
  const gallery=[
    {
      no:3, title:'신석기 어로생활', short:'고기잡이',
      alt:'그물에 걸린 물고기와 아래에 매달린 돌',
      fact:'어로는 물고기 같은 물속 생물을 잡는 일이야. 오이도는 원래 바다에 둘러싸인 섬이었어. 고기잡이 모형을 보며 물속에서 도구가 어떻게 움직일지 상상해 봐.',
      follow:'동굴 그물에 단 돌을 모두 떼어 내면 그물 아랫부분은 어떻게 될까?',
      child:{
        prompt:'그림 속 그물 아래에 돌 세 개가 매달려 있어. 이 돌이 하는 일과 어울리는 이름을 하나씩 골라 줘.',
        options:['그물을 물 위로 띄워요.','그물 아래쪽을 가라앉혀요.','갈돌','그물추'],correct:[1,3],
        hint:'돌을 물에 넣으면 가라앉지? 동굴 그물에 달린 돌도 떠올려 봐.',
        why:'돌의 무게로 그물 아래쪽이 가라앉아 물속에서 그물이 펴져. 그물에 달아 무게를 더하는 추라서 그물추라고 불러.'
      }
    },
    {
      no:4, title:'오이도 패총', short:'조개무지',
      alt:'흙 사이에 여러 겹으로 남은 조개껍데기와 토기 조각',
      fact:'조개나 굴을 먹고 버린 껍데기가 쌓인 옛사람들의 생활 흔적을 패총, 우리말로 조개무지라고 해. 오이도에서는 안말패총과 소래벌패총 같은 여러 조개무지가 발견됐어.',
      follow:'미래의 누군가가 오늘 우리 집 음식물 쓰레기를 본다면 무엇을 알아낼까?',
      child:{
        prompt:'오이도 패총에서 굴 껍데기를 많이 찾았어. 이 흔적을 보고 할 수 있는 가장 알맞은 말은 뭘까?',
        options:['그때 사람들은 굴만 먹었어.','마을에 꼭 열 명이 살았어.','굴도 먹거리로 삼았을 거야.','모두 같은 날 버린 거야.'],correct:[2],
        hint:'굴을 먹은 흔적이 있다고 해서 다른 음식은 먹지 않았다고 할 수 있을까?',
        why:'남은 껍데기는 사람들이 무엇을 먹었는지 짐작하게 해. 그것만으로 마을 사람 수나 버린 날짜까지 알 수는 없어.'
      }
    },
    {
      no:6, title:'주거 생활', short:'움집',
      alt:'땅을 파고 기둥을 세운 뒤 풀로 지붕을 덮은 움집',
      fact:'박물관에는 옛사람이 살던 움집의 모습을 다시 만든 모형이 있어. 움집은 땅을 조금 파서 바닥을 낮춘 집이야. 바닥과 지붕을 잇는 기둥을 찾아봐.',
      follow:'우리 집에서 지붕이나 위층의 무게를 받치는 부분을 가리켜 볼까?',
      child:{
        order:true,prompt:'바닷가에 움집을 지어 보자. 먼저 할 일부터 차례로 눌러 줘.',
        options:['기둥을 세워요.','풀로 지붕을 덮어요.','땅을 파서 바닥을 낮춰요.'],correct:[2,0,1],
        hint:'바닥을 먼저 만들고 지붕을 올리려면, 무엇이 지붕을 받쳐 줘야 할까?',
        why:'땅을 파서 바닥을 만들고 기둥을 세워. 그런 다음 그 위에 지붕을 덮으면 비를 피할 수 있어.'
      }
    },
    {
      no:8, title:'식생활', short:'갈돌과 갈판',
      alt:'넓은 갈판 위에 놓인 길쭉한 갈돌과 도토리, 빗살무늬 토기',
      fact:'식생활 전시에서는 갈돌과 갈판이 한 짝으로 쓰이는 모습을 떠올려 봐. 넓은 갈판 위에 열매를 놓고 손으로 갈돌을 앞뒤로 밀어 잘게 갈았어.',
      follow:'도토리 가루를 담으려면 그림 속 어떤 물건을 쓰고 싶어? 그 이유도 들려줘.',
      child:{
        prompt:'태희와 세희가 갈판을 하나씩 맡았어. 둘 다 한 번에 도토리를 3알씩 갈아. 각자 두 번씩 갈면 모두 몇 알일까?',
        options:['6알','9알','12알','18알'],correct:[2],
        hint:'한 사람이 두 번 갈면 3 + 3이야. 다른 사람도 똑같이 갈았어.',
        why:'한 사람은 3 + 3 = 6알을 갈았어. 둘이 합하면 6 + 6 = 12알이야. 갈판이 두 개라 나란히 일할 수 있지.'
      }
    }
  ];
  const adult=[
  {
    "prompt": "그물을 세 번 걷어 물고기의 고유 표지를 읽고 매번 모두 놓아줬어요. 차례로 11·13·14마리, 서로 다른 표지는 총 24개였어요. 딱 두 번 잡힌 물고기는 한 번만 잡힌 물고기보다 5마리 적어요. 반드시 맞는 기록을 모두 고르세요.",
    "options": [
      "한 번만 잡힌 물고기는 13마리예요.",
      "두 번 이상 잡힌 물고기는 10마리예요.",
      "세 번 모두 잡힌 물고기는 3마리예요.",
      "첫 두 번에 모두 잡힌 물고기는 5마리예요."
    ],
    "correct": [
      0,
      2
    ],
    "hint": "각 물고기의 첫 기록을 빼면 14건이 남아요. 두 번 잡힌 물고기는 한 건, 세 번 잡힌 물고기는 두 건을 보태요.",
    "why": "두 번 잡힌 수를 x, 세 번 잡힌 수를 y라고 하면 x+2y=14이고 (x+5)+x+y=24예요. 따라서 한 번은 13마리, 두 번은 8마리, 세 번은 3마리지만 어느 두 차례에 겹쳤는지는 알 수 없어요."
  },
  {
    "prompt": "이 조개는 한 마리마다 왼쪽과 오른쪽 껍데기가 한 장씩이에요. 패총 위층에서 왼쪽 9장과 오른쪽 3장, 아래층에서 왼쪽 4장과 오른쪽 8장이 나왔어요. 두 층에 나뉘어 묻힌 짝은 최대 두 쌍이에요. 반드시 맞는 말을 모두 고르세요.",
    "options": [
      "조개는 최소 13마리면 충분해요.",
      "짝을 못 찾은 껍데기는 적어도 6장이에요.",
      "위층의 껍데기는 꼭 9마리에서 나왔어요.",
      "총 15마리라면 두 층에 나뉜 짝은 두 쌍이에요."
    ],
    "correct": [
      1,
      3
    ],
    "hint": "한 층 안에서 짝지을 수 있는 수는 왼쪽과 오른쪽 중 적은 쪽을 넘을 수 없어요. 짝 하나를 찾을 때마다 필요한 조개 수는 한 마리씩 줄어요.",
    "why": "위층 3쌍, 아래층 4쌍에 두 층에 나뉜 2쌍을 더해야 최대 9쌍이에요. 24장 중 짝이 없는 껍데기는 최소 6장이므로 최소 15마리이고, 이때는 아홉 쌍이 모두 필요해요."
  },
  {
    "prompt": "모형 움집에 기둥 12개를 원으로 세우고 1~12번을 매겼어요. 마주 보는 기둥마다 둘 중 하나만 바꾸고, 바꿀 기둥끼리 이웃하는 쌍은 딱 한 쌍이에요. 1번과 4번을 바꿀 때 꼭 함께 바꿀 기둥을 모두 고르세요.",
    "options": [
      "6번",
      "8번",
      "9번",
      "11번"
    ],
    "correct": [
      0,
      3
    ],
    "hint": "2번이나 3번을 바꾸면 이웃한 한 쌍이 바로 생겨요. 둘 다 그대로 둔다면 맞은편에서 어떤 쌍이 생길까요?",
    "why": "2번이나 3번을 바꾸면 1·2 또는 3·4가, 둘 다 남기면 맞은편 8·9가 한 쌍이에요. 어느 쪽이든 4번 옆 5번과 1번 옆 12번을 그대로 둬야 하니 맞은편 11번과 6번은 꼭 바꿔요."
  },
  {
    "prompt": "두 사람이 각자 갈판 하나에 갈돌을 올려 도토리 12줌과 밤 4줌을 나눠 갈아요. 한 줌에 갑은 도토리 3분, 밤 5분이 걸리고 을은 도토리 5분, 밤 3분이 걸려요. 동시에 시작해 한 줌씩만 간다면 최소 몇 분이 걸릴까요?",
    "options": [
      "24분",
      "26분",
      "27분",
      "30분"
    ],
    "correct": [
      2
    ],
    "hint": "각 재료를 더 빨리 가는 사람에게 맡기면 두 사람의 작업 시간 합계는 48분이고, 느린 사람이 한 줌을 맡을 때마다 합계가 2분 늘어요.",
    "why": "26분 안에 끝내려면 갑은 도토리를 최대 8줌 갈고 을이 4줌 이상 갈아야 해요. 합계가 최소 48+8=56분이라 두 사람의 52분을 넘지만, 갑이 도토리 9줌을 갈고 을이 나머지를 갈면 각각 27분이에요."
  }
];
  const tunnel={
    no:2,title:'오이도 시간터널',
    fact:'오이도에는 조선 시대 봉수대와 통일신라 집터, 신석기 조개무지가 남아 있어요. 이곳은 2002년에 사적으로 지정됐어요.',
    follow:'조개무지, 집터, 봉수대 중 한 곳에서 하루를 보낼 수 있다면 어디에서 뭘 해 보고 싶나요?',
    child:{
      order:true,prompt:'옛날에서 오늘로 돌아가자! 가장 오래된 일부터 차례로 눌러 줘.',
      options:['조선 시대에 봉수대를 썼어.','신석기 사람들이 조개를 먹었어.','2002년에 사적으로 지정됐어.','통일신라 사람들이 집을 지었어.'],
      correct:[1,3,0,2],
      hint:'신석기가 가장 먼저야. 통일신라가 조선보다 앞서고, 2002년은 맨 나중이야.',
      why:'신석기 조개무지 → 통일신라 집터 → 조선 시대 봉수대 → 2002년 사적 지정 순서야. 같은 오이도에 여러 시대의 흔적이 남아 있네!'
    },
    adult:{
      order:true,prompt:'네 장의 카드를 한 줄로 놓으세요. 조개무지와 집터는 서로 붙고, 조개무지는 봉수대보다 왼쪽이에요. 여섯 쌍 중 왼쪽 카드가 오른쪽 카드보다 더 최근인 쌍은 정확히 네 쌍이에요. 떨어진 두 장도 한 쌍으로 셉니다.',
      options:['조선 시대 봉수대','신석기 조개무지','2002년 사적 지정','통일신라 집터'],
      correct:[2,3,1,0],
      hint:'오래된 순으로 조개무지, 집터, 봉수대, 사적 지정이에요. 조개무지와 집터는 나란히 봉수대보다 앞에 오니, 이 세 장에서 거꾸로 놓일 수 있는 쌍은 최대 한 쌍이에요.',
      why:'사적 지정 카드가 나머지 세 장보다 모두 먼저 나와야 세 쌍을 채워요. 집터가 조개무지 앞에 오면 한 쌍이 더 생겨요. 그래서 사적 지정 → 집터 → 조개무지 → 봉수대 순서예요.'
    }
  };
  const sources=[
    ['시흥오이도박물관 · 3층 전시 안내도','https://oidomuseum.siheung.go.kr/museum/facilities.hs'],
    ['시흥오이도박물관 · 오이도 유적','https://oidomuseum.siheung.go.kr/ruins/introduce.hs'],
    ['경기뉴스광장 · 시간터널과 상설전시','https://gnews.gg.go.kr/news/news_view.do?newsType=N&number=202508210926005603C049&s_code=C401'],
    ['경기뉴스광장 · 신석기 어로 모형','https://gnews.gg.go.kr/news/news_detail.do?number=201909091103567982C094&s_code=C094'],
    ['경기뉴스광장 · 오이도 패총과 움집','https://gnews.gg.go.kr/news/news_detail.do?number=202305311626127297C094'],
    ['경기뉴스광장 · 움집과 갈돌 체험','https://gnews.gg.go.kr/news/news_detail.do?number=202011241332433226C076'],
    ['국립중앙박물관 · 갈돌과 갈판','https://www.museum.go.kr/MUSEUM/contents/M0501000000.do?relicRecommendId=450611&schM=view']
  ];
  const image=i=>`<span class="oi-art art${i}" role="img" aria-label="${gallery[i].alt}"></span>`;
  const lookup=sel=>document.querySelector('#panel '+sel);
  const button=(action,label,style='')=>`<button type="button" class="oi-btn ${style}" id="oi-${action}">${label}</button>`;

  window.createOidoJournal=({parents,modal,toy,icon,pop,burst})=>{
    const mode=parents?'parents':'kids';
    const prefix='wonder-escape.oido.v1.'+mode+'.';
    const writers=parents?['함께','엄마','아빠']:['함께','태희','세희'];
    const memory=new Map();
    let leave,writer=0,available=true;
    // Individual stamps and postcards never change the island save, keys or sound.
    function read(key){
      if(available) try{return localStorage.getItem(prefix+key)}catch{available=false}
      return memory.get(key)??null;
    }
    function record(key,value){
      if(value===null)memory.delete(key);else memory.set(key,value);
      if(available)try{
        if(value===null)localStorage.removeItem(prefix+key);
        else localStorage.setItem(prefix+key,value);
      }catch{available=false}
    }
    const stamped=i=>read('stamp'+i)==='1';
    const count=()=>gallery.filter((_,i)=>stamped(i)).length;
    const gateDone=()=>read('tunnel')==='1';
    const badge=()=>`${toy('shell')}오이도박물관 복습 <b>${count()}/4</b>`;
    const foot=()=>available?'이 브라우저에만 저장돼요.':'지금은 새로고침하면 기록이 사라져요.';
    function screen(title,subtitle,body,back=true){
      modal(title,`<div class="oi-page">${body}</div>`,leave,`
        ${back?`<button id="oi-back" aria-label="전시 목록으로">${icon('left')}</button>`:''}
        <div class="oi-kicker">${subtitle}</div>`);
      if(back)lookup('#oi-back').onclick=hub;
    }
    function hub(){
      const n=count();
      screen('시흥오이도박물관',`3층 상설전시 · ${parents?'엄마·아빠 추리':'어린이 탐험'}`,`
        <p class="oi-intro">${n===4?(gateDone()?'오이도 시간 여행 성공! 가장 기억에 남은 전시를 감상 카드에 담아 보세요.':'도장 네 개를 모았어요! 이제 시간터널의 마지막 문제에 도전해 보세요.'):'시간터널을 지나 바닷가 마을로 떠나요. 전시 도장 네 개를 모으면 마지막 문제가 열려요.'}</p>
        <div class="oi-tiles">${gallery.map((g,i)=>`<button data-exhibit="${i}" aria-label="${g.no}번 ${g.title}${stamped(i)?', 도장 받음':''}">
          ${image(i)}<span class="oi-tile-title"><b>${g.no}</b>${g.title}</span>${stamped(i)?`<span class="oi-stamp">${icon('check')}</span>`:''}</button>`).join('')}</div>
        ${n===4?button('gate',toy('key')+(gateDone()?'시간터널 다시 풀기':'시간터널 열기'),'oi-gold'):''}
        <div class="oi-tools">
          <span class="oi-count">${toy(n===4?'trophy':'shell')}도장 ${n} / 4</span>
          ${button('write','감상 카드 '+icon('right'),'oi-main')}
        </div>
        <details class="oi-sources"><summary>전시 안내와 참고 자료</summary>
          <p>번호는 박물관 3층 안내도에 표시된 전시 구역이에요. 그림과 문제 상황은 게임용으로 만들었어요. 체험 내용은 달라질 수 있어요.</p>
          ${sources.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('')}
        </details>
        <p class="oi-note">${foot()} 방탈출 열쇠와 별은 그대로예요.</p>`,false);
      lookup('.oi-tiles').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>question(i));
      if(n===4)lookup('#oi-gate').onclick=()=>question(4);
      lookup('#oi-write').onclick=()=>journal();
    }
    function question(i){
      const final=i===4;
      const g=final?tunnel:gallery[i],q=parents?(final?g.adult:adult[i]):g.child;
      const picks=[];
      const method=q.order?'순서대로 모두 누르기':q.correct.length>1?'맞는 것 모두 고르기':'한 가지 고르기';
      screen(g.title,`시흥오이도박물관 · ${g.no}번 전시`,`
        <div class="oi-exhibit">${final?'':image(i)}<p>${g.fact}</p></div>
        <div class="oi-game-type">${final?'마지막 문제':parents?'가상 자료로 추리하기':'수달의 문제'} · ${method}</div>
        <p class="oi-prompt">${q.prompt}</p>
        <div class="oi-choices ${q.order?'oi-order':''}">${q.options.map((option,n)=>`<button data-pick="${n}" aria-pressed="false"><b></b>${option}</button>`).join('')}</div>
        <p id="oi-feedback" role="status"></p>
        <div class="oi-controls">
          <button type="button" class="oi-btn" id="oi-hint" aria-controls="oi-advice" aria-expanded="false">${icon('bulb')} 힌트</button>
          ${button('submit','정답 확인','oi-main')}
        </div>
        <p id="oi-advice" hidden>${q.hint}</p>`);
      const buttons=lookup('.oi-choices').querySelectorAll('button');
      buttons.forEach((b,n)=>b.onclick=()=>{
        const pos=picks.indexOf(n);
        if(pos>=0)picks.splice(pos,1);
        else if(q.correct.length===1)picks.splice(0,picks.length,n);
        else picks.push(n);
        buttons.forEach((el,j)=>{
          const index=picks.indexOf(j);
          el.setAttribute('aria-pressed',index>=0);
          el.querySelector('b').textContent=index<0?'':q.order?index+1:'✓';
        });
        lookup('#oi-feedback').textContent='';
      });
      lookup('#oi-hint').onclick=e=>{
        const a=lookup('#oi-advice');
        a.hidden=!a.hidden;
        e.currentTarget.setAttribute('aria-expanded',!a.hidden);
        if(!a.hidden)a.scrollIntoView({block:'nearest'});
      };
      lookup('#oi-submit').onclick=()=>{
        const answer=q.order?picks:[...picks].sort((a,b)=>a-b);
        if(answer.join()!==q.correct.join()){
          pop('wrong');
          lookup('#oi-feedback').textContent=!answer.length?'먼저 답을 골라 보세요.':q.order?'순서를 살펴봐요. 누른 조각을 다시 누르면 빠져요.':'전시 설명과 힌트를 보고 다시 골라 보세요.';
          return;
        }
        const fresh=final?!gateDone():!stamped(i);
        record(final?'tunnel':'stamp'+i,'1');
        const completed=fresh && (final||count()===4);
        pop(completed?'key':'good');
        if(completed)burst();
        explain(i,q,completed);
      };
    }
    function explain(i,q,completed){
      const final=i===4;
      const g=final?tunnel:gallery[i],next=gallery.findIndex((_,n)=>!stamped(n));
      const gate=!final && next===-1 && !gateDone();
      screen(final?'오이도 시간 여행 성공!':completed?'전시 도장 네 개 완성!':'정답이에요!',`${g.no}번 · ${g.title} · 도장 ${count()} / 4`,`
        <div class="oi-answer">${toy(completed?'trophy':'shell')}<p>${q.why}</p></div>
        <div class="oi-talk"><b>함께 이야기해 봐요</b><p>${g.follow}</p></div>
        <div class="oi-controls">${button('list','전시 목록')}${button('continue',gate?'시간터널 열기':next<0?'감상 카드 쓰기':'다음 전시 '+icon('right'),'oi-main')}</div>
        <p class="oi-note">${foot()}</p>`);
      lookup('#oi-list').onclick=hub;
      lookup('#oi-continue').onclick=()=>gate?question(4):next<0?journal():question(next);
    }

    function journal(){
      const drafts=[];
      function loadCard(n){
        try{
          const card=JSON.parse(read('card'+n));
          if(Number.isInteger(card?.pick)&&gallery[card.pick]&&typeof card.note==='string')
            return {pick:card.pick,note:card.note.slice(0,120)};
        }catch{}
        return null;
      }
      function show(edit=false){
        const saved=loadCard(writer);
        const summarize=saved&&!edit;
        const current=drafts[writer]??=(saved?{...saved}:{pick:-1,note:''});
        const owner=writers[writer];
        screen('우리 가족 감상 카드','시흥오이도박물관',`
          <div class="oi-writers" role="group" aria-label="기록할 사람">${writers.map((name,i)=>`<button aria-pressed="${i===writer}" data-writer="${i}">${name}</button>`).join('')}</div>
          ${summarize?`
            <article class="oi-postcard">
              ${image(saved.pick)}
              <div><b>${owner==='함께'?'우리 가족':owner}의 선택 · ${gallery[saved.pick].title}</b>
              <p class="oi-comment"></p></div>
            </article>
            <div class="oi-controls">${button('edit','수정하기')}${button('done','전시 목록','oi-main')}</div>
            <button id="oi-remove" class="oi-quiet">이 카드 지우기</button>`:`
            <p class="oi-prompt">가장 기억에 남는 전시를 골라 보세요.</p>
            <div class="oi-favorites">${gallery.map((g,i)=>`<button data-favorite="${i}" aria-pressed="${i===current.pick}">${image(i)}${g.short}</button>`).join('')}</div>
            <label class="oi-label" for="oi-note">한 줄 감상 <small>선택 · 120자까지</small></label>
            <textarea id="oi-note" rows="3" maxlength="120" placeholder="새롭게 알게 된 점이나 궁금한 점을 적어 보세요."></textarea>
            <p id="oi-feedback" role="status"></p>
            <div class="oi-controls">${button('cancel','돌아가기')}${button('save','카드 저장','oi-main')}</div>`}
          <p class="oi-note">${foot()} 다른 사람에게 전송되지 않아요.</p>`);
        lookup('.oi-writers').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
          if(writer!==i){writer=i;show(!!drafts[i])}
        });
        if(summarize){
          delete drafts[writer];
          lookup('.oi-comment').textContent=saved.note;
          lookup('#oi-edit').onclick=()=>show(true);
          lookup('#oi-done').onclick=hub;
          lookup('#oi-remove').onclick=e=>{
            const b=e.currentTarget;
            b.textContent='한 번 더 누르면 이 카드가 지워져요';
            b.onclick=()=>{record('card'+writer,null);show()};
          };
          return;
        }
        const text=lookup('#oi-note');
        text.value=current.note;
        text.oninput=()=>{current.note=text.value};
        const options=lookup('.oi-favorites').querySelectorAll('button');
        options.forEach((b,n)=>b.onclick=()=>{
          current.pick=n;
          options.forEach((v,k)=>v.setAttribute('aria-pressed',k===n));
          lookup('#oi-feedback').textContent='';
        });
        lookup('#oi-cancel').onclick=()=>{delete drafts[writer];if(saved)show();else hub()};
        lookup('#oi-save').onclick=()=>{
          if(current.pick<0){lookup('#oi-feedback').textContent='전시 그림을 하나 골라 주세요.';return}
          current.note=text.value.trim();
          record('card'+writer,JSON.stringify(current));
          pop('good');
          show();
        };
      }
      show();
    }
    return {label:badge,open(done){leave=done;hub()}};
  };
})();
