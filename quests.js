(() => {
  'use strict';
  function shuffleButtons(parent) {
    const list=Array.from(parent.children);
    for(let i=list.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [list[i],list[j]]=[list[j],list[i]];
    }
    parent.append(...list);
  }
  // Every clue is earned in the room. The final lock uses all three.
  function pick(title,prompt,art,story,options,answer,hint,why){
    return {title,prompt,hint,why,start({board,win,miss,toy}){
      const wide=options.some(o=>o.length>9);
      board.innerHTML=`<div class="letter">${art?toy(art):''}<span>${story}</span></div>
        <div class="answers ${wide?'long':''}">${options.map((o,i)=>`<button class="tile" data-option="${i}">${o}</button>`).join('')}</div>`;
      board.querySelectorAll('[data-option]').forEach((button,i)=>{
        button.onclick=()=>{
          if(i===answer) return win();
          button.classList.add('tried');
          miss('한 번 더 생각해 봐. 힌트도 볼 수 있어!');
        };
      });
      shuffleButtons(board.querySelector('.answers'));
    }};
  }

  function order(title,prompt,story,labels,solution,hint,why){
    return {title,prompt,hint,why,start({board,win,miss,say,icon}){
      const stack=[];
      const blocks=labels.some(x=>x.length>4);
      board.innerHTML=`<div class="letter compact">${story}</div>
        <div class="sort ${blocks?'phrases':''}">${labels.map((s,i)=>`<button class="tile" data-word="${i}"><b></b>${s}</button>`).join('')}</div>
        <button class="undo" aria-label="하나 지우기">${icon('undo')} 하나 지우기</button>`;
      const keys=board.querySelectorAll('[data-word]'),undo=board.querySelector('.undo');
      shuffleButtons(board.querySelector('.sort'));
      function display(){
        undo.disabled=!stack.length;
        keys.forEach((k,i)=>{
          const idx=stack.indexOf(i);
          k.querySelector('b').textContent=idx<0?'':idx+1;
          k.setAttribute('aria-pressed',idx>=0);
        });
      }
      undo.onclick=()=>{stack.pop();display();say('어느 것부터 놓을까?')};
      keys.forEach((button,index)=>{
        button.onclick=()=>{
          if(stack.includes(index)){
            stack.splice(stack.indexOf(index),1);display();say('다시 순서를 정해 봐.');return;
          }
          stack.push(index);display();
          if(stack.length===solution.length){
            if(stack.every((v,i)=>v===solution[i])) return win();
            stack.length=0;display();return miss('순서가 달라. 처음부터 다시 놓아 봐!');
          }
          say(stack.map(i=>labels[i]).join(' → '));
        };
      });
      display();
    }};
  }

  function recipe(){
    return {
      title:'두 배로 달콤하게',prompt:'케이크 2개에 쓸 재료를 담아 줘.',
      hint:'딸기는 4개씩 두 묶음, 쿠키는 3개씩 두 묶음이 필요해. 재료마다 같은 수를 두 번 더해 봐.',
      why:'딸기는 4 + 4 = 8개, 쿠키는 3 + 3 = 6개야. 케이크 수가 두 배면 재료도 두 배가 돼.',
      start({board,win,miss,say,toy,icon}){
        const ingredients=[['berry','딸기',4],['cookie','쿠키',3]];
        const amount=[0,0];
        board.innerHTML=`<div class="letter">${toy('cake')}케이크 1개에 딸기 4개, 쿠키 3개</div>
          ${ingredients.map(([id,label],i)=>`<div class="counter">${toy(id)}
          <button class="tile minus" aria-label="${label} 빼기">−</button>
          <output aria-label="${label} 개수">0</output>
          <button class="tile plus" aria-label="${label} 더하기">${icon('plus')}</button></div>`).join('')}
          <button class="tile accept">케이크 만들기</button>`;
        board.querySelectorAll('.counter').forEach((row,i)=>{
          const plus=row.querySelector('.plus'),minus=row.querySelector('.minus');
          const change=n=>{
            amount[i]+=n;
            row.querySelector('output').textContent=amount[i];
            minus.disabled=!amount[i];plus.disabled=amount[i]>=15;
            say('');
          };
          change(0);plus.onclick=()=>change(1);minus.onclick=()=>change(-1);
        });
        board.querySelector('.accept').onclick=()=>{
          const i=ingredients.findIndex((t,n)=>t[2]*2!==amount[n]);
          if(i<0) return win();
          miss(ingredients[i][1]+' 수를 확인해 봐. 두 배가 되었을까?');
        };
      }
    };
  }

  const forest={
    art:'mushroom',clues:['람','쥐','다'],outro:'다람쥐가 비밀문을 열어 줬어. 숲의 열쇠를 얻었어!',
    spots:[
      [brain.scan,
        pick('토끼의 꽃밭','꽃밭에 남은 꽃은 모두 몇 송이일까?','flower',
          '토끼가 한 줄에 6송이씩 4줄을 심었어. 그중 7송이를 따서 꽃다발로 만들었대.',
          ['13송이','17송이','21송이','24송이'],1,
          '먼저 6을 네 번 더해 봐. 꽃다발로 가져간 만큼 빼면 돼.',
          '6송이씩 4줄이면 24송이야. 그중 7송이를 땄으니 17송이가 남아.')],
      [brain.matrix,
        pick('숲속 겨울 창고','처음에 도토리가 몇 개 있었을까?','acorn',
          '다람쥐가 창고에 도토리 15개를 더 넣고 8개를 꺼냈어. 지금은 32개야.',
          ['39개','17개','25개','55개'],2,
          '일어난 일을 거꾸로 돌려 봐. 8개를 다시 넣고, 그 전에 넣었던 15개를 빼는 거야.',
          '꺼내기 전에는 32 + 8 = 40개였어. 15개를 넣기 전에는 40 − 15 = 25개였지.')],
      [pick('숲속 도서관','두 물건을 같은 상자에 넣은 까닭은 뭘까?','key',
          '토끼는 우산과 장화를 한 상자에 넣고 이름표를 붙였어. 어느 이름표가 어울릴까?',
          ['발에 신는 물건','비를 막아 주는 물건','손에 드는 물건','소리를 내는 물건'],1,
          '두 물건을 언제 쓰는지 떠올려 봐. 둘 다 비 오는 날에 무슨 일을 할까?',
          '우산은 몸이, 장화는 발이 비에 젖지 않게 해 줘. 둘 다 비를 막아 줘.'),
        pick('토끼의 일기','여기서 ‘귀를 기울였다’는 무슨 뜻일까?','carrot',
          '수풀 뒤에서 바스락 소리가 났다. 토끼는 걸음을 멈추고 귀를 기울였다.',
          ['잠에 빠졌다','큰 소리로 불렀다','자세히 들으려 했다','깡충 뛰어올랐다'],2,
          '토끼는 무엇 때문에 멈췄을까? 소리가 난 다음에 한 행동을 생각해 봐.',
          '작은 소리도 놓치지 않으려고 주의 깊게 들을 때 ‘귀를 기울이다’라고 해.')]
    ],
    door:order('누가 문을 열어 줄까?','단서 세 글자를 순서대로 눌러 이름을 완성해 봐.',
      '꼬리는 풍성하고 등에는 줄무늬가 있어. 볼에 도토리를 가득 담지!',
      ['람','쥐','다'],[2,0,1],'‘다’로 시작해. 나무를 잘 타는 숲속 친구야.','다 → 람 → 쥐. 볼주머니에 도토리를 넣고 다니는 다람쥐야.')
  };
  const candy={
    art:'cake',clues:['4','1','6'],outro:'햄스터가 따끈한 쿠키와 함께 과자 마을의 열쇠를 줬어!',
    spots:[
      [pick('쿠키가 익는 시간','오븐을 몇 시에 열어야 할까?','cookie',
        '오후 2시 45분에 쿠키를 넣었어. 딱 25분 동안 구워야 해.',
        ['오후 3시 5분','오후 3시 15분','오후 2시 55분','오후 3시 10분'],3,
        '2시 45분에서 3시까지는 15분이야. 25분 중 몇 분이 더 남지?',
        '15분이 지나면 3시, 거기서 10분 더 지나면 오후 3시 10분이야.'),
       order('뒤섞인 요리책','쿠키를 만드는 차례대로 문장을 눌러 봐.',
        '밀가루부터 시작해서 갓 구운 쿠키를 완성해 줘.',
        ['반죽을 별 모양으로 찍어.','별 모양 반죽을 오븐에 구워.','밀가루와 버터를 섞어 반죽해.'],[2,0,1],
        '별 모양을 찍으려면 무엇이 먼저 필요할까? 오븐은 맨 마지막이야.',
        '반죽을 만들고, 모양을 찍고, 오븐에 구워야 별 쿠키가 완성돼.')],
      [brain.memory,
       pick('사탕 꾸러미','친구 한 명이 받는 사탕은 몇 개일까?','candy',
        '사탕 30개 중 6개는 햄스터가 먹었어. 남은 사탕을 친구 4명에게 똑같이 나눠 줘.',
        ['4개','5개','6개','8개'],2,
        '먼저 6개를 빼 봐. 남은 수는 4를 몇 번 더하면 될까?',
        '30개에서 6개를 빼면 24개야. 6개씩 네 묶음이면 모두 24개가 돼.')],
      [recipe(),
       pick('마법의 맛 표현','빈칸에 가장 어울리는 말은 뭘까?','berry',
          '햄스터가 크림을 한입 맛보더니 말했어. “이 크림은 솜털처럼 (　　　)!”',
        ['부드러워','까칠해','딱딱해','시끄러워'],0,
        '크림과 솜털을 손끝으로 살짝 만지는 모습을 상상해 봐.',
        '솜털의 가볍고 부드러운 느낌을 빌려 크림의 감촉을 표현한 거야.')]
    ],
    door:order('숫자 쿠키 자물쇠','숫자 세 개를 한 번씩 눌러 암호를 만들어 봐.',
      '암호는 만들 수 있는 세 자리 짝수 중 가장 큰 수야.',
      ['4','1','6'],[2,1,0],'맨 앞에 가장 큰 6을 놓고, 맨 뒤에는 남은 두 수 중 짝수를 놓아 봐.',
      '맨 앞이 6이면서 마지막이 짝수이려면 614야. 641은 홀수라서 안 돼.')
  };
  const [wheel,route,chest]=window.piratePuzzles;
  const pirate={
    art:'shell',clues:['보석','열쇠','조개'],outro:'선장 앵무가 뱃길을 찾았어. 해적선의 열쇠는 너희 거야!',
    spots:[
      [{...wheel,why:'조개는 아래, 보석은 오른쪽, 별은 위에 있어. 화살표가 가리키는 곳이 다음 목적지야.'},
        pick('등대까지 얼마나?','앞으로 몇 m를 더 가야 할까?','shell',
          '해적선에서 등대까지 거리는 1 km였어. 곧장 350 m를 가고, 다시 200 m를 갔어.',
          ['350 m','450 m','550 m','650 m'],1,
          '1 km는 1,000 m야. 350 m와 200 m를 더한 뒤 1,000 m에서 빼 봐.',
          '지금까지 550 m를 왔어. 1,000 m에서 550 m를 빼면 450 m가 남아.')],
      [{...route,why:'조개로 막힌 길을 피해 한 칸씩 움직이면 자물쇠까지 갈 수 있어.'},
        pick('선장의 비밀 편지','어느 섬에 보물이 숨어 있을까?','gem',
          '왼쪽부터 달섬, 별섬, 꽃섬이 있어. 보물은 달섬보다 오른쪽에 있고, 맨 오른쪽 섬에는 없어.',
          ['달섬','꽃섬','별섬'],2,'달섬을 먼저 지우고 맨 오른쪽 꽃섬도 지우면 어디가 남을까?',
          '달섬 오른쪽에는 별섬과 꽃섬이 있어. 맨 오른쪽 꽃섬을 빼면 별섬만 남아.')],
      [{...chest,why:'조개 3개, 보석 4개, 별 2개를 순서대로 세면 암호는 342야.'},
        pick('어느 배일까?','보기의 ‘배’와 같은 뜻으로 쓰인 문장은?','shell',
          '“거센 파도에 배가 흔들렸어.”',
          ['시원한 배를 깎았어.','배가 고파서 밥을 먹었어.','항구에 배가 들어왔어.','사탕이 두 배로 늘었어.'],2,
          '파도에 흔들린 배에는 선장이 타고 있었대. 어느 문장의 배에 사람이 탈 수 있지?',
          '파도에 흔들리는 배와 항구에 들어오는 배는 모두 바다를 다니는 탈것이야.')]
    ],
    door:order('보물의 행진','선장의 말대로 앞에서부터 보물을 눌러 봐.',
      '조개는 보석보다 앞이야. 열쇠는 맨 앞도 맨 뒤도 아니야.',
      ['보석','열쇠','조개'],[2,1,0],'가운데는 열쇠 자리야. 조개와 보석 중 누가 앞에 서야 할까?',
      '열쇠가 가운데에 서고 조개가 보석보다 앞에 서면 조개, 열쇠, 보석 순서야.')
  };
  const space={
    art:'planet',clues:['별빛','햇살','달빛'],outro:'로봇이 로켓 시동을 걸었어. 우주 기지의 열쇠를 챙겨 지구로 출발!',
    spots:[
      [brain.rotate,
        pick('별똥별의 비밀','별똥별은 다음 밤에 몇 개 나타날까?','star',
          '전날보다 늘어난 개수가 밤마다 1개씩 커져.\n2 → 4 → 7 → 11 → 16 → ?',
          ['20개','21개','22개','24개'],2,'바로 앞 수와의 차이가 2, 3, 4, 5로 늘어났어. 16에 몇을 더할 차례일까?',
          '2, 3, 4, 5를 차례로 더했으니 이번에는 6을 더해. 16 + 6 = 22야.')],
      [pick('로봇의 낱말 회로','빈칸에는 어떤 말이 어울릴까?','planet',
          '체온계로 체온을 재듯이, 저울로는 □□를 잰다.',
          ['시간','밝기','길이','무게'],3,
          '기계와 그 기계로 재는 것이 한 짝이야. 저울 위에 물건을 올리면 무엇을 알 수 있지?',
          '도구와 쓰임을 짝지은 거야. 체온계는 체온을, 저울은 무게를 재지.'),
        pick('누가 신호를 보냈지?','세 로봇 중 두 번째로 신호를 보낸 로봇은?','gem',
          '파랑이는 노랑이보다 먼저 보냈어. 초록이는 노랑이보다 늦게 보냈어.',
          ['초록이','노랑이','파랑이'],1,
          '먼저 보낸 순서대로 이름을 적어 봐. 노랑이보다 앞에 하나, 뒤에 하나가 있어.',
          '파랑이 → 노랑이 → 초록이 순서야. 두 번째로 보낸 로봇은 노랑이야.')],
      [pick('돌아올 연료','왕복한 뒤 연료는 몇 칸 남을까?','rocket',
          '연료가 75칸 있어. 달까지 갈 때 28칸, 돌아올 때도 똑같이 28칸이 필요해.',
          ['19칸','29칸','47칸','56칸'],0,'왕복은 갔다가 돌아오는 거야. 28칸이 두 번 필요해.',
          '28 + 28 = 56칸을 쓰니까 75 − 56 = 19칸이 남아.'),
        order('지구에 보내는 소식','일이 일어난 순서대로 문장을 눌러 봐.',
          '로켓이 우주 기지에서 지구로 돌아오는 중이야.',
          ['낙하산이 펴져 속도가 줄었어.','지구 바다에 무사히 내려앉았어.','우주 기지에서 힘차게 떠났어.'],[2,0,1],
          '어디에서 출발했지? 안전하게 내려앉으려면 먼저 어떤 일이 일어나야 할까?',
          '기지를 떠난 뒤 낙하산으로 속도를 줄이고 바다에 내려앉았어.')]
    ],
    door:order('빛의 암호','단서 이름의 첫 글자가 가나다순이 되게 눌러 봐.',
      '로봇의 쪽지　“ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ”',
      ['별빛','햇살','달빛'],[2,0,1],'달의 ㄷ, 별의 ㅂ, 햇의 ㅎ을 쪽지에서 차례로 찾아봐.',
      'ㄷ이 ㅂ보다 앞이고 ㅎ은 맨 뒤야. 그래서 달빛, 별빛, 햇살 순서야.')
  };
  window.quests=[forest,candy,pirate,space];
})();
