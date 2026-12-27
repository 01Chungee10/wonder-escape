(() => {
  'use strict';
  const knots=['1000','0100','0001','0101'];
  const tolls=[1,2,1,6];
  const pairs=[11,14,14,16,17,18,19,21,23,25,26,28,30];
  const examples=[
    ['흰 돌 둘 → 검은 열매 셋','도비해 루소바'],
    ['흰 돌 넷 → 붉은 조개 셋','바소누 모라도'],
    ['붉은 열매 둘 → 검은 조개 넷','루비모 누라해']
  ];
  const routes=[
    ['㉠','붉은 돌 3','흰 조개 2',[-3,0,2]],
    ['㉡','붉은 돌 2 + 검은 돌 5','흰 조개 6',[-2,-5,6]],
    ['㉢','흰 조개 2 + 검은 돌 3','붉은 돌 7',[7,-3,-2]]
  ];
  const patterns=['산해산','해산해','물해물','산산물','산물해','해물산','물산산','물산해','산산해'];
  const targets=[1,6,8,7,4,5,3,2];
  const clues=['12','18','17'];
  const row=(items,render)=>items.map(render).join('');
  const mint='#d7f5ec', sand='#ffe6af', indigo='#302964', sea='#08736e';
  window.adultCoast = {
    art:'shell',clues,
    outro:'밀물보다 한발 앞서 돌문을 열었어요. 마을까지 이어지는 높은 길이 드러났습니다!',
    spots:[
      [{
        kind:'grid',size:4,title:'끊어진 그물의 최소 비용',
        prompt:'뒷면 1을 모두 앞면 0으로 돌리세요. 힘을 가장 적게 쓰는 매듭 조합은 하나뿐입니다.',
        story:'당긴 곳과 상하좌우의 매듭이 뒤집힙니다. 맨 위 양 끝의 매듭은 이웃 때문에 뒤집힐 수만 있고 직접 당기지는 못합니다.\n위에서부터 한 번 당기는 비용은 줄마다 1·2·1·6입니다. 다시 누르면 선택을 취소합니다.',
        answer:'0100011010011000',
        alt:'시작 그물은 위부터 1000, 0100, 0001, 0101. 첫 줄 양 끝은 잠김. 한 번 당기는 비용은 위에서 1, 2, 1, 6.',
        diagram:({rect,line,txt,dot})=>
          rect(8,8,133,132,'#e3f2ee','#89aba9',12)+
          row(knots,(s,i)=>line(25,26+i*32,122,26+i*32)+line(25+i*32,26,25+i*32,122))+
          row([...knots.join('')],(v,i)=>{
            const x=25+i%4*32,y=26+Math.floor(i/4)*32,lock=i===0||i===3;
            return (lock?rect(x-13,y-13,26,26,sand,'#88541f',3):dot(x,y,12,v==='1'?indigo:'#fff'))+
              txt(x,y,v,16,!lock&&v==='1'?'#fff':indigo);
          })+row(tolls,(t,i)=>txt(178,26+i*32,'× '+t,19,sea))+
          rect(216,12,132,32,sand,'#88541f')+txt(282,28,'네모는 잠김',15)+
          txt(282,64,'한 번에 반전',14)+row([[0,0],[1,0],[-1,0],[0,1],[0,-1]],([u,v])=>dot(282+u*22,108+v*22,9,u||v?mint:sea)),
        hint:'첫 줄에서 당길 수 있는 두 곳을 고르는 방법은 네 가지입니다. 첫 줄에 남은 1은 바로 아래 매듭을 당겨서만 바꿀 수 있어요.',
        hint2:'첫 줄을 건드리지 않으면 둘째 줄은 1000, 셋째 줄도 1000, 맨 아래는 0101을 당깁니다. 적게 당겨도 마지막 줄을 두 번 쓰면 비용이 큽니다.',
        why:'첫 줄에서 아무것도 안 당기거나 2열만, 3열만, 두 곳 모두 당길 때 아래로 한 줄씩 바로잡으면 비용이 각각 15·13·27·17입니다. 최소 조합은 0100 / 0110 / 1001 / 1000입니다. 여섯 매듭에서 봉돌 꾸러미가 나왔습니다.'
      },{
        kind:'number',title:'물에 번진 두 기록',
        prompt:'여섯 꾸러미 중 세 번째로 봉돌이 많은 꾸러미에는 몇 개가 들어 있을까요?',
        story:'봉돌 58개를 빈 꾸러미 없이 서로 다른 개수로 나눴습니다. 서로 다른 두 꾸러미를 고르는 모든 쌍의 합을 하나씩 썼는데 두 기록이 지워졌어요. 지워진 두 수 중 큰 수는 작은 수의 세 배입니다.',
        answer:'12',
        alt:'남은 13개 기록은 '+pairs.join(', ')+'. 사라진 두 수는 서로 세 배 관계.',
        diagram:({rect,txt,pic})=>pic(33,24,'scale',31)+txt(176,24,'여섯 꾸러미  ·  봉돌 58개',17)+
          row([...pairs,'?','? × 3'],(n,i)=>{
            const x=12+i%5*68,y=47+Math.floor(i/5)*32;
            return rect(x,y,63,27,i<13?mint:sand)+txt(x+31.5,y+13.5,n,17);
          }),
        hint:'꾸러미 하나의 봉돌은 다섯 번씩 합계에 들어갑니다. 전체 합계와 남은 기록의 합계를 비교하세요.',
        hint2:'지워진 기록은 7과 21입니다. 가장 작은 두 꾸러미의 합이 7이면, 두 번째로 작은 기록 11은 어느 두 꾸러미에서 나올까요? 양 끝 두 쌍을 빼면 가운데 둘의 합도 알 수 있습니다.',
        why:'58×5−262=28이 사라져 7과 21을 복원합니다. 작은 순서대로 A~F라 하면 A+B=7, A+C=11, E+F=30이라 C+D=21입니다. A가 1이면 C=10, D=11로 A+D=12가 필요합니다. A가 3이면 B+C=4+8=12여야 하죠. 12가 없으니 A=2, C=9, D=12입니다. 실제 배분은 2·5·9·12·14·16입니다.'
      }],
      [{
        kind:'order',title:'조개말 통역사의 실수',
        prompt:'붉은 돌 셋을 내고 흰 조개 둘을 받는다는 뜻으로 여섯 음절을 놓으세요.',
        story:'내는 쪽과 받는 쪽 중 늘 같은 쪽부터 말하며, 두 묶음의 색·물건·수 순서도 일정합니다. 뜻 하나에 고유한 한 음절을 씁니다.\n세 줄 중 한 줄은 정상, 한 줄은 여섯 음절이 통째로 뒤집혔고, 나머지 줄은 세 음절씩 두 묶음의 자리만 바뀌었습니다.',
        labels:['바','루','소','모','도','라'],answer:'150423',
        alt:'왼쪽을 내고 오른쪽을 받습니다. '+examples.map(a=>a.join('은 ')).join('. '),
        diagram:({rect,txt})=>txt(94,19,'내는 것 → 받는 것',15,sea)+txt(265,19,'발굴된 조개말',15,sea)+
          row(examples,([deal,word],i)=>rect(9,35+36*i,342,32,i%2?sand:mint)+txt(95,51+36*i,deal,15)+txt(265,51+36*i,word,18)),
        hint:'복원한 첫째와 둘째 거래에서 뜻이 같은 자리는 흰색·돌·셋입니다. 같은 위치에 같은 음절이 세 개여야 합니다.',
        hint2:'첫 두 줄 중 한 줄만 통째로 뒤집고 다른 줄은 그대로 두면 세 곳이 일치합니다. 세 번째 줄은 묶음을 맞바꾸세요. 첫째와 셋째의 공통점은 검은색과 둘입니다.',
        why:'첫째·둘째 줄은 세 자리가 같아야 해요. 가능한 조합은 한 줄만 통째로 뒤집고 다른 줄은 그대로 두는 두 경우입니다. 묶음을 바꾼 셋째 줄은 누라해 루비모예요. 정상 첫째 줄과 두 자리, 뒤집은 첫째 줄과 한 자리만 같으므로 둘째 줄을 뒤집습니다. 받는 쪽부터 수·물건·색 순서라서 정답은 루라바 도소모입니다.'
      },{
        kind:'number',title:'봉쇄 직전의 조개 시장',
        prompt:'상대가 가장 불리한 길을 막아도, 마지막에 반드시 확보할 수 있는 흰 조개의 최대 개수는 얼마일까요?',
        story:'붉은 돌 6개, 검은 돌 17개로 시작합니다. 내가 첫 교환을 하면 상대는 결과를 보고 ㉠·㉡·㉢ 중 한 길을 영구 봉쇄합니다. 방금 쓴 길도 막을 수 있어요.\n그 뒤에는 열린 두 길만 씁니다. 가진 것만 화살표 방향으로 바꾸며, 횟수 제한 없이 원하는 때 멈춥니다.',
        answer:'18',
        alt:routes.map(([s,a,b])=>s+' '+a+'에서 '+b).join('. '),
        diagram:({rect,txt,pic})=>row(routes,([s,a,b],i)=>{
          const y=27+46*i;
          return rect(9,y-19,342,38,i===2?sand:mint)+txt(29,y,s,19)+txt(125,y,a,15)+txt(218,y,'→',23,sea)+txt(272,y,b,16)+pic(329,y,i===2?'gem':'shell',25);
        }),
        hint:'상대가 ㉢을 막으면 붉은 돌을 보충할 수 없습니다. 붉은 돌 한 개로 얻을 수 있는 조개의 상한을 먼저 구하세요.',
        hint2:'㉡으로 시작하세요. ㉡을 막지 않으면 같은 교환을 반복합니다. 막히면 ㉢ 한 번과 ㉠ 두 번을 묶어 순이익을 계산하세요.',
        why:'첫 수에 ㉢은 못 쓰고, 이후 상대가 ㉢을 막으면 붉은 돌 하나당 조개는 최대 3개라서 18개가 한계입니다. 먼저 ㉡을 쓰세요. ㉡이 열려 있으면 두 번 더 써서 18개입니다. 막히면 ㉢㉠㉠을 네 번 반복합니다. 매번 검은 돌 3개가 줄고 붉은 돌 하나와 조개 2개가 늘어요. 남은 붉은 돌 8개로 ㉠을 두 번 더 쓰면 18개가 됩니다.'
      }],
      [{
        kind:'set',title:'한 조각이 뒤집힌 토기',
        prompt:'다른 토기의 기록 두 개를 빼고, 원래 토기에서 나온 기록 일곱 개를 모두 고르세요. 뒤집힌 기록도 포함합니다.',
        story:'둘레의 일곱 칸마다 그 칸부터 시계 방향으로 세 무늬를 읽었습니다. 다음 기록의 첫 두 글자는 앞 기록의 끝 두 글자와 같습니다. 마지막도 처음과 이어집니다.\n원래 토기의 기록 하나만 순서가 반대로 적혔습니다. 그 기록에는 산·해·물이 모두 나옵니다.',
        labels:patterns,answer:'0245678',
        alt:'세 무늬씩 겹쳐 읽는 순환 기록. 후보는 '+patterns.join(', '),
        diagram:({rect,txt,line,dot})=>row(patterns,(s,i)=>{
          const x=9+i%3*116,y=8+46*Math.floor(i/3);
          return rect(x,y,109,39,'#fff6df','#dca467')+
            row([...s],(v,j)=>dot(x+20+34*j,y+19.5,14,({산:mint,해:sand,물:'#dbeaff'})[v])+txt(x+20+34*j,y+19.5,v,16));
        }),
        hint:'한 바퀴가 되면 두 글자 짝마다 시작에 나오는 횟수와 끝에 나오는 횟수가 같습니다. 뒤집을 수 있는 세 후보를 하나씩 시험하세요.',
        hint2:'짝마다 시작 횟수에서 끝 횟수를 뺀 뒤 양수만 더하세요. 기록 두 개를 버리면 이 합을 최대 2 줄일 수 있습니다.',
        why:'산물해·해물산·물산해를 각각 뒤집으면 시작 쪽 초과 횟수의 합이 3·4·2입니다. 두 개만 뺄 수 있어 물산해를 해산물로 뒤집습니다. 시작이 남는 해산·산산과 끝이 남는 산해·산물을 잇는 제거 대상은 해산해와 산산물입니다. 읽는 순서는 물산산 → 산산해 → 산해산 → 해산물 → 산물해 → 물해물 → 해물산으로 닫힙니다.'
      },{
        kind:'number',title:'무너지는 빗살의 경계',
        prompt:'여덟 빗살 중 한 선 전체를 지우고 띠의 양 끝을 다시 붙입니다. 남는 구역 수의 최솟값을 구하세요.',
        story:'띠를 펼쳐 위아래 가장자리에 같은 간격으로 1~8번을 붙였습니다. 위 1~8번에서 아래 '+targets.join('·')+'번으로 직선을 그었어요. 위 번호가 2·5·8인 세 선과 3·4·6인 세 선은 각각 한 점에서 만납니다. 다른 교차점에는 두 선만 만납니다. 이음새는 경계가 아닙니다.',
        answer:'17',
        alt:'직선의 위아래 연결은 '+targets.map((n,i)=>(i+1)+'에서 '+n).join(', ')+'. 삼중 교차는 2·5·8과 3·4·6.',
        diagram:({rect,txt,line})=>rect(8,26,344,96,'#ffedcc','#b68651')+
          row(targets,(n,i)=>line(40+40*i,26,n*40,122,i%2?indigo:sea,2.3)+txt(40+40*i,15,i+1,15)+txt(40+40*i,134,i+1,15)),
        hint:'위아래에서 좌우 순서가 바뀐 선의 쌍을 세세요. 세 선이 한 점에서 만날 때와 따로 만날 때 생기는 구역 차이는 얼마일까요?',
        hint2:'빗살 하나를 지울 때 사라지는 구역 수는 그 선의 서로 다른 교차점 수에 1을 더한 값입니다. 삼중 교차도 한 점으로 세세요.',
        why:'아래 번호에서 오른쪽에 더 작은 수가 0·4·5·4·2·2·1·0개라 교차 쌍은 18입니다. 삼중 교차마다 1씩 줄고, 띠 양 끝을 붙이면 양옆 구역이 합쳐져 8+18−2=24구역입니다. 각 선의 서로 다른 교차점은 0·3·4·4·4·4·6·5개입니다. 위 7번 선을 지우면 일곱 구역이 줄어 17구역이 남아요.'
      }]
    ],
    door:{
      kind:'number',title:'밀물과 썰물의 돌문',
      prompt:'세 별이 처음으로 모두 맨 위에 오려면 돌판을 몇 번 눌러야 할까요?',
      story:'단서는 그물·목걸이·토기 바퀴의 칸 수입니다. 누를 때마다 앞의 두 바퀴가 시계 방향으로 한 칸 돕니다. 그물은 5번째, 목걸이는 11번째에 처음 별이 맨 위에 옵니다.\n둘 중 하나만 맞으면 토기는 시계 방향으로 한 칸, 둘 다 아니면 멈춥니다. 두 별이 동시에 맞는 때만 따로 셉니다. 첫째·셋째·다섯째처럼 홀수 번째 만남에는 시계 방향 두 칸, 짝수 번째 만남에는 반대 방향 한 칸 돕니다.\n토기의 별은 처음에 맨 위에서 시계 방향 네 칸에 있습니다. 모든 회전이 끝난 뒤 판정합니다.',
      answer:'461',
      alt:'처음 모습. 그물 12칸은 5칸 뒤, 목걸이 18칸은 11칸 뒤 위에 옵니다. 토기 17칸은 위에서 시계 방향으로 4칸 갔습니다.',
      diagram:({dot,txt,pic,line})=>row(clues,(s,i)=>{
        const n=Number(s),cx=63+i*117,star=[n-5,n-11,4][i];
        return dot(cx,62,51,indigo,'#a36839')+line(cx,6,cx,17,'#b7531c',4)+
          row(Array.from({length:n},(_,j)=>j),j=>{
            const angle=2*Math.PI*j/n,x=cx+40*Math.sin(angle),y=62-40*Math.cos(angle);
            return j===star?pic(x,y,'star',22):dot(x,y,j?2.7:4,j?'#bcb9ed':'#fff','none');
          })+txt(cx,62,s,24,'white')+txt(cx,131,['그물','목걸이','토기'][i],16);
      }),
      hint:'그물과 목걸이가 만나는 순간만 고려하세요. 첫 만남 전까지 토기가 한 칸씩 움직인 횟수와 이후 매 만남 사이의 횟수를 비교합니다.',
      hint2:'첫 만남은 29번째이고 이후 36번 간격입니다. 매번 그 전에 한 별만 맞는 경우가 세 번 있습니다. 두 번의 만남을 한 묶음으로 보세요.',
      why:'처음에는 5·11·17번째에 한 별만 맞고 29번째에 만납니다. 이후 36번마다 그물 세 번과 목걸이 두 번이 한 번 겹쳐 단독 세 번이 반복됩니다. 토기는 홀수 만남까지 5칸, 짝수 만남까지 추가 2칸 움직입니다. k묶음 뒤 짝수 만남은 4+7k, 그다음 홀수 만남은 9+7k입니다. 처음 17의 배수가 되는 k는 각각 14와 6입니다. 더 빠른 건 13번째 만남이라 29+36×12=461번입니다.'
    }
  };

  const [net,,language,trade]=window.adultCoast.spots.flat();
  const initial=knots.join('');
  let cost=0;
  net.describeSelection=n=>'선택 '+n+'곳 · 비용 '+cost;
  net.drawCell=(el,i,selected)=>{
    if(i===0)cost=selected.reduce((total,j)=>total+tolls[Math.floor(j/4)],0);
    const r=Math.floor(i/4),c=i%4;
    let back=Number(initial[i]);
    for(const j of selected)if(Math.abs(r-Math.floor(j/4))+Math.abs(c-j%4)<=1)back^=1;
    el.className='reef-knot';el.dataset.back=back;el.textContent=back;
    el.disabled=i===0||i===3;
    el.setAttribute('aria-label',`${r+1}행 ${c+1}열, ${back?'뒷면 1':'앞면 0'}, ${el.disabled?'잠김':tolls[r]+'점'}`);
  };
  language.examples=examples;
  trade.illustrate=box=>{
    const states=[[6,17,0]];
    let ban=-1;
    const buttons=attr=>routes.map(([s],i)=>`<button class="tile" data-${attr}="${i}">${s}</button>`).join('');
    box.insertAdjacentHTML('beforeend',`<details class="reef-trade"><summary>상대의 봉쇄를 정해 연습하기</summary>
      <output aria-live="polite"></output>
      <fieldset><legend>상대가 막는 길</legend><div>${buttons('ban')}</div></fieldset>
      <div>${buttons('trade')}<button class="tile trade-undo">한 번 취소</button></div></details>`);
    const undo=box.querySelector('.trade-undo');
    function update(){
      const held=states[states.length-1],waiting=states.length===2&&ban<0;
      box.querySelector('output').textContent=`붉은 돌 ${held[0]} · 검은 돌 ${held[1]} · 흰 조개 ${held[2]}${waiting?' · 봉쇄할 길을 고르세요':ban<0?'':' · '+routes[ban][0]+' 봉쇄'}`;
      box.querySelector('fieldset').hidden=!waiting;
      box.querySelectorAll('[data-ban]').forEach((b,i)=>b.onclick=()=>{ban=i;update()});
      box.querySelectorAll('[data-trade]').forEach((b,i)=>{
        const next=held.map((n,j)=>n+routes[i][3][j]);
        b.disabled=waiting||i===ban||next.some(n=>n<0);
        b.setAttribute('aria-label',routes[i][0]+' 교환');
        b.onclick=()=>{states.push(next);update()};
      });
      undo.disabled=states.length===1;
    }
    undo.onclick=()=>{if(states.length===2&&ban>=0)ban=-1;else states.pop();update()};
    update();
  };
})();
