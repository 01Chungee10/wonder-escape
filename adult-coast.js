(() => {
  const knots=['0001','0010','1000','1010'];
  const targets=[2,5,7,3,6,1,4];
  const examples=[
    ['흰 돌 둘 → 검은 열매 셋','누비소 다라루'],
    ['흰 돌 넷 → 붉은 조개 셋','루라시 해모누'],
    ['붉은 열매 둘 → 검은 조개 넷','시모소 다비해']
  ];
  window.adultCoast = {
    art: 'shell',
    clues: ['12', '18', '17'],
    outro: '세 바퀴의 별이 나란히 섰어요. 돌문 너머로 마을까지 이어지는 높은 길이 드러났어요!',
    spots: [
      [
        {
          kind: 'grid', size: 4, title: '물살에 뒤집힌 매듭',
          prompt: '그물의 매듭을 모두 앞면으로 돌릴 여섯 곳을 고르세요.',
          story: '매듭을 당기면 그 자리와 바로 위·아래·왼쪽·오른쪽 매듭이 함께 뒤집혀요. 두 번 뒤집히면 원래대로 돌아와요.\n그물의 네 줄을 위에서부터 적었어요. 1은 뒷면, 0은 앞면이에요.\n'+knots.join(' / ')+'\n맨 윗줄에서 한 곳, 나머지 세 줄에서 합쳐서 다섯 곳을 한 번씩 당기세요. 체크한 칸을 다시 누르면 취소돼요.',
          answer: '0010011010010001',
          hint: '맨 윗줄에서 당길 곳을 하나 정해 보세요. 그 뒤에도 첫 줄에서 뒷면인 매듭은 바로 아래 매듭을 당겨야 바로잡혀요.',
          hint2: '첫 줄에서 1열을 택하면 둘째 줄은 1101, 2열을 택하면 1111이에요. 이때 1은 당길 곳이에요. 셋째 줄과 넷째 줄도 같은 방식으로 찾으세요.',
          why: '위에서 한 줄씩 바로잡으면 첫 매듭이 1·2·3·4열일 때 당길 곳은 각각 10·8·6·4개예요. 따라서 첫 줄은 3열이에요. 둘째 줄 2·3열, 셋째 줄 1·4열, 넷째 줄 4열을 당기면 여섯 매듭에서 봉돌 꾸러미가 하나씩 풀려요.'
        },
        {
          kind: 'number', title: '여섯 꾸러미의 봉돌',
          prompt: '봉돌이 세 번째로 많이 든 꾸러미에는 몇 개가 있을까요?',
          story: '그물을 가라앉히는 돌 58개를 여섯 꾸러미에 서로 다른 개수로 나눴어요. 빈 꾸러미는 없어요.\n둘씩 짝짓는 모든 경우에 대해 두 꾸러미의 돌 개수를 더했어요. 물에 번진 값 하나를 빼고 작은 순으로 적으면 이래요.\n12, 14, 15, 16, 17, 18, 19, 21, 21, 22, 25, 25, 28, 29',
          answer: '12',
          hint: '꾸러미 하나는 나머지 다섯 꾸러미와 한 번씩 짝을 이뤄요. 모든 합을 더한 값에서 남은 기록의 합을 빼세요.',
          hint2: '사라진 값은 8이에요. 적은 순서로 첫째와 둘째의 개수는 1과 7, 2와 6, 3과 5 중 하나예요. 가장 작은 묶음과 셋째 묶음의 합은 12, 가장 큰 두 묶음의 합은 29예요.',
          why: '지워진 수는 58×5−282=8이에요. 셋째와 넷째의 합은 58−8−29=21이에요. 첫째가 1이면 셋째가 11, 넷째가 10이라 순서가 뒤집혀요. 첫째가 2이면 넷째가 11인데 합 13이 없어요. 따라서 3·5·9·12·13·16개예요. 큰 쪽에서 세 번째인 12가 그물의 눈금 수예요.'
        }
      ],
      [
        {
          kind: 'order', title: '거꾸로 꿴 조개말',
          prompt: '붉은 돌 셋을 내고 흰 조개 둘을 받는다는 뜻으로 여섯 음절을 놓으세요.',
          story: '이 섬의 조개말은 내는 것과 받는 것 중 한쪽을 늘 먼저 말해요. 각 묶음의 색·물건·수도 항상 같은 순서예요. 뜻마다 고유한 한 음절을 써요.\n왼쪽을 내고 오른쪽을 받아요. 세 줄 중 한 줄만 여섯 음절이 통째로 뒤집혔어요.',
          labels: ['라', '루', '다', '누', '해', '모'], answer: '251304',
          hint: '첫째와 둘째 거래에서 모두 흰 돌을 내요. 두 줄을 그대로 읽었을 때 같은 자리에 놓인 음절이 몇 개인가요?',
          hint2: '첫째와 셋째 거래에서는 모두 둘을 내고 검은 것을 받아요. 두 자리는 같아야 하는데 첫째 줄만 뒤집으면 ‘비’ 한 자리만 같아요. 어느 줄을 뒤집어야 할까요?',
          why: '첫째·둘째 줄은 흰 돌이 공통인데 같은 자리에 같은 음절이 없어요. 첫째 줄을 뒤집으면 셋째 줄과 두 자리가 같아야 하는데 한 자리만 같아요. 따라서 둘째 줄을 뒤집어요. 이제 세 줄에서 앞 묶음끼리 겹치는 뜻은 셋(누), 검은(소), 조개(모)예요. 받는 것부터 수·물건·색 순으로 읽으면 다모루 누라해예요.'
        },
        {
          kind: 'number', title: '가장 긴 조개 목걸이',
          prompt: '교환을 마치고 목걸이에 꿸 수 있는 흰 조개는 최대 몇 개일까요?',
          story: '처음에는 붉은 돌 5개, 검은 돌 16개만 있어요. 방금 푼 조개말을 포함해 세 가지 교환을 원하는 순서로 몇 번이든 할 수 있어요. 가진 것만 화살표 방향으로 바꾸세요.\n㉠ 붉은 돌 3 → 흰 조개 2\n㉡ 붉은 돌 2와 검은 돌 5 → 흰 조개 6\n㉢ 흰 조개 2와 검은 돌 3 → 붉은 돌 7',
          answer: '18',
          hint: '조개를 다시 내주는 일도 도움이 될 수 있어요. 검은 돌 16개를 ㉡과 ㉢에서 남김없이 써 보세요.',
          hint2: '붉은 돌 하나를 2점, 검은 돌과 흰 조개 하나를 각각 3점으로 세어 보세요. 어떤 교환도 점수를 늘리지 못해요. 조개 수는 언제나 짝수예요.',
          why: '붉은 돌 2점, 검은 돌과 흰 조개 각 3점으로 처음은 58점이에요. ㉠은 그대로, ㉡·㉢은 1점씩 줄어요. 조개는 짝수로만 늘고 줄며 20개는 60점이라 불가능해요. ㉡ 두 번, ㉢ 두 번이면 조개 8개와 붉은 돌 15개가 남아요. ㉠ 다섯 번으로 조개 18개를 꿰면 목걸이의 눈금이 완성돼요.'
        }
      ],
      [
        {
          kind: 'set', title: '토기 둘레의 일곱 무늬',
          prompt: '한 바퀴로 이어지는 무늬 기록 일곱 개를 고르세요.',
          story: '토기 둘레의 일곱 칸에는 산·해·물 중 하나씩 새겨져 있어요. 각 칸에서 시작해 시계 방향으로 연달아 세 칸씩 읽었어요.\n예를 들어 ‘산해물’을 읽었다면 바로 다음 기록은 ‘해물’로 시작해요. 마지막 기록과 첫 기록도 이렇게 이어져요.\n기록 아홉 개 중 두 개는 다른 토기의 기록이에요.',
          labels: ['산해산', '해산해', '물해물', '산산물', '산물해', '해물산', '물산산', '해산물', '산산해'],
          answer: '0245678',
          hint: '한 바퀴가 되면 ‘산산’으로 시작하는 기록 수와 ‘산산’으로 끝나는 기록 수가 같아요. 나머지 두 글자 짝도 마찬가지예요.',
          hint2: '아홉 기록에서 시작 쪽에 하나씩 남는 짝은 ‘산산’과 ‘해산’, 끝 쪽에 하나씩 남는 짝은 ‘산물’과 ‘산해’예요. 둘을 지운 뒤 작은 고리가 따로 생기지 않는지 살피세요.',
          why: '산산해·해산물을 빼면 산해산과 해산해끼리만 도는 작은 고리가 생겨요. 대신 산산물·해산해를 빼면 물산산 → 산산해 → 산해산 → 해산물 → 산물해 → 물해물 → 해물산이 한 고리예요. 무늬 일곱 칸 아래로 빗살이 하나씩 이어져요.'
        },
        {
          kind: 'number', title: '빗살 사이의 숨은 칸',
          prompt: '띠의 양 끝을 다시 이으면 빗살로 나뉜 구역은 모두 몇 개일까요?',
          story: '토기 옆면의 띠를 펼치면 직사각형이에요. 위쪽 가장자리의 일곱 무늬와 아래쪽 가장자리의 일곱 점에 각각 왼쪽부터 번호를 붙였어요.\n위 1~7번에서 아래 '+targets.join('·')+'번으로 차례대로 직선을 이어요. 세 선이 한 점에 모이는 곳은 딱 한 곳이고, 나머지 교차점에는 두 선만 만나요.\n좌우 가장자리에 빗살은 없어요. 이음새는 구역을 가르지 않아요.',
          answer: '17',
          hint: '두 선의 위쪽과 아래쪽에서 좌우 순서가 바뀌면 두 선은 교차해요. 새 선을 그을 때 기존 선과 만나는 점이 두 곳이면 구역이 세 개 늘어요.',
          hint2: '교차하는 두 선을 한 쌍씩 세면 11쌍이에요. 세 선이 한곳에 모이면 세 번째 선이 한 점에서 앞의 두 선을 만나요. 띠를 다시 이을 때 양 끝의 구역도 합쳐져요.',
          why: '아래 번호마다 오른쪽에 더 작은 번호가 1·3·4·1·2·0·0개라 교차하는 쌍은 11개예요. 세 선이 만나는 곳에서 마지막 선은 교차점을 하나 덜 지나죠. 선 하나마다 구역이 하나씩 늘고, 기존 선을 만나는 점마다 하나씩 더 늘어요. 펼친 띠는 1+7+11−1=18구역이에요. 양 끝이 합쳐지면 토기의 눈금은 17개예요.'
        }
      ]
    ],
    door: {
      kind: 'number', title: '밀물을 피하는 돌문',
      prompt: '세 바퀴의 별이 처음으로 모두 위에 오려면 돌판을 몇 번 눌러야 할까요?',
      story: '세 단서는 그물·목걸이·토기의 눈금 수예요. 바퀴마다 별이 하나씩 있고, 모두 시계 방향으로만 돌아요.\n한 번 누르면 그물과 목걸이가 각각 한 칸씩 돌아요. 별이 처음 위에 오는 건 그물이 5번째, 목걸이가 11번째예요.\n누른 직후 둘 중 하나라도 별이 위에 오면 토기도 한 칸 돌아요. 둘 다 맞아도 딱 한 칸이에요. 누르기 전부터 토기의 별은 맨 위에서 시계 방향으로 세 칸 떨어져 있어요. 매번 회전이 모두 끝난 뒤 확인하세요.',
      answer: '425',
      hint: '몇 번째에 그물과 목걸이의 별이 동시에 위에 오는지 적어 보세요. 첫 후보까지 토기가 움직인 횟수와, 그다음 후보까지 더 움직인 횟수를 비교하세요.',
      hint2: '처음 두 별이 함께 맞는 건 29번째예요. 이후 36번마다 다시 만나요. 그때마다 토기는 네 칸씩 더 돌아요. 처음에 이미 돌아간 세 칸도 더하세요.',
      why: '그물은 5·17·29번, 목걸이는 11·29번에 별이 올라와 토기가 네 칸 돌아요. 다음부터 36번마다 그물 세 번과 목걸이 두 번이 한 번 겹쳐 또 네 칸씩 돌아요. 두 별이 함께 맞는 n번째에 3+4n이 17의 배수여야 해요. 처음 맞는 값은 51로 n=12예요. 따라서 29+36×11=425번이에요.'
    }
  };

  // Keep the diagrams and the optional practice area local to this adventure.
  const {spots,door}=window.adultCoast;
  const [net,,language,trade,,band]=spots.flat();
  const initial=knots.join('');
  net.describeSelection=n=>'선택한 매듭 '+n+' / 6';
  net.drawCell=(el,i,selected)=>{
    const row=Math.floor(i/4),col=i%4;
    let back=Number(initial[i]);
    for(const j of selected){
      if(Math.abs(row-Math.floor(j/4))+Math.abs(col-j%4)<=1) back^=1;
    }
    el.className='reef-knot';
    el.dataset.back=back;
    el.textContent=back;
    el.setAttribute('aria-label',`${row+1}행 ${col+1}열, ${back?'뒷면 1':'앞면 0'}`);
  };
  language.examples=examples;
  language.illustrate=box=>{
    for(const [pair,word] of examples){
      box.insertAdjacentHTML('beforeend',`<div class="reef-translation"><span>${pair}</span><b>${word}</b></div>`);
    }
  };
  trade.illustrate=box=>{
    const states=[[5,16,0]];
    const delta=[[-3,0,2],[-2,-5,6],[7,-3,-2]];
    box.insertAdjacentHTML('beforeend',`<details class="reef-trade"><summary>교환 연습하기</summary>
      <output></output><div>${['㉠','㉡','㉢'].map((s,i)=>`<button class="tile" data-trade="${i}" aria-label="${s} 교환">${s}</button>`).join('')}
      <button class="tile trade-undo">한 번 취소</button></div></details>`);
    const undo=box.querySelector('.trade-undo');
    function update(){
      const held=states[states.length-1];
      box.querySelector('output').textContent=`붉은 돌 ${held[0]} · 검은 돌 ${held[1]} · 흰 조개 ${held[2]}`;
      box.querySelectorAll('[data-trade]').forEach((button,i)=>{
        const next=held.map((n,j)=>n+delta[i][j]);
        button.disabled=next.some(n=>n<0);
        button.onclick=()=>{states.push(next);update()};
      });
      undo.disabled=states.length===1;
    }
    undo.onclick=()=>{states.pop();update()};
    update();
  };
  band.illustrate=box=>{
    box.insertAdjacentHTML('beforeend',`<svg class="reef-band" viewBox="0 0 320 135" aria-hidden="true">
      <rect x="1" y="21" width="318" height="93" rx="5" fill="#ffdcac" stroke="#ba794d"/>
      ${targets.map((t,i)=>`<path d="M${(i+1)*40} 21 L${t*40} 114" stroke="#7c3614" stroke-width="1.9"/>
      <text x="${(i+1)*40}" y="16">${i+1}</text><text x="${(i+1)*40}" y="132">${i+1}</text>`).join('')}</svg>`);
  };
  door.illustrate=(box,clues)=>{
    // The starting position of each star is shown without solving the lock.
    const wheels=clues.map((n,i)=>{
      const star=[n-5,n-11,3][i];
      return `<div aria-label="${['그물','목걸이','토기'][i]} ${n}칸" role="img">${['그물','목걸이','토기'][i]}<svg viewBox="0 0 110 110" aria-hidden="true">
        <circle cx="55" cy="55" r="51" fill="#362c64" stroke="#bc8046" stroke-width="4"/>
        ${Array.from({length:Number(n)},(_,j)=>`<g transform="rotate(${360*j/n} 55 55)">
          ${j===star?'<path d="M55 6l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#ffdc58"/>':`<circle cx="55" cy="15" r="${j?3:5}" fill="${j?'#b5b1d2':'white'}"/>`}</g>`).join('')}
        <text x="55" y="64" fill="white" text-anchor="middle" font-size="27">${n}</text>
      </svg></div>`;
    }).join('');
    box.querySelector('.clue-strip').insertAdjacentHTML('afterend',`<div class="reef-wheels" aria-label="세 바퀴의 처음 모습">${wheels}</div>`);
    box.querySelector('.clue-strip').remove();
  };
})();
